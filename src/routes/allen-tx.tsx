import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/1679431385_en-idei-club-p-plan-renovation-dizain-krasivo-50.jpg";
import storyImg from "../assets/gallery/Fireplace-Sofas-Living-Room-Beams-High-Ceiling-Mid-Century-House-Lincoln-Massachusetts.jpg";

export const Route = createFileRoute("/allen-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Home Remodeling Allen TX | ARSS Construction",
    description:
      "Premier general contractor in Allen TX delivering 24/7 water extraction, fire damage repair, waterproofing, air duct cleaning, and luxury home remodeling.",
    path: "/allen-tx",
    city: "Allen",
    geo: { latitude: "33.1032", longitude: "-96.6706" },
    keywords: [
      "home remodeling Allen TX",
      "water extraction Allen TX",
      "fire damage restoration Allen",
      "waterproofing Allen TX",
      "air duct cleaning Allen TX",
      "general contractor Allen Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Allen TX", url: "/allen-tx" },
    ],
  }),
  component: AllenTxPage,
});

const allenConfig: AreaPageConfig = {
  city: "Allen",
  displayCity: "Allen",
  countyLabel: "Collin County",
  regionKicker: "ALLEN, TX • COLLIN COUNTY PREMIER COMMUNITIES",
  heroTitle: "Water & Fire Restoration, Waterproofing & Remodeling in Allen, TX",
  heroSubtitle:
    "Dedicated 24/7 water extraction, structural drying, fire damage recovery, waterproofing, air duct cleaning, and upscale home remodeling throughout Allen, Texas.",
  dispatchTime: "< 40 min",
  coverageStripText: "Serving Twin Creeks, Watters Creek, StarCreek & All Allen",
  storyKicker: "ALLEN LUXURY & RESTORATION PROS",
  storyHeading: "Protecting & Upgrading Allen Homes with Master Craftsmanship",
  storySubheading:
    "Full-Service Restoration, Waterproofing & Custom Remodeling in Allen, TX",
  storyParagraphs: [
    "Homeowners across Allen—from Twin Creeks and StarCreek to Watters Creek and Bethany Lakes—trust ARSS Construction for architectural-grade remodeling and fast, dependable disaster restoration. Our licensed Texas project managers oversee every detail so your home stays protected, comfortable, and visually extraordinary.",
    "Whether a burst supply line threatens your hardwood floors, heavy Collin County storms test your foundation drainage, or post-construction dust requires professional HVAC air duct cleaning, our technicians deploy precision extraction, dehumidification, waterproofing, and HEPA filtration systems designed for lasting results.",
    "Planning a kitchen remodel, luxury master bathroom suite, or whole-home refresh? ARSS combines high-end materials, custom millwork, and disciplined timelines to deliver remodeling transformations that elevate daily living and long-term resale value in Allen.",
  ],
  badgeTitle: "Allen Executive Team",
  badgeSub: "Collin County Licensed Pros",
  cornerBadge: "Allen, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Twin Creeks & Montgomery Farm", zip: "75013" },
    { name: "StarCreek & The Villages at Allen", zip: "75013" },
    { name: "Watters Creek & Watters Crossing", zip: "75013 / 75002" },
    { name: "Bethany Lakes & Cottonwood Bend", zip: "75002" },
    { name: "Heritage Park & Glendover Park", zip: "75002 / 75013" },
    { name: "Raintree Village & Saddlebrook", zip: "75002" },
  ],
  reviews: [
    {
      author: "Jennifer Thornton",
      initials: "JT",
      avatarColor: "#0284c7",
      location: "Twin Creeks, Allen TX",
      role: "Verified Homeowner",
      title: "Showstopper kitchen makeover in Twin Creeks",
      quote:
        "ARSS redesigned our kitchen with a huge quartz island, custom inset cabinets, and designer lighting. The team kept our home spotless every evening and finished right on target.",
    },
    {
      author: "Kevin Alverez",
      initials: "KA",
      avatarColor: "#059669",
      location: "StarCreek, Allen TX",
      role: "Homeowner",
      title: "Fast water extraction & zero mold after storm leak",
      quote:
        "Heavy rain pushed water through a patio door frame into our media room. ARSS extracted the water, ran commercial air movers and dehumidifiers, and waterproofed the exterior threshold permanently.",
    },
    {
      author: "Priya Nair",
      initials: "PN",
      avatarColor: "#d97706",
      location: "Watters Creek, Allen TX",
      role: "Homeowner",
      title: "Thorough air duct cleaning & healthier indoor air",
      quote:
        "We booked ARSS for whole-house air duct cleaning before moving in. They showed us before-and-after photos of the trunk lines—spotless metal ducts and our allergies improved right away.",
    },
  ],
};

function AllenTxPage() {
  return <AreaPageTemplate config={allenConfig} />;
}
