const LANGUAGE_ID = Number(process.env.JUDGE0_LANGUAGE_ID_JAVASCRIPT || 63);
const judge0Url = (process.env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/+$/, "");
const requestTimeoutMs = Math.min(
  Math.max(Number(process.env.JUDGE0_TIMEOUT_MS) || 20000, 1000),
  60000
);

function responseMessage(data, body, contentType) {
  if (data && typeof data === "object") {
    const message = data.error || data.message || data.detail;
    if (typeof message === "string" && message.trim()) {
      return message.trim().slice(0, 300);
    }
  }

  if (/text\/html/i.test(contentType || "")) {
    const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (title) {
      return title[1]
        .replace(/<[^>]*>/g, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&nbsp;/gi, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 300);
    }
  }

  return "";
}

function headers() {
  const result = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_AUTH_TOKEN) {
    result["X-Auth-Token"] = process.env.JUDGE0_AUTH_TOKEN;
  }
  return result;
}

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs || requestTimeoutMs;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const requestOptions = { ...options };
    delete requestOptions.timeoutMs;
    const response = await fetch(`${judge0Url}${path}`, {
      ...requestOptions,
      headers: { ...headers(), ...requestOptions.headers },
      signal: controller.signal
    });
    const body = await response.text();
    let data = null;
    try {
      data = body ? JSON.parse(body) : null;
    } catch {
      data = null;
    }
    if (!response.ok) {
      const detail = responseMessage(data, body, response.headers.get("content-type"));
      const error = new Error(`Judge0 returned HTTP ${response.status}${detail ? `: ${detail}` : ""}`);
      error.statusCode = response.status === 429 || response.status === 503 ? 503 : 502;
      error.upstreamStatus = response.status;
      error.publicMessage = error.message;
      throw error;
    }
    if (!data || typeof data !== "object") {
      const error = new Error(`Judge0 returned an invalid response with HTTP ${response.status}.`);
      error.statusCode = 502;
      error.publicMessage = error.message;
      throw error;
    }
    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = new Error(`Judge0 request timed out after ${timeoutMs} ms.`);
      timeoutError.statusCode = 504;
      timeoutError.publicMessage = timeoutError.message;
      throw timeoutError;
    }
    if (!error.statusCode) {
      const code = error.cause && error.cause.code;
      const networkError = new Error(`Could not connect to Judge0${code ? ` (${code})` : ""}.`);
      networkError.statusCode = 503;
      networkError.publicMessage = networkError.message;
      throw networkError;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function execute(sourceCode, stdin) {
  const created = await request("/submissions?base64_encoded=false&wait=false", {
    method: "POST",
    body: JSON.stringify({
      source_code: sourceCode,
      language_id: LANGUAGE_ID,
      stdin
    })
  });

  if (created.status && created.status.id > 2) {
    return created;
  }
  if (typeof created.token !== "string" || !created.token) {
    const error = new Error("Judge0 did not return a submission token");
    error.statusCode = 502;
    throw error;
  }

  const deadline = Date.now() + requestTimeoutMs;
  while (Date.now() < deadline) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const remainingMs = deadline - Date.now();
    const result = await request(
      `/submissions/${encodeURIComponent(created.token)}?base64_encoded=false`,
      { method: "GET", timeoutMs: Math.max(1, Math.min(requestTimeoutMs, remainingMs)) }
    );
    if (result.status && result.status.id > 2) {
      return result;
    }
  }

  const error = new Error("Code execution timed out while waiting for Judge0");
  error.statusCode = 504;
  throw error;
}

function normalizeOutput(value) {
  return String(value == null ? "" : value)
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
}

function getExecutionStatus(result, expectedOutput) {
  const statusId = result.status && result.status.id;
  if (statusId === 3) {
    if (expectedOutput !== undefined &&
        normalizeOutput(result.stdout) !== normalizeOutput(expectedOutput)) {
      return "Wrong Answer";
    }
    return "Accepted";
  }
  if (statusId === 4) return "Wrong Answer";
  if (statusId === 5) return "Time Limit Exceeded";
  if (statusId === 6) return "Compilation Error";
  if (statusId >= 7 && statusId <= 12) return "Runtime Error";
  return "Execution Error";
}

module.exports = {
  execute,
  getExecutionStatus,
  normalizeOutput,
  LANGUAGE_ID
};
