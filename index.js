import readlineSync from "readline-sync";
import { runAgent } from "./agent.js";

console.log(" 🦋 AI Agent Started (type 'exit' to quit)\n");

while (true) {
  const input = readlineSync.question("You: ");

  if (input.toLowerCase() === "exit") {
    console.log(" 🐭 Goodbye!");
    break;
  }

  const response = await runAgent(input);

  console.log("Agent:", response);
}
