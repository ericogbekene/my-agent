import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import {
  getFileChangesInDirectoryTool,
  writeReviewToFileTool,
} from "./tools";

async function main() {
  const changes = await getFileChangesInDirectoryTool.execute({ rootDir: "." });

  if (changes.length === 0) {
    console.log("No changes detected.");
    return;
  }

  const { text: review } = await generateText({
    model: google("models/gemini-1.5-flash"),
    prompt: `Generate a commit message and a code review for the following changes:
    ${JSON.stringify(changes, null, 2)}
    `, 
  });

  await writeReviewToFileTool.execute({
    filename: "review.md",
    content: review,
  });

  console.log("Code review complete. See review.md.");
}

main();
