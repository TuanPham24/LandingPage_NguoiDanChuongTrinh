import Image from "next/image";
import { Award } from "lucide-react";
import { certificate } from "@/lib/content";
import { Container, Eyebrow } from "./ui";

/** S09 · Certificate issued by Trường Cao đẳng Truyền hình (VTV College). */
export function Certificate() {
  return (
    <section id="chung-chi" aria-labelledby="certificate-title" className="bg-surface-alt py-16 lg:py-20">
      <Container>
        <div
          data-reveal
          className="relative isolate grid items-center gap-8 overflow-hidden rounded-panel bg-secondary-strong p-7 text-white sm:p-10 md:grid-cols-[auto_1fr_auto] md:gap-10"
        >
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-primary/25 blur-[90px]" />
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-primary/15 ring-1 ring-primary-on-dark/50">
            <Award aria-hidden className="size-8 text-primary-on-dark" />
          </span>
          <div>
            <Eyebrow tone="dark">Chứng chỉ</Eyebrow>
            <h2 id="certificate-title" className="mt-3 text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] font-bold">
              {certificate.title}
            </h2>
            <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-secondary-muted">{certificate.body}</p>
          </div>
          <span className="inline-flex w-fit items-center rounded-card bg-white px-5 py-3">
            <Image
              src="/images/brand/vtvcollege-logo.png"
              alt="VTV College — Trường Cao đẳng Truyền hình"
              width={219}
              height={156}
              className="h-16 w-auto"
            />
          </span>
        </div>
      </Container>
    </section>
  );
}
