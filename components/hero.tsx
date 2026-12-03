import Image from "next/image";
import { BookOpen, Mic, Video } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, hero } from "@/lib/content";
import { ButtonLink, Container, Eyebrow } from "./ui";

const highlightIcons = [Video, BookOpen, Mic];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-primary/25 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-primary-deep/30 blur-[120px]" />

      <Container className="pb-16 pt-[calc(var(--top-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--top-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <h1 id="hero-title" className="mt-5 text-[clamp(2rem,1.3rem+2.6vw,3.25rem)] font-extrabold leading-[1.25]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted">{hero.sub}</p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {hero.highlights.map((h, i) => {
                const Icon = highlightIcons[i];
                return (
                  <li
                    key={h}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-2 text-[0.875rem] font-semibold ring-1 ring-white/15"
                  >
                    <Icon aria-hidden className="size-4 text-primary-on-dark" />
                    {h}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#chuong-trinh" variant="ghost-dark">
                {hero.secondaryCta}
              </ButtonLink>
            </div>

          </div>

          {/* Key visual — the course poster */}
          <figure className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="block h-auto w-full rounded-card ring-1 ring-white/20"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
