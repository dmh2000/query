import { HumanMessage } from "@langchain/core/messages";
import { ChatAnthropic } from "@langchain/anthropic";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOpenAI } from "@langchain/openai";

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function formatContent(content: unknown): string {
  if (typeof content === "string") {
    return content;
  }

  if (!Array.isArray(content)) {
    return String(content ?? "");
  }

  return content
    .map((part) => {
      if (typeof part === "string") {
        return part;
      }

      if (part && typeof part === "object" && "text" in part) {
        const text = part.text;
        return typeof text === "string" ? text : "";
      }

      return "";
    })
    .join("");
}

async function main(): Promise<void> {
  const query = process.argv[2];

  if (!query) {
    throw new Error('Pass the query as a quoted string, for example: "hello"');
  }

  const models = [
    ["OpenAI", new ChatOpenAI({ model: "gpt-4o-mini", apiKey: requireEnv("OPENAI_API_KEY") })],
    ["Claude", new ChatAnthropic({ model: "claude-haiku-4-5", apiKey: requireEnv("ANTHROPIC_API_KEY") })],
    [
      "Gemini",
      new ChatGoogleGenerativeAI({
        model: "gemini-3.1-flash-lite",
        apiKey: requireEnv("GEMINI_API_KEY"),
      }),
    ],
  ] as const;

  for (const [name, model] of models) {
    const response = await model.invoke([new HumanMessage(query)]);
    console.log(`=== ${name} ===`);
    console.log(formatContent(response.content));
    console.log();
  }
}

void main();
