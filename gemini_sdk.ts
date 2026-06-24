import { GoogleGenAI } from "@google/genai";

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const client = new GoogleGenAI({ apiKey: requireEnv("GEMINI_API_KEY") });

async function main(): Promise<void> {
  const query = process.argv[2];

  if (!query) {
    throw new Error('Pass the query as a quoted string, for example: "hello"');
  }

  const response = await client.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: query,
  });

  console.log(response.text);
}

void main();
