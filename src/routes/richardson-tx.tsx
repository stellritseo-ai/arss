import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/Fireplace-Sofas-Living-Room-Beams-High-Ceiling-Mid-Century-House-Lincoln-Massachusetts.jpg";
import storyImg from "../assets/gallery/portfolio-5-1.jpg";

export const Route = createFileRoute("/richardson-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Home Remodeling Richardson TX | ARSS Construction",
    description:
      "Trusted general contractor in Richardson TX offering 24/7 water extraction, fire damage repair, foundation waterproofing, air duct cleaning, and home remodeling.",
    path: "/richardson-tx",
    city: "Richardson",
    geo: { latitude: "32.9483", longitude: "-96.7299" },
    keywords: [
      "home remodeling Richardson TX",
      "water extraction Richardson TX",
      "fire damage restoration Richardson",
      "waterproofing Richardson TX",
      "air duct cleaning Richardson TX",
      "general contractor Richardson Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Richardson TX", url: "/richardson-tx" },
    ],
  }),
  component: RichardsonTxPage,
});

const richardsonConfig: AreaPageConfig = {
  city: "Richardson",
  displayCity: "Richardson",
  countyLabel: "Dallas & Collin Counties",
  regionKicker: "RICHARDSON, TX • TELECOM CORRIDOR & NORTH DALLAS",
  heroTitle: "Premier Restoration, Waterproofing & Remodeling in Richardson, TX",
  heroSubtitle:
    "24/7 water extraction, structural drying, fire damage recovery, air duct cleaning, and luxury home remodeling across Richardson neighborhoods and commercial corridors.",
  dispatchTime: "< 35 min",
  coverageStripText: "Serving Canyon Creek, Arapaho, CityLine & All Richardson",
  storyKicker: "TRUSTED RICHARDSON CONTRACTOR",
  storyHeading: "Protecting & Transforming Richardson Homes and Businesses",
  storySubheading:
    "Complete Disaster Recovery, Waterproofing & Turnkey Remodeling in Richardson, TX",
  storyParagraphs: [
    "Richardson homeowners and Telecom Corridor businesses count on ARSS Construction for fast emergency restoration and timeless architectural renovations. From mid-century ranches in Canyon Creek and Reservation to modern residences near CityLine and Breckinridge Park, our licensed Texas crews understand the unique foundation soils, plumbing layouts, and structural needs of Richardson properties.",
    "When severe North Texas storms or burst supply lines strike, our 24/7 rapid response team arrives with commercial-grade water extraction units, structural dehumidifiers, and thermal moisture diagnostics to stop damage before mold takes hold. We also provide proactive basement and foundation waterproofing plus HEPA air duct cleaning to keep your indoor environment healthy and dry year-round.",
    "Looking to upgrade your living space? Our residential remodeling specialists deliver custom kitchens, spa-caliber bathrooms, room additions, and complete interior renovations tailored to your timeline and budget. Every project is backed by transparent line-item pricing, dedicated field supervision, and direct insurance claim coordination when needed.",
  ],
  badgeTitle: "Richardson Rapid Team",
  badgeSub: "Residential & Commercial Specialists",
  cornerBadge: "Richardson, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Canyon Creek & Prairie Creek", zip: "75080" },
    { name: "CityLine & Telecom Corridor", zip: "75082" },
    { name: "The Reservation & Arapaho Heights", zip: "75080 / 75081" },
    { name: "Breckinridge & Sherrill Park", zip: "75082" },
    { name: "Heights Park & Cottonwood Heights", zip: "75080" },
    { name: "Springpark & Duck Creek", zip: "75081 / 75082" },
  ],
  reviews: [
    {
      author: "Hannah Caldwell",
      initials: "HC",
      avatarColor: "#0284c7",
      location: "Canyon Creek, Richardson TX",
      role: "Verified Homeowner",
      title: "Flawless water extraction and kitchen remodel",
      quote:
        "After a dishwasher line leaked under our hardwood floors in Canyon Creek, ARSS extracted the water the same evening and rebuilt our entire kitchen with custom white-oak cabinets. Zero stress from start to finish.",
    },
    {
      author: "Devon Patel",
      initials: "DP",
      avatarColor: "#059669",
      location: "CityLine, Richardson TX",
      role: "Commercial Facility Manager",
      title: "Fast, spotless air duct cleaning & office upgrade",
      quote:
        "We hired ARSS for full HVAC duct remediation and suite remodeling near CityLine. Their crew worked off-hours with zero disruption to our tenants and left the property immaculate.",
    },
    {
      author: "Gregory Brooks",
      initials: "GB",
      avatarColor: "#d97706",
      location: "The Reservation, Richardson TX",
      role: "Homeowner",
      title: "Solved our chronic foundation moisture problem",
      quote:
        "Their exterior waterproofing membrane and French drain solution completely ended our storm seepage issues. Honest pricing, punctual crew, and rock-solid workmanship.",
    },
  ],
};

function RichardsonTxPage() {
  return <AreaPageTemplate config={richardsonConfig} />;
}
