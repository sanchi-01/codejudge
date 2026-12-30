const FUNCTION_SPECS = Object.freeze({
  "Sum of Two Numbers": {
    name: "sum",
    returnType: "integer",
    parameters: [{ name: "a", type: "integer" }, { name: "b", type: "integer" }]
  },
  "Multiply Two Numbers": {
    name: "multiply",
    returnType: "integer",
    parameters: [{ name: "a", type: "integer" }, { name: "b", type: "integer" }]
  },
  "Maximum of Two Numbers": {
    name: "maxOfTwo",
    returnType: "integer",
    parameters: [{ name: "a", type: "integer" }, { name: "b", type: "integer" }]
  },
  "Minimum of Two Numbers": {
    name: "minOfTwo",
    returnType: "integer",
    parameters: [{ name: "a", type: "integer" }, { name: "b", type: "integer" }]
  },
  "Check Even or Odd": {
    name: "evenOrOdd",
    returnType: "string",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Sum of Array": {
    name: "sumArray",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  "Count Elements": {
    name: "countElements",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  "Reverse String": {
    name: "reverseString",
    returnType: "string",
    parameters: [{ name: "text", type: "string" }]
  },
  "Check Palindrome": {
    name: "isPalindrome",
    returnType: "boolean",
    parameters: [{ name: "text", type: "string" }]
  },
  "Find Largest in Array": {
    name: "findLargest",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  "Find Smallest in Array": {
    name: "findSmallest",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  "Count Even Numbers": {
    name: "countEven",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  "Count Odd Numbers": {
    name: "countOdd",
    returnType: "integer",
    parameters: [{ name: "numbers", type: "integer[]" }]
  },
  Factorial: {
    name: "factorial",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  },
  Fibonacci: {
    name: "fibonacci",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Square of Number": {
    name: "square",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Cube of Number": {
    name: "cube",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Check Prime": {
    name: "isPrime",
    returnType: "boolean",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Sum of Digits": {
    name: "sumDigits",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  },
  "Count Digits": {
    name: "countDigits",
    returnType: "integer",
    parameters: [{ name: "number", type: "integer" }]
  }
});

function isFunctionSpec(spec) {
  return Boolean(
    spec &&
    typeof spec.name === "string" &&
    /^[A-Za-z_$][\w$]*$/.test(spec.name) &&
    ["integer", "string", "boolean"].includes(spec.returnType) &&
    Array.isArray(spec.parameters) &&
    spec.parameters.length > 0 &&
    spec.parameters.every(parameter =>
      parameter &&
      typeof parameter.name === "string" &&
      /^[A-Za-z_$][\w$]*$/.test(parameter.name) &&
      ["integer", "string", "integer[]", "string[]"].includes(parameter.type)
    )
  );
}

function getFunctionSpec(problem) {
  const stored = problem && problem.functionSpec;
  if (isFunctionSpec(stored)) {
    return {
      name: stored.name,
      returnType: stored.returnType,
      parameters: stored.parameters.map(parameter => ({
        name: parameter.name,
        type: parameter.type
      }))
    };
  }
  return problem && FUNCTION_SPECS[problem.title] || null;
}

function parseFunctionArguments(input, spec, savedArgs) {
  let args = savedArgs;
  if (args === undefined || args === null) {
    const text = String(input == null ? "" : input);
    if (text.trim().startsWith("[") || text.trim().startsWith('"')) {
      try {
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          args = spec.parameters.length === 1 &&
            spec.parameters[0].type.endsWith("[]") &&
            (parsed.length === 0 || !Array.isArray(parsed[0]))
            ? [parsed]
            : parsed;
        } else if (typeof parsed === "string" &&
                   spec.parameters.length === 1 &&
                   spec.parameters[0].type === "string") {
          args = [parsed];
        }
      } catch {
        args = undefined;
      }
    }

    if (args === undefined) {
      const parameters = spec.parameters;
      const tokens = text.trim() ? text.trim().split(/\s+/) : [];
      if (parameters.length === 1 && parameters[0].type.endsWith("[]")) {
        args = [tokens];
      } else if (parameters.length === 1 && parameters[0].type === "string") {
        args = [text.trim()];
      } else {
        args = tokens;
      }
    }
  }

  if (!Array.isArray(args) || args.length !== spec.parameters.length) {
    throw new Error("Test case arguments do not match this problem's function signature.");
  }
  return args.map((value, index) => {
    const type = spec.parameters[index].type;
    if (type.endsWith("[]")) {
      if (!Array.isArray(value)) {
        throw new Error("Array arguments must be JSON arrays or whitespace-separated values.");
      }
      const itemType = type.slice(0, -2);
      return value.map(item => parseValue(item, itemType));
    }
    return parseValue(value, type);
  });
}

function parseValue(value, type) {
  if (type === "integer") {
    const number = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(number) || !Number.isInteger(number)) {
      throw new Error("Integer arguments must be valid integers.");
    }
    return number;
  }
  if (type === "boolean") {
    if (typeof value !== "boolean") throw new Error("Boolean arguments must be true or false.");
    return value;
  }
  if (typeof value !== "string") {
    throw new Error("String arguments must be strings.");
  }
  return value;
}

module.exports = {
  FUNCTION_SPECS,
  getFunctionSpec,
  isFunctionSpec,
  parseFunctionArguments
};
