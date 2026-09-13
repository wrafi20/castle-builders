"use client";

import type { ReactNode, RefObject } from "react";
import { COMPANY } from "@/lib/constants";
import { RevealContainer, SectionHeading, useRevealContainer } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="bg-brand-dark py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Ready to Start Your Project?"
          description="The best way to reach us is through Facebook Messenger. Send us a message with your project details and we'll get back to you promptly."
          dark
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <ContactCard
            icon={<MessengerIcon />}
            title="Facebook Messenger"
            description="Our preferred way to connect"
            href={COMPANY.facebookMessengerUrl}
            linkText="Send a Message"
            primary
            delay={0}
          />
          <ContactCard
            icon={<FacebookIcon />}
            title="Facebook Page"
            description="Follow us for project updates"
            href={COMPANY.facebookUrl}
            linkText="Visit Our Page"
            delay={90}
          />
          <ContactCard
            icon={<PhoneIcon />}
            title="Phone"
            description="Call us directly"
            href={COMPANY.phoneHref}
            linkText={COMPANY.phone}
            delay={180}
          />
          <ContactCard
            icon={<EmailIcon />}
            title="Email"
            description="Send us an email anytime"
            href={COMPANY.emailHref}
            linkText={COMPANY.email}
            delay={270}
          />
        </div>

        <RevealContainer delay={360} variant="expand" className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Proudly serving {COMPANY.location} and surrounding communities
          </p>
        </RevealContainer>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  description,
  href,
  linkText,
  primary = false,
  delay = 0,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  linkText: string;
  primary?: boolean;
  delay?: number;
}) {
  const reveal = useRevealContainer({ delay, variant: "pop" });

  return (
    <a
      ref={reveal.ref as RefObject<HTMLAnchorElement | null>}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`${reveal.className} motion-card-dark group flex h-full flex-col rounded-2xl border p-8 ${
        primary
          ? "border-brand-yellow/30 bg-brand-yellow/5"
          : "border-white/10 bg-white/5"
      }`}
      style={reveal.style}
    >
      <div
        className={`motion-card-icon mb-4 rounded-xl p-3 ${
          primary ? "bg-brand-yellow text-brand-dark" : "bg-white/10 text-brand-yellow"
        }`}
      >
        {icon}
      </div>
      <h3 className="font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-gray-400">{description}</p>
      <p className={`mt-4 text-sm font-semibold ${primary ? "text-brand-yellow" : "text-gray-300"}`}>
        {linkText}
      </p>
    </a>
  );
}

function MessengerIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.906 1.446 5.502 3.707 7.187V22l3.405-1.87c.909.252 1.874.389 2.888.389 5.523 0 10-4.145 10-9.243S17.523 2 12 2zm1.09 12.413l-2.546-2.715-4.977 2.715 5.477-5.815 2.611 2.715 4.912-2.715-5.477 5.815z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}
