import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURES } from "@/lib/data";

export function Features() {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
            Run a more efficient, flexible, and digitally connected core banking system.
          </h2>
        </Reveal>

        <div className="mt-14">
          <div className="text-xs uppercase tracking-[0.18em] text-white/45">What you will get</div>

          <div className="mt-6 grid gap-x-12 gap-y-5 sm:grid-cols-2 lg:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.03}>
                <div className="flex items-start gap-3 border-b border-white/5 pb-5">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
                    <f.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[15px] leading-snug text-white/80">{f.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
