import { NextResponse } from "next/server";
import type { GlowUpAnalysis } from "@/lib/types";
import { createVisualTryOnJob } from "@/lib/image-editing";

export async function POST(request: Request) {
  const plan = (await request.json()) as GlowUpAnalysis;
  const job = await createVisualTryOnJob(plan);

  return NextResponse.json(job);
}
