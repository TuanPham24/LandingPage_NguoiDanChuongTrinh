import Image from "next/image";
import { instructors } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S04 · Lead instructor with photo, then a slanted photo row without names. */
export function Instructors() {
  const { lead, groups, gallery, positions } = instructors;
  return (
    <section id="giang-vien" aria-labelledby="instructors-title" className="overflow-hidden bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <figure data-reveal className="mx-auto w-full max-w-[340px] overflow-hidden rounded-panel bg-secondary-strong text-white">
            <div className="relative aspect-[4/5]">
              <Image src={lead.photo} alt={`Chân dung ${lead.name}`} fill sizes="340px" className="object-cover object-[50%_15%]" />
            </div>
            <figcaption className="border-t-4 border-primary px-6 py-5">
              <span className="block text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-primary-on-dark">{lead.label}</span>
              <span className="mt-1 block text-xl font-bold">{lead.name}</span>
            </figcaption>
          </figure>

          <div>
            <SectionHeading id="instructors-title" eyebrow="Đội ngũ giảng viên" title={instructors.title} />
            <div className="mt-8 grid gap-4">
              {groups.map((g) => (
                <div key={g.title} data-reveal className="rounded-card bg-surface-alt p-6">
                  <h3 className="text-lg font-bold leading-snug">{g.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{g.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </Container>

      {/* Full-width slanted carousel. The list is repeated 4× so the -50% loop has no gap on wide screens. */}
      <div data-reveal className="marquee mt-14 overflow-hidden">
        <ul className="marquee-track flex w-max">
          {[0, 1, 2, 3].flatMap((copy) =>
            gallery.map((src, i) => (
              <li
                key={`${copy}-${src}`}
                aria-hidden={copy > 0}
                className="relative mr-1 h-40 w-32 shrink-0 -skew-x-[10deg] overflow-hidden sm:h-48 sm:w-44 lg:h-60 lg:w-56"
              >
                {/* Counter-skew and widen the photo so people stay upright and the frame stays filled. */}
                <div className="absolute -inset-x-6 inset-y-0 skew-x-[10deg]">
                  <Image
                    src={src}
                    alt={copy === 0 ? "Người dẫn chương trình trong một chương trình truyền hình hoặc sự kiện" : ""}
                    fill
                    sizes="(min-width: 1024px) 480px, 360px"
                    style={{ objectPosition: positions[i] }}
                    className="object-cover"
                  />
                </div>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
