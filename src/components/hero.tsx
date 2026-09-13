import Image from "next/image";
import { COMPANY } from "@/lib/constants";
import { Reveal, RevealContainer } from "@/components/reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/gallery/open-concept-stairs.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0.97)_0%,rgba(255,255,255,0.92)_40%,rgba(255,255,255,0.8)_70%,rgba(255,255,255,0.68)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.7)_0%,transparent_32%)]" />
      </div>
      <div
        className="animate-float-soft pointer-events-none absolute top-0 right-0 h-[480px] w-[480px] rounded-full bg-brand-yellow/[0.07]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="max-w-xl">
            <Reveal immediate delay={0}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium tracking-wide text-muted uppercase shadow-sm">
                <span className="animate-pulse-gentle h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                {COMPANY.location}
              </div>
            </Reveal>

            <Reveal immediate delay={80}>
              <h1 className="text-[2rem] leading-[1.12] font-bold tracking-tight text-brand-charcoal sm:text-5xl lg:text-[3.25rem]">
                Custom Home Remodeling,{" "}
                <span className="text-brand-yellow [text-shadow:0_1px_0_rgba(45,45,45,0.16)]">
                  Built to Last
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={160}>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                From kitchen updates to full-home transformations, we deliver
                quality craftsmanship with clear communication and honest service
                throughout Middle Georgia.
              </p>
            </Reveal>

            <Reveal immediate delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={COMPANY.facebookMessengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-subtle inline-flex items-center justify-center gap-2.5 rounded-lg bg-brand-yellow px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-sm hover:bg-brand-yellow-hover"
                >
                  <FacebookIcon className="h-4 w-4" />
                  Message on Facebook
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="btn-subtle inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-charcoal shadow-sm hover:border-brand-charcoal/30"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-8">
              <Stat label="Service Area" value="Middle GA" delay={320} />
              <Stat label="Specialty" value="Custom Remodels" delay={400} />
            </div>
          </div>

          <RevealContainer
            immediate
            delay={200}
            variant="pop"
            className="hidden justify-center lg:flex"
          >
            <div className="relative w-full max-w-md">
              <div
                className="absolute inset-0 rounded-2xl bg-brand-yellow/10"
                aria-hidden="true"
              />
              <div className="motion-card relative m-3 rounded-2xl border border-border bg-white p-10 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.18)]">
                <Image
                  src="/logo-header.png"
                  alt={COMPANY.name}
                  width={360}
                  height={360}
                  className="mx-auto w-full max-w-[280px] object-contain"
                  priority
                />
              </div>
            </div>
          </RevealContainer>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  delay,
  className = "",
}: {
  label: string;
  value: string;
  delay: number;
  className?: string;
}) {
  return (
    <RevealContainer
      immediate
      delay={delay}
      variant="pop"
      className={`stat-box rounded-xl border border-border bg-white p-4 shadow-sm ${className}`}
    >
      <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 text-sm font-semibold text-brand-charcoal">{value}</p>
    </RevealContainer>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
