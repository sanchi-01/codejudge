const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const Problem = require("../models/Problem");
const User = require("../models/User");
const Submission = require("../models/Submission");
const {
  getFunctionSpec,
  parseFunctionArguments
} = require("../config/functionSpecs");
const { buildFunctionSubmission } = require("../services/functionHarness");
const { execute, getExecutionStatus } = require("../services/judge0");

const router = express.Router();
const requestWindowMs = 60 * 1000;
const maxRequestsPerWindow = Math.max(
  1,
  Number(process.env.EXECUTION_RATE_LIMIT) || 10
);
const requestCounts = new Map();
const maxSourceLength = 100000;
const maxInputLength = 20000;
const maxTestCases = 100;

function rateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const entry = requestCounts.get(key);
  if (requestCounts.size > 10000) {
    for (const [ip, requestEntry] of requestCounts) {
      if (now - requestEntry.startedAt >= requestWindowMs) requestCounts.delete(ip);
    }
    if (requestCounts.size > 10000 && !entry) {
      requestCounts.delete(requestCounts.keys().next().value);
    }
  }
  if (!entry || now - entry.startedAt >= requestWindowMs) {
    requestCounts.set(key, { startedAt: now, count: 1 });
    return next();
  }
  if (entry.count >= maxRequestsPerWindow) {
    res.set("Retry-After", String(Math.ceil((requestWindowMs - (now - entry.startedAt)) / 1000)));
    return res.status(429).json({ error: "Execution rate limit exceeded. Try again shortly." });
  }
  entry.count += 1;
  next();
}

function getUserId(req) {
  const authorization = req.headers.authorization;
  if (typeof authorization !== "string") return null;
  const token = authorization.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    return mongoose.isValidObjectId(decoded.id) ? decoded.id : null;
  } catch {
    return null;
  }
}

function validateRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a JSON object.";
  }
  if (typeof body.source_code !== "string" ||
      body.source_code.length === 0 ||
      body.source_code.length > maxSourceLength) {
    return `source_code must be a non-empty string no longer than ${maxSourceLength} characters.`;
  }
  if (body.language !== "javascript") {
    return "language must be javascript.";
  }
  if (body.stdin !== undefined &&
      (typeof body.stdin !== "string" || body.stdin.length > maxInputLength)) {
    return `stdin must be a string no longer than ${maxInputLength} characters.`;
  }
  if (body.expected_output !== undefined &&
      (typeof body.expected_output !== "string" || body.expected_output.length > maxInputLength)) {
    return `expected_output must be a string no longer than ${maxInputLength} characters.`;
  }
  if (body.problem_id !== undefined &&
      (typeof body.problem_id !== "string" || !mongoose.isValidObjectId(body.problem_id))) {
    return "problem_id must be a valid problem ID.";
  }
  if (body.mode !== undefined && !["run", "submit", "custom"].includes(body.mode)) {
    return "mode must be run, submit, or custom.";
  }
  if (body.test_case_indices !== undefined &&
      (!Array.isArray(body.test_case_indices) ||
       body.test_case_indices.length > maxTestCases ||
       body.test_case_indices.some(index => !Number.isInteger(index) || index < 1) ||
       new Set(body.test_case_indices).size !== body.test_case_indices.length)) {
    return "test_case_indices must be a list of unique positive integers.";
  }
  return null;
}

function conciseExecution(result, expectedOutput) {
  const status = getExecutionStatus(result, expectedOutput);
  return {
    status,
    stdout: result.stdout || "",
    stderr: result.stderr || "",
    compile_output: result.compile_output || "",
    execution_time: result.time || null,
    message: result.message || ""
  };
}

router.post("/", rateLimit, async (req, res) => {
  const validationError = validateRequest(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  const { source_code: sourceCode, language, stdin, expected_output: expectedOutput, problem_id: problemId } = req.body;
  const mode = req.body.mode || (problemId ? "run" : "custom");
  const userId = mode === "submit" ? getUserId(req) : null;

  if (mode === "submit" && !userId) {
    return res.status(401).json({ error: "A valid login is required to submit." });
  }
  if (mode === "submit" && !problemId) {
    return res.status(400).json({ error: "problem_id is required to submit." });
  }
  if (mode === "custom" && typeof stdin !== "string") {
    return res.status(400).json({ error: "stdin is required for custom execution." });
  }

  try {
    if (mode === "custom") {
      const result = await execute(sourceCode, stdin);
      const execution = conciseExecution(result, expectedOutput);
      const evaluated = execution.status === "Accepted";
      return res.json({
        ...execution,
        test_cases: { total: 1, passed: evaluated ? 1 : 0, failed: evaluated ? 0 : 1 },
        results: expectedOutput === undefined ? [] : [{
          case: 1,
          status: execution.status,
          expected: expectedOutput,
          output: execution.stdout
        }]
      });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ error: "Problem not found." });

    const functionSpec = getFunctionSpec(problem);
    if (!functionSpec) {
      return res.status(400).json({
        error: "This problem has no function signature configured."
      });
    }

    const storedTestCases = problem.testCases || [];
    const publicTestCases = storedTestCases.filter(testCase => testCase.hidden !== true);
    let testCases = mode === "submit"
      ? storedTestCases.map((testCase, index) => ({ testCase, index: index + 1 }))
      : publicTestCases.map((testCase, index) => ({ testCase, index: index + 1 }));
    if (mode === "run" && req.body.test_case_indices !== undefined) {
      const selected = new Set(req.body.test_case_indices);
      if (req.body.test_case_indices.some(index => index > testCases.length)) {
        return res.status(400).json({ error: "A selected sample test case does not exist." });
      }
      testCases = testCases.filter(testCase => selected.has(testCase.index));
    }

    const casesToRun = testCases.map(({ testCase, index }) => ({
      input: testCase.input || "",
      expected: testCase.output || "",
      functionArgs: testCase.functionArgs,
      index,
      hidden: testCase.hidden === true
    }));
    if (mode === "run" && stdin !== undefined) {
      casesToRun.push({
        input: stdin,
        expected: expectedOutput,
        functionArgs: undefined,
        index: publicTestCases.length + 1,
        hidden: false,
        custom: true
      });
    }
    if (casesToRun.length === 0) {
      return res.status(400).json({ error: "Select at least one sample test case or provide custom input." });
    }
    if (casesToRun.length > maxTestCases) {
      return res.status(500).json({ error: "Problem has too many test cases to execute." });
    }

    const results = [];
    const executionDeadline = Date.now() + 90000;
    for (const testCase of casesToRun) {
      if (Date.now() >= executionDeadline) {
        const error = new Error("Code execution exceeded its request time limit");
        error.statusCode = 504;
        throw error;
      }
      let args;
      try {
        args = parseFunctionArguments(testCase.input, functionSpec, testCase.functionArgs);
      } catch (error) {
        error.statusCode = testCase.custom ? 400 : 500;
        throw error;
      }
      const wrappedSource = buildFunctionSubmission(sourceCode, functionSpec, args);
      const result = await execute(wrappedSource, testCase.input);
      const execution = conciseExecution(result, testCase.expected);
      results.push({
        case: testCase.index,
        status: execution.status,
        ...(mode === "run" && !testCase.hidden ? {
          input: testCase.input,
          ...(testCase.expected !== undefined ? { expected: testCase.expected } : {}),
          output: execution.stdout,
          stderr: execution.stderr,
          compile_output: execution.compile_output,
          execution_time: execution.execution_time
        } : {})
      });
    }

    const passed = results.filter(result => result.status === "Accepted").length;
    const failed = results.length - passed;
    const overallStatus = failed === 0 ? "Accepted" :
      results.find(result => result.status !== "Accepted").status;
    const executionTimes = results
      .map(result => Number(result.execution_time))
      .filter(Number.isFinite);
    const response = {
      status: overallStatus,
      execution_time: executionTimes.length ? executionTimes.reduce((sum, time) => sum + time, 0).toString() : null,
      test_cases: { total: results.length, passed, failed }
    };

    if (mode === "submit") {
      if (overallStatus === "Accepted") {
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ error: "Authenticated user no longer exists." });

        const existing = await Submission.findOne({ userId, problemId });
        if (!existing) {
          await Submission.create({
            userId,
            problemId,
            status: "passed",
            language,
            executionTime: response.execution_time
          });
        }
        if (!user.solvedProblems.some(id => id.toString() === problemId)) {
          user.solvedProblems.push(problem._id);
          await user.save();
        }
      }
      return res.json(response);
    }

    const visibleResults = results.filter((result, index) => !casesToRun[index].hidden);
    const lastVisibleResult = visibleResults[visibleResults.length - 1];
    return res.json({
      ...response,
      stdout: lastVisibleResult ? lastVisibleResult.output : "",
      stderr: lastVisibleResult ? lastVisibleResult.stderr : "",
      compile_output: lastVisibleResult ? lastVisibleResult.compile_output : "",
      results: visibleResults
    });
  } catch (error) {
    console.error("Code execution failed:", error.message);
    const statusCode = error.statusCode || 502;
    const message = error.publicMessage ||
      (statusCode === 504
        ? "Code execution timed out."
        : statusCode === 400
          ? error.message
          : statusCode === 500
            ? "Problem test case configuration is invalid."
            : "Code execution service is unavailable. Please try again.");
    return res.status(statusCode).json({
      error: message,
      ...(error.upstreamStatus ? { upstream_status: error.upstreamStatus } : {})
    });
  }
});

module.exports = router;
