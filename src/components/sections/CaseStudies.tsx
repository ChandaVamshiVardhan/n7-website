import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CASE_STUDIES } from "@/lib/data";

export function CaseStudies() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
            Our Case Studies
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <Link
                href={c.href}
                className="group flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-white/8 bg-card-gradient p-7 transition-all duration-300 hover:border-brand-400/30 hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-8"
              >
                <div className="flex h-32 w-32 flex-none items-center justify-center rounded-2xl bg-brand-500/10 text-brand-300 sm:h-36 sm:w-36">
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-3xl">✦</span>
                    <span className="text-3xl">✦</span>
                    <span className="text-3xl">✦</span>
                    <span className="text-3xl">✦</span>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                    {c.eyebrow}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/60">{c.description}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-300">
                    See all stories
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
