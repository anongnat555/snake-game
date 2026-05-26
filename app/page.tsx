import Image from "next/image";
import { PrimaryLink } from "@/components/PrimaryLink";

const steps = [
  "Upload one face photo and one full-body photo.",
  "Get a beauty and fashion profile with realistic styling previews.",
  "Save favorite plans and connect Supabase later for real accounts."
];

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-5xl content-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-berry">
            Beauty, style, and outfit direction
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-fig sm:text-5xl">
            GlowUp Assistant
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink/72">
            Upload your face and full-body photos to receive a personalized beauty
            and fashion analysis with face shape notes, body shape styling, color
            direction, haircut ideas, refined styling previews, and shoppable
            recommendations.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href="/upload">Start my analysis</PrimaryLink>
            <PrimaryLink href="/saved" variant="secondary">
              View saved plans
            </PrimaryLink>
          </div>
          <div className="mt-8 grid gap-3">
            {steps.map((step, index) => (
              <div
                className="flex items-center gap-3 rounded-lg bg-white/86 p-3 shadow-sm ring-1 ring-petal/60"
                key={step}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-sm font-black text-fig">
                  {index + 1}
                </span>
                <p className="text-sm font-bold leading-5 text-ink/72">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-lg bg-white p-3 shadow-soft ring-1 ring-petal/70">
          <Image
            alt="A beauty and fashion style board preview"
            className="h-auto w-full rounded-md"
            height={720}
            priority
            src="/glowup-style-board.svg"
            width={900}
          />
        </div>
      </section>
    </main>
  );
}
