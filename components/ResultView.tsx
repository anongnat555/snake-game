import type { GlowUpAnalysis } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import { SectionPanel } from "@/components/SectionPanel";
import { VisualTryOn } from "@/components/VisualTryOn";

type ResultViewProps = {
  plan: GlowUpAnalysis;
};

export function ResultView({ plan }: ResultViewProps) {
  return (
    <div className="space-y-4">
      <section className="rounded-lg bg-white p-5 shadow-soft ring-1 ring-petal/60">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-berry">
          Personalized styling report
        </p>
        <h1 className="mt-2 text-3xl font-black text-fig">{plan.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/66">
          A soft, natural beauty and fashion direction designed around your
          uploaded photos, proportions, and recommended palette.
        </p>
      </section>

      <GenerationFlow />
      <VisualTryOn plan={plan} />

      <div className="grid gap-4 sm:grid-cols-2">
        <SectionPanel
          eyebrow={`${Math.round(plan.faceShape.confidence * 100)}% match`}
          title="Face Shape Analysis"
        >
          <p className="font-black text-fig">{plan.faceShape.type}</p>
          <p className="mt-2">{plan.faceShape.notes}</p>
        </SectionPanel>

        <SectionPanel
          eyebrow={`${Math.round(plan.bodyShape.confidence * 100)}% match`}
          title="Body Shape Analysis"
        >
          <p className="font-black text-fig">{plan.bodyShape.type}</p>
          <p className="mt-2">{plan.bodyShape.notes}</p>
        </SectionPanel>
      </div>

      <SectionPanel title="Recommended Clothing Style">
        <ul className="space-y-2">
          {plan.clothingStyles.map((style) => (
            <li className="rounded-md bg-rosewater px-3 py-2" key={style}>
              {style}
            </li>
          ))}
        </ul>
      </SectionPanel>

      <SectionPanel title="Recommended Haircut">
        <ul className="space-y-2">
          {plan.haircutRecommendations.map((haircut) => (
            <li className="rounded-md bg-mist px-3 py-2" key={haircut}>
              {haircut}
            </li>
          ))}
        </ul>
      </SectionPanel>

      <SectionPanel title="Recommended Colors">
        <p className="font-black text-fig">{plan.colors.paletteName}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {plan.colors.bestColors.map((color) => (
            <span
              className="rounded-full bg-rosewater px-3 py-2 text-xs font-black text-fig ring-1 ring-petal"
              key={color}
            >
              {color}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-berry">
          Use sparingly
        </p>
        <p className="mt-2">{plan.colors.avoid.join(", ")}</p>
      </SectionPanel>

      <SectionPanel title="Product Recommendations">
        <div className="grid gap-3 sm:grid-cols-3">
          {plan.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </SectionPanel>
    </div>
  );
}

function GenerationFlow() {
  const steps = ["Analyze", "Recommend", "Hair", "Makeup", "Outfit"];

  return (
    <section className="grid grid-cols-5 gap-2 rounded-lg bg-white p-3 shadow-sm ring-1 ring-petal/60">
      {steps.map((step) => (
        <div className="min-w-0 rounded-md bg-mist px-2 py-3 text-center" key={step}>
          <span className="mx-auto block h-2 w-2 rounded-full bg-sage" />
          <p className="mt-2 truncate text-[0.68rem] font-black uppercase tracking-[0.08em] text-fig">
            {step}
          </p>
        </div>
      ))}
    </section>
  );
}
