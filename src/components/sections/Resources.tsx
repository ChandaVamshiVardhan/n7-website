import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RESOURCES } from "@/lib/data";

export function Resources() {
  return (
    <section id="resources" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
            Get yourself up to speed on all the things happening in fintech.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Link
                href={r.href}
                className="group block overflow-hidden rounded-2xl border border-white/8 bg-card-gradient p-6 transition-all duration-300 hover:border-brand-400/30 hover:bg-white/[0.04]"
              >
                <div className="flex h-14 items-center gap-2 text-brand-300">
                  <div className="text-2xl">✦</div>
                  <div className="text-2xl">✦</div>
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
                  {r.title}
                </h3>
                <div className="mt-6 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-300">
                  Read more
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
