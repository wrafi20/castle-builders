import { PROCESS } from "@/lib/constants";
import { RevealContainer, SectionHeading } from "@/components/reveal";

export function Process() {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Our Remodeling Process"
          description="A straightforward path from idea to finished space — with clear communication every step of the way."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, index) => (
            <RevealContainer
              key={step.step}
              delay={index * 100}
              variant="pop"
              className="motion-card relative h-full rounded-2xl border border-border bg-white p-8 shadow-sm"
            >
              {index < PROCESS.length - 1 && (
                <div className="absolute top-10 left-full hidden h-0.5 w-full -translate-x-1/2 bg-border lg:block" />
              )}
              <span className="inline-block text-3xl font-bold text-brand-yellow">
                {step.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </RevealContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
