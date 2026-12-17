import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/bigstock-Basement-in-luxury-home-with-b-18131438-2048x1365-1.jpg";
import storyImg from "../assets/gallery/1679431385_en-idei-club-p-plan-renovation-dizain-krasivo-50.jpg";

export const Route = createFileRoute("/mckinney-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Home Remodeling McKinney TX | ARSS Construction",
    description:
      "Premier general contractor in McKinney TX for 24/7 water extraction, fire damage restoration, waterproofing, air duct cleaning, and luxury kitchen & bath remodeling.",
    path: "/mckinney-tx",
    city: "McKinney",
    geo: { latitude: "33.1972", longitude: "-96.6397" },
    keywords: [
      "home remodeling McKinney TX",
      "water extraction McKinney TX",
      "fire damage restoration McKinney",
      "waterproofing McKinney TX",
      "air duct cleaning McKinney TX",
      "general contractor McKinney Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "McKinney TX", url: "/mckinney-tx" },
    ],
  }),
  component: McKinneyTxPage,
});

const mckinneyConfig: AreaPageConfig = {
  city: "McKinney",
  displayCity: "McKinney",
  countyLabel: "Collin County",
  regionKicker: "MCKINNEY, TX • COLLIN COUNTY GROWTH CORRIDOR",
  heroTitle: "Premier Restoration, Waterproofing & Remodeling in McKinney, TX",
  heroSubtitle:
    "Trusted 24/7 water extraction, structural drying, fire recovery, air duct cleaning, and upscale residential & commercial construction throughout McKinney.",
  dispatchTime: "< 45 min",
  coverageStripText: "Serving Craig Ranch, Stonebridge Ranch, Historic Downtown & All McKinney",
  storyKicker: "COLLIN COUNTY EXCELLENCE",
  storyHeading: "Elevating McKinney Properties with Precision Craftsmanship",
  storySubheading:
    "Emergency Water & Fire Restoration Plus Custom Home Renovations in McKinney, TX",
  storyParagraphs: [
    "As one of North Texas's premier communities, McKinney blends historic charm around the Downtown Square with expansive executive neighborhoods in Stonebridge Ranch, Craig Ranch, and Adriatica Village. ARSS Construction delivers licensed general contracting, custom remodeling, and emergency disaster restoration tailored to McKinney's highest standards.",
    "From sudden storm flooding and attic pipe freezes to proactive foundation waterproofing and whole-home air duct cleaning, our technicians respond quickly with industrial extraction equipment, digital hygrometers, and certified remediation protocols that safeguard both your structural equity and your family's health.",
    "When you are ready to reimagine your home, our experienced designers and master tradesmen handle complete kitchen makeovers, luxury primary suites, custom media rooms, and commercial facility upgrades with transparent budgets and reliable milestone schedules.",
  ],
  badgeTitle: "McKinney Service Team",
  badgeSub: "Collin County Licensed Pros",
  cornerBadge: "McKinney, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Stonebridge Ranch & Adriatica", zip: "75070 / 75072" },
    { name: "Craig Ranch & Eldorado", zip: "75070" },
    { name: "Historic Downtown McKinney", zip: "75069" },
    { name: "Trinity Falls & Painted Tree", zip: "75071" },
    { name: "Tucker Hill & Hardin Lake", zip: "75071" },
    { name: "Timber Creek & Westridge", zip: "75070 / 75072" },
  ],
  reviews: [
    {
      author: "Christopher Hayes",
      initials: "CH",
      avatarColor: "#0284c7",
      location: "Stonebridge Ranch, McKinney TX",
      role: "Verified Homeowner",
      title: "Unbelievable kitchen & living room transformation",
      quote:
        "ARSS opened up our entire first floor in Stonebridge Ranch with new structural beams, custom cabinetry, and engineered hardwood. Every subcontractor was courteous, punctual, and meticulous.",
    },
    {
      author: "Lauren Mitchell",
      initials: "LM",
      avatarColor: "#059669",
      location: "Craig Ranch, McKinney TX",
      role: "Homeowner",
      title: "Saved our home during the winter pipe freeze",
      quote:
        "When an attic pipe burst, ARSS was at our house within 40 minutes. They extracted all standing water, dried our walls with zero mold growth, and restored the ceiling and paint seamlessly.",
    },
    {
      author: "Trevor Dawson",
      initials: "TD",
      avatarColor: "#d97706",
      location: "Downtown McKinney, TX",
      role: "Business Owner",
      title: "Reliable waterproofing & commercial renovation partner",
      quote:
        "Our historic commercial building near the square needed exterior waterproofing and interior finish-out. ARSS handled permits, waterproofing, and finishes ahead of deadline.",
    },
  ],
};

function McKinneyTxPage() {
  return <AreaPageTemplate config={mckinneyConfig} />;
}
