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
  Waves,
  Droplets,
  Fan,
  Thermometer,
  FileCheck2,
  Calendar,
  Star,
  BadgeCheck,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

import "../arss.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";

// 100% Water Damage Restoration dedicated unbranded imagery
import waterRestorationHeroImg from "../assets/services/water-restoration-hero.jpg";
import waterExtractionHeroImg from "../assets/services/water-extraction-hero.jpg";
import waterDryingDetailImg from "../assets/services/water-extraction-drying.jpg";
import moldRemediationImg from "../assets/gallery/black-Mold-services.jpg";

export const Route = createFileRoute("/water-damage-restoration")({
  head: buildPageHead({
    title: "Water Damage Restoration Services Dallas-Fort Worth TX | ARSS Construction",
    description:
      "24/7 residential & commercial water damage restoration across Dallas-Fort Worth. Rapid flood mitigation, drywall flood cuts, moisture detection, sanitization & direct insurance billing.",
    path: "/water-damage-restoration",
    keywords: [
      "water damage restoration Dallas TX",
      "flood damage restoration DFW",
      "emergency water mitigation Texas",
      "burst pipe restoration Dallas Fort Worth",
      "commercial water damage repair DFW",
      "water damage cleanup contractor Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Water Damage Restoration", url: "/water-damage-restoration" },
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "EmergencyService",
        name: "Water Damage Restoration Services",
        serviceType: "24/7 Emergency Water Damage Restoration & Mitigation",
        provider: {
          "@type": "GeneralContractor",
          name: "ARSS Construction",
          url: "https://arssconstruction.com",
          telephone: "+14693605805",
        },
        description:
          "Full-service residential and commercial water damage restoration, emergency flood mitigation, cavity drying, antimicrobial sanitization, and insurance claim documentation in Dallas-Fort Worth.",
      },
    ],
  }),
  component: WaterDamageRestorationPage,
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

function WaterDamageRestorationPage() {
  const restorationReviews = [
    {
      author: "Elizabeth Monroe",
      initials: "EM",
      avatarColor: "#0284c7",
      location: "Plano, TX",
      role: "Verified Homeowner",
      title: "Saved our home after a major upstairs pipe rupture",
      quote:
        "Water poured through our kitchen ceiling and down the hallway walls. ARSS was on-site in 40 minutes, executed surgical flood cuts, deployed HEPA air scrubbers and dehumidifiers, and handled every photo and moisture log for our insurance adjuster.",
    },
    {
      author: "Derrick Thornton",
      initials: "DT",
      avatarColor: "#059669",
      location: "Dallas, TX",
      role: "Commercial Property Director",
      title: "Fast, disciplined commercial water mitigation",
      quote:
        "A fire sprinkler line failure flooded two suites in our office building overnight. ARSS stabilized the entire floor before morning business hours, eliminated every moisture pocket, and prevented mold across 6,000 square feet.",
    },
    {
      author: "Karen Whitfield",
      initials: "KW",
      avatarColor: "#d97706",
      location: "Frisco, TX",
      role: "Homeowner",
      title: "Compassionate team during a stressful flood emergency",
      quote:
        "Coming home to ankle-deep water from a burst water heater is terrifying. ARSS walked us through every step calmly, protected our furniture, dried the wood framing completely, and transitioned smoothly into full reconstruction.",
    },
  ];

  const restorationCapabilities = [
    {
      icon: Waves,
      title: "24/7 Emergency Flood & Leak Mitigation",
      desc: "Immediate water source stabilization, rapid bulk extraction, contents elevation, and containment barriers for clean, gray, and black water losses.",
    },
    {
      icon: Thermometer,
      title: "Thermal Imaging & Moisture Mapping",
      desc: "Infrared cameras and calibrated pin/pinless moisture meters trace hidden migration inside wall studs, ceilings, subfloors, and cabinetry.",
    },
    {
      icon: Sparkles,
      title: "Antimicrobial Sanitization & Odor Control",
      desc: "Hospital-grade EPA-registered disinfectants, HEPA air scrubbing, and odor neutralization to protect indoor air quality and prevent mold growth.",
    },
    {
      icon: FileCheck2,
      title: "Direct Insurance Adjuster Coordination",
      desc: "Complete Xactimate estimates, timestamped photo journals, and daily psychrometric drying logs prepared directly for all major Texas insurers.",
    },
  ];

  return (
    <div className="arss-exact-page general-construction-page">
      <Header />

      {/* 1. Hero Banner */}
      <section className="gc-hero-section">
        <div
          className="gc-hero-bg"
          style={{ backgroundImage: `url(${waterRestorationHeroImg})` }}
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
              Water Damage Restoration
            </span>
          </nav>

          <div className="gc-hero-kicker">
            <span className="gc-hero-kicker-dot" />
            <span>24/7 CERTIFIED WATER MITIGATION • DFW METROPLEX</span>
          </div>

          <h1 className="gc-hero-title">Water Damage Restoration</h1>
          <p className="gc-hero-subtitle">
            Complete Emergency Water Mitigation, Cavity Drying &amp; Structural Stabilization Across Dallas-Fort Worth. Rapid 60-minute response to stop damage, prevent mold, and protect your property value.
          </p>

          <div className="gc-hero-meta-strip">
            <div className="gc-hm-item">
              <Clock size={15} className="gc-hm-icon" />
              <span>24/7 Emergency Dispatch • &lt; 60 Min On-Site</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <ShieldCheck size={15} className="gc-hm-icon" />
              <span>Direct Insurance Billing &amp; Xactimate Docs</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <MapPin size={15} className="gc-hm-icon" />
              <span>Serving Dallas, Fort Worth, Plano, Frisco &amp; All DFW</span>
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
                <span>RAPID RECOVERY FROM WATER DISASTERS</span>
              </div>

              <h2 className="gc-story-heading">
                Comprehensive Residential &amp; Commercial Water Damage Restoration in Texas
              </h2>

              <div className="gc-story-text">
                <p>
                  When a burst pipe, slab leak, roof storm breach, or overflowing appliance floods your home or commercial building, water penetrates drywall, insulation, framing lumber, and subfloors within minutes. Left untreated, hidden moisture warps structural materials and triggers aggressive mold colonies in as little as 24 to 48 hours.
                </p>
                <p>
                  At <strong>ARSS Construction</strong>, our certified restoration specialists deliver end-to-end water damage restoration built on industry-leading science and compassionate service. From initial emergency containment, bulk extraction, and surgical drywall flood cuts to commercial dehumidification, HEPA air filtration, and complete insurance claim documentation, we stabilize your property fast and prepare every surface cleanly for seamless <a href="/water-damage-reconstruction" className="text-amber-600 underline font-semibold">water damage reconstruction</a>.
                </p>
              </div>

              <div className="gc-story-actions">
                <a href="tel:4693605805" className="gc-btn-book">
                  <PhoneCall size={17} />
                  <span>24/7 Dispatch: (469) 360-5805</span>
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
                  <span>24/7 Rapid Flood Mitigation</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Precision Wall Cavity Drying</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>HEPA Filtration &amp; Sanitization</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>All Major Insurance Accepted</span>
                </div>
              </div>
            </div>

            <div className="gc-story-media">
              <div className="gc-media-frame">
                <img
                  src={waterRestorationHeroImg}
                  alt="Technician inspecting wood stud moisture along flood-cut drywall with commercial air scrubber and drying fan"
                  className="gc-media-img"
                />
                <div className="gc-media-overlay" />

                <div className="gc-floating-badge">
                  <Waves size={26} className="gc-fb-icon" />
                  <div>
                    <span className="gc-fb-number">Full Mitigation</span>
                    <span className="gc-fb-label">Moisture-Verified Dry Standard</span>
                  </div>
                </div>

                <div className="gc-corner-badge">
                  <span>24/7 Water Pros</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Core Restoration Pillars */}
      <section className="gc-pillars-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>OUR 3-PHASE RESTORATION PROTOCOL</span>
            </div>
            <h2 className="gc-section-title">
              Precision Water Damage Mitigation from Start to Finish
            </h2>
            <p className="gc-section-lead-text">
              Every water loss is classified by contamination category and material porosity so our team applies the exact containment, extraction, and sanitization steps needed.
            </p>
          </div>

          <div className="gc-pillars-grid">
            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterExtractionHeroImg}
                  alt="Technician performing emergency standing water extraction on residential hardwood floors"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">01</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Droplets size={22} />
                </div>
                <h3 className="gc-pillar-title">Emergency Extraction &amp; Protection</h3>
                <p className="gc-pillar-desc">
                  Immediate removal of standing flood water, protective floor sheeting, furniture blocking, and containment barriers to keep unaffected rooms dry and clean.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>High-Powered Standing Water Removal</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Contents Protection &amp; Pack-Out Support</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Clean, Gray &amp; Sewage Safety Protocols</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterRestorationHeroImg}
                  alt="Controlled drywall flood cuts, stud cavity moisture inspection, and commercial HEPA air scrubbing"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">02</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Thermometer size={22} />
                </div>
                <h3 className="gc-pillar-title">Controlled Demo &amp; Moisture Diagnostics</h3>
                <p className="gc-pillar-desc">
                  Selective removal of unsalvageable saturated drywall, wet insulation, and swelled baseboards—preserving structural framing and accelerating cavity evaporation.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Laser-Straight Flood Cuts for Clean Rebuilds</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Pin &amp; Infrared Moisture Reading Logs</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Dust Containment &amp; HEPA Air Scrubbing</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterDryingDetailImg}
                  alt="Commercial low-profile air movers and dehumidifier stabilizing indoor humidity after water damage"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">03</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Fan size={22} />
                </div>
                <h3 className="gc-pillar-title">Structural Drying &amp; Sanitization</h3>
                <p className="gc-pillar-desc">
                  Calibrated centrifugal air movers and commercial LGR dehumidifiers dry framing and subfloors to verified targets, followed by antimicrobial treatment.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Daily Psychrometric &amp; Equilibrium Monitoring</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>EPA-Registered Antimicrobial Application</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Seamless Handoff to Turnkey Reconstruction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Capabilities Grid */}
      <section className="gc-sectors-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>COMPLETE WATER LOSS CAPABILITIES</span>
            </div>
            <h2 className="gc-section-title">
              Protecting Homes &amp; Commercial Assets Across DFW
            </h2>
            <p className="gc-section-lead-text">
              From single-room bathroom overflows to multi-floor commercial sprinkler discharges, our crews bring industrial capacity and white-glove care.
            </p>
          </div>

          <div className="gc-sectors-grid">
            {restorationCapabilities.map((item, idx) => {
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

      {/* 5. Mold Prevention & Insurance Support Showcase */}
      <section className="gc-eval-section">
        <div className="gc-container">
          <div className="gc-eval-card">
            <div className="gc-eval-img-col">
              <img
                src={moldRemediationImg}
                alt="Water-damaged wall mold prevention and antimicrobial sanitization"
                className="gc-eval-img"
              />
              <div className="gc-eval-img-overlay" />
              <div className="gc-eval-badge">
                <AlertTriangle size={16} />
                <span>Zero-Mold Dry Standard</span>
              </div>
            </div>
            <div className="gc-eval-text-col">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>WHY SPEED &amp; DOCUMENTATION MATTER</span>
              </div>
              <h3 className="gc-eval-heading">
                Preventing Secondary Mold &amp; Protecting Your Insurance Claim
              </h3>
              <p className="gc-eval-desc">
                Insurance policies require prompt mitigation to prevent secondary mold and structural decay. ARSS responds immediately to halt ongoing damage while capturing the detailed moisture logs, photos, and line-item scope your carrier requires for fair, stress-free claim approval.
              </p>
              <div className="gc-eval-bullets">
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Stops Mold Spore Activation Inside Wet Wall Cavities</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Direct Billing &amp; Communication With Your Adjuster</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>One Licensed Contractor From Mitigation Through Final Paint</span>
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
              What DFW Property Owners Say About Our Water Restoration
            </h2>
            <div className="gc-google-badge">
              <GoogleIcon size={20} />
              <div className="gc-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="gc-gb-score">5.0 Star Rated on Google</span>
              <span className="gc-gb-verified">• Verified Water Restoration Experts</span>
            </div>
          </div>

          <div className="gc-reviews-grid">
            {restorationReviews.map((rev, idx) => (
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
                  <span>24/7 EMERGENCY RESTORATION DESK</span>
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
                    <span>Request Emergency Water Restoration</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="gc-help-sidebar">
                <div className="gc-dispatch-card">
                  <div className="gc-dc-head">
                    <div className="gc-dc-badge">
                      <span className="gc-dc-pulse" />
                      <span>Restoration Crews Ready 24/7</span>
                    </div>
                  </div>
                  <h4 className="gc-dc-title">DFW Water Restoration Command</h4>
                  <p className="gc-dc-text">
                    Rapid mobile mitigation units, thermal inspection gear, and licensed project managers on standby across North Texas.
                  </p>

                  <div className="gc-dc-details">
                    <div className="gc-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>Dallas, Fort Worth, Plano, Frisco &amp; DFW</span>
                    </div>
                    <div className="gc-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>24/7 Emergency Response • &lt; 60 Minutes</span>
                    </div>
                    <div className="gc-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>Licensed, Bonded &amp; Insurance-Approved</span>
                    </div>
                  </div>

                  <a href="/contact" className="gc-dc-btn">
                    <span>Contact Restoration Desk</span>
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
