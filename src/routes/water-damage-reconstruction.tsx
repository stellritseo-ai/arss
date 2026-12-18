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
  Hammer,
  Layers,
  Paintbrush,
  FileCheck2,
  Calendar,
  Star,
  BadgeCheck,
  Ruler,
  Sparkles,
  Building2,
} from "lucide-react";

import "../arss.css";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";

// 100% Water Damage Reconstruction dedicated unbranded imagery
import waterReconstructionHeroImg from "../assets/services/water-reconstruction-hero.jpg";
import waterRestorationTransitionImg from "../assets/services/water-restoration-hero.jpg";
import rebuiltInteriorImg from "../assets/gal3.jpg";
import luxuryFinishedRebuildImg from "../assets/hero.jpg";

export const Route = createFileRoute("/water-damage-reconstruction")({
  head: buildPageHead({
    title: "Water Damage Reconstruction Services Dallas-Fort Worth TX | ARSS Construction",
    description:
      "Turnkey water damage reconstruction across Dallas-Fort Worth. Structural framing, moisture-resistant drywall, hardwood & tile flooring, custom cabinetry, trim & paint rebuilds.",
    path: "/water-damage-reconstruction",
    keywords: [
      "water damage reconstruction Dallas TX",
      "flood rebuild contractor DFW",
      "drywall flooring replacement after water damage",
      "insurance water damage rebuild Texas",
      "commercial water reconstruction Dallas Fort Worth",
      "turnkey structural rebuild DFW",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Water Damage Reconstruction", url: "/water-damage-reconstruction" },
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Water Damage Reconstruction Services",
        serviceType: "Turnkey Water Damage Structural & Interior Reconstruction",
        provider: {
          "@type": "GeneralContractor",
          name: "ARSS Construction",
          url: "https://arssconstruction.com",
          telephone: "+14693605805",
        },
        description:
          "Complete post-water structural framing, subfloor replacement, mold-resistant drywall, custom cabinetry, hardwood & tile flooring, trim carpentry, and turnkey insurance rebuilds in Dallas-Fort Worth.",
      },
    ],
  }),
  component: WaterDamageReconstructionPage,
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

function WaterDamageReconstructionPage() {
  const reconstructionReviews = [
    {
      author: "Nathaniel Brooks",
      initials: "NB",
      avatarColor: "#0284c7",
      location: "McKinney, TX",
      role: "Verified Homeowner",
      title: "Rebuilt better than before the pipe burst",
      quote:
        "After our downstairs drywall, baseboards, and hardwood were torn out during mitigation, ARSS stepped in seamlessly. They replaced the subfloor, hung moisture-resistant drywall, matched our oak flooring, and painted every room to perfection.",
    },
    {
      author: "Catherine Lin",
      initials: "CL",
      avatarColor: "#059669",
      location: "Dallas, TX",
      role: "Homeowner",
      title: "Handled insurance supplements and custom kitchen rebuild",
      quote:
        "Water ruined our kitchen island and lower cabinets. ARSS negotiated every missed line item with our insurance carrier and rebuilt our kitchen with custom shaker cabinetry and quartz countertops ahead of schedule.",
    },
    {
      author: "Paul Henderson",
      initials: "PH",
      avatarColor: "#d97706",
      location: "Fort Worth, TX",
      role: "Commercial Asset Manager",
      title: "Single-source commercial flood reconstruction pros",
      quote:
        "Having one licensed Texas general contractor handle both drying and full tenant suite reconstruction saved us at least six weeks of downtime. Drywall, ceiling grid, millwork, and electrical passed city inspection on the first walk.",
    },
  ];

  const rebuildScopes = [
    {
      icon: Hammer,
      title: "Structural Framing & Subfloors",
      desc: "Replacement of water-compromised wall studs, sill plates, ceiling joists, roof decking, and warped plywood or OSB subflooring to Texas building codes.",
    },
    {
      icon: Layers,
      title: "Moisture-Resistant Drywall & Insulation",
      desc: "Fresh batt or spray-foam insulation, mold-resistant greenboard/purpleboard drywall hanging, Level-4/Level-5 taping, and seamless texture matching.",
    },
    {
      icon: Ruler,
      title: "Hardwood, Tile, Cabinetry & Trim",
      desc: "Precision installation of solid or engineered oak flooring, porcelain tile, custom kitchen/bath cabinets, stone countertops, baseboards, and casing.",
    },
    {
      icon: Building2,
      title: "MEP, Paint & Final Code Inspection",
      desc: "Licensed plumbing and electrical re-trim, low-VOC interior priming and painting, city permit sign-offs, and a white-glove final walkthrough.",
    },
  ];

  return (
    <div className="arss-exact-page general-construction-page">
      <Header />

      {/* 1. Hero Banner */}
      <section className="gc-hero-section">
        <div
          className="gc-hero-bg"
          style={{ backgroundImage: `url(${waterReconstructionHeroImg})` }}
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
              Water Damage Reconstruction
            </span>
          </nav>

          <div className="gc-hero-kicker">
            <span className="gc-hero-kicker-dot" />
            <span>TURNKEY POST-WATER REBUILDING • TEXAS LICENSED GC</span>
          </div>

          <h1 className="gc-hero-title">Water Damage Reconstruction</h1>
          <p className="gc-hero-subtitle">
            Rebuilding Your Property Stronger, Cleaner &amp; Better Than Pre-Loss Condition. Licensed framing, moisture-resistant drywall, hardwood flooring, custom cabinetry, and turnkey insurance reconstruction across Dallas-Fort Worth.
          </p>

          <div className="gc-hero-meta-strip">
            <div className="gc-hm-item">
              <Hammer size={15} className="gc-hm-icon" />
              <span>Full Structural, Drywall, Flooring &amp; Trim Rebuild</span>
            </div>
            <div className="gc-hm-sep" />
            <div className="gc-hm-item">
              <ShieldCheck size={15} className="gc-hm-icon" />
              <span>Licensed Texas General Contractor • Permits Included</span>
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
                <span>FROM EXPOSED STUDS TO SHOWROOM FINISHES</span>
              </div>

              <h2 className="gc-story-heading">
                Turnkey Structural &amp; Interior Reconstruction After Water Damage
              </h2>

              <div className="gc-story-text">
                <p>
                  Once emergency water extraction and structural drying are complete, many mitigation-only companies pack up their fans and leave homeowners staring at bare wall studs, missing subfloors, and dismantled kitchens. At <strong>ARSS Construction</strong>, we are both a certified disaster restoration firm and a licensed Texas general contractor—delivering seamless, single-source water damage reconstruction from bare framing to final paint.
                </p>
                <p>
                  Our reconstruction project managers coordinate municipal permits, architectural material matching, insurance supplement approvals, and every skilled trade—framing carpenters, drywall finishers, flooring installers, cabinet makers, plumbers, electricians, and painters. Whether you want an exact pre-loss restoration or wish to combine your insurance rebuild with an upgraded kitchen or bathroom remodel, ARSS restores comfort, beauty, and lasting equity to your property.
                </p>
              </div>

              <div className="gc-story-actions">
                <a href="/request-inspection" className="gc-btn-book">
                  <Calendar size={17} />
                  <span>Request Rebuild Estimate</span>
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
                  <span>Structural Framing &amp; Subfloors</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Moisture-Resistant Drywall &amp; Paint</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Hardwood, Tile &amp; Custom Millwork</span>
                </div>
                <div className="gc-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Insurance Scope &amp; Supplement Support</span>
                </div>
              </div>
            </div>

            <div className="gc-story-media">
              <div className="gc-media-frame">
                <img
                  src={waterReconstructionHeroImg}
                  alt="Residential interior water damage reconstruction with fresh wall studs, green moisture-resistant drywall, and new oak flooring"
                  className="gc-media-img"
                />
                <div className="gc-media-overlay" />

                <div className="gc-floating-badge">
                  <Hammer size={26} className="gc-fb-icon" />
                  <div>
                    <span className="gc-fb-number">Turnkey Rebuild</span>
                    <span className="gc-fb-label">Licensed Texas General Contractor</span>
                  </div>
                </div>

                <div className="gc-corner-badge">
                  <span>Full Reconstruction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three-Stage Reconstruction Process */}
      <section className="gc-pillars-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>OUR 3-PHASE RECONSTRUCTION DELIVERY</span>
            </div>
            <h2 className="gc-section-title">
              Precision Rebuilding Engineered to Last
            </h2>
            <p className="gc-section-lead-text">
              Every nail, seam, and coat of paint is inspected by a dedicated ARSS superintendent so your reconstructed space looks indistinguishable from—or better than—new construction.
            </p>
          </div>

          <div className="gc-pillars-grid">
            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={waterReconstructionHeroImg}
                  alt="Clean lumber wall framing, green moisture-resistant drywall, and hardwood plank installation"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">01</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Hammer size={22} />
                </div>
                <h3 className="gc-pillar-title">Framing, Rough-In &amp; Drywall</h3>
                <p className="gc-pillar-desc">
                  Replacing compromised studs, joists, insulation, and subfloors, completing plumbing/electrical rough-ins, and hanging mold-resistant drywall with smooth seam finishing.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Kiln-Dried Lumber &amp; Engineered Subfloors</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Moisture-Resistant Drywall &amp; Texture Match</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>City Code Inspections &amp; Permit Management</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={rebuiltInteriorImg}
                  alt="Reconstructed open-concept residential interior with hardwood flooring, kitchen island, and architectural millwork"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">02</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Layers size={22} />
                </div>
                <h3 className="gc-pillar-title">Flooring, Cabinetry &amp; Millwork</h3>
                <p className="gc-pillar-desc">
                  Exact material sourcing and installation for white oak hardwoods, luxury vinyl plank, porcelain tile, custom kitchen/bath cabinets, stone countertops, and architectural trim.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Seamless Hardwood &amp; Tile Installation</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Custom Kitchen &amp; Bathroom Cabinetry</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Baseboards, Crown Molding &amp; Door Casing</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-pillar-card">
              <div className="gc-pillar-img-wrap">
                <img
                  src={luxuryFinishedRebuildImg}
                  alt="Completed luxury residential interior after full water damage reconstruction and final painting"
                  className="gc-pillar-img"
                />
                <div className="gc-pillar-num-badge">03</div>
              </div>
              <div className="gc-pillar-body">
                <div className="gc-pillar-icon-box">
                  <Paintbrush size={22} />
                </div>
                <h3 className="gc-pillar-title">Finishing, Paint &amp; Final Sign-Off</h3>
                <p className="gc-pillar-desc">
                  Stain-blocking primers, designer architectural paints, fixture resets, thorough post-construction detailing, and a comprehensive quality assurance walkthrough with you.
                </p>
                <div className="gc-pillar-features">
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Stain-Blocking Primers &amp; Color Matching</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Plumbing, Lighting &amp; Appliance Reset</span>
                  </div>
                  <div className="gc-pf-item">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    <span>Written ARSS Workmanship Warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Reconstruction Scopes Grid */}
      <section className="gc-sectors-section">
        <div className="gc-container">
          <div className="gc-section-header">
            <div className="gc-section-kicker">
              <span className="gc-kicker-dot" />
              <span>COMPLETE TRADE COVERAGE UNDER ONE ROOF</span>
            </div>
            <h2 className="gc-section-title">
              Every Trade Coordinated on One Clear Schedule
            </h2>
            <p className="gc-section-lead-text">
              Eliminate the headache of juggling separate drywallers, flooring crews, and painters. ARSS manages every craft, inspection, and insurance milestone for you.
            </p>
          </div>

          <div className="gc-sectors-grid">
            {rebuildScopes.map((item, idx) => {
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

      {/* 5. Seamless Transition & Insurance Supplement Showcase */}
      <section className="gc-eval-section">
        <div className="gc-container">
          <div className="gc-eval-card">
            <div className="gc-eval-img-col">
              <img
                src={waterRestorationTransitionImg}
                alt="Verified dry exposed framing ready for seamless transition into water damage reconstruction"
                className="gc-eval-img"
              />
              <div className="gc-eval-img-overlay" />
              <div className="gc-eval-badge">
                <FileCheck2 size={16} />
                <span>Dry-Verified Before Rebuild</span>
              </div>
            </div>
            <div className="gc-eval-text-col">
              <div className="gc-section-kicker">
                <span className="gc-kicker-dot" />
                <span>SINGLE-SOURCE MITIGATION TO REBUILD</span>
              </div>
              <h3 className="gc-eval-heading">
                Zero Gaps Between Emergency Drying &amp; Full Reconstruction
              </h3>
              <p className="gc-eval-desc">
                We never close up a wall until calibrated moisture meters confirm 100% dry equilibrium—and because our mitigation and construction teams operate under one roof, your material orders, Xactimate insurance supplements, and rebuild calendar begin immediately with zero handoff delays.
              </p>
              <div className="gc-eval-bullets">
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Direct Xactimate Supplement Negotiation With Carriers</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Option to Upgrade Finishes During Insurance Reconstruction</span>
                </div>
                <div className="gc-eb-item">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span>Dedicated Project Manager &amp; Weekly Progress Updates</span>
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
              What DFW Clients Say About Our Water Reconstruction
            </h2>
            <div className="gc-google-badge">
              <GoogleIcon size={20} />
              <div className="gc-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="gc-gb-score">5.0 Star Rated on Google</span>
              <span className="gc-gb-verified">• Verified Texas Reconstruction Partner</span>
            </div>
          </div>

          <div className="gc-reviews-grid">
            {reconstructionReviews.map((rev, idx) => (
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
                  <span>GET IN TOUCH WITH OUR REBUILD TEAM</span>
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
                    <Sparkles size={17} />
                    <span>Start Your Reconstruction Quote</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="gc-help-sidebar">
                <div className="gc-dispatch-card">
                  <div className="gc-dc-head">
                    <div className="gc-dc-badge">
                      <span className="gc-dc-pulse" />
                      <span>Rebuild Estimators Ready</span>
                    </div>
                  </div>
                  <h4 className="gc-dc-title">DFW Reconstruction Headquarters</h4>
                  <p className="gc-dc-text">
                    Licensed Texas estimators, master carpenters, and project superintendents ready to restore your residential or commercial property.
                  </p>

                  <div className="gc-dc-details">
                    <div className="gc-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>Dallas, Fort Worth, Plano, Frisco &amp; DFW</span>
                    </div>
                    <div className="gc-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>Mon–Fri 8AM–6PM | Sat 8AM–12PM</span>
                    </div>
                    <div className="gc-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>Fully Bonded, Insured &amp; Code Compliant</span>
                    </div>
                  </div>

                  <a href="/contact" className="gc-dc-btn">
                    <span>Contact Rebuild Team</span>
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
