import Anthropic from "@anthropic-ai/sdk";

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const client = new Anthropic({ apiKey: requireEnv("ANTHROPIC_API_KEY") });

async function main(): Promise<void> {
  const query = process.argv[2];

  if (!query) {
    throw new Error('Pass the query as a quoted string, for example: "hello"');
  }

  const message = await client.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 1024,
    messages: [{ role: "user", content: query }],
  });

  const text = message.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

  console.log(text);
}

void main();
