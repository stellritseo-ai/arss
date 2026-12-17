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
  Sparkles,
  Flame,
  Droplets,
  Calendar,
  Star,
  BadgeCheck,
  Compass,
  Bath,
  ChefHat,
} from "lucide-react";

import "../arss.css";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";

import waterSplashImg from "../assets/gallery/splash.jpg";
import fireRepairImg from "../assets/gallery/fire-damage-restoration-services.jpg";
import kitchenRemodelImg from "../assets/gallery/1678008072_en-idei-club-p-home-remodeling-dizain-28.jpg";
import bathRemodelImg from "../assets/gallery/1679431385_en-idei-club-p-plan-renovation-dizain-krasivo-50.jpg";

export interface AreaReview {
  author: string;
  initials: string;
  avatarColor: string;
  location: string;
  role: string;
  title: string;
  quote: string;
}

export interface AreaNeighborhood {
  name: string;
  zip: string;
}

export interface AreaPageConfig {
  city: string;
  displayCity: string;
  countyLabel: string;
  regionKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  dispatchTime: string;
  coverageStripText: string;
  storyKicker: string;
  storyHeading: string;
  storySubheading: string;
  storyParagraphs: string[];
  badgeTitle: string;
  badgeSub: string;
  cornerBadge: string;
  heroImg: string;
  storyImg: string;
  neighborhoods: AreaNeighborhood[];
  reviews: AreaReview[];
}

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

export function AreaPageTemplate({ config }: { config: AreaPageConfig }) {
  return (
    <div className="arss-exact-page dallas-page">
      <Header />

      {/* 1. Page Header & Hero Banner */}
      <section className="dal-hero-section">
        <div
          className="dal-hero-bg"
          style={{ backgroundImage: `url(${config.heroImg})` }}
          aria-hidden="true"
        />
        <div className="dal-hero-overlay" aria-hidden="true" />

        <div className="dal-hero-container">
          <nav className="dal-breadcrumb" aria-label="Breadcrumb">
            <a href="/" className="dal-breadcrumb-link">
              <Home size={14} />
              <span>Home</span>
            </a>
            <ChevronRight size={13} className="dal-breadcrumb-sep" />
            <span className="dal-breadcrumb-current">
              {config.displayCity}, TX
            </span>
          </nav>

          <div className="dal-hero-kicker">
            <span className="dal-hero-kicker-dot" />
            <span>{config.regionKicker}</span>
          </div>

          <h1 className="dal-hero-title">{config.heroTitle}</h1>
          <p className="dal-hero-subtitle">{config.heroSubtitle}</p>

          <div className="dal-hero-meta-strip">
            <div className="dal-hm-item">
              <Clock size={15} className="dal-hm-icon" />
              <span>{config.dispatchTime} Emergency Dispatch</span>
            </div>
            <div className="dal-hm-sep" />
            <div className="dal-hm-item">
              <ShieldCheck size={15} className="dal-hm-icon" />
              <span>Licensed, Bonded &amp; Insured Texas Contractor</span>
            </div>
            <div className="dal-hm-sep" />
            <div className="dal-hm-item">
              <MapPin size={15} className="dal-hm-icon" />
              <span>{config.coverageStripText}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Narrative */}
      <section className="dal-story-section">
        <div className="dal-container">
          <div className="dal-story-grid">
            <div className="dal-story-content">
              <div className="dal-section-kicker">
                <span className="dal-kicker-dot" />
                <span>{config.storyKicker}</span>
              </div>

              <h2 className="dal-story-heading">{config.storyHeading}</h2>
              <div className="dal-story-subheading">
                {config.storySubheading}
              </div>

              <div className="dal-story-text">
                {config.storyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="dal-story-actions">
                <a href="/request-inspection" className="dal-btn-book">
                  <Calendar size={17} />
                  <span>Book Now</span>
                  <ArrowRight size={16} />
                </a>
                <a href="tel:4693605805" className="dal-btn-phone">
                  <PhoneCall size={17} />
                  <span>Call (469) 360-5805</span>
                </a>
              </div>

              <div className="dal-guarantee-row">
                <div className="dal-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>24/7 Water &amp; Fire Dispatch</span>
                </div>
                <div className="dal-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Waterproofing &amp; Air Duct Care</span>
                </div>
                <div className="dal-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Kitchen &amp; Bath Remodeling</span>
                </div>
                <div className="dal-guarantee-pill">
                  <CheckCircle2 size={15} className="text-amber-500" />
                  <span>Direct Insurance Coordination</span>
                </div>
              </div>
            </div>

            <div className="dal-story-media">
              <div className="dal-media-frame">
                <img
                  src={config.storyImg}
                  alt={`Restoration, waterproofing, and home remodeling in ${config.displayCity}, TX by ARSS Construction`}
                  className="dal-media-img"
                />
                <div className="dal-media-overlay" />

                <div className="dal-floating-badge">
                  <Sparkles size={26} className="dal-fb-icon" />
                  <div>
                    <span className="dal-fb-number">{config.badgeTitle}</span>
                    <span className="dal-fb-label">{config.badgeSub}</span>
                  </div>
                </div>

                <div className="dal-corner-badge">
                  <span>{config.cornerBadge}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Local Services Grid */}
      <section className="dal-services-section">
        <div className="dal-container">
          <div className="dal-section-header">
            <div className="dal-section-kicker">
              <span className="dal-kicker-dot" />
              <span>FULL-SPECTRUM PROPERTY SOLUTIONS</span>
            </div>
            <h2 className="dal-section-title">
              Complete Restoration &amp; Remodeling in {config.displayCity}, TX
            </h2>
            <p className="dal-section-lead-text">
              From rapid emergency water extraction, waterproofing, and fire
              recovery to luxury kitchen and bath transformations, ARSS protects
              and upgrades properties across {config.displayCity}.
            </p>
          </div>

          <div className="dal-cards-grid">
            <div className="dal-service-card">
              <div className="dal-card-img-wrap">
                <img
                  src={waterSplashImg}
                  alt={`Water extraction and drying services in ${config.displayCity} TX`}
                  className="dal-card-img"
                />
                <div className="dal-card-tag dal-tag-blue">
                  <Droplets size={13} />
                  <span>24/7 Water Extraction</span>
                </div>
              </div>
              <div className="dal-card-body">
                <h3 className="dal-card-title">
                  Water Extraction &amp; Waterproofing
                </h3>
                <p className="dal-card-desc">
                  Rapid standing water removal, structural drying, thermal
                  moisture diagnostics, and foundation waterproofing tailored
                  for {config.displayCity} soils and Texas storms.
                </p>
                <ul className="dal-card-bullets">
                  <li>Burst pipe &amp; storm flood extraction</li>
                  <li>Commercial dehumidification &amp; drying</li>
                  <li>Foundation &amp; basement waterproofing</li>
                </ul>
              </div>
            </div>

            <div className="dal-service-card">
              <div className="dal-card-img-wrap">
                <img
                  src={fireRepairImg}
                  alt={`Fire damage restoration services in ${config.displayCity} TX`}
                  className="dal-card-img"
                />
                <div className="dal-card-tag dal-tag-orange">
                  <Flame size={13} />
                  <span>Soot &amp; Air Duct Care</span>
                </div>
              </div>
              <div className="dal-card-body">
                <h3 className="dal-card-title">
                  Fire Damage &amp; Air Duct Cleaning
                </h3>
                <p className="dal-card-desc">
                  Complete fire debris cleanup, soot remediation, HVAC air duct
                  cleaning, odor neutralization, and full structural rebuilding
                  for homes and businesses in {config.displayCity}.
                </p>
                <ul className="dal-card-bullets">
                  <li>HEPA air duct cleaning &amp; sanitization</li>
                  <li>Thermal deodorization &amp; smoke removal</li>
                  <li>Direct insurance claim documentation</li>
                </ul>
              </div>
            </div>

            <div className="dal-service-card">
              <div className="dal-card-img-wrap">
                <img
                  src={kitchenRemodelImg}
                  alt={`Kitchen remodeling and renovation in ${config.displayCity} TX`}
                  className="dal-card-img"
                />
                <div className="dal-card-tag dal-tag-amber">
                  <ChefHat size={13} />
                  <span>Custom Kitchens</span>
                </div>
              </div>
              <div className="dal-card-body">
                <h3 className="dal-card-title">Kitchen Remodeling</h3>
                <p className="dal-card-desc">
                  Elevate your {config.displayCity} home with custom cabinetry,
                  quartz countertops, tile backsplashes, lighting design, and
                  turnkey plumbing and electrical upgrades.
                </p>
                <ul className="dal-card-bullets">
                  <li>Custom millwork &amp; waterfall islands</li>
                  <li>Flooring, tile &amp; countertop installation</li>
                  <li>Licensed electrical &amp; plumbing trades</li>
                </ul>
              </div>
            </div>

            <div className="dal-service-card">
              <div className="dal-card-img-wrap">
                <img
                  src={bathRemodelImg}
                  alt={`Bathroom remodeling and property renovation in ${config.displayCity} TX`}
                  className="dal-card-img"
                />
                <div className="dal-card-tag dal-tag-navy">
                  <Bath size={13} />
                  <span>Luxury Renovations</span>
                </div>
              </div>
              <div className="dal-card-body">
                <h3 className="dal-card-title">
                  Bathroom &amp; Facility Upgrades
                </h3>
                <p className="dal-card-desc">
                  Modern walk-in showers, designer vanities, whole-home
                  renovations, and commercial interior finish-outs delivered on
                  time and on budget in {config.displayCity}.
                </p>
                <ul className="dal-card-bullets">
                  <li>Spa-inspired primary bath renovations</li>
                  <li>Commercial &amp; public facility upgrades</li>
                  <li>Transparent line-item proposals</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Local Neighborhoods & Coverage */}
      <section className="dal-coverage-section">
        <div className="dal-container">
          <div className="dal-coverage-card">
            <div className="dal-coverage-content">
              <div className="dal-section-kicker">
                <span className="dal-kicker-dot" />
                <span>LOCAL {config.displayCity.toUpperCase()} COVERAGE</span>
              </div>
              <h2 className="dal-coverage-title">
                Serving {config.displayCity} &amp; {config.countyLabel}
              </h2>
              <p className="dal-coverage-desc">
                Rapid response units and dedicated project estimators serving
                every neighborhood, commercial corridor, and HOA community
                across {config.displayCity}, Texas.
              </p>

              <div className="dal-hoods-grid">
                {config.neighborhoods.map((hood, idx) => (
                  <div key={idx} className="dal-hood-item">
                    <Compass
                      size={16}
                      className="text-amber-500 flex-shrink-0"
                    />
                    <div>
                      <span className="dal-hood-name">{hood.name}</span>
                      <span className="dal-hood-zip">({hood.zip})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dal-coverage-stat-col">
              <div className="dal-stat-box">
                <span className="dal-sb-num">{config.dispatchTime}</span>
                <span className="dal-sb-label">
                  {config.displayCity} Emergency Dispatch
                </span>
              </div>
              <div className="dal-stat-box">
                <span className="dal-sb-num">100%</span>
                <span className="dal-sb-label">Satisfaction Guarantee</span>
              </div>
              <div className="dal-stat-box">
                <span className="dal-sb-num">15+ Yrs</span>
                <span className="dal-sb-label">Texas Craftsmanship</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Verified Client Reviews & Testimonials */}
      <section className="dal-reviews-section">
        <div className="dal-container">
          <div className="dal-section-header">
            <div className="dal-section-kicker">
              <span className="dal-kicker-dot" />
              <span>TESTIMONIALS &amp; REPUTATION</span>
            </div>
            <h2 className="dal-section-title">
              What {config.displayCity} Homeowners Say About ARSS
            </h2>
            <div className="dal-google-badge">
              <GoogleIcon size={20} />
              <div className="dal-gb-stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="dal-gb-score">5.0 Star Rated on Google</span>
              <span className="dal-gb-verified">
                • Verified {config.displayCity}, TX Client Reviews
              </span>
            </div>
          </div>

          <div className="dal-reviews-grid">
            {config.reviews.map((rev, idx) => (
              <div key={idx} className="dal-review-card">
                <div className="dal-rc-header">
                  <div
                    className="dal-rc-avatar"
                    style={{ backgroundColor: rev.avatarColor }}
                  >
                    {rev.initials}
                  </div>
                  <div className="dal-rc-author-info">
                    <div className="dal-rc-author-name">
                      {rev.author}
                      <BadgeCheck
                        size={14}
                        className="text-sky-500 inline ml-1"
                      />
                    </div>
                    <div className="dal-rc-author-meta">{rev.role}</div>
                    <div className="dal-rc-author-loc">{rev.location}</div>
                  </div>
                </div>

                <div className="dal-rc-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <h4 className="dal-rc-title">"{rev.title}"</h4>
                <p className="dal-rc-quote">"{rev.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Callout: Need Help? */}
      <section className="dal-help-section">
        <div className="dal-container">
          <div className="dal-help-card">
            <div className="dal-help-grid">
              <div className="dal-help-info">
                <div className="dal-section-kicker dal-help-kicker">
                  <span className="dal-kicker-dot" />
                  <span>GET IN TOUCH WITH OUR TEAM</span>
                </div>

                <h3 className="dal-help-title">Need Help?</h3>
                <p className="dal-help-text">
                  Give us a call/text or fill out our instant quote form to get
                  in contact with us, we will respond as soon as we can.
                </p>

                <div className="dal-help-contacts">
                  <div className="dal-contact-block">
                    <div className="dal-cb-icon-wrap">
                      <PhoneCall size={20} />
                    </div>
                    <div>
                      <div className="dal-cb-label">Give us a call</div>
                      <a href="tel:4693605805" className="dal-cb-val">
                        (469) 360-5805
                      </a>
                    </div>
                  </div>

                  <div className="dal-contact-block">
                    <div className="dal-cb-icon-wrap">
                      <Mail size={20} />
                    </div>
                    <div>
                      <a
                        href="mailto:support@arssconstruction.com"
                        className="dal-cb-mail-link"
                      >
                        Leave a message
                      </a>
                      <a
                        href="mailto:support@arssconstruction.com"
                        className="dal-cb-val"
                      >
                        support@arssconstruction.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="dal-help-actions">
                  <a href="/request-inspection" className="dal-btn-quote">
                    <Calendar size={17} />
                    <span>Get Free {config.displayCity} Estimate</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="dal-help-sidebar">
                <div className="dal-dispatch-card">
                  <div className="dal-dc-head">
                    <div className="dal-dc-badge">
                      <span className="dal-dc-pulse" />
                      <span>{config.displayCity} Dispatch Ready 24/7</span>
                    </div>
                  </div>
                  <h4 className="dal-dc-title">
                    {config.displayCity}, TX Service Desk
                  </h4>
                  <p className="dal-dc-text">
                    Dedicated restoration crews, waterproofing technicians, and
                    remodeling project managers serving {config.displayCity} and{" "}
                    {config.countyLabel}.
                  </p>

                  <div className="dal-dc-details">
                    <div className="dal-dcd-item">
                      <MapPin size={16} className="text-amber-500" />
                      <span>
                        {config.displayCity}, Texas • {config.countyLabel}
                      </span>
                    </div>
                    <div className="dal-dcd-item">
                      <Clock size={16} className="text-amber-500" />
                      <span>Emergency Dispatch: 24/7/365</span>
                    </div>
                    <div className="dal-dcd-item">
                      <ShieldCheck size={16} className="text-amber-500" />
                      <span>Fully Bonded, Insured &amp; Texas Regulated</span>
                    </div>
                  </div>

                  <a href="/contact" className="dal-dc-btn">
                    <span>Contact ARSS {config.displayCity}</span>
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
