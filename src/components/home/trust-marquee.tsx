import { clientNames } from "@/lib/content";

export function TrustMarquee() {
  return (
    <section className="border-y border-ink-100 bg-white py-7">
      <div className="container-x">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
          Trusted by cafes, clinics and local stores
        </p>
        <div className="relative mt-5 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused] sm:gap-14 sm:pr-14">
            {[...clientNames, ...clientNames].map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-3 text-base font-semibold tracking-tight text-ink-400 sm:text-lg"
              >
                <span className="size-1.5 rounded-full bg-brand-300" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
