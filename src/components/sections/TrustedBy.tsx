import { Container } from "@/components/ui/Container";
import { TRUSTED_LOGOS } from "@/lib/data";

export function TrustedBy() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="text-xs uppercase tracking-[0.22em] text-white/45">Trusted By</div>

        <div className="marquee-mask mt-8 overflow-hidden">
          <div className="flex w-max animate-marquee gap-16">
            {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, i) => (
              <span
                key={`${logo}-${i}`}
                className="whitespace-nowrap text-lg font-semibold tracking-tight text-white/55 sm:text-xl"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
