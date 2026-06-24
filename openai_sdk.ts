import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env["OPENAI_API_KEY"] });

async function main(): Promise<void> {
  const query = process.argv[2];

  if (!query) {
    throw new Error('Pass the query as a quoted string, for example: "hello"');
  }

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: query }],
  });

  console.log(response.choices[0]?.message?.content ?? "");
}

void main();
