import type { GlowUpAnalysis, UploadedPhotos } from "@/lib/types";

export type AnalysisProvider = "mock" | "ai";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function createGlowUpAnalysis(
  photos: UploadedPhotos,
  provider: AnalysisProvider = "mock"
): Promise<GlowUpAnalysis> {
  if (provider === "ai") {
    return requestAiAnalysis(photos);
  }

  await wait(1400);
  return createMockAnalysis(photos);
}

async function requestAiAnalysis(photos: UploadedPhotos): Promise<GlowUpAnalysis> {
  // Future API handoff:
  // 1. Upload photos to Supabase Storage.
  // 2. Send signed image URLs to a server route.
  // 3. Return the normalized GlowUpAnalysis contract below.
  return createMockAnalysis(photos);
}

function createMockAnalysis(photos: UploadedPhotos): GlowUpAnalysis {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    title: "Soft Polished Glow Plan",
    photos,
    faceShape: {
      type: "Oval with soft cheek definition",
      confidence: 0.88,
      notes:
        "Your facial balance works beautifully with styles that keep the cheekbones open and add gentle movement around the jawline."
    },
    bodyShape: {
      type: "Balanced hourglass",
      confidence: 0.82,
      notes:
        "Your proportions suit waist-aware styling, softly structured pieces, and silhouettes that keep the shoulder and hip line in harmony."
    },
    clothingStyles: [
      "Wrap dresses, tie-waist blouses, and high-rise tailored trousers",
      "Soft-structure blazers that stop at the hip",
      "V-neck, sweetheart, and square necklines",
      "Midi skirts with movement rather than stiff volume"
    ],
    haircutRecommendations: [
      "Collarbone-length layers with face-framing pieces",
      "Long curtain bangs that start around the cheekbone",
      "Glossy soft waves or a smooth blowout with volume at the crown"
    ],
    colors: {
      paletteName: "Fresh Rose and Soft Sage",
      bestColors: ["Dusty rose", "Pearl white", "Sage green", "Berry", "Warm charcoal"],
      avoid: ["Flat neon tones", "Harsh pure black near the face"]
    },
    visualPreview: {
      skinTone: "Preserve the exact uploaded photo skin tone",
      styleGoal:
        "Soft feminine Korean-inspired glow-up with elegant natural styling",
      makeupLook:
        "Natural radiant skin, rose cream blush, soft brown eyeliner, glossy berry-tinted lips",
      haircutLook:
        "Soft layered shoulder-length haircut with airy curtain bangs and soft polished waves",
      outfitLook:
        "Minimal elegant Korean-inspired fashion in sage green, cream, charcoal, and soft neutral tones",
      combinedPrompt: "",
      editStages: [],
      generation: {
        hairstyle: {
          label: "Hair layer ready",
          status: "ready"
        },
        makeup: {
          label: "Makeup layer ready",
          status: "ready"
        },
        outfit: {
          label: "Outfit layer ready",
          status: "ready"
        },
        complete: {
          label: "Editorial preview ready",
          status: "ready"
        }
      }
    },
    products: [
      {
        id: "cream-blush",
        name: "Dew Cream Blush",
        category: "Makeup",
        reason: "Adds fresh color without overpowering the soft facial balance.",
        priceRange: "$18-$28",
        affiliateUrl: "https://example.com/affiliate/dew-cream-blush"
      },
      {
        id: "wrap-dress",
        name: "Everyday Wrap Midi Dress",
        category: "Fashion",
        reason: "Defines the waist while keeping the overall silhouette fluid.",
        priceRange: "$48-$88",
        affiliateUrl: "https://example.com/affiliate/wrap-midi-dress"
      },
      {
        id: "shine-serum",
        name: "Lightweight Shine Serum",
        category: "Hair",
        reason: "Supports polished waves and face-framing layers without heaviness.",
        priceRange: "$14-$32",
        affiliateUrl: "https://example.com/affiliate/shine-serum"
      }
    ]
  };
}
