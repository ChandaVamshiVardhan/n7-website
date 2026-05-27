import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { HomeScreen } from "@/components/app-screens/HomeScreen";
import { HistoryScreen } from "@/components/app-screens/HistoryScreen";
import { NotificationsScreen } from "@/components/app-screens/NotificationsScreen";

export function DigitalBanking() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
            Digital banking, out-of-the-box.
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            A ready-to-launch banking app — your brand, our infrastructure. Account opening,
            payments, cards, and customer support that just work.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-[120px]"
          />

          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-end lg:gap-10">
            <Reveal delay={0.0} className="lg:translate-y-6">
              <PhoneFrame>
                <HistoryScreen />
              </PhoneFrame>
            </Reveal>
            <Reveal delay={0.1}>
              <PhoneFrame>
                <HomeScreen />
              </PhoneFrame>
            </Reveal>
            <Reveal delay={0.2} className="lg:translate-y-6">
              <PhoneFrame>
                <NotificationsScreen />
              </PhoneFrame>
            </Reveal>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Button href="#cta" size="lg">
              Request Demo
            </Button>
            <Button href="/app/home" size="lg" variant="ghost">
              Open Live App Preview
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
