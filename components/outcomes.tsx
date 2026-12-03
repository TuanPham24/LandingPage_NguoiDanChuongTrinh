import { Briefcase, Mic, ShieldCheck } from "lucide-react";
import { outcomes } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Mic, ShieldCheck, Briefcase];

/** S08 · Outcomes. */
export function Outcomes() {
  return (
    <section id="ket-qua" aria-labelledby="outcomes-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="outcomes-title" eyebrow="Kết quả sau khóa học" title={outcomes.title} />
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {outcomes.items.map((o, i) => {
            const Icon = icons[i];
            return (
              <li key={o.title} data-reveal className="rounded-panel border border-line bg-surface-alt p-7">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-strong text-white">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold leading-snug">{o.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{o.body}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
