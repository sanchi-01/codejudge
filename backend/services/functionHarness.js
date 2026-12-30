function buildFunctionSubmission(sourceCode, spec, args) {
  const callArguments = args.map(value => JSON.stringify(value)).join(", ");
  const call = `new Solution().${spec.name}(${callArguments})`;
  return `${sourceCode}

const __judgeResult = ${call};
if (typeof __judgeResult === "string") process.stdout.write(__judgeResult);
else if (typeof __judgeResult === "boolean") process.stdout.write(__judgeResult ? "true" : "false");
else process.stdout.write(JSON.stringify(__judgeResult));`;
}

module.exports = { buildFunctionSubmission };
