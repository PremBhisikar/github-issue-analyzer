import OpenAI from "openai";

export async function analyzeIssues(prompt, issues) {
  // 🔁 MOCK MODE (no billing required)
  if (!process.env.OPENAI_API_KEY || process.env.MOCK_LLM === "true") {
    return `
Mock LLM Analysis

Based on the cached GitHub issues, the following patterns emerge:

• Frequent build and compilation failures  
• Edge runtime instability  
• Documentation gaps and unclear error messages  

Recommended priorities:
1. Fix build-breaking bugs
2. Improve runtime stability
3. Update and clarify documentation
`;
  }

  // REAL MODE (only works with paid credits)
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const content = `
Task:
${prompt}

Issues:
${issues.slice(0, 20).map(i => `- ${i.title}`).join("\n")}
`;

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: content,
  });

  return response.output_text;
}
