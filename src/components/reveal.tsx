"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

export type ContainerVariant = "rise" | "left" | "right" | "pop" | "expand";

type RevealOptions = {
  delay?: number;
  immediate?: boolean;
  variant?: ContainerVariant;
};

type RevealProps = RevealOptions & {
  children: ReactNode;
  className?: string;
};

function useRevealTrigger(immediate: boolean) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setVisible(true);
      return;
    }

    if (immediate) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return { ref, visible };
}

export function useRevealContainer({
  delay = 0,
  immediate = false,
  variant = "rise",
}: RevealOptions = {}) {
  const { ref, visible } = useRevealTrigger(immediate);

  return {
    ref,
    className: `reveal-container reveal-container-${variant} ${
      visible ? "reveal-container-visible" : ""
    }`,
    style: { transitionDelay: `${delay}ms` } satisfies CSSProperties,
  };
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: RevealProps) {
  const { ref, visible } = useRevealTrigger(immediate);

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function RevealContainer({
  children,
  className = "",
  delay = 0,
  immediate = false,
  variant = "rise",
}: RevealProps) {
  const container = useRevealContainer({ delay, immediate, variant });

  return (
    <div
      ref={container.ref as RefObject<HTMLDivElement | null>}
      className={`${container.className} ${className}`}
      style={container.style}
    >
      {children}
    </div>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  dark = false,
}: SectionHeadingProps) {
  return (
    <RevealContainer
      variant="expand"
      className={`section-heading-container mx-auto max-w-2xl text-center ${className}`}
    >
      <p className="text-sm font-semibold tracking-widest text-brand-yellow uppercase">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-brand-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg ${dark ? "text-gray-400" : "text-muted"}`}>
          {description}
        </p>
      )}
    </RevealContainer>
  );
}