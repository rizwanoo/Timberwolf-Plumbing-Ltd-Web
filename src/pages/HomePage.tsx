import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND,
  CONCEPTUAL_MEDIA_GALLERY,
  PageRoute,
  SERVICE_AREAS,
} from '../data/brand';
import { BrandImage } from '../components/BrandImage';
import { BorderlessCTA } from '../components/BorderlessCTA';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string, areaSlug?: string) => void;
  selectedAreaSlug?: string;
}

export function HomePage({ onNavigate, selectedAreaSlug }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeAreaSlug, setActiveAreaSlug] = useState<string>(
    selectedAreaSlug || SERVICE_AREAS[0].slug
  );

  useEffect(() => {
    if (selectedAreaSlug) {
      setActiveAreaSlug(selectedAreaSlug);
    }
  }, [selectedAreaSlug]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.wolf-emblem-hero', {
        scale: 0.9,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
      });

      gsap.to('.hero-parallax-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.to('.horizontal-strip-track', {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.horizontal-strip-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeArea =
    SERVICE_AREAS.find((a) => a.slug === activeAreaSlug) || SERVICE_AREAS[0];

  return (
    <div ref={rootRef}>
      {/* SECTION 1: FULL-BLEED CINEMATIC HERO BEHIND TRANSPARENT NAVBAR */}
      <section className="hero-section relative min-h-screen flex items-end bg-[#0C0D0F] text-white overflow-hidden pt-28 pb-16 sm:pb-24">
        <div className="absolute inset-0">
          <BrandImage
            src={BRAND.heroImageSrc}
            alt="Precision copper plumbing manifold and brass valves against architectural concrete"
            className="hero-parallax-img w-full h-[112%] -top-[6%] relative object-cover object-center"
          />
          {/* Measured gradient scrim keeping photography crisp while guaranteeing WCAG AA headline contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C0D0F] via-[#0C0D0F]/60 to-[#0C0D0F]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C0D0F]/85 via-[#0C0D0F]/35 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="hero-stagger flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#B9C0C6] mb-5">
                <span className="text-[#F07832]">{BRAND.designation}</span>
                <span aria-hidden="true">·</span>
                <span>Halton Region & Greater Hamilton, Ontario</span>
              </div>

              <h1 className="hero-stagger font-display font-black text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] tracking-tight uppercase text-white">
                BUILT ON <span className="text-[#F07832]">TRUST.</span>
                <br />
                POWERED BY <span className="text-[#B9C0C6]">PRECISION.</span>
              </h1>

              <p className="hero-stagger mt-6 text-base sm:text-xl text-[#E3E7EA] max-w-2xl leading-relaxed font-normal">
                Professional plumbing solutions serving Halton Region, Burlington,
                Oakville, Milton, Hamilton and Ancaster.
              </p>

              <div className="hero-stagger mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
                <BorderlessCTA
                  size="lg"
                  tone="orange"
                  onClick={() => onNavigate('/work-contact', 'quote-form')}
                >
                  REQUEST A PLUMBING QUOTE
                </BorderlessCTA>
                <BorderlessCTA
                  size="lg"
                  tone="light"
                  onClick={() => onNavigate('/services')}
                >
                  EXPLORE OUR SERVICES
                </BorderlessCTA>
              </div>
            </div>

            {/* Prominent Hero Wolf Emblem Lockup */}
            <div className="lg:col-span-4 flex lg:justify-end items-end">
              <div className="wolf-emblem-hero flex items-center gap-5 lg:flex-col lg:items-end lg:text-right">
                <div className="w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden ring-2 ring-[#F07832] bg-[#0C0D0F] shadow-2xl">
                  <BrandImage
                    src={BRAND.wolfLogoSrc}
                    alt="Timberwolf Plumbing Ltd. Howling Wolf Emblem"
                    className="w-full h-full object-contain scale-105"
                  />
                </div>
                <div>
                  <p className="font-display font-extrabold text-sm tracking-[0.14em] uppercase text-[#F07832]">
                    {BRAND.legalName}
                  </p>
                  <p className="text-xs text-[#B9C0C6] mt-1">
                    Supporting conceptual plumbing visual · {BRAND.instagramHandle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BRIGHT ARCHITECTURAL BRAND INTRODUCTION & RSE 306A CREDENTIAL (COOL WHITE #F8F9FA) */}
      <section className="bg-[#F8F9FA] text-[#202428] py-20 lg:py-32 border-b border-[#E3E7EA]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="editorial-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-4">
                Canadian Trade Identity · {BRAND.designation}
              </p>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-[#17191B]">
                STRONG PLUMBING.
                <br />
                <span className="text-[#F07832]">ZERO COMPROMISE.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg sm:text-xl text-[#202428] leading-relaxed font-medium">
                Timberwolf Plumbing Ltd. is built on disciplined workmanship,
                clean mechanical layouts, and accountable Canadian trade standards.
                Holding the <strong className="font-semibold text-[#17191B]">RSE 306A</strong>{' '}
                designation, every rough-in, pipe assembly, and fixture installation
                is executed for lasting structural integrity.
              </p>

              {/* Hairline editorial credential ledger — NO cards or boxes */}
              <div className="pt-6 border-t border-[#E3E7EA] grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#17191B]">
                    Ontario 306A Trade Code
                  </h3>
                  <p className="text-sm text-[#77818A] mt-2 leading-relaxed">
                    Plumbing is a compulsory certified trade in Ontario overseen by
                    Skilled Trades Ontario, governing potable supply, DWV drainage,
                    and hydronic systems.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#17191B]">
                    Red Seal Endorsement (RSE)
                  </h3>
                  <p className="text-sm text-[#77818A] mt-2 leading-relaxed">
                    The Red Seal Endorsement confirms proficiency against the
                    interprovincial Canadian standard across residential and
                    commercial installations.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <BorderlessCTA
                  tone="dark"
                  onClick={() => onNavigate('/work-contact')}
                >
                  PROFESSIONAL PLUMBING STARTS HERE
                </BorderlessCTA>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RESIDENTIAL PLUMBING SPLIT-SCREEN STORYTELLING (ARCTIC WHITE #F7F8F8) */}
      <section className="bg-[#F7F8F8] text-[#202428]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[620px] overflow-hidden bg-[#17191B]">
            <BrandImage
              src={BRAND.residentialImageSrc}
              alt="Contemporary Canadian custom bathroom interior with architectural fixtures"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-6 bg-[#0C0D0F]/80 px-3 py-1.5 text-[11px] font-medium text-[#E3E7EA]">
              Conceptual Residential Showcase · Architectural Bathroom Trim
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-24 bg-[#EEF1F3]">
            <div className="editorial-reveal">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-4">
                Residential Plumbing
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-tight text-[#17191B]">
                Crafted for Custom Homes & Renovations.
              </h2>
              <p className="mt-6 text-base text-[#202428] leading-relaxed">
                From behind-the-wall copper and PEX-A rough-ins to architectural
                bathroom and kitchen finishings, Timberwolf brings clean lines and
                dependable water pressure to homeowners across Oakville,
                Burlington, Milton, Hamilton, and Ancaster.
              </p>
              <ul className="mt-8 space-y-3 border-t border-[#E3E7EA] pt-6 text-sm font-semibold text-[#202428]">
                <li>· Custom bathroom & kitchen rough-ins and fixture trim</li>
                <li>· Basement plumbing, DWV drainage & stack upgrades</li>
                <li>· Main water shut-off valves, water heaters & leak repairs</li>
              </ul>
              <div className="mt-10">
                <BorderlessCTA
                  tone="orange"
                  onClick={() => onNavigate('/residential-commercial', 'residential')}
                >
                  EXPLORE OUR PLUMBING SERVICES
                </BorderlessCTA>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: COMMERCIAL PLUMBING SPLIT-SCREEN STORYTELLING (TIMBER CHARCOAL #17191B) */}
      <section className="bg-[#17191B] text-[#F7F8F8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-24">
            <div className="editorial-reveal">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F07832] mb-4">
                Commercial Mechanical & Pipework
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-tight text-white">
                Disciplined Pipework. Built for Demand.
              </h2>
              <p className="mt-6 text-base text-[#B9C0C6] leading-relaxed">
                Commercial environments demand accessible isolation valving,
                straight copper headers, and strict adherence to Ontario plumbing
                codes. We deliver orderly mechanical installations engineered for
                serviceability and long-term uptime.
              </p>
              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm font-medium text-[#E3E7EA]">
                <li>· Commercial tenant fit-outs & sanitary DWV infrastructure</li>
                <li>· Domestic hot water distribution & isolation manifolds</li>
                <li>· Hydronic piping support & mechanical diagnostics</li>
              </ul>
              <div className="mt-10">
                <BorderlessCTA
                  tone="orange"
                  onClick={() => onNavigate('/residential-commercial', 'commercial')}
                >
                  LET&apos;S GET YOUR PROJECT MOVING
                </BorderlessCTA>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 relative min-h-[380px] lg:min-h-[620px] overflow-hidden bg-[#0C0D0F]">
            <BrandImage
              src={BRAND.commercialImageSrc}
              alt="Commercial hydronic and plumbing mechanical plant with copper headers and circulation pumps"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-4 right-6 bg-[#0C0D0F]/80 px-3 py-1.5 text-[11px] font-medium text-[#E3E7EA]">
              Conceptual Commercial Visual · Hydronic & Distribution Headers
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: HORIZONTAL PHOTOGRAPHIC SEQUENCE (NO BOXED CARDS) */}
      <section className="horizontal-strip-section bg-[#0C0D0F] text-white py-20 lg:py-28 overflow-hidden border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F07832] mb-3">
              Craft & Mechanical Detail
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
              Precision Across Every Joint.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B9C0C6] max-w-md">
            Conceptual supporting trade imagery showcasing copper, brass, PEX-A,
            and mechanical instrumentation. Visit{' '}
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F07832] hover:underline"
            >
              {BRAND.instagramHandle}
            </a>{' '}
            for Timberwolf&apos;s live field feed.
          </p>
        </div>

        <div className="horizontal-strip-track flex gap-8 px-6 sm:px-10 lg:px-16 w-max">
          {CONCEPTUAL_MEDIA_GALLERY.map((item, idx) => (
            <figure
              key={item.id}
              className="w-[78vw] sm:w-[46vw] lg:w-[34vw] shrink-0 group cursor-pointer"
              onClick={() => onNavigate('/work-contact')}
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#17191B]">
                <BrandImage
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-white/15 pb-3">
                <div>
                  <span className="text-xs font-bold text-[#F07832] tabular-nums mr-3">
                    0{idx + 1}
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {item.title}
                  </span>
                </div>
                <span className="text-[11px] text-[#77818A] whitespace-nowrap">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SECTION 6: HALTON REGION LOCAL SERVICE AREA PRESENTATION (COOL WHITE #F8F9FA) */}
      <section
        id="service-areas"
        className="bg-[#F8F9FA] text-[#202428] py-20 lg:py-32 border-b border-[#E3E7EA]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="editorial-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E3E7EA]">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-3">
                Local Ontario Coverage
              </p>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#17191B]">
                SERVING HALTON REGION <span className="text-[#F07832]">&amp; BEYOND.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#77818A] max-w-md leading-relaxed">
              Dedicated plumbing services tailored to residential homeowners,
              renovators, and commercial properties across six Ontario communities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
            {/* Clean Interactive Area Index — Zero Cards or Pills */}
            <div className="lg:col-span-5 divide-y divide-[#E3E7EA]">
              {SERVICE_AREAS.map((area, idx) => {
                const isActive = area.slug === activeArea.slug;
                return (
                  <button
                    key={area.slug}
                    type="button"
                    onClick={() => setActiveAreaSlug(area.slug)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isActive ? 'text-[#F07832]' : 'text-[#77818A]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#F07832]'
                            : 'text-[#17191B] group-hover:text-[#F07832]'
                        }`}
                      >
                        {area.name}
                      </span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#77818A]">
                      {isActive ? 'Selected' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Area Detail Split */}
            <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-[#E3E7EA]">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632]">
                {activeArea.regionLabel} · Ontario
              </p>
              <h3 className="font-display font-black text-3xl sm:text-5xl text-[#17191B] mt-3">
                Plumber in {activeArea.name}
              </h3>
              <p className="mt-5 text-lg text-[#202428] leading-relaxed max-w-2xl">
                {activeArea.summary}
              </p>

              <div className="mt-8 pt-6 border-t border-[#E3E7EA]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#77818A]">
                  Primary Project Focus
                </p>
                <p className="text-base font-semibold text-[#17191B] mt-1">
                  {activeArea.focus}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
                <BorderlessCTA
                  tone="orange"
                  size="lg"
                  onClick={() =>
                    onNavigate('/work-contact', 'quote-form', activeArea.slug)
                  }
                >
                  GET YOUR PLUMBING QUOTE
                </BorderlessCTA>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#202428] hover:text-[#F07832] transition-colors py-2"
                >
                  <span>Message {BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: HIGH-CONVERSION BOTTOM CALLOUT BAND (TIMBER CHARCOAL #17191B) */}
      <section className="bg-[#17191B] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F07832] mb-4">
              {BRAND.legalName} · {BRAND.designation}
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-white">
              NEED A PLUMBER?
              <br />
              <span className="text-[#F07832]">CALL TIMBERWOLF</span> TODAY.
            </h2>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <BorderlessCTA
              size="lg"
              tone="orange"
              onClick={() => onNavigate('/work-contact', 'quote-form')}
            >
              REQUEST YOUR SERVICE TODAY
            </BorderlessCTA>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#B9C0C6] hover:text-white transition-colors"
            >
              Official Instagram Contact · {BRAND.instagramHandle}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
