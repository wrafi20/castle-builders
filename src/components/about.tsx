import { WHY_US, COMPANY } from "@/lib/constants";
import { RevealContainer } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <RevealContainer variant="left" className="motion-card rounded-2xl border border-border bg-background p-8 shadow-sm">
            <p className="text-sm font-semibold tracking-widest text-brand-yellow uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-charcoal md:text-4xl">
              Built on Trust, Driven by Quality
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {COMPANY.name} has been helping homeowners in {COMPANY.location}{" "}
              and the surrounding area create spaces they&apos;re proud of. We
              believe great remodeling starts with listening — understanding
              your needs, your style, and your budget — then delivering results
              that exceed expectations.
            </p>
            <a
              href={COMPANY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-charcoal transition-transform duration-300 hover:translate-x-1"
            >
              Follow us on Facebook
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </RevealContainer>

          <div className="grid gap-6 sm:grid-cols-2">
            {WHY_US.map((item, index) => (
              <RevealContainer
                key={item.title}
                delay={index * 90}
                variant={index % 2 === 0 ? "right" : "pop"}
                className="motion-card h-full rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-3 h-1 w-8 rounded-full bg-brand-yellow" />
                <h3 className="font-bold text-brand-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </RevealContainer>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
