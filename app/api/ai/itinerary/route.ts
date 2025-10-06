
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createItineraryPrompt } from '@/lib/ai/prompts';
import OpenAI from 'openai';

export const runtime = 'edge';

const Body = z.object({
  city: z.string().min(1),
  mood: z.string().min(1),
  budget: z.string().min(1),
  hours: z.number().min(1).max(24)
});

function mockPlan({ city, mood, budget, hours }:{city:string;mood:string;budget:string;hours:number}) {
  const slots = Math.max(2, Math.min(6, Math.ceil(hours/2)));
  const items = Array.from({ length: slots }).map((_,i)=> ({
    time: `${10 + i*2}:00`,
    title: i===0 ? `فطور يناسب مزاج "${mood}"` : i===slots-1 ? "ختامية مريحة" : "توقّف قصير",
    venue: i===0 ? "Cafe — قهوة مختصة" : i===slots-1 ? "Lounge — جلسة هادئة" : "Walk — ممشى/حديقة",
    notes: `ميزانية: ${budget} — مدينة: ${city}`
  }));
  return { city, mood, budget, hours, items };
}

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { city, mood, budget, hours } = parsed.data;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // Return mock if no API key
    return NextResponse.json({ plan: mockPlan({ city, mood, budget, hours }), map: null });
  }

  const openai = new OpenAI({ apiKey });
  const prompt = createItineraryPrompt({ city, mood, budget, hours });

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an itinerary planner for Saudi cities. Return compact JSON only." },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  let plan;
  try {
    plan = JSON.parse(completion.choices[0].message.content || "{}");
  } catch {
    plan = mockPlan({ city, mood, budget, hours });
  }

  return NextResponse.json({ plan, map: null });
}
