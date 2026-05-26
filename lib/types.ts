export type UploadedPhotos = {
  facePhotoName: string;
  bodyPhotoName: string;
  facePreviewUrl?: string;
  bodyPreviewUrl?: string;
};

export type ProductRecommendation = {
  id: string;
  name: string;
  category: string;
  reason: string;
  priceRange: string;
  affiliateUrl: string;
};

export type VisualPreview = {
  styleGoal: string;
  skinTone: string;
  makeupLook: string;
  haircutLook: string;
  outfitLook: string;
  combinedPrompt: string;
  editStages: VisualEditStage[];
  generation?: {
    hairstyle: VisualLayerResult;
    makeup: VisualLayerResult;
    outfit: VisualLayerResult;
    complete: VisualLayerResult;
  };
  generatedImageUrl?: string;
};

export type VisualLayerResult = {
  label: string;
  status: "ready" | "generating" | "queued";
  imageUrl?: string;
};

export type VisualEditStage = {
  id: "hair" | "makeup" | "outfit" | "combined";
  title: string;
  prompt: string;
};

export type GlowUpAnalysis = {
  id: string;
  createdAt: string;
  title: string;
  photos: UploadedPhotos;
  faceShape: {
    type: string;
    confidence: number;
    notes: string;
  };
  bodyShape: {
    type: string;
    confidence: number;
    notes: string;
  };
  clothingStyles: string[];
  haircutRecommendations: string[];
  colors: {
    paletteName: string;
    bestColors: string[];
    avoid: string[];
  };
  visualPreview?: VisualPreview;
  products: ProductRecommendation[];
};
