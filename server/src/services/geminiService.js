import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';

// Strict schema for AI-generated questions
const generatedQuestionSchema = z.object({
  title: z.string(),
  prompt: z.string(),
  questionType: z.enum(['mcq', 'code_fill', 'conceptual_boolean']),
  difficulty: z.number().min(1).max(10),
  options: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      isCorrect: z.boolean(),
      explanation: z.string(),
    })
  ).min(2),
  codeStarter: z.string().optional().default(''),
  hints: z.array(
    z.object({
      order: z.number(),
      text: z.string(),
    })
  ),
  detailedExplanation: z.string(),
  remediationFocus: z.string().optional(),
});

export class GeminiService {
  /**
   * Generates an adaptive question using Google Gemini API
   * If GEMINI_API_KEY is not configured or network is offline, provides high-quality algorithmic fallback
   */
  static async generateAdaptiveQuestion({
    skillTitle,
    targetDifficulty,
    weaknessContext,
    prerequisiteTitle,
  }) {
    const apiKey = process.env.GEMINI_API_KEY;

    // Fallback if no API key is provided yet
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return this.generateFallbackQuestion(skillTitle, targetDifficulty, weaknessContext);
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: {
          responseMimeType: 'application/json',
        },
      });

      const promptText = `
You are an expert adaptive learning AI tutor.
Generate an educational practice problem targeting a student with the following profile:
- Topic / Skill: "${skillTitle}"
- Target Difficulty: ${targetDifficulty} out of 10
- Diagnosis / Weakness: ${weaknessContext || 'Standard mastery progression'}
${prerequisiteTitle ? `- Backtracking Prerequisite: "${prerequisiteTitle}"` : ''}

Rules:
1. Provide a clear, real-world educational problem.
2. If difficulty <= 4, provide scaffolded conceptual checks or simple code tracing.
3. If difficulty >= 7, provide deep algorithmic logic, edge-case testing, or time complexity analysis.
4. Output MUST be valid JSON conforming strictly to this format:
{
  "title": "Short title",
  "prompt": "Clear question instructions with markdown code snippets if relevant",
  "questionType": "mcq",
  "difficulty": ${targetDifficulty},
  "options": [
    {"id": "A", "text": "Option text", "isCorrect": true, "explanation": "Why correct"},
    {"id": "B", "text": "Option text", "isCorrect": false, "explanation": "Why incorrect"},
    {"id": "C", "text": "Option text", "isCorrect": false, "explanation": "Why incorrect"},
    {"id": "D", "text": "Option text", "isCorrect": false, "explanation": "Why incorrect"}
  ],
  "codeStarter": "// Optional starter code",
  "hints": [
    {"order": 1, "text": "First subtle nudge"},
    {"order": 2, "text": "More explicit hint"}
  ],
  "detailedExplanation": "Comprehensive breakdown of the solution",
  "remediationFocus": "Key concept reinforced"
}
`;

      const result = await model.generateContent(promptText);
      const response = await result.response;
      const parsed = JSON.parse(response.text().trim());
      const validated = generatedQuestionSchema.parse(parsed);
      return { ...validated, generatedByAI: true };
    } catch (err) {
      console.warn(`[GeminiService Warning] LLM call failed or timed out: ${err.message}. Using scaffolded generator.`);
      return this.generateFallbackQuestion(skillTitle, targetDifficulty, weaknessContext);
    }
  }

  /**
   * Deterministic fallback questions for instant offline testing and reliability
   */
  static generateFallbackQuestion(skillTitle, difficulty, weaknessContext) {
    if (skillTitle.toLowerCase().includes('recursion')) {
      if (difficulty <= 3) {
        return {
          title: 'Scaffolded Base Case Identification in Recursion',
          prompt: `A student wrote the following recursive function to calculate factorial, but it enters an infinite recursion error (**Maximum call stack size exceeded**):\n\n\`\`\`javascript\nfunction factorial(n) {\n  return n * factorial(n - 1);\n}\n\`\`\`\n\nWhat critical component of a recursive function is missing here?`,
          questionType: 'mcq',
          difficulty: difficulty || 2,
          options: [
            { id: 'A', text: 'A Base Case condition to stop recursion when n <= 1', isCorrect: true, explanation: 'Every recursive function requires a base case to terminate execution.' },
            { id: 'B', text: 'A while loop inside the body', isCorrect: false, explanation: 'Recursion replaces iteration with self-invocation.' },
            { id: 'C', text: 'A return type declaration', isCorrect: false, explanation: 'JavaScript is dynamically typed.' },
            { id: 'D', text: 'A global variable counter', isCorrect: false, explanation: 'State can be carried via function arguments.' }
          ],
          codeStarter: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
          hints: [
            { order: 1, text: 'Consider what prevents the function from calling itself infinitely with negative numbers.' },
            { order: 2, text: 'Look for the termination condition when n reaches 1 or 0.' }
          ],
          detailedExplanation: 'Without a base case, recursion produces an endless chain of stack frames until the execution stack overflows.',
          remediationFocus: 'Identifying and implementing base cases in recursive algorithms.',
          generatedByAI: false,
        };
      } else {
        return {
          title: 'Recursive Call Stack Tracing',
          prompt: `Consider the following recursive function:\n\n\`\`\`javascript\nfunction mystery(n) {\n  if (n <= 0) return 0;\n  return n + mystery(n - 2);\n}\n\`\`\`\n\nWhat is the return value of \`mystery(5)\`?`,
          questionType: 'mcq',
          difficulty: difficulty || 6,
          options: [
            { id: 'A', text: '9 (Calculated as 5 + 3 + 1 + 0)', isCorrect: true, explanation: 'mystery(5) = 5 + mystery(3) = 5 + 3 + mystery(1) = 5 + 3 + 1 + mystery(-1) = 9.' },
            { id: 'B', text: '15 (Calculated as 5 + 4 + 3 + 2 + 1)', isCorrect: false, explanation: 'The step size is -2, not -1.' },
            { id: 'C', text: '5', isCorrect: false, explanation: 'Recursion accumulates all odd numbers down to 1.' },
            { id: 'D', text: 'Stack Overflow Error', isCorrect: false, explanation: 'n becomes -1 which satisfies n <= 0 base case.' }
          ],
          codeStarter: 'mystery(5);',
          hints: [
            { order: 1, text: 'Notice the recursion decrement: n - 2 instead of n - 1.' },
            { order: 2, text: 'Trace each stack frame step by step: mystery(5) -> 5 + mystery(3).' }
          ],
          detailedExplanation: 'mystery(5) evaluates to 5 + mystery(3). mystery(3) evaluates to 3 + mystery(1). mystery(1) evaluates to 1 + mystery(-1). Since -1 <= 0, mystery(-1) returns 0. Sum: 5 + 3 + 1 + 0 = 9.',
          remediationFocus: 'Tracing recursive stack evaluations with non-unit decrements.',
          generatedByAI: false,
        };
      }
    }

    // Generic fallback for any other skill node
    return {
      title: `Foundations of ${skillTitle}`,
      prompt: `In the context of **${skillTitle}**, which of the following best describes the core operational principle?`,
      questionType: 'mcq',
      difficulty: difficulty || 4,
      options: [
        { id: 'A', text: `Correct optimal application of ${skillTitle}`, isCorrect: true, explanation: 'This matches the formal definition and best practice.' },
        { id: 'B', text: `Inverting the input data order arbitrarily`, isCorrect: false, explanation: 'Incorrect assumption.' },
        { id: 'C', text: `Bypassing memory safety checks`, isCorrect: false, explanation: 'Violates core principles.' },
        { id: 'D', text: `Constant time guarantee regardless of input size`, isCorrect: false, explanation: 'Most operations depend on input complexity.' }
      ],
      codeStarter: '',
      hints: [
        { order: 1, text: `Think about how ${skillTitle} manages state.` }
      ],
      detailedExplanation: `Understanding the fundamental principles of ${skillTitle} allows systematic problem solving.`,
      remediationFocus: `Core concept definition of ${skillTitle}`,
      generatedByAI: false,
    };
  }
}
