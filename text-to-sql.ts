import OpenAI from "openai";
import readline from "node:readline/promises";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const SCHEMA = `
CREATE TABLE users (
  id INT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  total_cents INT NOT NULL,
  status VARCHAR(32) NOT NULL, -- 'pending' | 'paid' | 'refunded'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

const SYSTEM_PROMPT = `You are a SQL expert. Generate a single MySQL query that answers the user's question using the schema below.
Rules:
- Return ONLY the SQL, no prose, no markdown fences.
- If the question cannot be answered with this schema, return exactly: -- cannot answer

Schema:
${SCHEMA}`;

async function askForSql(question: string): Promise<string> {
  const res = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.1,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: question },
    ],
  });
  return res.choices[0]?.message?.content?.trim() ?? "";
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log("Ask a question (or 'exit'):");
while (true) {
  const q = (await rl.question("\n> ")).trim();
  if (!q || q === "exit") break;
  console.log("\n" + (await askForSql(q)));
}
rl.close();
