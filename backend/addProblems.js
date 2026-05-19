const mongoose = require("mongoose");
const Problem = require("./models/Problem");

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/codejudge")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

async function seed() {

  try {
    // clear old data
    await Problem.deleteMany();

    // insert problems
    await Problem.insertMany([

      {
        title: "Sum of Two Numbers",
        difficulty: "Easy",
        description: "Given two integers separated by space, return their sum.\n\nExample:\nInput: 2 3\nOutput: 5",
        testCases: [
          { input: "2 3", output: "5" },
          { input: "10 5", output: "15" }
        ]
      },

      {
        title: "Multiply Two Numbers",
        difficulty: "Easy",
        description: "Return product of two integers.\n\nExample:\nInput: 2 3\nOutput: 6",
        testCases: [{ input: "2 3", output: "6" }]
      },

      {
        title: "Maximum of Two Numbers",
        difficulty: "Easy",
        description: "Return maximum of two integers.\n\nExample:\nInput: 5 9\nOutput: 9",
        testCases: [{ input: "5 9", output: "9" }]
      },

      {
        title: "Minimum of Two Numbers",
        difficulty: "Easy",
        description: "Return minimum of two integers.\n\nExample:\nInput: 5 9\nOutput: 5",
        testCases: [{ input: "5 9", output: "5" }]
      },

      {
        title: "Check Even or Odd",
        difficulty: "Easy",
        description: "Check whether a number is even or odd.\n\nExample:\nInput: 4\nOutput: Even",
        testCases: [{ input: "4", output: "Even" }]
      },

      {
        title: "Sum of Array",
        difficulty: "Easy",
        description: "Return sum of all elements.\n\nExample:\nInput: 1 2 3\nOutput: 6",
        testCases: [{ input: "1 2 3", output: "6" }]
      },

      {
        title: "Count Elements",
        difficulty: "Easy",
        description: "Count number of elements.\n\nExample:\nInput: 1 2 3 4\nOutput: 4",
        testCases: [{ input: "1 2 3 4", output: "4" }]
      },

      {
        title: "Reverse String",
        difficulty: "Easy",
        description: "Reverse a string.\n\nExample:\nInput: abc\nOutput: cba",
        testCases: [{ input: "abc", output: "cba" }]
      },

      {
        title: "Check Palindrome",
        difficulty: "Easy",
        description: "Check if string is palindrome.\n\nExample:\nInput: madam\nOutput: true",
        testCases: [{ input: "madam", output: "true" }]
      },

      {
        title: "Find Largest in Array",
        difficulty: "Easy",
        description: "Find largest number in array.\n\nExample:\nInput: 1 5 3\nOutput: 5",
        testCases: [{ input: "1 5 3", output: "5" }]
      },

      {
        title: "Find Smallest in Array",
        difficulty: "Easy",
        description: "Find smallest number in array.\n\nExample:\nInput: 1 5 3\nOutput: 1",
        testCases: [{ input: "1 5 3", output: "1" }]
      },

      {
        title: "Count Even Numbers",
        difficulty: "Easy",
        description: "Count even numbers.\n\nExample:\nInput: 1 2 3 4\nOutput: 2",
        testCases: [{ input: "1 2 3 4", output: "2" }]
      },

      {
        title: "Count Odd Numbers",
        difficulty: "Easy",
        description: "Count odd numbers.\n\nExample:\nInput: 1 2 3 4\nOutput: 2",
        testCases: [{ input: "1 2 3 4", output: "2" }]
      },

      {
        title: "Factorial",
        difficulty: "Easy",
        description: "Find factorial of a number.\n\nExample:\nInput: 5\nOutput: 120",
        testCases: [{ input: "5", output: "120" }]
      },

      {
        title: "Fibonacci",
        difficulty: "Easy",
        description: "Find nth Fibonacci number.\n\nExample:\nInput: 5\nOutput: 5",
        testCases: [{ input: "5", output: "5" }]
      },

      {
        title: "Square of Number",
        difficulty: "Easy",
        description: "Return square of a number.\n\nExample:\nInput: 4\nOutput: 16",
        testCases: [{ input: "4", output: "16" }]
      },

      {
        title: "Cube of Number",
        difficulty: "Easy",
        description: "Return cube of a number.\n\nExample:\nInput: 3\nOutput: 27",
        testCases: [{ input: "3", output: "27" }]
      },

      {
        title: "Check Prime",
        difficulty: "Medium",
        description: "Check if number is prime.\n\nExample:\nInput: 7\nOutput: true",
        testCases: [{ input: "7", output: "true" }]
      },

      {
        title: "Sum of Digits",
        difficulty: "Easy",
        description: "Find sum of digits.\n\nExample:\nInput: 123\nOutput: 6",
        testCases: [{ input: "123", output: "6" }]
      },

      {
        title: "Count Digits",
        difficulty: "Easy",
        description: "Count digits in number.\n\nExample:\nInput: 1234\nOutput: 4",
        testCases: [{ input: "1234", output: "4" }]
      }

    ]);

    console.log("🔥 Problems inserted successfully");
    process.exit();

  } catch (err) {
    console.log("Error:", err);
    process.exit(1);
  }
}

seed();