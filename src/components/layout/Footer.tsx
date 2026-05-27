import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FOOTER_LINKS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 pt-20">
      <Container>
        <div className="grid gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="text-3xl font-semibold tracking-tight">
              N<span className="text-brand-400">7</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              The new foundation of modern banking. Cloud-based, API-first, and built for the
              next decade of financial services.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
            {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
              <div key={heading}>
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                  {heading}
                </div>
                <ul className="mt-4 space-y-3">
                  {items.map((item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/5 py-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} N7. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/45">
            <Link href="#" className="hover:text-white">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms
            </Link>
            <Link href="#" className="hover:text-white">
              Security
            </Link>
          </div>
        </div>
      </Container>

      {/* Big N7 watermark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden"
      >
        <div className="-mb-12 bg-gradient-to-b from-brand-500/40 via-brand-500/20 to-transparent bg-clip-text text-center text-[28vw] font-bold leading-none text-transparent">
          N7
        </div>
      </div>
    </footer>
  );
}
