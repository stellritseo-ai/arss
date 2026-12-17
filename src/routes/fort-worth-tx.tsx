import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/BEST-HOME-IMPROVEMENT-IDEAS-FOR-2022.jpg";
import storyImg from "../assets/gallery/425f8991daa4983b80659cdb66ceb253.jpg";

export const Route = createFileRoute("/fort-worth-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Remodeling Fort Worth TX | ARSS Construction",
    description:
      "Licensed general contractor in Fort Worth TX offering 24/7 water extraction, fire damage repair, waterproofing, air duct cleaning, and residential & commercial remodeling.",
    path: "/fort-worth-tx",
    city: "Fort Worth",
    geo: { latitude: "32.7555", longitude: "-97.3308" },
    keywords: [
      "home remodeling Fort Worth TX",
      "water extraction Fort Worth TX",
      "fire damage restoration Ft Worth",
      "waterproofing Fort Worth TX",
      "air duct cleaning Fort Worth TX",
      "general contractor Fort Worth Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Ft Worth TX", url: "/fort-worth-tx" },
    ],
  }),
  component: FortWorthTxPage,
});

const fortWorthConfig: AreaPageConfig = {
  city: "Fort Worth",
  displayCity: "Fort Worth",
  countyLabel: "Tarrant County",
  regionKicker: "FORT WORTH, TX • TARRANT COUNTY WEST DFW",
  heroTitle: "Water & Fire Restoration, Waterproofing & Remodeling in Fort Worth, TX",
  heroSubtitle:
    "Full-service emergency water extraction, structural drying, fire recovery, foundation waterproofing, air duct cleaning, and turnkey construction across Fort Worth.",
  dispatchTime: "< 45 min",
  coverageStripText: "Serving Westover Hills, TCU, Sundance Square, Alliance & All Ft Worth",
  storyKicker: "TARRANT COUNTY GENERAL CONTRACTOR",
  storyHeading: "Master Restoration & Custom Construction Across Fort Worth",
  storySubheading:
    "Trusted Residential & Commercial Contractor Serving Fort Worth & Tarrant County",
  storyParagraphs: [
    "From historic estates in Westover Hills, Tanglewood, and Fairmount to thriving commercial centers in Sundance Square, Cultural District, and Alliance, ARSS Construction delivers full-spectrum restoration, waterproofing, and remodeling throughout Fort Worth.",
    "Severe Tarrant County storms, hail, roof leaks, and sudden plumbing failures require immediate, disciplined mitigation. Our 24/7 Fort Worth dispatch units arrive ready to perform high-volume water extraction, controlled structural drying, fire and smoke decontamination, and thorough HVAC air duct cleaning—documenting every step for smooth insurance claim resolution.",
    "Whether you are modernizing a classic Fort Worth kitchen, upgrading a commercial office suite, or installing heavy-duty foundation waterproofing to safeguard your investment, ARSS pairs licensed Texas engineering standards with honest communication and lasting craftsmanship.",
  ],
  badgeTitle: "Fort Worth West Division",
  badgeSub: "Tarrant County Rapid Response",
  cornerBadge: "Ft Worth, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Westover Hills & Rivercrest", zip: "76107" },
    { name: "Tanglewood & TCU Area", zip: "76109" },
    { name: "Sundance Square & Downtown", zip: "76102" },
    { name: "Fairmount & Near Southside", zip: "76104 / 76110" },
    { name: "Alliance & Heritage North", zip: "76244 / 76177" },
    { name: "Mira Vista & Benbrook Corridor", zip: "76132" },
  ],
  reviews: [
    {
      author: "William Garrett",
      initials: "WG",
      avatarColor: "#0284c7",
      location: "Tanglewood, Fort Worth TX",
      role: "Verified Homeowner",
      title: "Outstanding full-home renovation and waterproofing",
      quote:
        "ARSS handled exterior drainage waterproofing and a complete kitchen and master bath remodel at our Tanglewood home. Their attention to detail and schedule discipline were unmatched.",
    },
    {
      author: "Melissa Holloway",
      initials: "MH",
      avatarColor: "#059669",
      location: "Alliance, Fort Worth TX",
      role: "Homeowner",
      title: "Rapid water extraction saved our hardwood floors",
      quote:
        "After a heavy storm flooded our downstairs utility room and hallway, ARSS arrived fast with drying mats and dehumidifiers. They saved thousands in flooring and worked seamlessly with our insurer.",
    },
    {
      author: "Robert Castillo",
      initials: "RC",
      avatarColor: "#d97706",
      location: "Near Southside, Fort Worth TX",
      role: "Commercial Property Owner",
      title: "Our go-to Fort Worth general contractor",
      quote:
        "From fire smoke remediation to commercial tenant build-outs and duct sanitization, ARSS consistently delivers top-tier work at fair, transparent prices.",
    },
  ],
};

function FortWorthTxPage() {
  return <AreaPageTemplate config={fortWorthConfig} />;
}
