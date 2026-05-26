import type { GlowUpAnalysis, VisualEditStage, VisualPreview } from "@/lib/types";

const identityLock = `STRICTLY PRESERVE:
- same face
- same eyes
- same nose
- same lips
- same skin tone
- same body proportions
- same pose
- same camera angle
- same ethnicity
- same facial structure
- same expression

IMPORTANT:
Do NOT make the person look like another person.
Do NOT over-beautify.
Do NOT change facial structure.
Do NOT create cartoon/anime style.
Do NOT create AI-looking artifacts.
Do NOT distort hands, body, or hairline.
Keep the result natural and believable.`;

const renderQuality = `Rendering requirements:
- photorealistic
- natural skin texture
- realistic hair strands
- realistic fabric folds
- realistic lighting
- luxury fashion editorial quality
- natural shadows
- high detail
- realistic proportions`;

export function createVisualPreview(plan: {
  faceShape: string;
  bodyShape: string;
  skinTone: string;
  styleGoal: string;
  haircutLook: string;
  makeupLook: string;
  outfitLook: string;
}): VisualPreview {
  const editStages = createEditStages(plan);

  return {
    styleGoal: plan.styleGoal,
    skinTone: plan.skinTone,
    makeupLook: plan.makeupLook,
    haircutLook: plan.haircutLook,
    outfitLook: plan.outfitLook,
    combinedPrompt: editStages.find((stage) => stage.id === "combined")?.prompt ?? "",
    editStages,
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
  };
}

export function getVisualEditStages(plan: GlowUpAnalysis): VisualEditStage[] {
  if (plan.visualPreview?.editStages?.length) {
    return plan.visualPreview.editStages;
  }

  return createEditStages({
    faceShape: plan.faceShape.type,
    bodyShape: plan.bodyShape.type,
    skinTone: plan.visualPreview?.skinTone ?? "Preserve the uploaded photo skin tone exactly",
    styleGoal: plan.visualPreview?.styleGoal ?? "Soft feminine Korean-inspired glow-up with elegant natural styling",
    haircutLook:
      plan.visualPreview?.haircutLook ??
      plan.haircutRecommendations[0] ??
      "Soft layered shoulder-length haircut with airy curtain bangs",
    makeupLook:
      plan.visualPreview?.makeupLook ??
      "Natural radiant skin, rose cream blush, soft brown eyeliner, glossy berry-tinted lips",
    outfitLook:
      plan.visualPreview?.outfitLook ??
      "Minimal elegant Korean-inspired fashion in sage green, cream, charcoal, and soft neutral tones"
  });
}

function createEditStages(plan: {
  faceShape: string;
  bodyShape: string;
  skinTone: string;
  styleGoal: string;
  haircutLook: string;
  makeupLook: string;
  outfitLook: string;
}): VisualEditStage[] {
  return [
    {
      id: "hair",
      title: "Hairstyle Version",
      prompt: `${identityLock}

ONLY MODIFY:
- hairstyle

Style goal: ${plan.styleGoal}
Face shape: ${plan.faceShape}
Skin tone: ${plan.skinTone}

ONLY change the hairstyle to:
${plan.haircutLook}

Keep:
- same facial structure
- same identity
- same lighting
- same pose
- same background

Photorealistic salon-quality hairstyle edit.
Natural hair texture.
Realistic hairline and shadows.

${renderQuality}`
    },
    {
      id: "makeup",
      title: "Makeup Version",
      prompt: `${identityLock}

ONLY MODIFY:
- makeup

Style goal: ${plan.styleGoal}
Face shape: ${plan.faceShape}
Skin tone: ${plan.skinTone}

Makeup:
${plan.makeupLook}

Keep:
- same facial structure
- same identity
- same lighting
- same pose
- same background

Photorealistic natural makeup edit.
Preserve natural skin texture and realistic pores.

${renderQuality}`
    },
    {
      id: "outfit",
      title: "Outfit Version",
      prompt: `${identityLock}

ONLY MODIFY:
- outfit
- accessories

Style goal: ${plan.styleGoal}
Body shape: ${plan.bodyShape}
Skin tone: ${plan.skinTone}

ONLY change the clothing into:
${plan.outfitLook}

Keep:
- same body
- same pose
- same face
- same proportions
- same camera angle

Use realistic fabric texture and natural clothing folds.
Photorealistic fashion photography quality.

${renderQuality}`
    },
    {
      id: "combined",
      title: "Final Combined Version",
      prompt: `${identityLock}

ONLY MODIFY:
- hairstyle
- makeup
- outfit
- accessories

Style goal:
${plan.styleGoal}

Face shape: ${plan.faceShape}
Body shape: ${plan.bodyShape}
Skin tone: ${plan.skinTone}

Hair recommendation:
${plan.haircutLook}

Makeup:
${plan.makeupLook}

Outfit:
${plan.outfitLook}

Use the separately edited hairstyle, makeup, and outfit versions as layered references.
Blend them into one cohesive photorealistic fashion editorial result.
Preserve the exact same person and face.

${renderQuality}`
    }
  ];
}
