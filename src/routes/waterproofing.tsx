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
  Umbrella,
  Droplets,
  Layers,
  Wrench,
  Calendar,
  Star,
  BadgeCheck,
  HardHat,
  Building2,
  ClipboardList,
  Waves,
} from "lucide-react";

import "../arss.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";

// 100% Waterproofing dedicated imagery (including client field photography)
import waterproofingHeroImg from "../assets/services/waterproofing-hero.jpg";
import waterproofingInteriorImg from "../assets/services/waterproofing-interior.jpg";
import waterproofingRoofRollerImg from "../assets/services/waterproofing-roof-roller.jpg";
import waterproofingSprayMembraneImg from "../assets/services/waterproofing-spray-membrane.jpg";
import waterproofingBackerRodImg from "../assets/services/waterproofing-backer-rod.jpg";
import waterproofingJointCaulkingImg from "../assets/services/waterproofing-joint-caulking.jpg";

export const Route = createFileRoute("/waterproofing")({
  head: buildPageHead({
    title: "Waterproofing Services Dallas-Fort Worth TX | ARSS Construction",
    description:
      "Commercial & residential waterproofing in Dallas-Fort Worth. Exterior elastomeric foundation membranes, French drains, basement & crawlspace sealing, and leak prevention.",
    path: "/waterproofing",
    keywords: [
      "waterproofing Dallas TX",
      "foundation waterproofing DFW",
      "basement waterproofing Texas",
      "crawlspace encapsulation Dallas",
      "French drain installation DFW",
      "commercial building waterproofing Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Waterproofing", url: "/waterproofing" },
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Waterproofing Services",
        serviceType: "Foundation, Basement & Building Envelope Waterproofing",
        provider: {
          "@type": "GeneralContractor",
          name: "ARSS Construction",
          url: "https://arssconstruction.com",
          telephone: "+14693605805",
        },
        description:
          "Exterior elastomeric membranes, interior drainage channels, crawlspace vapor barriers, sump pump integration, and commercial envelope waterproofing across Dallas-Fort Worth.",
      },
    ],
  }),
  component: WaterproofingPage,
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

function WaterproofingPage() {
  const waterproofingReviews = [
    {
      author: "David Callahan",
      initials: "DC",
      avatarColor: "#0284c7",
      location: "Richardson, TX",
      role: "Verified Homeowner",
      title: "Zero seepage through three heavy Texas storms",
      quote:
        "Every heavy rain pushed moisture along our back foundation wall and into the lower den. ARSS excavated the perimeter, applied a seamless elastomeric membrane, installed dimpled drainage board and a gravel French drain, and solved the issue permanently.",
    },
    {
      author: "Rachel Zimmerman",
      initials: "RZ",
      avatarColor: "#059669",
      location: "Plano, TX",
      role: "Commercial Property Director",
      title: "Stopped chronic masonry & plaza deck leaks",
      quote:
        "Two previous contractors tried quick caulk patches on our office building envelope that failed within months. ARSS diagnosed the hydrostatic pressure path, waterproofed the concrete joints properly, and delivered a rock-solid warranty.",
    },
    {
      author: "Anthony Delgado",
      initials: "AD",
      avatarColor: "#d97706",
      location: "Fort Worth, TX",
      role: "Homeowner",
      title: "Clean, dry crawlspace and fresher indoor air",
      quote:
        "Our pier-and-beam crawlspace smelled musty all summer. ARSS encapsulated the entire under-floor area with heavy-duty vapor barriers and sealed the perimeter vents. Our floors feel solid and our indoor humidity dropped immediately.",
    },
  ];

  const protectionSystems = [
    {
      icon: Umbrella,
      title: "Exterior Foundation Membranes",
      desc: "Seamless liquid-applied elastomeric coatings and dimpled HDPE drainage mats that block hydrostatic groundwater pressure before it reaches concrete walls.",
    },
    {
      icon: Waves,
      title: "French Drains & Subsurface Drainage",
      desc: "Engineered perforated footing drains, washed-gravel trenches, catch basins, and grading corrections that divert heavy Texas storm runoff safely away.",
    },
    {
      icon: Layers,
      title: "Basement & Crawlspace Encapsulation",
      desc: "Reinforced antimicrobial vapor barriers, sump pump systems, and perimeter drainage channels that eliminate dampness, musty odors, and wood rot.",
    },
    {
      icon: Building2,
      title: "Commercial Envelope & Deck Sealing",
      desc: "Elastomeric masonry sealants, expansion joint restoration, below-grade concrete injection, and balcony/plaza deck waterproof membranes for commercial assets.",
    },
  ];

  return (
    <div className="arss-exact-page general-construction-page">
      <Header />

      {/* 1. Hero Banner */}
      <section className="gc-hero-section">
        <div
          className="gc-hero-bg"
          style={{ backgroundImage: `url(${waterproofingHeroImg})` }}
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
            <span className="gc-breadcrumb-current">Waterproofing</span>
          </nav>

          <div className="gc-hero-kicker">
            <span className="gc-hero-kicker-dot" />
            <span>ENGINEERED MOISTURE PROTECTION • DFW METROPLEX</span>
          </div>

          <h1 className="gc-hero-title">Waterproofing Services</h1>
          <p className="gc-hero-subtitle">
            Permanent Defense Against Texas Storms, Hydrostatic Pressure &amp; Subsurface Moisture. Commercial-grade foundation membranes, French drains, and building envelope sealing engineered to protect your property for decades.
          </p>

          <div className="gc-hero-meta-strip">
            <div className="gc-hm-item">
              <Umbrella size={15} className="gc-hm-icon" />
              <span>Foundation, Basement &amp; Crawlspace Sealing</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <ShieldCheck size={15} className="gc-hm-icon" />
              <span>Licensed, Bonded &amp; Insured in Texas</span>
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
                <span>STOP WATER INTRUSION AT THE SOURCE</span>
              </div>

              <h2 className="gc-story-heading">
                Safeguarding Your Foundation &amp; Structure Against North Texas Moisture
              </h2>

              <div className="gc-story-text">
                <p>
                  At <strong>ARSS Construction</strong>, we engineer permanent waterproofing solutions built specifically for North Texas expansive clay soils, torrential downpours, and hydrostatic groundwater shifts. When rainwater pools around footings or penetrates hairline concrete cracks, it quietly compromises structural integrity, ruins interior finishes, and triggers hazardous mold growth.
                </p>
                <p>
                  Our licensed waterproofing technicians address both exterior and interior vulnerability points—installing heavy-mil elastomeric foundation membranes, dimpled drainage boards, subsurface French drain trenches, polyurethane crack injections, and vapor-sealed crawlspace encapsulation systems. Whether you are protecting a luxury residence, a pier-and-beam historic home, or a multi-story commercial building, ARSS delivers precision moisture defense backed by transparent pricing and lasting workmanship.
                </p>
              </div>

              <div className="gc-story-actions">
                <a href="/request-inspection" className="gc-btn-book">
                  <Calendar size={17} />
                  <span>Book Free Moisture Audit</span>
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
                  <span>Elastomeric Foundation Coatings</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>French Drains &amp; Sump Pumps</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Crawlspace &amp; Basement Sealing</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Commercial Masonry &amp; Roof Decks</span>
                </div>
              </div>
            </div>

            <div className="gc-story-media">
              <div className="gc-media-frame">
                <img
                  src={waterproofingHeroImg}
                  alt="Exterior concrete foundation elastomeric waterproofing membrane and French drain installation"
                  className="gc-media-img"
                />
                <div className="gc-media-overlay" />

                <div className="gc-floating-badge">
                  <HardHat size={26} className="gc-fb-icon" />
                  <div>
                    <span className="gc-fb-number">Hydrostatic Shield</span>
                    <span className="gc-fb-label">Engineered for Texas Clay Soils</span>
                  </div>
                </div>

                <div className="gc-corner-badge">
                  <span>Waterproofing Pros</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Core Waterproofing Pillars */}
      <section className="gc-pillars-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>MULTI-LAYER DEFENSE SYSTEMS</span>
            </div>
            <h2 className="gc-section-title">
              Comprehensive Residential &amp; Commercial Waterproofing
            </h2>
            <p className="gc-section-lead-text">
              Surface sealers alone fail under real water pressure. We design layered exterior and interior waterproofing assemblies that redirect water, relieve pressure, and keep spaces bone-dry.
            </p>
          </div>

          <div className="gc-pillars-grid">
            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterproofingRoofRollerImg}
                  alt="Technicians rolling reflective white elastomeric waterproofing membrane across a concrete roof deck"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">01</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Umbrella size={22} />
                </div>
                <h3 className="gc-pillar-title">Roof, Terrace &amp; Foundation Coatings</h3>
                <p className="gc-pillar-desc">
                  Stopping water outside the envelope is the gold standard. We apply multi-coat elastomeric roof coatings, exterior foundation membranes, and deep footing French drains.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Reflective Elastomeric Roof &amp; Deck Coatings</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Dimpled Air-Gap Drainage Boards</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Footing-Level Perforated French Drains</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterproofingSprayMembraneImg}
                  alt="Specialist spray-applying seamless commercial waterproofing membrane across flat roof and parapet walls"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">02</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Droplets size={22} />
                </div>
                <h3 className="gc-pillar-title">Spray-Applied Seamless Membranes</h3>
                <p className="gc-pillar-desc">
                  Monolithic spray-applied polyurea and elastomeric membranes wrap parapets, transitions, flashings, and below-grade walls with zero seams for water to penetrate.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Seamless Parapet &amp; Flashing Encapsulation</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>20-Mil Reinforced Basement Vapor Barriers</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Battery-Backed Sump Pump Integration</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterproofingJointCaulkingImg}
                  alt="Precision tooling of elastomeric waterproof sealant along brick-to-concrete expansion joint"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">03</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Wrench size={22} />
                </div>
                <h3 className="gc-pillar-title">Expansion Joints &amp; Masonry Sealing</h3>
                <p className="gc-pillar-desc">
                  Precision backer rod installation, clean tape-masked polyurethane joint caulking, structural crack sealing, and breathable masonry repellents for brick and concrete facades.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Closed-Cell Backer Rod &amp; Expansion Joint Prep</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Clean Tooled Elastomeric Sealant Beads</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Brick, Concrete &amp; Stucco Envelope Protection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Field Waterproofing Showcase */}
      <section className="wp-field-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>WATERPROOFING WORK IN ACTION</span>
            </div>
            <h2 className="gc-section-title">
              Precision Application Across Roofs, Parapets &amp; Masonry Joints
            </h2>
            <p className="gc-section-lead-text">
              Every waterproofing detail—from roller-applied elastomeric roof decks and spray membranes to backer rod prep and cleanly tooled expansion joints—is executed with commercial discipline.
            </p>
          </div>

          <div className="wp-field-grid">
            <div className="wp-field-card">
              <div className="wp-field-img-wrap">
                <img
                  src={waterproofingRoofRollerImg}
                  alt="Roller-applied elastomeric roof deck waterproofing coating"
                  className="wp-field-img"
                />
                <span className="wp-field-tag">Roof &amp; Deck Coating</span>
              </div>
              <div className="wp-field-caption">
                <h4>Reflective Elastomeric Roof Coating</h4>
                <p>Multi-coat waterproof membrane rolled evenly across flat concrete roofs and terraces.</p>
              </div>
            </div>

            <div className="wp-field-card">
              <div className="wp-field-img-wrap">
                <img
                  src={waterproofingSprayMembraneImg}
                  alt="Spray-applied seamless polyurea waterproofing membrane on commercial roof parapet"
                  className="wp-field-img"
                />
                <span className="wp-field-tag">Spray Membrane</span>
              </div>
              <div className="wp-field-caption">
                <h4>Seamless Parapet &amp; Slab Spraying</h4>
                <p>Continuous high-build liquid membrane sealing roof-to-wall joints and masonry blocks.</p>
              </div>
            </div>

            <div className="wp-field-card">
              <div className="wp-field-img-wrap">
                <img
                  src={waterproofingBackerRodImg}
                  alt="Installing closed-cell foam backer rod into vertical brick masonry expansion joint"
                  className="wp-field-img wp-field-img-portrait"
                />
                <span className="wp-field-tag">Joint Preparation</span>
              </div>
              <div className="wp-field-caption">
                <h4>Brick Expansion Joint Backer Rod</h4>
                <p>Proper joint-depth control with closed-cell foam rod prevents three-sided sealant failure.</p>
              </div>
            </div>

            <div className="wp-field-card">
              <div className="wp-field-img-wrap">
                <img
                  src={waterproofingJointCaulkingImg}
                  alt="Cleanly masked and tooled elastomeric waterproof caulking along brick and concrete joint"
                  className="wp-field-img wp-field-img-portrait"
                />
                <span className="wp-field-tag">Sealant Tooling</span>
              </div>
              <div className="wp-field-caption">
                <h4>Precision Caulking &amp; Joint Tooling</h4>
                <p>Tape-masked, smoothly tooled commercial polyurethane sealant along perimeter transitions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Specialized Protection Sectors */}
      <section className="gc-sectors-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>PROVEN WATERPROOFING APPLICATIONS</span>
            </div>
            <h2 className="gc-section-title">
              Tailored Systems for Every Vulnerability
            </h2>
            <p className="gc-section-lead-text">
              Every property has distinct grading, soil behavior, and construction details. We inspect first and engineer the exact waterproofing assembly required.
            </p>
          </div>

          <div className="gc-sectors-grid">
            {protectionSystems.map((item, idx) => {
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

      {/* 5. Diagnostic & Moisture Evaluation Showcase */}
      <section className="gc-eval-section">
        <div className="gc-container">
          <div className="gc-eval-card">
            <div className="gc-eval-img-col">
              <img
                src={waterproofingInteriorImg}
                alt="Dry encapsulated concrete foundation interior with clean moisture vapor barrier and drainage"
                className="gc-eval-img"
              />
              <div className="gc-eval-img-overlay" />
              <div className="gc-eval-badge">
                <ClipboardList size={16} />
                <span>Precision Moisture Diagnostics</span>
              </div>
            </div>
            <div className="gc-eval-text-col">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>DIAGNOSE BEFORE YOU SEAL</span>
              </div>
              <h3 className="gc-eval-heading">
                Thermal Imaging &amp; Hydrostatic Root-Cause Inspection
              </h3>
              <p className="gc-eval-desc">
                Water rarely enters directly above where stains appear. Before recommending work, our specialists trace exact infiltration pathways using infrared thermography, concrete moisture meters, and exterior grade mapping so your waterproofing investment works permanently the first time.
              </p>
              <div className="gc-eval-bullets">
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Infrared Moisture &amp; Vapor Intrusion Detection</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Drainage Slope, Gutter Discharge &amp; Soil Assessment</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Written Scope, Clear Pricing &amp; Workmanship Warranty</span>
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
              What DFW Property Owners Say About Our Waterproofing
            </h2>
            <div className="gc-google-badge">
              <GoogleIcon size={20} />
              <div className="gc-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="gc-gb-score">5.0 Star Rated on Google</span>
              <span className="gc-gb-verified">• Verified Texas Waterproofing Pros</span>
            </div>
          </div>

          <div className="gc-reviews-grid">
            {waterproofingReviews.map((rev, idx) => (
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
                    <span>Schedule Waterproofing Inspection</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="gc-help-sidebar">
                <div className="gc-dispatch-card">
                  <div className="gc-dc-head">
                    <div className="gc-dc-badge">
                      <span className="gc-dc-pulse" />
                      <span>Waterproofing Specialists Ready</span>
                    </div>
                  </div>
                  <h4 className="gc-dc-title">DFW Moisture Defense Desk</h4>
                  <p className="gc-dc-text">
                    Speak directly with our waterproofing estimators and drainage engineers serving residential and commercial properties across North Texas.
                  </p>

                  <div className="gc-dc-details">
                    <div className="gc-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>Dallas, Fort Worth, Plano, Frisco &amp; DFW</span>
                    </div>
                    <div className="gc-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>Office: Mon–Fri 8AM–6PM | 24/7 Urgent Leaks</span>
                    </div>
                    <div className="gc-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>Licensed, Bonded &amp; Insured Texas Contractor</span>
                    </div>
                  </div>

                  <a href="/contact" className="gc-dc-btn">
                    <span>Contact ARSS Team</span>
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
