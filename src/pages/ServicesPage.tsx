import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, PageRoute, SERVICE_ITEMS } from '../data/brand';
import { BrandImage } from '../components/BrandImage';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.service-row').forEach((row) => {
        gsap.from(row, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* DARK CINEMATIC SERVICES HERO */}
      <section className="relative min-h-[72vh] flex items-end bg-[#0C0D0F] text-white overflow-hidden pt-32 pb-16 lg:pb-24">
        <div className="absolute inset-0">
          <BrandImage
            src={BRAND.toolsImageSrc}
            alt="Precision plumbing tools, brass press fittings, and pressure manifold gauges"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C0D0F] via-[#0C0D0F]/70 to-[#0C0D0F]/45"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16">
          <p className="services-hero-item text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#F07832] mb-4">
            Plumbing Services · {BRAND.designation}
          </p>
          <h1 className="services-hero-item font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase max-w-4xl">
            ENGINEERED SYSTEMS.
            <br />
            <span className="text-[#B9C0C6]">BUILT TO ONTARIO CODE.</span>
          </h1>
          <p className="services-hero-item mt-6 text-base sm:text-lg text-[#E3E7EA] max-w-2xl leading-relaxed">
            Every scope reflects the Ontario 306A Red Seal plumbing trade
            standard—combining clean rough-in geometry, pressure-tested water
            distribution, and dependable long-term serviceability.
          </p>
          <div className="services-hero-item mt-8">
            <BorderlessCTA
              size="lg"
              tone="orange"
              onClick={() => onNavigate('/work-contact', 'quote-form')}
            >
              GET YOUR PLUMBING QUOTE
            </BorderlessCTA>
          </div>
        </div>
      </section>

      {/* NUMBERED EDITORIAL SERVICE LEDGER (LIGHT COOL WHITE #F8F9FA — ZERO CARDS) */}
      <section
        id="rough-ins"
        className="bg-[#F8F9FA] text-[#202428] py-20 lg:py-28 border-b border-[#E3E7EA]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#17191B]/20">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-3">
                Scope of Work
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#17191B]">
                Six Core Plumbing Disciplines.
              </h2>
            </div>
            <p className="text-sm text-[#77818A] max-w-md">
              Available across Halton Region, Burlington, Oakville, Milton,
              Hamilton, and Ancaster.
            </p>
          </div>

          <div className="divide-y divide-[#E3E7EA]">
            {SERVICE_ITEMS.map((service) => (
              <article
                key={service.index}
                id={
                  service.index === '04'
                    ? 'dwv-water'
                    : service.index === '06'
                    ? 'repairs'
                    : undefined
                }
                className="service-row py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-2 flex items-baseline gap-3">
                  <span className="font-display font-black text-4xl sm:text-5xl text-[#F07832] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#77818A] mb-2">
                    {service.scope}
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#17191B] leading-tight">
                    {service.title}
                  </h3>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <p className="text-base text-[#202428] leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 text-sm font-medium text-[#77818A]">
                    {service.highlights.map((pt) => (
                      <li key={pt}>· {pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPLIT-SCREEN ROUGH-IN & COPPER CRAFT DEEP-DIVE (ARCTIC WHITE / ICE GREY) */}
      <section className="bg-[#EEF1F3] text-[#202428]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[560px] bg-[#17191B]">
            <BrandImage
              src={BRAND.roughInImageSrc}
              alt="Clean copper and PEX-A kitchen rough-in with brass shutoff valves in timber framing"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-6 bg-[#0C0D0F]/80 px-3 py-1.5 text-[11px] font-medium text-[#E3E7EA]">
              Conceptual Trade Visual · Copper Stub-Outs & PEX-A Manifold
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-24">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-4">
              Behind the Wall Matters Most
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-tight text-[#17191B]">
              Clean Rough-Ins Prevent Future Headaches.
            </h2>
            <p className="mt-6 text-base text-[#202428] leading-relaxed max-w-xl">
              Finished tile and cabinetry only look right when the piping behind
              them is square, securely strapped, properly sloped, and pressure
              tested. We treat hidden framing work with the exact same care as
              exposed mechanical headers.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <BorderlessCTA
                tone="orange"
                size="lg"
                onClick={() => onNavigate('/work-contact', 'quote-form')}
              >
                REQUEST YOUR SERVICE TODAY
              </BorderlessCTA>
              <BorderlessCTA
                tone="dark"
                size="lg"
                onClick={() => onNavigate('/residential-commercial')}
              >
                RESIDENTIAL &amp; COMMERCIAL
              </BorderlessCTA>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
