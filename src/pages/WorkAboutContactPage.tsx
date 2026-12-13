import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Upload,
  X,
} from 'lucide-react';
import {
  BRAND,
  CONCEPTUAL_MEDIA_GALLERY,
  EditorialMediaItem,
  SERVICE_AREAS,
} from '../data/brand';
import { BrandImage } from '../components/BrandImage';
import { BorderlessCTA } from '../components/BorderlessCTA';

interface WorkAboutContactPageProps {
  preselectedAreaSlug?: string;
}

interface UploadedPreview {
  file: File;
  previewUrl: string;
}

interface SubmissionResult {
  ok: boolean;
  referenceId?: string;
  smtpDispatched?: boolean;
  message: string;
}

export function WorkAboutContactPage({
  preselectedAreaSlug,
}: WorkAboutContactPageProps) {
  const [lightboxItem, setLightboxItem] = useState<EditorialMediaItem | null>(
    null
  );

  // Enquiry Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState(() => {
    const matched = SERVICE_AREAS.find((a) => a.slug === preselectedAreaSlug);
    return matched ? matched.name : 'Halton Region';
  });
  const [projectType, setProjectType] = useState<'Residential' | 'Commercial'>(
    'Residential'
  );
  const [serviceRequired, setServiceRequired] = useState(
    'Plumbing Installation / Rough-In'
  );
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [photos, setPhotos] = useState<UploadedPreview[]>([]);
  const [csrfToken, setCsrfToken] = useState('');
  const formLoadedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [serverResult, setServerResult] = useState<SubmissionResult | null>(
    null
  );

  useEffect(() => {
    if (preselectedAreaSlug) {
      const matched = SERVICE_AREAS.find((a) => a.slug === preselectedAreaSlug);
      if (matched) setLocation(matched.name);
    }
  }, [preselectedAreaSlug]);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token', { credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Handled cleanly on submit if token fetch failed
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValidationError(null);
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxBytes = 5 * 1024 * 1024;
    const next: UploadedPreview[] = [...photos];

    for (const file of files) {
      if (next.length >= 3) {
        setValidationError('You may attach up to 3 project photographs.');
        break;
      }
      if (!allowedTypes.includes(file.type)) {
        setValidationError(
          'Only JPG, PNG, or WEBP photographs are permitted.'
        );
        continue;
      }
      if (file.size > maxBytes) {
        setValidationError(
          `${file.name} exceeds the 5 MB per-photograph size limit.`
        );
        continue;
      }
      next.push({ file, previewUrl: URL.createObjectURL(file) });
    }
    setPhotos(next);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const emailValid = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    [email]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setServerResult(null);

    if (fullName.trim().length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setValidationError('Please enter a valid 10-digit Canadian phone number.');
      return;
    }
    if (!emailValid) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 15) {
      setValidationError(
        'Please describe your plumbing project (at least 15 characters).'
      );
      return;
    }

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const csrfRes = await fetch('/api/csrf-token', {
          credentials: 'same-origin',
        });
        if (csrfRes.ok) {
          const csrfData = await csrfRes.json();
          token = csrfData.csrfToken || '';
          setCsrfToken(token);
        }
      }

      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location);
      formData.append('projectType', projectType);
      formData.append('serviceRequired', serviceRequired);
      formData.append('description', description.trim());
      formData.append('website', honeypot); // spam honeypot
      formData.append('elapsedMs', String(Date.now() - formLoadedAtRef.current));
      photos.forEach((p) => {
        formData.append('photos', p.file);
      });

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': token,
          'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'same-origin',
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok) {
        setValidationError(
          payload?.error || 'Could not submit your enquiry. Please check fields.'
        );
      } else {
        setServerResult(payload);
        setFullName('');
        setPhone('');
        setEmail('');
        setDescription('');
        setPhotos([]);
      }
    } catch {
      setValidationError(
        'Unable to reach the server right now. You can message @timberwolfplumbing directly on Instagram.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* DARK EDITORIAL HEADER */}
      <section className="bg-[#0C0D0F] text-white pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#F07832] mb-4">
            Visual Standards, Credentials &amp; Direct Enquiry
          </p>
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase max-w-5xl">
            OUR WORK. <span className="text-[#B9C0C6]">OUR STANDARD.</span>
          </h1>
          <p className="mt-6 text-base sm:text-xl text-[#B9C0C6] max-w-2xl leading-relaxed">
            Browse conceptual trade showcases representing Timberwolf&apos;s
            plumbing aesthetic, inspect verified <strong className="text-white">RSE 306A</strong>{' '}
            qualifications, or request a quote for your Halton Region project.
          </p>
        </div>
      </section>

      {/* OPEN EDITORIAL GALLERY — NO SQUARE/ROUND CARDS */}
      <section className="bg-[#17191B] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F07832] mb-2">
                Conceptual Trade Showcase
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
                Mechanical &amp; Architectural Studies.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#B9C0C6] max-w-md">
              These supporting conceptual visuals demonstrate mechanical craft.
              To view Timberwolf&apos;s authentic field posts, visit{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F07832] hover:underline font-semibold"
              >
                {BRAND.instagramHandle}
              </a>
              .
            </p>
          </div>

          {/* Asymmetric Editorial Layout */}
          <div className="mt-12 space-y-16">
            {CONCEPTUAL_MEDIA_GALLERY.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-white/10 pb-14"
                >
                  <div
                    className={`lg:col-span-8 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="block w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F07832]"
                      aria-label={`Inspect ${item.title} full screen`}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#0C0D0F]">
                        <BrandImage
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                  </div>

                  <div
                    className={`lg:col-span-4 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <span className="font-display font-black text-3xl text-[#F07832] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77818A] mt-3">
                      {item.category}
                    </p>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#B9C0C6] mt-4 leading-relaxed">
                      {item.caption}
                    </p>
                    <div className="mt-6">
                      <BorderlessCTA
                        tone="light"
                        onClick={() => setLightboxItem(item)}
                      >
                        VIEW FULL FRAME
                      </BorderlessCTA>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT TIMBERWOLF, RSE 306A CREDENTIALS & INSTAGRAM LIVE CHANNEL (COOL WHITE #F8F9FA) */}
      <section className="bg-[#F8F9FA] text-[#202428] py-20 lg:py-28 border-b border-[#E3E7EA]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-2 ring-[#F07832] bg-[#0C0D0F]">
                <BrandImage
                  src={BRAND.wolfLogoSrc}
                  alt="Timberwolf Plumbing Ltd. original wolf mascot logo"
                  className="w-full h-full object-contain scale-105"
                />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632]">
                  About {BRAND.legalName}
                </p>
                <h2 className="font-display font-black text-3xl sm:text-5xl text-[#17191B] mt-2 leading-tight">
                  Ontario Plumbing Built on Craft &amp; Accountability.
                </h2>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg text-[#202428] leading-relaxed">
                Timberwolf Plumbing Ltd. serves homeowners, builders, and
                commercial spaces across Halton Region, Burlington, Oakville,
                Milton, Hamilton, and Ancaster. Backed by the{' '}
                <strong className="text-[#17191B] font-semibold">RSE 306A</strong>{' '}
                Ontario Plumber &amp; Red Seal Endorsement credential, our focus is
                straightforward: neat, durable installations without shortcuts.
              </p>

              <div className="pt-6 border-t border-[#E3E7EA] grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#17191B]">
                    Verified Designation: RSE 306A
                  </h3>
                  <p className="text-sm text-[#77818A] mt-2 leading-relaxed">
                    {BRAND.designationNote}
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#17191B]">
                    Official Instagram · {BRAND.instagramHandle}
                  </h3>
                  <p className="text-sm text-[#77818A] mt-2 leading-relaxed">
                    Follow Timberwolf Plumbing&apos;s active project feed and reach
                    out directly on Instagram while phone and email channels are
                    confirmed via direct message.
                  </p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold uppercase tracking-wider text-[#F07832] hover:text-[#17191B] transition-colors"
                  >
                    <span>Open @timberwolfplumbing</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT ENQUIRY & QUOTE FORM (ARCTIC WHITE #F7F8F8) */}
      <section id="quote-form" className="bg-[#F7F8F8] text-[#202428] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C76632] mb-3">
                Start Your Enquiry
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-[#17191B] leading-[0.98]">
                GET YOUR PLUMBING QUOTE.
              </h2>
              <p className="mt-5 text-base text-[#202428] leading-relaxed">
                Share your project details, service location, and optional site
                photographs below. All enquiries are validated server-side with
                CSRF protection and secure photo checks.
              </p>

              <div className="mt-8 pt-8 border-t border-[#E3E7EA] space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#77818A]">
                  Verified Service Communities
                </p>
                <p className="text-sm font-semibold text-[#17191B]">
                  Halton Region · Burlington · Oakville · Milton · Hamilton · Ancaster
                </p>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#77818A] pt-2">
                  Direct Instagram Contact
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F07832] hover:underline"
                >
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Spam honeypot (hidden from human users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Website</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(905) 555-0199"
                      className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.ca"
                      className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                    >
                      Project Location *
                    </label>
                    <select
                      id="location"
                      name="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors cursor-pointer"
                    >
                      {SERVICE_AREAS.map((area) => (
                        <option key={area.slug} value={area.name}>
                          {area.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-3">
                      Residential or Commercial *
                    </span>
                    <div className="flex items-center gap-6 border-b-2 border-[#B9C0C6] pb-2.5">
                      {(['Residential', 'Commercial'] as const).map((type) => (
                        <label
                          key={type}
                          className="inline-flex items-center gap-2 cursor-pointer text-sm font-semibold text-[#17191B]"
                        >
                          <input
                            type="radio"
                            name="projectType"
                            value={type}
                            checked={projectType === type}
                            onChange={() => setProjectType(type)}
                            className="accent-[#F07832] w-4 h-4"
                          />
                          <span>{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors cursor-pointer"
                    >
                      <option value="Plumbing Installation / Rough-In">
                        Plumbing Installation / Rough-In
                      </option>
                      <option value="Plumbing Repair & Diagnostics">
                        Plumbing Repair & Diagnostics
                      </option>
                      <option value="Kitchen or Bathroom Renovation">
                        Kitchen or Bathroom Renovation
                      </option>
                      <option value="Drainage, Waste & Vent (DWV)">
                        Drainage, Waste & Vent (DWV)
                      </option>
                      <option value="Water Systems / Water Heater">
                        Water Systems / Water Heater
                      </option>
                      <option value="Commercial Mechanical Pipework">
                        Commercial Mechanical Pipework
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your plumbing scope, timeline, and access details..."
                    className="w-full bg-transparent border-b-2 border-[#B9C0C6] focus:border-[#F07832] py-3 text-base text-[#17191B] outline-none transition-colors resize-y"
                  />
                </div>

                {/* Optional Project Photographs */}
                <div>
                  <label
                    htmlFor="projectPhotos"
                    className="block text-xs font-bold uppercase tracking-wider text-[#17191B] mb-2"
                  >
                    Optional Project Photographs (Max 3 · JPG/PNG/WEBP · 5 MB each)
                  </label>
                  <label
                    htmlFor="projectPhotos"
                    className="inline-flex items-center gap-3 py-3 text-sm font-semibold text-[#202428] hover:text-[#F07832] border-b border-dashed border-[#77818A] cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 text-[#F07832]" aria-hidden="true" />
                    <span>Select site photographs from your device</span>
                  </label>
                  <input
                    id="projectPhotos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {photos.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-6">
                      {photos.map((item, idx) => (
                        <div key={item.previewUrl} className="relative group">
                          <img
                            src={item.previewUrl}
                            alt={`Uploaded project preview ${idx + 1}`}
                            className="w-28 h-20 object-cover bg-[#17191B]"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            aria-label={`Remove photograph ${idx + 1}`}
                            className="mt-1 text-xs font-semibold text-[#C76632] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3 h-3" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {validationError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 py-3 border-b-2 border-[#C76632] text-sm font-medium text-[#991b1b]"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{validationError}</span>
                  </div>
                )}

                {serverResult && (
                  <div
                    role="status"
                    className="py-5 border-y-2 border-[#17191B] text-[#17191B] space-y-2"
                  >
                    <div className="flex items-center gap-2 font-display font-bold text-lg">
                      <CheckCircle2 className="w-5 h-5 text-[#F07832]" aria-hidden="true" />
                      <span>
                        Enquiry Logged · Reference {serverResult.referenceId}
                      </span>
                    </div>
                    <p className="text-sm text-[#202428] leading-relaxed">
                      {serverResult.message}
                    </p>
                    {!serverResult.smtpDispatched && (
                      <p className="text-sm font-semibold text-[#C76632]">
                        Need immediate contact? Message{' '}
                        <a
                          href={BRAND.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {BRAND.instagramHandle} on Instagram
                        </a>{' '}
                        and share reference {serverResult.referenceId}.
                      </p>
                    )}
                  </div>
                )}

                <div className="pt-2">
                  <BorderlessCTA
                    type="submit"
                    tone="orange"
                    size="lg"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'SUBMITTING ENQUIRY...'
                      : 'REQUEST A PLUMBING QUOTE'}
                  </BorderlessCTA>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN LIGHTBOX FOR GALLERY INSPECTION */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#0C0D0F]/95 flex flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F07832]">
                {lightboxItem.category}
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">
                {lightboxItem.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close full-screen preview"
              className="p-3 text-white hover:text-[#F07832] transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-6 overflow-hidden">
            <BrandImage
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <p className="text-sm text-[#B9C0C6] max-w-3xl">
            {lightboxItem.caption}
          </p>
        </div>
      )}
    </div>
  );
}
