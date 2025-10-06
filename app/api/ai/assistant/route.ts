
  import { NextRequest, NextResponse } from 'next/server';
  import OpenAI from 'openai';

  export const runtime = 'edge';

  export async function POST(req: NextRequest) {
    const { question, context } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // deterministic stub
      return NextResponse.json({ answer: "وضع تجريبي: أرسل سؤالك حول المقاهي/الأنشطة في مدينتك وسنُجيب بشكل أذكى عند تفعيل مفتاح OpenAI." });
    }
    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are TRiPY smart assistant. Be concise and helpful in Arabic." },
        { role: "user", content: `السياق: ${JSON.stringify(context||{})}
السؤال: ${question}` }
      ]
    });
    return NextResponse.json({ answer: completion.choices[0].message.content });
  }
