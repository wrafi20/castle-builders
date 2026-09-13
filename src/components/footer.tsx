import Image from "next/image";
import { COMPANY } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-dark py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-dark.png"
              alt={COMPANY.name}
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
            <div>
              <p className="text-sm font-bold tracking-wide text-white uppercase">
                {COMPANY.shortName}
              </p>
              <p className="text-xs tracking-widest text-gray-500 uppercase">
                {COMPANY.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm text-gray-400 md:items-end">
            <p>{COMPANY.location}</p>
            <a href={COMPANY.phoneHref} className="transition-colors hover:text-brand-yellow">
              {COMPANY.phone}
            </a>
            <a href={COMPANY.emailHref} className="transition-colors hover:text-brand-yellow">
              {COMPANY.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-gray-500">
          <p>
            &copy; {year} {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
