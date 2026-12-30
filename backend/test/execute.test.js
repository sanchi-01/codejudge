const assert = require("node:assert/strict");
const http = require("node:http");
const { after, before, beforeEach, test } = require("node:test");
const express = require("express");
const jwt = require("jsonwebtoken");
process.env.EXECUTION_RATE_LIMIT = "100";
const Problem = require("../models/Problem");
const User = require("../models/User");
const Submission = require("../models/Submission");
const { getFunctionSpec, parseFunctionArguments } = require("../config/functionSpecs");
const executeRouter = require("../routes/execute");
const problemsRouter = require("../routes/problems");
const judge0 = require("../services/judge0");

const problemId = "64b000000000000000000001";
const userId = "64b000000000000000000002";
const tests = [
  { input: "12 30", output: "42" },
  { input: "10 5", output: "15" },
  { input: "99 1", output: "100", hidden: true }
];
const jobs = new Map();
let requestCount = 0;
let storedSubmissions = [];
let currentUser;
let server;
let address;

const originalFetch = global.fetch;
const originalFind = Problem.find;
const originalFindById = Problem.findById;
const originalUserFindById = User.findById;
const originalSubmissionFindOne = Submission.findOne;
const originalSubmissionCreate = Submission.create;

function request(path, body, token) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = http.request({
      hostname: "127.0.0.1",
      port: address.port,
      path,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(payload),
        ...(token ? { Authorization: token } : {})
      }
    }, res => {
      let response = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { response += chunk; });
      res.on("end", () => resolve({
        status: res.statusCode,
        body: JSON.parse(response)
      }));
    });
    req.on("error", reject);
    req.end(payload);
  });
}

before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/problems", problemsRouter);
  app.use("/api/execute", executeRouter);
  server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  address = server.address();

  Problem.find = () => ({
    lean: async () => [{ _id: problemId, title: "Sum of Two Numbers", testCases: tests }]
  });
  Problem.findById = async () => ({
    _id: problemId,
    title: "Sum of Two Numbers",
    testCases: tests
  });
  User.findById = async () => currentUser;
  Submission.findOne = async () => null;
  Submission.create = async submission => {
    storedSubmissions.push(submission);
    return submission;
  };
});

beforeEach(() => {
  jobs.clear();
  requestCount = 0;
  storedSubmissions = [];
  currentUser = {
    _id: userId,
    solvedProblems: [],
    async save() {}
  };
  global.fetch = async (url, options = {}) => {
    if (options.method === "POST") {
      const payload = JSON.parse(options.body);
      const token = `mock-job-${++requestCount}`;
      jobs.set(token, payload);
      return new Response(JSON.stringify({ token, status: { id: 1 } }), { status: 201 });
    }

    const token = String(url).match(/submissions\/([^?]+)/)[1];
    const job = jobs.get(token);
    let stdout = job.stdin === "12 30" ? "42\n" :
      job.stdin === "10 5" ? "15\n" : "100\n";
    if (job.source_code.includes("fail-hidden") && job.stdin === "99 1") stdout = "0\n";
    const status = job.source_code === "compile-error" ? { id: 6, description: "Compilation Error" } :
      { id: 3, description: "Accepted" };
    return new Response(JSON.stringify({
      status,
      stdout,
      stderr: "",
      compile_output: status.id === 6 ? "mock compilation error" : "",
      time: "0.01"
    }), { status: 200 });
  };
});

after(async () => {
  global.fetch = originalFetch;
  Problem.find = originalFind;
  Problem.findById = originalFindById;
  User.findById = originalUserFindById;
  Submission.findOne = originalSubmissionFindOne;
  Submission.create = originalSubmissionCreate;
  if (server) await new Promise(resolve => server.close(resolve));
});

test("run returns sample results without hidden test data", async () => {
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run"
  });
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.test_cases, { total: 2, passed: 2, failed: 0 });
  assert.equal(response.body.results.length, 2);
  assert.equal(response.body.results[0].input, "12 30");
  assert.equal(JSON.stringify(response.body).includes("99 1"), false);
  assert.equal(JSON.stringify(response.body).includes("100"), false);
});

test("problem listing never exposes marked hidden test cases", async () => {
  const response = await new Promise((resolve, reject) => {
    http.get({
      hostname: "127.0.0.1",
      port: address.port,
      path: "/api/problems"
    }, res => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
    }).on("error", reject);
  });
  assert.equal(response.status, 200);
  assert.deepEqual(response.body[0].testCases, [
    { input: "12 30", output: "42" },
    { input: "10 5", output: "15" }
  ]);
  assert.equal(JSON.stringify(response.body).includes("99 1"), false);
});

test("Run can select an individual public sample case", async () => {
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run",
    test_case_indices: [2]
  });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body.test_cases, { total: 1, passed: 1, failed: 0 });
  assert.equal(response.body.results[0].case, 2);
  assert.equal(response.body.results[0].input, "10 5");
});

test("Run cannot select hidden cases by their stored test-case index", async () => {
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run",
    test_case_indices: [3]
  });

  assert.equal(response.status, 400);
  assert.equal(requestCount, 0);
  assert.equal(JSON.stringify(response.body).includes("99 1"), false);
});

test("function arguments parse JSON arrays, JSON strings, and legacy whitespace input", () => {
  const arraySpec = getFunctionSpec({ title: "Sum of Array" });
  const stringSpec = getFunctionSpec({ title: "Reverse String" });
  const sumSpec = getFunctionSpec({ title: "Sum of Two Numbers" });

  assert.deepEqual(parseFunctionArguments("[1, 2, 3]", arraySpec), [[1, 2, 3]]);
  assert.deepEqual(parseFunctionArguments('"two words"', stringSpec), ["two words"]);
  assert.deepEqual(parseFunctionArguments("12 30", sumSpec), [12, 30]);
});

test("submit checks hidden tests and never records a frontend-claimed result", async () => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET || "secret123");
  const response = await request("/api/execute", {
    source_code: "/* fail-hidden */ class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "submit"
  }, token);

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "Wrong Answer");
  assert.deepEqual(response.body.test_cases, { total: 3, passed: 2, failed: 1 });
  assert.equal("results" in response.body, false);
  assert.equal("stdout" in response.body, false);
  assert.deepEqual(currentUser.solvedProblems, []);
  assert.deepEqual(storedSubmissions, []);
});

test("only a fully accepted server-side submit updates solved status", async () => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET || "secret123");
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "submit"
  }, token);

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "Accepted");
  assert.deepEqual(response.body.test_cases, { total: 3, passed: 3, failed: 0 });
  assert.deepEqual(currentUser.solvedProblems.map(id => id.toString()), [problemId]);
  assert.equal(storedSubmissions.length, 1);
  assert.equal(storedSubmissions[0].status, "passed");
});

test("rejects non-JavaScript languages before contacting Judge0", async () => {
  for (const language of ["cpp", "java", "python", "ruby"]) {
    const response = await request("/api/execute", {
      source_code: "console.log('not run')",
      language,
      stdin: "",
      mode: "custom"
    });

    assert.equal(response.status, 400);
    assert.match(response.body.error, /language must be javascript/);
  }
  assert.equal(requestCount, 0);
});

test("surfaces Judge0 upstream status and gateway detail to the client", async () => {
  global.fetch = async () => new Response(
    "<html><head><title>judge0.com | 502: Bad gateway</title></head></html>",
    { status: 502, headers: { "Content-Type": "text/html" } }
  );
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run",
    test_case_indices: [1]
  });

  assert.equal(response.status, 502);
  assert.equal(response.body.upstream_status, 502);
  assert.match(response.body.error, /Judge0 returned HTTP 502/);
  assert.match(response.body.error, /502: Bad gateway/);
});

test("preserves Judge0 service-unavailable status and JSON detail", async () => {
  global.fetch = async () => new Response(
    JSON.stringify({ error: "Judge0 is temporarily unavailable." }),
    { status: 503, headers: { "Content-Type": "application/json" } }
  );
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run",
    test_case_indices: [1]
  });

  assert.equal(response.status, 503);
  assert.equal(response.body.upstream_status, 503);
  assert.match(response.body.error, /Judge0 is temporarily unavailable/);
});

test("uses the configured JavaScript Judge0 ID and function harness", async () => {
  const expectedId = Number(process.env.JUDGE0_LANGUAGE_ID_JAVASCRIPT || 63);
  assert.equal(judge0.LANGUAGE_ID, expectedId);
  const response = await request("/api/execute", {
    source_code: "class Solution { sum(a, b) { return a + b; } }",
    language: "javascript",
    problem_id: problemId,
    mode: "run",
    test_case_indices: [1]
  });

  assert.equal(response.status, 200);
  const payload = [...jobs.values()].at(-1);
  assert.equal(payload.language_id, expectedId);
  assert.equal(payload.source_code.includes("new Solution().sum(12, 30)"), true);
});
