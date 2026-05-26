"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ResultView } from "@/components/ResultView";
import type { GlowUpAnalysis } from "@/lib/types";
import { getCurrentPlan, savePlan } from "@/lib/storage";

export default function ResultPage() {
  const [plan, setPlan] = useState<GlowUpAnalysis | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setPlan(getCurrentPlan());
    setHasLoaded(true);
  }, []);

  function handleSave() {
    if (!plan) {
      return;
    }

    savePlan(plan);
    setIsSaved(true);
  }

  if (!hasLoaded) {
    return (
      <main className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-xl place-items-center px-4 py-8">
        <p className="rounded-full bg-white px-5 py-3 text-sm font-black text-fig shadow-sm ring-1 ring-petal">
          Loading your glow plan...
        </p>
      </main>
    );
  }

  if (!plan) {
    return (
      <main className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-xl place-items-center px-4 py-8">
        <section className="rounded-lg bg-white p-6 text-center shadow-soft ring-1 ring-petal/70">
          <h1 className="text-2xl font-black text-fig">No plan yet</h1>
          <p className="mt-3 text-sm leading-6 text-ink/70">
            Upload your photos first to generate a personalized analysis.
          </p>
          <Link
            className="focus-ring mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-fig px-5 text-sm font-black text-white"
            href="/upload"
          >
            Upload photos
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-berry">
            Analysis result
          </p>
          <p className="mt-1 text-sm text-ink/65">
            Created {new Date(plan.createdAt).toLocaleDateString()}
          </p>
        </div>
        <button
          className="focus-ring min-h-12 rounded-full bg-white px-5 text-sm font-black text-fig shadow-sm ring-1 ring-petal transition hover:bg-mist"
          onClick={handleSave}
          type="button"
        >
          {isSaved ? "Saved" : "Save plan"}
        </button>
      </div>
      <ResultView plan={plan} />
    </main>
  );
}
