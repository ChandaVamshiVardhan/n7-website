import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function PaperlessCTA({ id = "cta" }: { id?: string }) {
  return (
    <section id={id} className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-8 py-12 sm:px-12 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-10 h-60 w-60 rounded-full bg-sky-500/40 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="max-w-xl text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Take the full advantage of going paper-less now.
                </h3>
                <p className="mt-2 max-w-md text-sm text-white/80">
                  Migrate your customers onto a unified, secure, cloud-native banking experience.
                </p>
              </div>
              <div className="flex flex-shrink-0 flex-wrap gap-3">
                <Button href="#contact" size="lg" variant="ghost" className="bg-white text-ink-900 hover:bg-white/90">
                  Request Demo
                </Button>
                <a
                  href="#"
                  className="inline-flex h-12 items-center justify-center gap-1 px-2 text-sm font-medium uppercase tracking-[0.16em] text-white hover:text-white/85"
                >
                  Learn more →
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
