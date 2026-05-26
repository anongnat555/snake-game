"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PhotoPicker } from "@/components/PhotoPicker";
import { createGlowUpAnalysis } from "@/lib/analysis";
import { saveCurrentPlan } from "@/lib/storage";

type SelectedPhoto = {
  file: File;
  previewUrl: string;
};

const generationSteps = [
  "Uploading image...",
  "Analyzing face, body, and style...",
  "Generating recommendations...",
  "Generating hairstyle...",
  "Generating makeup...",
  "Generating outfit..."
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function UploadPage() {
  const router = useRouter();
  const [facePhoto, setFacePhoto] = useState<SelectedPhoto | null>(null);
  const [bodyPhoto, setBodyPhoto] = useState<SelectedPhoto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => Boolean(facePhoto && bodyPhoto && !isLoading), [bodyPhoto, facePhoto, isLoading]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!facePhoto || !bodyPhoto) {
      setError("Please add both photos before creating your plan.");
      return;
    }

    setIsLoading(true);
    setActiveStep(0);
    try {
      await delay(250);
      setActiveStep(1);

      const planPromise = createGlowUpAnalysis({
        facePhotoName: facePhoto.file.name,
        bodyPhotoName: bodyPhoto.file.name,
        facePreviewUrl: facePhoto.previewUrl,
        bodyPreviewUrl: bodyPhoto.previewUrl
      });

      await delay(450);
      setActiveStep(2);
      await delay(450);
      setActiveStep(3);
      await delay(450);
      setActiveStep(4);
      await delay(450);
      setActiveStep(5);

      const plan = await planPromise;
      saveCurrentPlan(plan);
      router.push("/result");
    } catch {
      setError("Something went wrong while creating your plan. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-berry">
          Photo upload
        </p>
        <h1 className="mt-2 text-3xl font-black text-fig">Create your glow plan</h1>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          Use clear, well-lit photos. Your images stay in this browser in preview
          mode, with Supabase storage prepared for a production connection.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <PhotoPicker
          helper="A front-facing portrait works best for face shape and haircut guidance."
          id="face-photo"
          label="Face photo"
          onChange={(file, previewUrl) => setFacePhoto({ file, previewUrl })}
          previewUrl={facePhoto?.previewUrl}
        />
        <PhotoPicker
          helper="A full-length outfit photo helps the assistant estimate styling proportions."
          id="body-photo"
          label="Full-body photo"
          onChange={(file, previewUrl) => setBodyPhoto({ file, previewUrl })}
          previewUrl={bodyPhoto?.previewUrl}
        />

        {error ? (
          <p className="rounded-lg bg-white px-4 py-3 text-sm font-bold text-berry ring-1 ring-petal">
            {error}
          </p>
        ) : null}

        <button
          className="focus-ring flex min-h-14 w-full items-center justify-center rounded-full bg-fig px-5 text-sm font-black text-white shadow-soft transition hover:bg-berry disabled:cursor-not-allowed disabled:bg-ink/35"
          disabled={!canSubmit}
          type="submit"
        >
          {isLoading ? "Analyzing your glow plan..." : "Generate my analysis"}
        </button>
      </form>

      {isLoading ? (
        <div className="mt-5 rounded-lg bg-white p-5 shadow-soft ring-1 ring-petal/70">
          <div className="h-2 overflow-hidden rounded-full bg-rosewater">
            <div
              className="h-full rounded-full bg-sage transition-all duration-300"
              style={{ width: `${((activeStep + 1) / generationSteps.length) * 100}%` }}
            />
          </div>
          <div className="mt-4 grid gap-2">
            {generationSteps.map((step, index) => (
              <div
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-bold ${
                  index === activeStep
                    ? "bg-mist text-fig"
                    : index < activeStep
                      ? "text-sage"
                      : "text-ink/40"
                }`}
                key={step}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    index <= activeStep ? "bg-sage" : "bg-petal"
                  }`}
                />
                {step}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}
