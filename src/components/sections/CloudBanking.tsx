import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMock } from "@/components/illustrations/DashboardMock";

export function CloudBanking() {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
              A complete cloud-based core banking.
            </h2>
            <p className="mt-5 max-w-md text-white/60">
              Faster time to market with our cloud-based core banking services — modular, secure,
              and ready to scale alongside your business.
            </p>
            <div className="mt-7">
              <Button href="#cta" withArrow>
                Request Demo
              </Button>
            </div>
            <a
              href="#"
              className="ml-6 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-brand-300 hover:text-brand-200"
            >
              Learn more →
            </a>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="relative">
              <div className="absolute -inset-8 -z-10 rounded-[40px] bg-brand-500/20 blur-3xl" />
              <DashboardMock />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
