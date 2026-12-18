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
  Droplets,
  Fan,
  Thermometer,
  FileCheck2,
  Calendar,
  Star,
  BadgeCheck,
  AlertTriangle,
  Waves,
  Sparkles,
} from "lucide-react";

import "../arss.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";

// 100% Water Extraction & Drying dedicated unbranded imagery
import waterExtractionHeroImg from "../assets/services/water-extraction-hero.jpg";
import waterDryingImg from "../assets/services/water-extraction-drying.jpg";
import waterCavityDryingImg from "../assets/services/water-restoration-hero.jpg";
import moldPreventionImg from "../assets/gallery/black-Mold-services.jpg";

export const Route = createFileRoute("/water-extraction-and-drying")({
  head: buildPageHead({
    title: "24/7 Water Extraction and Drying Services DFW TX | ARSS Construction",
    description:
      "Rapid 24/7 emergency water extraction, flood water removal, structural drying, dehumidification, and thermal moisture mapping across Dallas-Fort Worth. Call (469) 360-5805.",
    path: "/water-extraction-and-drying",
    keywords: [
      "water extraction Dallas TX",
      "structural drying DFW",
      "emergency flood water removal Texas",
      "burst pipe cleanup Dallas Fort Worth",
      "commercial dehumidification Dallas",
      "24/7 water mitigation contractor Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Water Extraction and Drying", url: "/water-extraction-and-drying" },
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "EmergencyService",
        name: "Water Extraction and Drying Services",
        serviceType: "24/7 Emergency Water Extraction & Structural Drying",
        provider: {
          "@type": "GeneralContractor",
          name: "ARSS Construction",
          url: "https://arssconstruction.com",
          telephone: "+14693605805",
        },
        description:
          "Immediate 24/7 standing water extraction, hardwood & subfloor drying, LGR commercial dehumidification, infrared moisture mapping, mold prevention, and insurance billing across Dallas-Fort Worth.",
      },
    ],
  }),
  component: WaterExtractionAndDryingPage,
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

function WaterExtractionAndDryingPage() {
  const extractionReviews = [
    {
      author: "Brandon Hughes",
      initials: "BH",
      avatarColor: "#0284c7",
      location: "Carrollton, TX",
      role: "Verified Homeowner",
      title: "Arrived at 2 AM and saved our hardwood flooring",
      quote:
        "An upstairs supply line ruptured while we were asleep and flooded our living room. ARSS arrived in 35 minutes, extracted hundreds of gallons, set up low-profile air movers and commercial dehumidifiers, and monitored moisture daily until every joist was dry.",
    },
    {
      author: "Monica Alvarez",
      initials: "MA",
      avatarColor: "#059669",
      location: "Dallas, TX",
      role: "Office Suite Manager",
      title: "Zero business downtime after roof storm leak",
      quote:
        "Heavy rain soaked two conference rooms and our lobby carpet over the weekend. ARSS extracted the water, ran LGR dehumidifiers, sanitized everything, and gave our insurance carrier complete moisture logs so the claim sailed right through.",
    },
    {
      author: "Steven Gallagher",
      initials: "SG",
      avatarColor: "#d97706",
      location: "Lewisville, TX",
      role: "Homeowner",
      title: "Thermal cameras caught hidden moisture behind kitchen cabinets",
      quote:
        "Other guys would have missed the soaked insulation behind our pantry wall. ARSS mapped every wet pocket with thermal imaging, dried the framing completely with zero mold, and put our kitchen back together flawlessly.",
    },
  ];

  const emergencyScenarios = [
    {
      icon: Waves,
      title: "Burst Pipes & Supply Line Failures",
      desc: "Immediate shutoff support, high-volume water extraction, and cavity drying for frozen pipes, water heater ruptures, and washing machine floods.",
    },
    {
      icon: Droplets,
      title: "Storm Runoff & Roof Leak Flooding",
      desc: "Rapid standing water removal, ceiling stabilization, wet insulation extraction, and antimicrobial treatment after severe North Texas storms.",
    },
    {
      icon: Thermometer,
      title: "Hardwood & Subfloor Rescue Drying",
      desc: "Targeted injectidry wall-cavity systems, hardwood drying mats, and controlled LGR dehumidification designed to prevent cupping, warping, and delamination.",
    },
    {
      icon: FileCheck2,
      title: "Insurance-Ready Moisture Logs",
      desc: "Daily psychrometric readings, thermal camera evidence, and Xactimate-formatted documentation delivered directly to your insurance adjuster.",
    },
  ];

  return (
    <div className="arss-exact-page general-construction-page">
      <Header />

      {/* 1. Hero Banner */}
      <section className="gc-hero-section">
        <div
          className="gc-hero-bg"
          style={{ backgroundImage: `url(${waterExtractionHeroImg})` }}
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
            <span className="gc-breadcrumb-current">
              Water Extraction and Drying
            </span>
          </nav>

          <div className="gc-hero-kicker">
            <span className="gc-hero-kicker-dot" />
            <span>24/7 EMERGENCY WATER MITIGATION • 60-MIN DFW DISPATCH</span>
          </div>

          <h1 className="gc-hero-title">Water Extraction and Drying</h1>
          <p className="gc-hero-subtitle">
            Every Minute Counts When Water Invades Your Property. High-powered truck-mounted extraction, scientific structural drying, thermal moisture tracking, and seamless turnkey rebuilds across Dallas-Fort Worth.
          </p>

          <div className="gc-hero-meta-strip">
            <div className="gc-hm-item">
              <Clock size={15} className="gc-hm-icon" />
              <span>24/7 Rapid Dispatch • On-Site in &lt; 60 Minutes</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <ShieldCheck size={15} className="gc-hm-icon" />
              <span>Direct Insurance Billing &amp; Moisture Logs</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <MapPin size={15} className="gc-hm-icon" />
              <span>Serving All Dallas, Collin, Tarrant &amp; Denton Counties</span>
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
                <span>RAPID MITIGATION PREVENTS SECONDARY DAMAGE</span>
              </div>

              <h2 className="gc-story-heading">
                Fast Standing Water Extraction &amp; Certified Structural Drying
              </h2>

              <div className="gc-story-text">
                <p>
                  Standing water spreads rapidly into subfloors, base plates, drywall cavities, and cabinetry—and within 24 to 48 hours, trapped moisture can trigger structural swelling and microbial mold growth. At <strong>ARSS Construction</strong>, our 24/7 emergency response teams mobilize immediately across the Dallas-Fort Worth Metroplex to extract water fast and stabilize your home or commercial property.
                </p>
                <p>
                  Physical extraction is up to 1,200 times more efficient than evaporation alone. We begin with weighted commercial extractors and submersible pumps to remove bulk water, then deploy precisely balanced low-profile centrifugal air movers and commercial Low-Grain Refrigerant (LGR) dehumidifiers. Every day, our technicians record moisture levels in wood framing, drywall, and flooring until your structure reaches verified dry-standard equilibrium—followed seamlessly by any needed reconstruction.
                </p>
              </div>

              <div className="gc-story-actions">
                <a href="tel:4693605805" className="gc-btn-book">
                  <PhoneCall size={17} />
                  <span>Emergency Dispatch: (469) 360-5805</span>
                  <ArrowRight size={16} />
                </a>
                <a href="/request-inspection" className="gc-btn-phone">
                  <Calendar size={17} />
                  <span>Book Inspection</span>
                </a>
              </div>

              <div className="gc-guarantee-row">
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>24/7 Emergency Standing Water Removal</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Commercial Air Movers &amp; LGR Dehumidifiers</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Thermal Camera Moisture Verification</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Antimicrobial &amp; Mold Prevention</span>
                </div>
              </div>
            </div>

            <div className="gc-story-media">
              <div className="gc-media-frame">
                <img
                  src={waterDryingImg}
                  alt="Commercial low-profile air movers and dehumidifier performing structural drying on hardwood floors"
                  className="gc-media-img"
                />
                <div className="gc-media-overlay" />

                <div className="gc-floating-badge">
                  <Fan size={26} className="gc-fb-icon" />
                  <div>
                    <span className="gc-fb-number">24/7 Rapid Drying</span>
                    <span className="gc-fb-label">Scientific Psychrometric Control</span>
                  </div>
                </div>

                <div className="gc-corner-badge">
                  <span>24/7 Emergency</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three-Phase Extraction & Drying Protocol */}
      <section className="gc-pillars-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>OUR SCIENTIFIC MITIGATION PROCESS</span>
            </div>
            <h2 className="gc-section-title">
              From Flooded Floors to Verified Dry Equilibrium
            </h2>
            <p className="gc-section-lead-text">
              We combine aggressive water extraction with disciplined daily moisture monitoring so nothing stays hidden inside walls, subfloors, or cabinetry.
            </p>
          </div>

          <div className="gc-pillars-grid">
            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterExtractionHeroImg}
                  alt="Technician extracting standing flood water from oak hardwood floors with stainless commercial wand"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">01</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Droplets size={22} />
                </div>
                <h3 className="gc-pillar-title">Immediate Water Extraction</h3>
                <p className="gc-pillar-desc">
                  High-capacity truck-mounted vacuums, submersible pumps, and weighted extraction tools pull water rapidly from carpets, pads, hardwood, and tile.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Stops Lateral Migration Into Dry Rooms</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Contents Protection &amp; Furniture Blocking</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Category 1, 2 &amp; 3 Water Safety Protocols</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterDryingImg}
                  alt="Active structural drying with commercial centrifugal air movers and dehumidifier"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">02</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Fan size={22} />
                </div>
                <h3 className="gc-pillar-title">Engineered Structural Drying</h3>
                <p className="gc-pillar-desc">
                  Calculated airflow geometry paired with commercial LGR dehumidifiers extracts bound moisture from studs, subfloors, baseboards, and drywall cavities.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Low-Profile Centrifugal Air Movers</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Commercial LGR Dehumidification Units</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Daily Digital Hygrometer &amp; Moisture Logs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterCavityDryingImg}
                  alt="Wall cavity moisture verification and commercial HEPA air scrubbing during structural drying"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">03</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Sparkles size={22} />
                </div>
                <h3 className="gc-pillar-title">Sanitization &amp; Turnkey Rebuild</h3>
                <p className="gc-pillar-desc">
                  Once dry targets are verified, we apply antimicrobial treatments to inhibit mold and seamlessly transition to drywall, flooring, trim, and paint restoration.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>EPA-Registered Antimicrobial Sanitization</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Single-Source Drywall, Trim &amp; Flooring Rebuild</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Direct Carrier &amp; Adjuster Coordination</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Emergency Scenarios */}
      <section className="gc-sectors-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>EMERGENCY WATER SCENARIOS WE RESOLVE</span>
            </div>
            <h2 className="gc-section-title">
              Ready for Every Residential &amp; Commercial Water Loss
            </h2>
            <p className="gc-section-lead-text">
              Whether a single appliance hose bursts or a storm floods an entire commercial floorplate, ARSS scales equipment and manpower immediately.
            </p>
          </div>

          <div className="gc-sectors-grid">
            {emergencyScenarios.map((item, idx) => {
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

      {/* 5. Mold Prevention & Hidden Moisture Showcase */}
      <section className="gc-eval-section">
        <div className="gc-container">
          <div className="gc-eval-card">
            <div className="gc-eval-img-col">
              <img
                src={moldPreventionImg}
                alt="Hidden moisture inspection and mold prevention after water extraction"
                className="gc-eval-img"
              />
              <div className="gc-eval-img-overlay" />
              <div className="gc-eval-badge">
                <AlertTriangle size={16} />
                <span>24–48 Hr Mold Prevention Window</span>
              </div>
            </div>
            <div className="gc-eval-text-col">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>PROTECTING STRUCTURAL HEALTH</span>
              </div>
              <h3 className="gc-eval-heading">
                Finding Hidden Water Before Mold Takes Hold
              </h3>
              <p className="gc-eval-desc">
                Even when floors look dry to the naked eye, water wicks up inside drywall paper, under kitchen toe-kicks, and beneath floating flooring. Our pinless moisture meters and infrared cameras pinpoint every saturated cavity so we dry your structure completely and prevent costly secondary mold remediation.
              </p>
              <div className="gc-eval-bullets">
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Thermal Infrared Imaging Behind Cabinets &amp; Walls</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>HEPA Air Scrubbing to Capture Airborne Spores</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Full Photo &amp; Moisture Documentation for Insurance Claims</span>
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
              What DFW Property Owners Say About Our Rapid Drying
            </h2>
            <div className="gc-google-badge">
              <GoogleIcon size={20} />
              <div className="gc-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="gc-gb-score">5.0 Star Rated on Google</span>
              <span className="gc-gb-verified">• Verified 24/7 Emergency Restoration</span>
            </div>
          </div>

          <div className="gc-reviews-grid">
            {extractionReviews.map((rev, idx) => (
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
                  <span>24/7 RAPID EMERGENCY RESPONSE</span>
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
                    <span>Request Emergency Water Dispatch</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="gc-help-sidebar">
                <div className="gc-dispatch-card">
                  <div className="gc-dc-head">
                    <div className="gc-dc-badge">
                      <span className="gc-dc-pulse" />
                      <span>Extraction Crews On Standby 24/7</span>
                    </div>
                  </div>
                  <h4 className="gc-dc-title">DFW Water Mitigation Command</h4>
                  <p className="gc-dc-text">
                    Immediate deployment of extraction trucks, commercial air movers, LGR dehumidifiers, and insurance-ready estimators across North Texas.
                  </p>

                  <div className="gc-dc-details">
                    <div className="gc-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>Dallas, Fort Worth, Plano, Frisco, Allen &amp; DFW</span>
                    </div>
                    <div className="gc-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>24 Hours / 7 Days • &lt; 60 Min Response</span>
                    </div>
                    <div className="gc-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>All Major Insurance Carriers Accepted</span>
                    </div>
                  </div>

                  <a href="/contact" className="gc-dc-btn">
                    <span>Contact Dispatch Center</span>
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
