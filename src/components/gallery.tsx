import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/gallery";
import { RevealContainer, SectionHeading } from "@/components/reveal";

export function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Project Gallery"
          description="A glimpse of the quality and craftsmanship we bring to every project. Visit our Facebook page for more photos and updates."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <RevealContainer
              key={item.src}
              delay={index * 70}
              variant={index % 3 === 1 ? "left" : index % 3 === 2 ? "right" : "rise"}
              className="gallery-tile group relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="gallery-tile-inner object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="translate-y-1 text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                  {item.label}
                </p>
              </div>
            </RevealContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
