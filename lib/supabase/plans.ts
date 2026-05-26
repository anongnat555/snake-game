import type { GlowUpAnalysis } from "@/lib/types";
import { supabase } from "@/lib/supabase/client";

type SavePlanInput = {
  plan: GlowUpAnalysis;
  userId: string;
  faceImagePath?: string;
  bodyImagePath?: string;
};

export async function saveGlowUpPlanToSupabase({
  plan,
  userId,
  faceImagePath,
  bodyImagePath
}: SavePlanInput) {
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("glowup_plans")
    .insert({
      id: plan.id,
      user_id: userId,
      title: plan.title,
      analysis: plan,
      face_image_path: faceImagePath ?? null,
      body_image_path: bodyImagePath ?? null
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function listGlowUpPlansFromSupabase(userId: string) {
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("glowup_plans")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}
