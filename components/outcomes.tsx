import { Briefcase, Mic, ShieldCheck } from "lucide-react";
import { outcomes } from "@/lib/content";
import Image from "next/image";
import { Container, PhotoCaption, SectionHeading } from "./ui";

const icons = [Mic, ShieldCheck, Briefcase];

/** S08 · Outcomes. */
export function Outcomes() {
  return (
    <section id="ket-qua" aria-labelledby="outcomes-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="outcomes-title" eyebrow="Kết quả sau khóa học" title={outcomes.title} />
        <div className="mt-12 grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:grid-cols-[minmax(0,1fr)_360px]">
        <ul className="grid gap-5">
          {outcomes.items.map((o, i) => {
            const Icon = icons[i];
            return (
              <li key={o.title} data-reveal className="flex gap-5 rounded-panel border border-line bg-surface-alt p-6 sm:p-7">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-strong text-white">
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug">{o.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{o.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <figure data-reveal className="relative overflow-hidden rounded-panel md:sticky md:top-[calc(var(--top-h)+2rem)]">
          <Image
            src={outcomes.photo.src}
            alt={outcomes.photo.alt}
            width={outcomes.photo.w}
            height={outcomes.photo.h}
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"
            className="aspect-[4/5] h-auto w-full object-cover object-[50%_40%]"
          />
          <PhotoCaption>{outcomes.photo.caption}</PhotoCaption>
        </figure>
        </div>
      </Container>
    </section>
  );
}
