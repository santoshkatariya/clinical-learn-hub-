import OpenAI from "openai";

export async function POST(req) {
  const { topic } = await req.json();

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: `Explain ${topic} for MBBS with notes, key points and 3 MCQs`,
      },
    ],
  });

  return Response.json({
    output: response.choices[0].message.content,
  });
}
