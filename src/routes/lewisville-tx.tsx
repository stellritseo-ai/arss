import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/portfolio-5-1.jpg";
import storyImg from "../assets/gallery/1678008072_en-idei-club-p-home-remodeling-dizain-28.jpg";

export const Route = createFileRoute("/lewisville-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Home Remodeling Lewisville TX | ARSS Construction",
    description:
      "Licensed Lewisville TX contractor providing 24/7 water extraction, structural drying, fire damage repair, waterproofing, air duct cleaning, and home remodeling.",
    path: "/lewisville-tx",
    city: "Lewisville",
    geo: { latitude: "33.0462", longitude: "-96.9942" },
    keywords: [
      "home remodeling Lewisville TX",
      "water extraction Lewisville TX",
      "fire damage restoration Lewisville",
      "waterproofing Lewisville TX",
      "air duct cleaning Lewisville TX",
      "general contractor Lewisville Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Lewisville TX", url: "/lewisville-tx" },
    ],
  }),
  component: LewisvilleTxPage,
});

const lewisvilleConfig: AreaPageConfig = {
  city: "Lewisville",
  displayCity: "Lewisville",
  countyLabel: "Denton County",
  regionKicker: "LEWISVILLE, TX • DENTON COUNTY & LAKE LEWISVILLE",
  heroTitle: "Premier Restoration, Waterproofing & Remodeling in Lewisville, TX",
  heroSubtitle:
    "Fast 24/7 water extraction, structural drying, foundation waterproofing, fire restoration, air duct cleaning, and custom renovations across Lewisville.",
  dispatchTime: "< 40 min",
  coverageStripText: "Serving Valley Vista, Castle Hills North, Old Town & Lake Lewisville",
  storyKicker: "DENTON COUNTY SPECIALISTS",
  storyHeading: "Dependable Home Renovations & Moisture Protection in Lewisville",
  storySubheading:
    "24/7 Emergency Restoration, Waterproofing & Remodeling for Lewisville Properties",
  storyParagraphs: [
    "Properties surrounding Lake Lewisville and Denton County face elevated humidity, seasonal storm runoff, and shifting soil drainage. ARSS Construction brings over 15 years of Texas contracting expertise to Lewisville homeowners and businesses—providing dependable waterproofing, emergency water extraction, fire recovery, and indoor air duct cleaning.",
    "When water or fire impacts your property, minutes matter. Our IICRC-aligned restoration crews arrive rapidly with truck-mounted extraction equipment, HEPA air scrubbers, and thermal cameras to locate hidden moisture behind walls and cabinets, restoring your home cleanly and documenting every line item for your insurance carrier.",
    "We also specialize in full-service residential remodeling and commercial facility upgrades across Lewisville—from modern kitchens and walk-in spa baths to complete flooring, drywall, and interior transformations built for lasting comfort and property value.",
  ],
  badgeTitle: "Lewisville Rapid Crew",
  badgeSub: "Denton County Restoration & Build",
  cornerBadge: "Lewisville, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Old Town Lewisville & Main St", zip: "75057" },
    { name: "Vista Ridge & Music City Corridor", zip: "75067" },
    { name: "Valley Vista & Garden Ridge", zip: "75067 / 75077" },
    { name: "Castle Hills North & Hebron", zip: "75056" },
    { name: "Lake Lewisville Waterfront Areas", zip: "75057 / 75077" },
    { name: "Highland Village Border & I-35E", zip: "75077" },
  ],
  reviews: [
    {
      author: "Stephanie Morales",
      initials: "SM",
      avatarColor: "#0284c7",
      location: "Vista Ridge, Lewisville TX",
      role: "Verified Homeowner",
      title: "Quick emergency drying and seamless drywall rebuild",
      quote:
        "Our upstairs AC condensate line flooded the ceiling and hallway. ARSS extracted the water, dried the framing thoroughly, cleaned our HVAC ducts, and repainted the ceiling so you can't tell anything ever happened.",
    },
    {
      author: "Daniel Kowalski",
      initials: "DK",
      avatarColor: "#059669",
      location: "Old Town Lewisville, TX",
      role: "Homeowner",
      title: "Top-notch waterproofing and bathroom upgrade",
      quote:
        "Being close to the lake, we dealt with damp perimeter walls every spring. ARSS sealed our foundation, improved drainage, and remodeled our guest bath in one coordinated schedule.",
    },
    {
      author: "Angela Peterson",
      initials: "AP",
      avatarColor: "#d97706",
      location: "Valley Vista, Lewisville TX",
      role: "Verified Client",
      title: "Honest estimate and stunning kitchen counters",
      quote:
        "No pushy sales pitch—just clear pricing, great communication, and gorgeous quartz countertops and tile work. Highly recommend ARSS in Lewisville.",
    },
  ],
};

function LewisvilleTxPage() {
  return <AreaPageTemplate config={lewisvilleConfig} />;
}
