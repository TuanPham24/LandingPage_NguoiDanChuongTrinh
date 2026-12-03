import Image from "next/image";
import { genres } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S06 · Four hosting genres. */
export function Genres() {
  return (
    <section id="the-loai" aria-labelledby="genres-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="genres-title" eyebrow="Bốn thể loại dẫn" title={genres.title} />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2">
          {genres.items.map((g, i) => (
            <li key={g.title} data-reveal className="flex flex-col overflow-hidden rounded-panel border border-line bg-surface-alt">
              <div className="relative aspect-[16/9]">
                <Image src={g.image} alt={g.alt} fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover" />
              </div>
              <div className="flex-1 p-6 sm:p-7">
                <p className="font-display text-3xl font-bold text-primary-strong">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-bold">{g.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{g.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
