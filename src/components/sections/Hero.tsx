"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-44">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-glow opacity-90"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-grid opacity-[0.35]" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance text-[40px] font-semibold leading-[1.05] tracking-tight sm:text-[52px] lg:text-[64px]"
            >
              The new foundation of{" "}
              <span className="bg-gradient-to-r from-white via-brand-200 to-brand-400 bg-clip-text text-transparent">
                modern banking
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
            >
              We drive innovation and growth, provide seamless customer experience and operational
              excellence — with cloud-based core banking, digital banking, and lending products
              built for the next generation of financial services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button href="#cta" size="lg">
                Request Demo
              </Button>
              <Button href="#contact" size="lg" variant="ghost">
                Contact Us
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 rounded-[40px] bg-brand-500/30 blur-3xl" />

      {/* Photo */}
      <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-white/10 shadow-card">
        <Image
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
          alt="A person checking their banking app"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/60 via-transparent to-brand-500/10" />
      </div>

      {/* Floating card mockup */}
      <div className="absolute -bottom-8 -left-6 w-[60%] rotate-[-6deg] sm:w-[55%]">
        <div className="relative aspect-[16/10] rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white shadow-[0_30px_60px_-15px_rgba(28,102,255,0.6)]">
          <div className="flex items-start justify-between">
            <div className="text-xs font-medium uppercase tracking-wider text-white/80">N7 Card</div>
            <div className="h-7 w-10 rounded bg-white/20" />
          </div>
          <div className="mt-8 text-base font-medium tracking-widest">•••• 7421</div>
          <div className="mt-2 flex items-end justify-between text-[10px] uppercase tracking-wider text-white/70">
            <span>Toni Kross</span>
            <span>12/28</span>
          </div>
        </div>
      </div>

      {/* Floating balance mockup */}
      <div className="absolute -right-4 top-6 w-[42%] sm:w-[38%]">
        <div className="rounded-2xl border border-white/10 bg-ink-800/90 p-4 shadow-card backdrop-blur">
          <div className="text-[10px] uppercase tracking-wider text-white/50">Recent activity</div>
          <div className="mt-1 text-xl font-semibold">$62,195.00</div>
          <div className="mt-3 space-y-2">
            {[
              { l: "Spotify", v: "-$9.99" },
              { l: "ATM Withdrawal", v: "-$200" },
              { l: "Salary", v: "+$4,200" },
            ].map((r) => (
              <div key={r.l} className="flex items-center justify-between text-[11px]">
                <span className="text-white/65">{r.l}</span>
                <span className={r.v.startsWith("+") ? "text-emerald-400" : "text-white/80"}>
                  {r.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
