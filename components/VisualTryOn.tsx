"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import type { GlowUpAnalysis } from "@/lib/types";

type PreviewMode = "hairstyle" | "makeup" | "outfit";

type VisualTryOnProps = {
  plan: GlowUpAnalysis;
};

const modes: Array<{ id: PreviewMode; label: string; description: string }> = [
  {
    id: "hairstyle",
    label: "Hair",
    description: "Shoulder-length layers and airy curtain bangs"
  },
  {
    id: "makeup",
    label: "Makeup",
    description: "Radiant skin, rose blush, soft liner, glossy berry lip"
  },
  {
    id: "outfit",
    label: "Outfit",
    description: "Minimal Korean-inspired sage, cream, and charcoal styling"
  }
];

export function VisualTryOn({ plan }: VisualTryOnProps) {
  const [mode, setMode] = useState<PreviewMode>("hairstyle");
  const preview = useMemo(
    () =>
      plan.visualPreview ?? {
        styleGoal: "Soft feminine Korean-inspired glow-up",
        skinTone: "Preserve natural skin tone",
        makeupLook: "Natural radiant skin, rose cream blush, soft brown eyeliner, glossy berry-tinted lips",
        haircutLook: "Soft layered shoulder-length haircut with airy curtain bangs",
        outfitLook: "Minimal Korean-inspired outfit in sage, cream, charcoal, and soft neutrals",
        combinedPrompt: "",
        editStages: []
      },
    [plan.visualPreview]
  );
  const activeMode = modes.find((item) => item.id === mode) ?? modes[0];

  return (
    <section className="overflow-hidden rounded-lg border border-white bg-white shadow-soft">
      <div className="border-b border-petal/60 bg-white px-5 py-5">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-berry">
          Studio preview
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-black text-fig">Before and refined look</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-ink/62">
              A subtle, identity-preserving styling preview that changes one layer at
              a time for a more believable result.
            </p>
          </div>
          <p className="rounded-full bg-mist px-4 py-2 text-xs font-black text-sage ring-1 ring-sage/20">
            Editorial preview
          </p>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-3 bg-rosewater/45 p-4 sm:grid-cols-2 sm:p-5">
          <EditorialFrame
            imageUrl={mode === "outfit" ? plan.photos.bodyPreviewUrl : plan.photos.facePreviewUrl}
            label="Before"
          />
          <EditorialFrame
            imageUrl={mode === "outfit" ? plan.photos.bodyPreviewUrl : plan.photos.facePreviewUrl}
            label="Styled preview"
          >
            <GeneratedLayer mode={mode} />
          </EditorialFrame>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid grid-cols-3 gap-2 rounded-full bg-rosewater p-1 text-xs font-black text-fig ring-1 ring-petal/70">
            {modes.map((item) => (
              <button
                className={`focus-ring min-h-10 rounded-full px-2 transition ${
                  mode === item.id ? "bg-white shadow-sm" : "hover:bg-white/60"
                }`}
                key={item.id}
                onClick={() => setMode(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-mist p-4 ring-1 ring-sage/20">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-sage">
              Active edit
            </p>
            <h3 className="mt-2 text-xl font-black text-fig">{activeMode.label}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/68">{activeMode.description}</p>
          </div>

          <div className="grid gap-3">
            <LookNote label="Hair" value={preview.haircutLook} active={mode === "hairstyle"} />
            <LookNote label="Makeup" value={preview.makeupLook} active={mode === "makeup"} />
            <LookNote label="Outfit" value={preview.outfitLook} active={mode === "outfit"} />
          </div>

          <div className="rounded-lg border border-petal/60 bg-white p-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-berry">
              Preservation guardrails
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Same face", "Same pose", "Same proportions", "Natural texture"].map((item) => (
                <span
                  className="rounded-full bg-rosewater px-3 py-2 text-xs font-black text-fig"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EditorialFrame({
  imageUrl,
  label,
  children
}: {
  imageUrl?: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-petal/60">
      <div className="relative aspect-[3/4] bg-rosewater">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="h-full w-full object-cover" src={imageUrl} />
        ) : (
          <div className="grid h-full place-items-center px-8 text-center text-sm font-bold text-fig/55">
            Upload photos to see your preview.
          </div>
        )}
        {children}
      </div>
      <figcaption className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-black text-fig">{label}</span>
        <span className="h-2 w-2 rounded-full bg-sage" />
      </figcaption>
    </figure>
  );
}

function GeneratedLayer({ mode }: { mode: PreviewMode }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {mode === "hairstyle" ? <HairLayer /> : null}
      {mode === "makeup" ? <MakeupLayer /> : null}
      {mode === "outfit" ? <OutfitLayer /> : null}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.18),transparent_24%)]" />
    </div>
  );
}

function LookNote({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div
      className={`rounded-lg p-4 ring-1 transition ${
        active ? "bg-rosewater ring-petal" : "bg-white ring-petal/60"
      }`}
    >
      <p className="text-xs font-black uppercase tracking-[0.16em] text-berry">{label}</p>
      <p className="mt-1 text-sm font-bold leading-6 text-ink/70">{value}</p>
    </div>
  );
}

function MakeupLayer() {
  return (
    <>
      <div className="absolute left-[29%] top-[47%] h-[7%] w-[16%] rounded-full bg-berry/16 blur-md" />
      <div className="absolute right-[29%] top-[47%] h-[7%] w-[16%] rounded-full bg-berry/16 blur-md" />
      <div className="absolute left-[40%] top-[61%] h-[3%] w-[20%] rounded-full bg-berry/38 blur-[1px]" />
      <div className="absolute left-[32%] top-[38%] h-[1.2%] w-[15%] rotate-[-7deg] rounded-full bg-fig/25 blur-[1px]" />
      <div className="absolute right-[32%] top-[38%] h-[1.2%] w-[15%] rotate-[7deg] rounded-full bg-fig/25 blur-[1px]" />
    </>
  );
}

function HairLayer() {
  return (
    <>
      <div className="absolute left-[18%] top-[24%] h-[28%] w-[64%] rounded-t-[48%] bg-gradient-to-b from-fig/42 to-fig/12 blur-[1px] [clip-path:ellipse(48%_46%_at_50%_38%)]" />
      <div className="absolute left-[25%] top-[31%] h-[28%] w-[12%] rotate-[9deg] rounded-full bg-fig/28 blur-sm" />
      <div className="absolute right-[25%] top-[31%] h-[28%] w-[12%] rotate-[-9deg] rounded-full bg-fig/28 blur-sm" />
      <div className="absolute left-[38%] top-[27%] h-[18%] w-[10%] rotate-[14deg] rounded-full bg-fig/22 blur-sm" />
      <div className="absolute right-[38%] top-[27%] h-[18%] w-[10%] rotate-[-14deg] rounded-full bg-fig/22 blur-sm" />
    </>
  );
}

function OutfitLayer() {
  return (
    <>
      <div className="absolute left-[32%] top-[25%] h-[34%] w-[42%] rounded-t-[24%] bg-sage/52 shadow-[0_18px_35px_rgba(36,27,36,0.12)]" />
      <div className="absolute left-[40%] top-[27%] h-[28%] w-[26%] rounded-b-[36%] bg-white/62 [clip-path:polygon(0_0,100%_0,78%_100%,22%_100%)]" />
      <div className="absolute left-[39%] top-[52%] h-[3%] w-[28%] rounded-full bg-berry/48" />
      <div className="absolute left-[38%] top-[57%] h-[27%] w-[30%] rounded-b-[22%] bg-fig/48 [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)]" />
      <div className="absolute left-[25%] top-[31%] h-[24%] w-[12%] rotate-[14deg] rounded-full bg-sage/32" />
      <div className="absolute right-[25%] top-[31%] h-[24%] w-[12%] rotate-[-14deg] rounded-full bg-sage/32" />
      <div className="absolute left-[47%] top-[17%] h-[5%] w-[12%] rounded-full bg-white/70 shadow-sm" />
    </>
  );
}
