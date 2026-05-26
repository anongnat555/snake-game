"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ResultView } from "@/components/ResultView";
import { deletePlan, getSavedPlans, saveCurrentPlan } from "@/lib/storage";
import type { GlowUpAnalysis } from "@/lib/types";

export default function SavedPlansPage() {
  const [plans, setPlans] = useState<GlowUpAnalysis[]>([]);
  const [activePlan, setActivePlan] = useState<GlowUpAnalysis | null>(null);

  useEffect(() => {
    const storedPlans = getSavedPlans();
    setPlans(storedPlans);
    setActivePlan(storedPlans[0] ?? null);
  }, []);

  function handleDelete(planId: string) {
    deletePlan(planId);
    const nextPlans = plans.filter((plan) => plan.id !== planId);
    setPlans(nextPlans);
    setActivePlan((current) => (current?.id === planId ? nextPlans[0] ?? null : current));
  }

  function handleOpen(plan: GlowUpAnalysis) {
    saveCurrentPlan(plan);
    setActivePlan(plan);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-berry">
          Saved plans
        </p>
        <h1 className="mt-2 text-3xl font-black text-fig">Your glow library</h1>
      </div>

      {plans.length === 0 ? (
        <section className="rounded-lg bg-white p-6 text-center shadow-soft ring-1 ring-petal/70">
          <h2 className="text-2xl font-black text-fig">Nothing saved yet</h2>
          <p className="mt-3 text-sm leading-6 text-ink/70">
            Generate an analysis, save it, and it will appear here for quick review.
          </p>
          <Link
            className="focus-ring mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-fig px-5 text-sm font-black text-white"
            href="/upload"
          >
            Create a plan
          </Link>
        </section>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-3">
            {plans.map((plan) => (
              <article
                className={`rounded-lg border bg-white p-4 shadow-sm ${
                  activePlan?.id === plan.id ? "border-berry" : "border-petal/70"
                }`}
                key={plan.id}
              >
                <h2 className="text-base font-black text-fig">{plan.title}</h2>
                <p className="mt-1 text-xs font-bold text-ink/55">
                  {new Date(plan.createdAt).toLocaleDateString()}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    className="focus-ring min-h-10 rounded-full bg-mist px-3 text-xs font-black text-fig"
                    onClick={() => handleOpen(plan)}
                    type="button"
                  >
                    Open
                  </button>
                  <button
                    className="focus-ring min-h-10 rounded-full bg-rosewater px-3 text-xs font-black text-berry"
                    onClick={() => handleDelete(plan.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </aside>

          <div>{activePlan ? <ResultView plan={activePlan} /> : null}</div>
        </div>
      )}
    </main>
  );
}
