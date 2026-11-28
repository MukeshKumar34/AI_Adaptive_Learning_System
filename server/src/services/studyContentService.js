import { GoogleGenerativeAI } from '@google/generative-ai';

// Curated educational content for instant high-speed retrieval, with AI fallback
export const CURATED_STUDY_CONTENT = {
  variables_and_types: {
    skillId: 'variables_and_types',
    title: 'Variables, Primitive Types & Memory Allocation',
    summary: 'Understanding how values are stored in memory and the difference between primitives (stack) and reference objects (heap).',
    coreMentalModel: 'Variables are labeled storage boxes in memory. Primitives hold values directly, while objects hold memory addresses pointing to the heap.',
    keyTakeaways: [
      'Primitive types (Number, Boolean, String) are immutable and stored directly on the execution stack.',
      'Reference types (Arrays, Objects) store pointers to heap memory locations.',
      'Reassigning a primitive copies the value; assigning an object copies the reference pointer.',
    ],
    codeSnippet: `// Primitive value copy\nlet a = 10;\nlet b = a;\nb = 20; // 'a' remains 10\n\n// Reference copy\nlet obj1 = { score: 100 };\nlet obj2 = obj1;\nobj2.score = 200; // obj1.score also becomes 200!`,
    commonPitfalls: [
      'Confusing variable declaration with variable assignment.',
      'Accidentally mutating nested objects expecting a deep copy.',
    ],
  },
  call_stack_memory: {
    skillId: 'call_stack_memory',
    title: 'Call Stack & Stack Frame Lifecycle',
    summary: 'Every function call pushes a new execution stack frame onto the LIFO (Last-In, First-Out) Call Stack. Stack overflow occurs when frames exceed memory limits.',
    coreMentalModel: 'Think of a stack of plates: each function call places a plate on top. When the function returns, its plate is removed. If you keep adding plates without removing any, the stack crashes.',
    keyTakeaways: [
      'Stack frames store local variables, arguments, and the return address of the caller.',
      'Function calls push to the stack; returning values pops from the stack.',
      'Infinite recursion causes "Maximum Call Stack Size Exceeded" (Stack Overflow).',
    ],
    codeSnippet: `function first() {\n  second(); // Pushes second() onto stack above first()\n}\nfunction second() {\n  console.log("Running in second()");\n  // When finished, pops second(), resumes first()\n}\nfirst();`,
    commonPitfalls: [
      'Assuming functions execute concurrently without understanding stack suspension.',
      'Neglecting memory footprint of deep recursive call chains.',
    ],
  },
  recursion_base_cases: {
    skillId: 'recursion_base_cases',
    title: 'Recursion: Base Cases & Guard Clauses',
    summary: 'The base case is the essential exit condition that halts recursion. Without a proper base case, functions call themselves endlessly until memory overflows.',
    coreMentalModel: 'A base case is the emergency brake of a recursive train. Before you take any recursive leap, you must first test if you have already arrived at the simplest possible answer.',
    keyTakeaways: [
      'Always write and verify your base case FIRST before writing recursive sub-calls.',
      'Ensure the recursive step strictly moves input parameters TOWARD the base case condition.',
      'Use guard clauses to handle negative or out-of-bounds inputs cleanly.',
    ],
    codeSnippet: `// Factorial with explicit Base Case\nfunction factorial(n) {\n  // 1. Guard against invalid inputs\n  if (n < 0) return 0;\n  \n  // 2. Base Case: stops recursion\n  if (n === 0 || n === 1) return 1;\n  \n  // 3. Recursive step moving toward base case\n  return n * factorial(n - 1);\n}`,
    commonPitfalls: [
      'Off-by-one errors in base case comparisons (e.g., n === 1 instead of n <= 1).',
      'Forgetting to return a value from the base case branch, producing undefined.',
    ],
  },
  recursion_fundamentals: {
    skillId: 'recursion_fundamentals',
    title: 'Recursion: Call Trees & Problem Decomposition',
    summary: 'Decomposing large complex problems into identical, smaller self-similar subproblems and recombining their results.',
    coreMentalModel: 'Trust the recursive leap of faith: solve the base case, assume the recursive call correctly solves size (N-1), and determine how to combine that result with item N.',
    keyTakeaways: [
      'Mathematical induction: If Base Case works, and N works given (N-1), the whole algorithm works.',
      'Tree recursion (like Fibonacci) spawns exponential call frames ($O(2^n)$) without memoization.',
      'Trace recursion by drawing execution tree diagrams rather than mental simulation.',
    ],
    codeSnippet: `// Tracing Fibonacci Call Tree\nfunction fib(n) {\n  if (n <= 1) return n; // Base cases: fib(0)=0, fib(1)=1\n  return fib(n - 1) + fib(n - 2); // Decomposes into binary branch\n}\n// fib(4) calls fib(3) and fib(2)\n// Total calls grow exponentially!`,
    commonPitfalls: [
      'Attempting to mentally track all branching recursive calls at once instead of focusing on a single frame relation.',
      'Failing to notice redundant overlapping subproblems.',
    ],
  },
  divide_and_conquer: {
    skillId: 'divide_and_conquer',
    title: 'Divide & Conquer Paradigm',
    summary: 'Three fundamental steps: Divide the problem into subproblems, Conquer subproblems recursively, and Combine solutions into the final answer.',
    coreMentalModel: 'Break a heavy burden into two equal halves, delegate each half to a teammate, then merge their finished work in linear time.',
    keyTakeaways: [
      'Divide: partition input array in half ($O(1)$).',
      'Conquer: recursively sort left and right halves ($2 \\cdot T(n/2)$).',
      'Combine: merge two sorted halves ($O(n)$) $\\implies$ Overall $O(n \\log n)$.',
    ],
    codeSnippet: `function mergeSort(arr) {\n  if (arr.length <= 1) return arr; // Base case\n  \n  const mid = Math.floor(arr.length / 2);\n  const left = mergeSort(arr.slice(0, mid)); // Conquer left\n  const right = mergeSort(arr.slice(mid));   // Conquer right\n  \n  return merge(left, right); // Combine step\n}`,
    commonPitfalls: [
      'Overhead of memory allocation when slicing arrays repeatedly.',
      'Incorrect pointer adjustments in the merge combine phase.',
    ],
  },
  dynamic_programming: {
    skillId: 'dynamic_programming',
    title: 'Dynamic Programming: Memoization & Tabulation',
    summary: 'Optimizing recursive algorithms with overlapping subproblems by caching previously computed states.',
    coreMentalModel: 'Never solve the same problem twice. Remember past answers in a memo lookup table.',
    keyTakeaways: [
      'Top-Down with Memoization: Recursive execution with a hash map cache.',
      'Bottom-Up Tabulation: Iterative state transitions filling an array from base cases up.',
      'Identified by two properties: Optimal Substructure & Overlapping Subproblems.',
    ],
    codeSnippet: `// Top-down memoized Fibonacci: O(N) time instead of O(2^N)\nfunction fibMemo(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  \n  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\n  return memo[n];\n}`,
    commonPitfalls: [
      'Using DP when subproblems do not overlap (adds unnecessary caching overhead).',
      'Misidentifying the state variables required in the memo key.',
    ],
  },
};

export class StudyContentService {
  /**
   * Fetches educational content for a skill, using curated library or Gemini generation
   */
  static async getContentForSkill(skillId, skillTitle = 'Algorithm Concept') {
    if (CURATED_STUDY_CONTENT[skillId]) {
      return CURATED_STUDY_CONTENT[skillId];
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return {
        skillId,
        title: skillTitle,
        summary: `Comprehensive overview and study notes on ${skillTitle}.`,
        coreMentalModel: `Think of ${skillTitle} as a structured pattern that breaks complex computation into predictable, verifiable steps.`,
        keyTakeaways: [
          `Understand the prerequisite principles before applying ${skillTitle}.`,
          `Validate edge cases and state invariants.`,
          `Practice tracing small test inputs manually.`,
        ],
        codeSnippet: `// Demonstration of ${skillTitle}\nfunction solve(input) {\n  // 1. Validate inputs\n  if (!input) return null;\n  // 2. Core algorithm execution\n  return input;\n}`,
        commonPitfalls: [
          `Skipping boundary checks for null or empty collections.`,
          `Overcomplicating the base condition.`,
        ],
      };
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: { responseMimeType: 'application/json' },
      });

      const prompt = `
Create concise, high-impact educational study notes for the computer science topic: "${skillTitle}".
Output valid JSON adhering strictly to:
{
  "skillId": "${skillId}",
  "title": "${skillTitle}",
  "summary": "2-sentence summary",
  "coreMentalModel": "Intuitive real-world analogy",
  "keyTakeaways": ["Point 1", "Point 2", "Point 3"],
  "codeSnippet": "// Clean concise javascript or python code example",
  "commonPitfalls": ["Common mistake 1", "Common mistake 2"]
}
`;
      const res = await model.generateContent(prompt);
      const data = JSON.parse(res.response.text());
      return data;
    } catch (e) {
      return {
        skillId,
        title: skillTitle,
        summary: `Educational study notes for ${skillTitle}.`,
        coreMentalModel: `Core conceptual foundation.`,
        keyTakeaways: [`Master base concepts`, `Trace execution flow`],
        codeSnippet: `// Example\nconsole.log("${skillTitle}");`,
        commonPitfalls: [`Ignoring edge conditions`],
      };
    }
  }
}

