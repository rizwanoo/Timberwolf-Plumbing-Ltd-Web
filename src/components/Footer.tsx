import { ArrowUpRight } from 'lucide-react';
import { BRAND, PageRoute, SERVICE_AREAS } from '../data/brand';
import { BrandImage } from './BrandImage';
import { BorderlessCTA } from './BorderlessCTA';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string, areaSlug?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0C0D0F] text-[#F7F8F8] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-24">
        {/* Top editorial CTA & Brand Emblem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-full overflow-hidden ring-2 ring-[#F07832] bg-[#0C0D0F]">
              <BrandImage
                src={BRAND.wolfLogoSrc}
                alt="Timberwolf Plumbing Ltd. original wolf mascot emblem"
                className="w-full h-full object-contain scale-105"
                fallbackTitle="TIMBERWOLF"
              />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F07832] mb-2">
                {BRAND.designation}
              </p>
              <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
                {BRAND.legalName}
              </h2>
              <p className="text-sm text-[#B9C0C6] mt-2 max-w-md leading-relaxed">
                Professional residential and commercial plumbing serving Halton Region and surrounding communities in Ontario.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:text-right flex flex-col lg:items-end justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#77818A] mb-3">
              Ready to plan your plumbing project?
            </p>
            <BorderlessCTA
              size="lg"
              tone="orange"
              onClick={() => onNavigate('/work-contact', 'quote-form')}
            >
              CONTACT TIMBERWOLF PLUMBING
            </BorderlessCTA>
            <div className="mt-4">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9C0C6] hover:text-white transition-colors"
              >
                <span>Direct Contact via Instagram {BRAND.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4 text-[#F07832]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Navigation & Service Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#77818A] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-[#F7F8F8] hover:text-[#F07832] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="text-[#F7F8F8] hover:text-[#F07832] transition-colors cursor-pointer"
                >
                  Plumbing Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/residential-commercial')}
                  className="text-[#F7F8F8] hover:text-[#F07832] transition-colors cursor-pointer"
                >
                  Residential & Commercial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/work-contact')}
                  className="text-[#F7F8F8] hover:text-[#F07832] transition-colors cursor-pointer"
                >
                  Our Work, About & Quote Enquiry
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#77818A] mb-5">
              Ontario Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', 'service-areas', area.slug)}
                    className="text-[#B9C0C6] hover:text-[#F07832] transition-colors cursor-pointer text-left"
                  >
                    {area.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#77818A] mb-5">
              Verified Trade Credential
            </h3>
            <p className="text-sm text-[#B9C0C6] leading-relaxed">
              {BRAND.designationNote}
            </p>
            <p className="text-xs text-[#77818A] mt-4">
              Official social channel:{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F07832] hover:underline"
              >
                {BRAND.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Quiet Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#77818A]">
          <p>
            © {new Date().getFullYear()} {BRAND.legalName} Serving Halton Region, Burlington, Oakville, Milton, Hamilton & Ancaster.
          </p>
          <p>
            Trade Designation: {BRAND.designation} · Conceptual trade visuals labelled accordingly.
          </p>
        </div>
      </div>
    </footer>
  );
}
