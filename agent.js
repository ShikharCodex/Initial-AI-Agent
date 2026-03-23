import { GoogleGenAI } from "@google/genai";
import { tools } from "./tools.js";
import dotenv from "dotenv";

dotenv.config();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function runAgent(userInput) {
  try {
    const prompt = `
You are a smart AI agent.

You have tools:
- getTime → current time
- calculate → solve math

RULES:
- If time question → use getTime
- If math → use calculate

Tool format:

TOOL: tool_name
INPUT: value

User: ${userInput}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = response.text;

    if (text.includes("TOOL:")) {
      const toolName = text.split("TOOL:")[1].split("\n")[0].trim();
      const input = text.split("INPUT:")[1]?.trim();

      if (tools[toolName]) {
        const result = tools[toolName](input);
        return `🐸 Tool (${toolName}) Result: ${result}`;
      }
    }

    return text;
  } catch (error) {
    console.error("Error:", error.message);
    return "Agent failed to respond.";
  }
}
