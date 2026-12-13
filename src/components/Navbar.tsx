import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { BRAND, PageRoute, SERVICE_AREAS } from '../data/brand';
import { BrandImage } from './BrandImage';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string, areaSlug?: string) => void;
}

type DropdownKey = 'services' | 'sectors' | 'areas' | null;

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [currentRoute]);

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleLink = (route: PageRoute, hash?: string, areaSlug?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, hash, areaSlug);
  };

  // Light navbar background after scroll, crisp dark text; transparent over hero initially
  const isLightHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#F8F9FA]/95 backdrop-blur-md text-[#202428] border-b border-[#E3E7EA]'
          : 'bg-gradient-to-b from-[#0C0D0F]/80 via-[#0C0D0F]/45 to-transparent text-[#FFFFFF]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 md:h-24 transition-all duration-300">
          {/* Zone 1: Noticeably Large Original Wolf Emblem + Brand Title */}
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="flex items-center gap-3 sm:gap-4 text-left shrink-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F07832]"
            aria-label="Timberwolf Plumbing Ltd. Home"
          >
            <div className="relative w-12 h-12 md:w-20 md:h-20 shrink-0 rounded-full overflow-hidden ring-2 ring-[#F07832]/80 bg-[#0C0D0F] transition-transform duration-300 group-hover:scale-[1.03]">
              <BrandImage
                src={BRAND.wolfLogoSrc}
                alt="Timberwolf Plumbing Ltd. howling wolf emblem"
                className="w-full h-full object-contain scale-105"
                fallbackTitle="TW"
              />
            </div>
            <span
              className={`font-display font-black text-lg sm:text-xl lg:text-2xl tracking-tight whitespace-nowrap shrink-0 transition-colors ${
                isLightHeader ? 'text-[#17191B]' : 'text-[#FFFFFF]'
              }`}
            >
              TIMBERWOLF
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation with Persistent-Hover Dropdowns */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 text-[13px] font-bold tracking-[0.04em] uppercase"
          >
            <button
              type="button"
              onClick={() => handleLink('/')}
              data-active={currentRoute === '/'}
              className={`tw-nav-link cursor-pointer ${
                isLightHeader
                  ? 'text-[#202428] hover:text-[#F07832]'
                  : 'text-[#FFFFFF] hover:text-[#F07832]'
              }`}
            >
              Home
            </button>

            {/* Plumbing Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                setOpenDropdown('services');
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => handleLink('/services')}
                data-active={currentRoute === '/services'}
                aria-expanded={openDropdown === 'services'}
                className={`tw-nav-link cursor-pointer ${
                  isLightHeader
                    ? 'text-[#202428] hover:text-[#F07832]'
                    : 'text-[#FFFFFF] hover:text-[#F07832]'
                }`}
              >
                <span>Plumbing Services</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {openDropdown === 'services' && (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-[#17191B] text-[#F7F8F8] border-t-2 border-[#F07832] py-3 px-4 shadow-2xl">
                    <button
                      type="button"
                      onClick={() => handleLink('/services')}
                      className="w-full text-left py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F07832] hover:text-white flex items-center justify-between border-b border-white/10 cursor-pointer"
                    >
                      <span>All Plumbing Services</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLink('/services', 'rough-ins')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Installations & Rough-Ins
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLink('/services', 'dwv-water')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Drainage, Waste & Vent (DWV)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLink('/services', 'repairs')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Kitchens, Baths & Repairs
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Residential & Commercial Links + Dropdown */}
            <div
              className="relative flex items-center gap-6"
              onMouseEnter={() => {
                cancelClose();
                setOpenDropdown('sectors');
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => handleLink('/residential-commercial', 'residential')}
                data-active={currentRoute === '/residential-commercial'}
                className={`tw-nav-link cursor-pointer ${
                  isLightHeader
                    ? 'text-[#202428] hover:text-[#F07832]'
                    : 'text-[#FFFFFF] hover:text-[#F07832]'
                }`}
              >
                Residential
              </button>
              <button
                type="button"
                onClick={() => handleLink('/residential-commercial', 'commercial')}
                data-active={currentRoute === '/residential-commercial'}
                className={`tw-nav-link cursor-pointer ${
                  isLightHeader
                    ? 'text-[#202428] hover:text-[#F07832]'
                    : 'text-[#FFFFFF] hover:text-[#F07832]'
                }`}
              >
                <span>Commercial</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {openDropdown === 'sectors' && (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className="absolute right-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-[#17191B] text-[#F7F8F8] border-t-2 border-[#F07832] py-3 px-4 shadow-2xl">
                    <button
                      type="button"
                      onClick={() => handleLink('/residential-commercial', 'residential')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Residential Solutions
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLink('/residential-commercial', 'commercial')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Commercial Mechanical
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLink('/residential-commercial', 'comparison')}
                      className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-white transition-colors cursor-pointer"
                    >
                      Rough-In to Finish View
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Service Areas Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                setOpenDropdown('areas');
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => handleLink('/', 'service-areas')}
                aria-expanded={openDropdown === 'areas'}
                className={`tw-nav-link cursor-pointer ${
                  isLightHeader
                    ? 'text-[#202428] hover:text-[#F07832]'
                    : 'text-[#FFFFFF] hover:text-[#F07832]'
                }`}
              >
                <span>Service Areas</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {openDropdown === 'areas' && (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className="absolute left-0 top-full pt-2 w-60 z-50"
                >
                  <div className="bg-[#17191B] text-[#F7F8F8] border-t-2 border-[#F07832] py-3 px-4 shadow-2xl">
                    {SERVICE_AREAS.map((area) => (
                      <button
                        key={area.slug}
                        type="button"
                        onClick={() => handleLink('/', 'service-areas', area.slug)}
                        className="w-full text-left py-2 text-xs font-medium text-[#B9C0C6] hover:text-[#F07832] transition-colors cursor-pointer flex items-center justify-between"
                      >
                        <span>{area.name}</span>
                        <span className="text-[11px] text-[#77818A]">ON</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLink('/work-contact')}
              data-active={currentRoute === '/work-contact'}
              className={`tw-nav-link cursor-pointer ${
                isLightHeader
                  ? 'text-[#202428] hover:text-[#F07832]'
                  : 'text-[#FFFFFF] hover:text-[#F07832]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Single Borderless Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleLink('/work-contact', 'quote-form')}
              className="hidden sm:inline-flex items-center gap-2 font-display font-extrabold text-sm lg:text-base tracking-[0.05em] uppercase text-[#F07832] hover:text-[#ff8f4d] whitespace-nowrap shrink-0 cursor-pointer py-2 min-h-[44px] group"
            >
              <span>GET A QUOTE</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`xl:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer ${
                isLightHeader ? 'text-[#17191B]' : 'text-[#FFFFFF]'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#17191B] text-[#F7F8F8] border-t border-white/10 px-6 py-6 max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLink('/')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLink('/services')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Plumbing Services
            </button>
            <button
              type="button"
              onClick={() => handleLink('/residential-commercial', 'residential')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Residential
            </button>
            <button
              type="button"
              onClick={() => handleLink('/residential-commercial', 'commercial')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Commercial
            </button>
            <button
              type="button"
              onClick={() => handleLink('/', 'service-areas')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Service Areas
            </button>
            <button
              type="button"
              onClick={() => handleLink('/work-contact')}
              className="text-left py-3 font-display font-bold text-xl uppercase tracking-wide border-b border-white/10 text-white hover:text-[#F07832]"
            >
              Our Work & Contact
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleLink('/work-contact', 'quote-form')}
              className="inline-flex items-center gap-2 font-display font-extrabold text-lg uppercase tracking-wider text-[#F07832] py-2"
            >
              <span>GET A QUOTE</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#B9C0C6] hover:text-white"
            >
              Instagram · {BRAND.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
