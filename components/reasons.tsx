import Image from "next/image";
import { reasons } from "@/lib/content";
import { ButtonLink, Container, PhotoCaption, SectionHeading } from "./ui";

/** S03 · Why this course — 4 numbered reasons on deep blue. */
export function Reasons() {
  return (
    <section id="vi-sao" aria-labelledby="reasons-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <SectionHeading id="reasons-title" tone="dark" eyebrow="Vì sao nên chọn khóa học?" title={reasons.title} />
          <div data-reveal className="grid grid-cols-2 gap-3">
            {reasons.photos.map((p) => (
              <figure key={p.src} className="relative overflow-hidden rounded-card ring-1 ring-white/10">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={1600}
                  height={1067}
                  sizes="(min-width: 1024px) 260px, 50vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
                <PhotoCaption>{p.caption}</PhotoCaption>
              </figure>
            ))}
          </div>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.items.map((r, i) => (
            <li
              key={r.title}
              data-reveal
              className="flex flex-col rounded-card bg-white/[0.06] p-6 ring-1 ring-white/10"
            >
              <span className="font-display text-4xl font-bold text-primary-on-dark">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-secondary-muted">{r.body}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href="#chuong-trinh" variant="white" arrow>
            {reasons.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
