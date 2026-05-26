import type { GlowUpAnalysis, VisualEditStage } from "@/lib/types";
import {
  editWithFluxKontext,
  editWithGeminiImage,
  editWithOpenAIImage,
  getLayeredImageEditRequests
} from "@/lib/image-providers";
import { getVisualEditStages } from "@/lib/visual-prompts";

export type ImageEditProvider = "mock" | "openai" | "gemini" | "flux-kontext";

export type VisualTryOnJob = {
  provider: ImageEditProvider;
  stages: VisualEditStage[];
  outputImageUrl?: string;
  status: "mock-ready" | "queued" | "complete";
};

export async function createVisualTryOnJob(
  plan: GlowUpAnalysis,
  provider: ImageEditProvider = "mock"
): Promise<VisualTryOnJob> {
  const stages = getVisualEditStages(plan);

  if (provider === "mock") {
    return {
      provider,
      stages,
      status: "mock-ready"
    };
  }

  const requests = getLayeredImageEditRequests(plan);

  if (provider === "openai") {
    await Promise.all(requests.map((request) => editWithOpenAIImage(request)));
  }

  if (provider === "gemini") {
    await Promise.all(requests.map((request) => editWithGeminiImage(request)));
  }

  if (provider === "flux-kontext") {
    await Promise.all(requests.map((request) => editWithFluxKontext(request)));
  }

  return {
    provider,
    stages,
    status: "queued"
  };
}
