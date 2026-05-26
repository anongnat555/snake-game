import type { GlowUpAnalysis, VisualEditStage } from "@/lib/types";
import { getVisualEditStages } from "@/lib/visual-prompts";

export type ImageEditProvider = "openai" | "gemini" | "flux-kontext";

export type ImageEditRequest = {
  plan: GlowUpAnalysis;
  sourceFaceUrl?: string;
  sourceBodyUrl?: string;
  stage: VisualEditStage;
};

export type ImageEditResult = {
  provider: ImageEditProvider;
  stageId: VisualEditStage["id"];
  status: "queued" | "complete";
  imageUrl?: string;
};

export async function editWithOpenAIImage(request: ImageEditRequest): Promise<ImageEditResult> {
  return createPlaceholderResult("openai", request.stage);
}

export async function editWithGeminiImage(request: ImageEditRequest): Promise<ImageEditResult> {
  return createPlaceholderResult("gemini", request.stage);
}

export async function editWithFluxKontext(request: ImageEditRequest): Promise<ImageEditResult> {
  return createPlaceholderResult("flux-kontext", request.stage);
}

export function getLayeredImageEditRequests(plan: GlowUpAnalysis): ImageEditRequest[] {
  return getVisualEditStages(plan).map((stage) => ({
    plan,
    sourceFaceUrl: plan.photos.facePreviewUrl,
    sourceBodyUrl: plan.photos.bodyPreviewUrl,
    stage
  }));
}

function createPlaceholderResult(
  provider: ImageEditProvider,
  stage: VisualEditStage
): ImageEditResult {
  return {
    provider,
    stageId: stage.id,
    status: "queued"
  };
}
