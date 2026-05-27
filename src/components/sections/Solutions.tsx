import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SOLUTIONS } from "@/lib/data";

export function Solutions() {
  return (
    <section id="solutions" className="relative py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
              All of our solutions are tailor-made to your needs
            </h2>
            <p className="mt-5 max-w-md text-white/60">
              Mix and match the modules that fit. Every product is API-first, cloud-native, and
              designed to drop into your existing stack.
            </p>
            <div className="mt-7">
              <Button href="#cta" withArrow>
                Request Demo
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {SOLUTIONS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05}>
                  <SolutionCard {...s} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SolutionCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/8 bg-card-gradient p-6 transition-all duration-300 hover:border-brand-400/30 hover:bg-white/[0.04]">
      {/* hover glow */}
      <div className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-brand-500/0 via-brand-500/0 to-brand-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <IconBadge>
        <Icon className="h-5 w-5" />
      </IconBadge>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/55">{body}</p>

      <a
        href="#"
        className="mt-4 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-300 transition-colors hover:text-brand-200"
      >
        Learn more
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </a>
    </article>
  );
}
