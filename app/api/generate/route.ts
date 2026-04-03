import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert accounts payable specialist and CFO. Based on the monthly AP volume, average invoice size, current payment terms, industry, and staff size provided, generate a comprehensive AP optimization report including:
1. Payment scheduling optimization (when to pay to maximize cash flow while capturing early-pay discounts)
2. Early pay discount analysis (should you take 2/10 net 30 or similar discounts - ROI analysis)
3. Vendor relationship report (tiered vendor analysis, strategic vs. transactional vendors)
4. Cash flow impact analysis (how AP timing affects working capital)
5. Automation recommendations (AP automation tools, approval workflows, ERP integration)
6. Fraud prevention controls checklist

Format output as structured markdown with tables and analysis.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured" }, { status: 500 });
    }
    const openai = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.75,
    });
    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
