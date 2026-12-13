import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND, PageRoute } from '../data/brand';
import { BrandImage } from '../components/BrandImage';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

interface ResidentialCommercialPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function ResidentialCommercialPage({
  onNavigate,
}: ResidentialCommercialPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(52);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.rc-hero-item', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef}>
      {/* DUAL-AUDIENCE HERO */}
      <section className="bg-[#0C0D0F] text-white pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="rc-hero-item text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#F07832] mb-4">
            Two Dedicated Divisions · {BRAND.designation}
          </p>
          <h1 className="rc-hero-item font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase max-w-5xl">
            RESIDENTIAL PRECISION.
            <br />
            <span className="text-[#B9C0C6]">COMMERCIAL CAPACITY.</span>
          </h1>
          <p className="rc-hero-item mt-6 text-base sm:text-xl text-[#B9C0C6] max-w-2xl leading-relaxed">
            Whether outfitting a custom Oakville residence or installing mechanical
            piping headers for a commercial space in Halton or Hamilton, our
            standard remains identical: clean work that passes inspection the
            first time.
          </p>

          <div className="rc-hero-item mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            <BorderlessCTA
              tone="orange"
              size="lg"
              onClick={() => jumpTo('residential')}
            >
              RESIDENTIAL PLUMBING
            </BorderlessCTA>
            <BorderlessCTA
              tone="light"
              size="lg"
              onClick={() => jumpTo('commercial')}
            >
              COMMERCIAL PLUMBING
            </BorderlessCTA>
          </div>
        </div>
      </section>

      {/* RESIDENTIAL PLUMBING SECTION (LIGHT ARCTIC WHITE #F7F8F8) */}
      <section id="residential" className="bg-[#F7F8F8] text-[#202428] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-3">
                01 · Residential Plumbing
              </p>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.02] tracking-tight text-[#17191B]">
                Built for Ontario Homes & Custom Renovations.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#202428] leading-relaxed">
                Homeowners, custom builders, and renovation contractors rely on
                Timberwolf Plumbing Ltd. for thoughtful pipe routing, silent
                drainage runs, and exact fixture placement that elevates kitchens,
                bathrooms, and mechanical basements.
              </p>

              <div className="mt-8 border-t border-[#E3E7EA] divide-y divide-[#E3E7EA]">
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-[#17191B]">
                    Kitchen & Bathroom Remodels
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Wet-wall rough-ins, concealed valves & luxury trim
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-[#17191B]">
                    Whole-Home Supply & Repiping
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Copper manifolds, PEX-A distribution & shut-offs
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-[#17191B]">
                    Basement & Addition Rough-Ins
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Under-slab DWV, venting & code-ready tie-ins
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <BorderlessCTA
                  tone="orange"
                  size="lg"
                  onClick={() => onNavigate('/work-contact', 'quote-form')}
                >
                  REQUEST A PLUMBING QUOTE
                </BorderlessCTA>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] bg-[#17191B] overflow-hidden">
                <BrandImage
                  src={BRAND.residentialImageSrc}
                  alt="Residential luxury limestone bathroom plumbing installation"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-[#77818A] mt-3">
                Conceptual residential finish visual · Freestanding tub & wall-mounted faucet placement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROUGH-IN TO FINISH CONCEPTUAL COMPARISON SLIDER (ICE GREY #EEF1F3) */}
      <section
        id="comparison"
        className="bg-[#EEF1F3] text-[#202428] py-20 lg:py-28 border-y border-[#E3E7EA]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-2">
                Interactive Trade Perspective
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#17191B]">
                From Framing Rough-In to Architectural Finish.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#77818A] max-w-md">
              Drag the slider to compare behind-the-wall supply & DWV framing
              preparation against final finished fixture presentation (conceptual
              visuals).
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] max-h-[580px] overflow-hidden bg-[#17191B] select-none">
            {/* Base layer: Finished Residential Bathroom */}
            <BrandImage
              src={BRAND.residentialImageSrc}
              alt="Finished residential bathroom architectural trim"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Clipped overlay: Rough-In Stage */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <BrandImage
                src={BRAND.roughInImageSrc}
                alt="Copper and PEX-A rough-in inside timber framing"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Divider Hairline & Handle */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 w-0.5 bg-[#F07832] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0C0D0F] text-[#F07832] border-2 border-[#F07832] flex items-center justify-center font-display font-bold text-xs shadow-lg">
                ↔
              </div>
            </div>

            <div className="absolute top-4 left-4 bg-[#0C0D0F]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white pointer-events-none">
              Stage 01 · Rough-In
            </div>
            <div className="absolute top-4 right-4 bg-[#0C0D0F]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white pointer-events-none">
              Stage 02 · Finish Trim
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Compare rough-in stage and finished bathroom plumbing"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
        </div>
      </section>

      {/* COMMERCIAL PLUMBING SECTION (WOLF BLACK #0C0D0F) */}
      <section id="commercial" className="bg-[#0C0D0F] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[16/11] bg-[#17191B] overflow-hidden">
                <BrandImage
                  src={BRAND.commercialImageSrc}
                  alt="Commercial mechanical room with insulated copper distribution headers"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-[#77818A] mt-3">
                Conceptual commercial visual · Insulated copper headers, isolation valving, and pump assemblies.
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F07832] mb-3">
                02 · Commercial Plumbing
              </p>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.02] tracking-tight text-white">
                Mechanical Precision for Commercial Spaces.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#B9C0C6] leading-relaxed">
                Commercial plumbing requires methodical layout, clear shut-off
                zoning, and strict compliance with Ontario Building Code and
                municipal standards. Timberwolf executes commercial installations
                with disciplined routing and clean mechanical accountability.
              </p>

              <div className="mt-8 border-t border-white/15 divide-y divide-white/10">
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-white">
                    Commercial Fit-Outs & Restrooms
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Barrier-free fixtures, DWV stacks & water supply
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-white">
                    Mechanical Rooms & Headers
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Copper press/solder headers, gauges & ball valves
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-lg text-white">
                    Maintenance & System Upgrades
                  </span>
                  <span className="text-sm text-[#77818A]">
                    Valve replacements, recirculation pumps & repairs
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <BorderlessCTA
                  tone="orange"
                  size="lg"
                  onClick={() => onNavigate('/work-contact', 'quote-form')}
                >
                  CONTACT TIMBERWOLF PLUMBING
                </BorderlessCTA>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
