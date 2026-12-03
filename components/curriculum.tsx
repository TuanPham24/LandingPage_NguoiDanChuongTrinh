import { Mic, PenLine, Video } from "lucide-react";
import { curriculum } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

const moduleIcons = [Mic, PenLine, Video];

/** S05 · Curriculum — three parts. */
export function Curriculum() {
  return (
    <section id="chuong-trinh" aria-labelledby="curriculum-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="curriculum-title" eyebrow="Chương trình đào tạo" title={curriculum.title} lead={curriculum.method} />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {curriculum.modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <article key={m.title} data-reveal className="flex flex-col rounded-panel border border-line bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span className="font-display text-2xl font-bold uppercase text-primary-strong">Phần {i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug">{m.title}</h3>
                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.9375rem] leading-snug">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-strong" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href="#the-loai" arrow>
            {curriculum.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
