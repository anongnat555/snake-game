import { SUPABASE_BUCKETS } from "@/lib/supabase/schema";
import { supabase } from "@/lib/supabase/client";

export type GlowPhotoKind = "face" | "body";

export async function uploadGlowPhoto(file: File, userId: string, kind: GlowPhotoKind) {
  if (!supabase) {
    return null;
  }

  const extension = file.name.split(".").pop() ?? "jpg";
  const path = `${userId}/${kind}-${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage
    .from(SUPABASE_BUCKETS.uploads)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false
    });

  if (error) {
    throw error;
  }

  return data.path;
}
