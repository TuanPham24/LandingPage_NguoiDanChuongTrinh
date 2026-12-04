import Image from "next/image";
import { Award } from "lucide-react";
import { certificate } from "@/lib/content";
import { Container, Eyebrow, PhotoCaption } from "./ui";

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
          <span className="inline-flex w-fit items-center">
            <Image
              src="/images/brand/vtvcollege-light.png"
              alt="VTV College — Trường Cao đẳng Truyền hình"
              width={258}
              height={183}
              className="h-20 w-auto"
            />
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {certificate.photos.map((p, i) => (
            <figure
              key={p.src}
              data-reveal
              className={i === 0 ? "relative overflow-hidden rounded-card sm:col-span-2" : "relative overflow-hidden rounded-card"}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={1600}
                height={1067}
                sizes={i === 0 ? "(min-width: 1024px) 50vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                className="aspect-[3/2] h-full w-full object-cover"
              />
              {"caption" in p && <PhotoCaption>{p.caption}</PhotoCaption>}
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
