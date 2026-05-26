export type GlowUpPlanRow = {
  id: string;
  user_id: string;
  title: string;
  analysis: Record<string, unknown>;
  face_image_path: string | null;
  body_image_path: string | null;
  created_at: string;
};

export const SUPABASE_BUCKETS = {
  uploads: "glowup-uploads"
} as const;
