import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import {
  Home,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Wind,
  Sparkles,
  HeartPulse,
  Gauge,
  Calendar,
  Star,
  BadgeCheck,
  Fan,
  Filter,
  Building2,
} from "lucide-react";

import "../arss.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";

// Newly generated unbranded photorealistic air duct cleaning hero + clean supporting imagery
import airDuctHeroImg from "../assets/services/air-duct-hero.jpg";
import cleanInteriorImg from "../assets/gallery/Fireplace-Sofas-Living-Room-Beams-High-Ceiling-Mid-Century-House-Lincoln-Massachusetts.jpg";
import portfolioCleanImg from "../assets/gallery/portfolio-5-1.jpg";
import inspectionImg from "../assets/gallery/Depositphotos_11106229_l-2015.jpg";

export const Route = createFileRoute("/air-duct-cleaning")({
  head: buildPageHead({
    title: "Air Duct Cleaning Services Dallas-Fort Worth TX | ARSS Construction",
    description:
      "Professional residential & commercial HVAC air duct cleaning in DFW. Negative-air HEPA vacuuming, rotary brushing, dryer vent cleaning, and post-remodel indoor air sanitization.",
    path: "/air-duct-cleaning",
    keywords: [
      "air duct cleaning Dallas TX",
      "HVAC duct cleaning DFW",
      "commercial air duct cleaning Texas",
      "dryer vent cleaning Dallas",
      "post construction duct cleaning",
      "indoor air quality Dallas Fort Worth",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Air Duct Cleaning", url: "/air-duct-cleaning" },
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Air Duct Cleaning Services",
        serviceType: "HVAC Air Duct Cleaning & Indoor Air Sanitization",
        provider: {
          "@type": "GeneralContractor",
          name: "ARSS Construction",
          url: "https://arssconstruction.com",
          telephone: "+14693605805",
        },
        description:
          "Whole-home and commercial HVAC air duct cleaning, rotary brushing, negative-pressure HEPA dust extraction, antimicrobial fogging, and dryer vent clearing in Dallas-Fort Worth.",
      },
    ],
  }),
  component: AirDuctCleaningPage,
});

function GoogleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.94 0 12s.45 3.84 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

function AirDuctCleaningPage() {
  const airDuctReviews = [
    {
      author: "Samantha Reynolds",
      initials: "SR",
      avatarColor: "#0284c7",
      location: "Allen, TX",
      role: "Verified Homeowner",
      title: "Immediate relief for our family's seasonal allergies",
      quote:
        "After moving into our home in Allen, we noticed heavy dust settling on furniture daily. ARSS cleaned every supply trunk, return plenum, and register with HEPA negative-air vacuums and showed us crystal-clear before-and-after inspection photos.",
    },
    {
      author: "Omar Al-Mansoor",
      initials: "OA",
      avatarColor: "#059669",
      location: "Irving, TX",
      role: "Medical Office Administrator",
      title: "Thorough commercial duct sanitization with zero mess",
      quote:
        "ARSS serviced the complete ductwork across our 8,000 sq ft clinic over the weekend. They protected every exam room, eliminated lingering post-renovation drywall dust, and improved HVAC airflow across all zones.",
    },
    {
      author: "Patricia Jenkins",
      initials: "PJ",
      avatarColor: "#d97706",
      location: "McKinney, TX",
      role: "Homeowner",
      title: "Cleared smoke odor and debris from our entire HVAC system",
      quote:
        "Following a small kitchen fire, smoke odor kept circulating whenever the AC kicked on. ARSS deep-cleaned and sanitized all ductwork, coils, and returns—now the house smells completely fresh again.",
    },
  ];

  const airBenefits = [
    {
      icon: HeartPulse,
      title: "Allergen, Dust & Pollen Removal",
      desc: "Eliminates accumulated North Texas cedar pollen, pet dander, construction drywall dust, and airborne irritants trapped inside supply and return lines.",
    },
    {
      icon: Gauge,
      title: "Higher HVAC Efficiency & Lower Bills",
      desc: "Removing heavy debris buildup from blower wheels, coils, and trunk lines restores unrestricted airflow so your AC runs cooler with less strain.",
    },
    {
      icon: Sparkles,
      title: "Post-Fire & Post-Remodel Sanitization",
      desc: "Essential after remodeling, water mitigation, or smoke exposure—neutralizes lingering soot particles, musty odors, and microbial contaminants.",
    },
    {
      icon: Building2,
      title: "Residential & Commercial HVAC Systems",
      desc: "Equipped for single-family homes, luxury estates, retail centers, schools, medical clinics, and multi-zone commercial ductwork across DFW.",
    },
  ];

  return (
    <div className="arss-exact-page general-construction-page">
      <Header />

      {/* 1. Hero Banner */}
      <section className="gc-hero-section">
        <div
          className="gc-hero-bg"
          style={{ backgroundImage: `url(${airDuctHeroImg})` }}
          aria-hidden="true"
        />
        <div className="gc-hero-overlay" aria-hidden="true" />

        <div className="gc-hero-container">
          <nav className="gc-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="gc-breadcrumb-link">
              <Home size={14} />
              <span>Home</span>
            </a>
            <ChevronRight size={13} className="gc-breadcrumb-sep" />
            <span className="gc-breadcrumb-current">Air Duct Cleaning</span>
          </nav>

          <div className="gc-hero-kicker">
            <span className="gc-hero-kicker-dot" />
            <span>INDOOR AIR QUALITY &amp; HVAC SANITIZATION • DFW</span>
          </div>

          <h1 className="gc-hero-title">Air Duct Cleaning Services</h1>
          <p className="gc-hero-subtitle">
            Breathe Cleaner, Healthier Indoor Air Every Day. Deep negative-pressure HEPA duct extraction, rotary agitation, dryer vent clearing, and EPA-registered sanitization for Texas homes and commercial facilities.
          </p>

          <div className="gc-hero-meta-strip">
            <div className="gc-hm-item">
              <Wind size={15} className="gc-hm-icon" />
              <span>Negative-Air HEPA Extraction &amp; Rotary Brushing</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <ShieldCheck size={15} className="gc-hm-icon" />
              <span>Before &amp; After Camera Verification</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <MapPin size={15} className="gc-hm-icon" />
              <span>Serving Dallas, Plano, Frisco, Richardson &amp; All DFW</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Narrative */}
      <section className="gc-story-section">
        <div className="gc-container">
          <div className="gc-story-grid">
            <div className="gc-story-content">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>CLEANER AIR. STRONGER AIRFLOW.</span>
              </div>

              <h2 className="gc-story-heading">
                Thorough Source-Removal Air Duct Cleaning for Homes &amp; Businesses
              </h2>

              <div className="gc-story-text">
                <p>
                  Your HVAC ductwork acts as the respiratory system of your property—circulating conditioned air through every room five to seven times each day. Over time, North Texas dust, pollen, pet dander, construction sawdust, and post-water or fire particulates build up inside supply trunks, return chases, and air handler plenums.
                </p>
                <p>
                  At <strong>ARSS Construction</strong>, we never rely on quick surface vacuuming or bait-and-switch pricing. Our trained technicians use commercial-grade negative-air HEPA containment vacuums paired with soft-bristle rotary brushes and compressed-air whips to agitate and extract contaminants from every vent, main trunk line, and return box—leaving your living spaces spotless and your HVAC system running at peak efficiency.
                </p>
              </div>

              <div className="gc-story-actions">
                <a href="/request-inspection" className="gc-btn-book">
                  <Calendar size={17} />
                  <span>Book Air Duct Cleaning</span>
                  <ArrowRight size={16} />
                </a>
                <a href="tel:4693605805" className="gc-btn-phone">
                  <PhoneCall size={17} />
                  <span>Call (469) 360-5805</span>
                </a>
              </div>

              <div className="gc-guarantee-row">
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Supply &amp; Return Trunk Lines</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Dryer Vent Fire-Hazard Clearing</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Post-Remodel &amp; Smoke Cleanup</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Upfront Flat-Rate Transparency</span>
                </div>
              </div>
            </div>

            <div className="gc-story-media">
              <div className="gc-media-frame">
                <img
                  src={airDuctHeroImg}
                  alt="Technician cleaning residential ceiling air duct register and galvanized ductwork with HEPA brush vacuum"
                  className="gc-media-img"
                />
                <div className="gc-media-overlay" />

                <div className="gc-floating-badge">
                  <Fan size={26} className="gc-fb-icon" />
                  <div>
                    <span className="gc-fb-number">99.97% HEPA Capture</span>
                    <span className="gc-fb-label">Source-Removal Duct Cleaning</span>
                  </div>
                </div>

                <div className="gc-corner-badge">
                  <span>Clean Air Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three-Stage Cleaning Process */}
      <section className="gc-pillars-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>OUR 3-STAGE SOURCE-REMOVAL PROTOCOL</span>
            </div>
            <h2 className="gc-section-title">
              Precision Ductwork Cleaning Without the Mess
            </h2>
            <p className="gc-section-lead-text">
              We protect your floors and furnishings with drop cloths, place your entire duct network under negative pressure, and verify spotless interior ductwork before we wrap up.
            </p>
          </div>

          <div className="gc-pillars-grid">
            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={airDuctHeroImg}
                  alt="Rotary brush agitation and HEPA vacuuming inside residential HVAC vents"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">01</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Wind size={22} />
                </div>
                <h3 className="gc-pillar-title">Negative-Air Containment &amp; Agitation</h3>
                <p className="gc-pillar-desc">
                  Each register is sealed while our high-CFM HEPA vacuum pulls continuous negative pressure, ensuring loosened dust and allergens are captured—never blown into your rooms.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Rotary Brush &amp; Compressed-Air Whip Scrubbing</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>All Supply Diffusers &amp; Return Grilles Washed</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Safe for Both Sheet Metal &amp; Flex Ducts</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={cleanInteriorImg}
                  alt="Clean bright modern home living room with purified indoor air quality"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">02</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Filter size={22} />
                </div>
                <h3 className="gc-pillar-title">Plenum, Coil &amp; Antimicrobial Care</h3>
                <p className="gc-pillar-desc">
                  We clean the main supply/return plenums, inspect evaporator coil housing and blower compartments, and apply optional botanical EPA-registered sanitizers for odor control.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Main Trunk Line &amp; Plenum Vacuuming</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Smoke, Pet &amp; Musty Odor Neutralization</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Zero Harsh Chemical Residues</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={portfolioCleanImg}
                  alt="Clean renovated modern residential home protected by dryer vent and duct maintenance"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">03</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="gc-pillar-title">Dryer Vent &amp; Post-Build Clearing</h3>
                <p className="gc-pillar-desc">
                  Pair your air duct service with full dryer vent lint extraction to eliminate fire hazards, shorten drying cycles, and clear fine drywall dust after remodeling.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Roof &amp; Exterior Dryer Exhaust Clearing</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Post-Renovation Drywall Dust Removal</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Airflow Verification &amp; Filter Check</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Key Benefits */}
      <section className="gc-sectors-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>WHY CLEAN YOUR AIR DUCTS</span>
            </div>
            <h2 className="gc-section-title">
              Healthier Living Spaces &amp; Peak HVAC Performance
            </h2>
            <p className="gc-section-lead-text">
              Routine duct cleaning every 3 to 5 years—and immediately after remodeling or water/fire restoration—protects your family's health and extends HVAC lifespan.
            </p>
          </div>

          <div className="gc-sectors-grid">
            {airBenefits.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="gc-sector-card">
                  <div className="gc-sector-icon-wrap">
                    <IconComp size={24} />
                  </div>
                  <h3 className="gc-sector-title">{item.title}</h3>
                  <p className="gc-sector-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Inspection Showcase */}
      <section className="gc-eval-section">
        <div className="gc-container">
          <div className="gc-eval-card">
            <div className="gc-eval-img-col">
              <img
                src={inspectionImg}
                alt="Indoor air duct visual inspection and airflow diagnostic check"
                className="gc-eval-img"
              />
              <div className="gc-eval-img-overlay" />
              <div className="gc-eval-badge">
                <ShieldCheck size={16} />
                <span>Photo-Verified Results</span>
              </div>
            </div>
            <div className="gc-eval-text-col">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>WHEN TO SCHEDULE DUCT CLEANING</span>
              </div>
              <h3 className="gc-eval-heading">
                Signs Your Ductwork Needs Professional Cleaning
              </h3>
              <p className="gc-eval-desc">
                If you notice dust blowing from supply vents, uneven airflow between rooms, persistent musty or smoky odors, allergy flare-ups indoors, or recently completed home renovations, your duct lines likely harbor heavy hidden buildup. We show you before-and-after photos so you see the exact results.
              </p>
              <div className="gc-eval-bullets">
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>After Kitchen, Bath, Drywall, or Flooring Remodeling</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Following Fire Smoke Exposure or Water Mitigation</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Before Moving Into a Newly Purchased Home or Commercial Suite</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="gc-reviews-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>TESTIMONIALS &amp; REPUTATION</span>
            </div>
            <h2 className="gc-section-title">
              What DFW Clients Say About Our Air Duct Cleaning
            </h2>
            <div className="gc-google-badge">
              <GoogleIcon size={20} />
              <div className="gc-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="gc-gb-score">5.0 Star Rated on Google</span>
              <span className="gc-gb-verified">• Verified Indoor Air Quality Pros</span>
            </div>
          </div>

          <div className="gc-reviews-grid">
            {airDuctReviews.map((rev, idx) => (
              <div key={idx} className="gc-review-card">
                <div className="gc-rc-header">
                  <div
                    className="gc-rc-avatar"
                    style={{ backgroundColor: rev.avatarColor }}
                  >
                    {rev.initials}
                  </div>
                  <div className="gc-rc-author-info">
                    <div className="gc-rc-author-name">
                      {rev.author}
                      <BadgeCheck size={14} className="text-sky-500 inline ml-1" />
                    </div>
                    <div className="gc-rc-author-meta">{rev.role}</div>
                    <div className="gc-rc-author-loc">{rev.location}</div>
                  </div>
                </div>

                <div className="gc-rc-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <h4 className="gc-rc-title">"{rev.title}"</h4>
                <p className="gc-rc-quote">"{rev.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Need Help Callout */}
      <section className="gc-help-section">
        <div className="gc-container">
          <div className="gc-help-card">
            <div className="gc-help-grid">
              <div className="gc-help-info">
                <div className="gc-section-kicker gc-help-kicker">
                  <span className="gc-kicker-dot" />
                  <span>GET IN TOUCH WITH OUR TEAM</span>
                </div>

                <h3 className="gc-help-title">Need Help?</h3>
                <p className="gc-help-text">
                  Give us a call/text or fill out our instant quote form to get in contact with us, we will respond as soon as we can.
                </p>

                <div className="gc-help-contacts">
                  <div className="gc-contact-block">
                    <div className="gc-cb-icon-wrap">
                      <PhoneCall size={20} />
                    </div>
                    <div>
                      <div className="gc-cb-label">Give us a call</div>
                      <a href="tel:4693605805" className="gc-cb-val">
                        (469) 360-5805
                      </a>
                    </div>
                  </div>

                  <div className="gc-contact-block">
                    <div className="gc-cb-icon-wrap">
                      <Mail size={20} />
                    </div>
                    <div>
                      <a
                        href="mailto:support@arssconstruction.com"
                        className="gc-cb-mail-link"
                      >
                        Leave a message
                      </a>
                      <a
                        href="mailto:support@arssconstruction.com"
                        className="gc-cb-val"
                      >
                        support@arssconstruction.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="gc-help-actions">
                  <a href="/request-inspection" className="gc-btn-quote">
                    <Calendar size={17} />
                    <span>Schedule Air Duct Service</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="gc-help-sidebar">
                <div className="gc-dispatch-card">
                  <div className="gc-dc-head">
                    <div className="gc-dc-badge">
                      <span className="gc-dc-pulse" />
                      <span>Same-Week Duct Appointments</span>
                    </div>
                  </div>
                  <h4 className="gc-dc-title">DFW Clean Air Service Desk</h4>
                  <p className="gc-dc-text">
                    Upfront residential and commercial air duct cleaning estimates with zero hidden upsells across Dallas-Fort Worth.
                  </p>

                  <div className="gc-dc-details">
                    <div className="gc-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>Dallas, Plano, Frisco, McKinney, Allen &amp; DFW</span>
                    </div>
                    <div className="gc-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>Flexible Weekday &amp; Weekend Scheduling</span>
                    </div>
                    <div className="gc-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>Licensed, Insured &amp; Satisfaction Guaranteed</span>
                    </div>
                  </div>

                  <a href="/contact" className="gc-dc-btn">
                    <span>Contact Clean Air Desk</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
