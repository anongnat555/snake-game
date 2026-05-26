import type { GlowUpAnalysis } from "@/lib/types";

const CURRENT_PLAN_KEY = "glowup.currentPlan";
const SAVED_PLANS_KEY = "glowup.savedPlans";

export function saveCurrentPlan(plan: GlowUpAnalysis) {
  window.localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify(plan));
}

export function getCurrentPlan(): GlowUpAnalysis | null {
  return readPlan(CURRENT_PLAN_KEY);
}

export function getSavedPlans(): GlowUpAnalysis[] {
  const raw = window.localStorage.getItem(SAVED_PLANS_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as GlowUpAnalysis[];
  } catch {
    return [];
  }
}

export function savePlan(plan: GlowUpAnalysis) {
  const plans = getSavedPlans();
  const withoutDuplicate = plans.filter((item) => item.id !== plan.id);
  window.localStorage.setItem(SAVED_PLANS_KEY, JSON.stringify([plan, ...withoutDuplicate]));
}

export function deletePlan(planId: string) {
  const nextPlans = getSavedPlans().filter((plan) => plan.id !== planId);
  window.localStorage.setItem(SAVED_PLANS_KEY, JSON.stringify(nextPlans));
}

function readPlan(key: string): GlowUpAnalysis | null {
  const raw = window.localStorage.getItem(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as GlowUpAnalysis;
  } catch {
    return null;
  }
}
