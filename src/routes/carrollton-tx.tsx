import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "../lib/seo";
import { AreaPageTemplate, type AreaPageConfig } from "../components/AreaPageTemplate";

import heroImg from "../assets/gallery/1678008072_en-idei-club-p-home-remodeling-dizain-28.jpg";
import storyImg from "../assets/gallery/BEST-HOME-IMPROVEMENT-IDEAS-FOR-2022.jpg";

export const Route = createFileRoute("/carrollton-tx")({
  head: buildPageHead({
    title: "Restoration, Waterproofing & Home Remodeling Carrollton TX | ARSS Construction",
    description:
      "Licensed general contractor in Carrollton TX specializing in 24/7 water extraction, fire damage repair, waterproofing, air duct cleaning, and turnkey home remodeling.",
    path: "/carrollton-tx",
    city: "Carrollton",
    geo: { latitude: "32.9756", longitude: "-96.8899" },
    keywords: [
      "home remodeling Carrollton TX",
      "water damage repair Carrollton TX",
      "fire restoration Carrollton TX",
      "waterproofing Carrollton TX",
      "air duct cleaning Carrollton TX",
      "general contractor Carrollton Texas",
    ],
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Carrollton TX", url: "/carrollton-tx" },
    ],
  }),
  component: CarrolltonTxPage,
});

const carrolltonConfig: AreaPageConfig = {
  city: "Carrollton",
  displayCity: "Carrollton",
  countyLabel: "Dallas, Denton & Collin Counties",
  regionKicker: "CARROLLTON, TX • NORTHWEST DFW METROPLEX",
  heroTitle: "Water & Fire Restoration, Waterproofing & Remodeling in Carrollton, TX",
  heroSubtitle:
    "Rapid emergency water extraction, structural drying, foundation waterproofing, air duct cleaning, and custom residential & commercial renovations throughout Carrollton.",
  dispatchTime: "< 35 min",
  coverageStripText: "Serving Castle Hills, Indian Creek, Hebron & All Carrollton",
  storyKicker: "CARROLLTON CRAFTSMANSHIP",
  storyHeading: "Complete Home Remodeling & Emergency Restoration in Carrollton",
  storySubheading:
    "Licensed Texas General Contractor Serving Carrollton Homes & Commercial Properties",
  storyParagraphs: [
    "ARSS Construction is proud to serve homeowners and business owners across Carrollton, from the master-planned estates of Castle Hills and Indian Creek to established neighborhoods near Josey Ranch and Historic Downtown Carrollton. Whether you need immediate disaster recovery or a thoughtfully designed home makeover, our team handles every phase under one roof.",
    "Water intrusion and slab moisture are common challenges across North Texas expansive clay soils. Our specialists deliver rapid water extraction, industrial structural drying, moisture mapping, and long-term waterproofing systems engineered to keep Carrollton foundations, walls, and interiors protected through every season.",
    "Beyond restoration, our design-build remodeling division elevates kitchens, primary bathrooms, flooring, and commercial workspaces with precision millwork, modern fixtures, and strict adherence to City of Carrollton building codes. Contact us today for a complimentary on-site evaluation.",
  ],
  badgeTitle: "Carrollton Pro Crew",
  badgeSub: "Restoration & Custom Remodeling",
  cornerBadge: "Carrollton, TX",
  heroImg,
  storyImg,
  neighborhoods: [
    { name: "Castle Hills & Indian Creek", zip: "75010 / 75007" },
    { name: "Hebron & Austin Waters", zip: "75010" },
    { name: "Josey Ranch & Woodlake", zip: "75007" },
    { name: "Historic Downtown Carrollton", zip: "75006" },
    { name: "Rosemeade & Country Place", zip: "75007 / 75006" },
    { name: "Trinity Mills & Valwood Commercial", zip: "75006" },
  ],
  reviews: [
    {
      author: "Natalie Kim",
      initials: "NK",
      avatarColor: "#0284c7",
      location: "Castle Hills, Carrollton TX",
      role: "Verified Homeowner",
      title: "Beautiful primary bathroom renovation on schedule",
      quote:
        "ARSS remodeled our primary bath in Castle Hills with a frameless glass walk-in shower, custom quartz vanity, and heated tile floors. Their communication and cleanliness were five-star every day.",
    },
    {
      author: "Raymond Ortiz",
      initials: "RO",
      avatarColor: "#059669",
      location: "Indian Creek, Carrollton TX",
      role: "Homeowner",
      title: "On-site in 30 minutes after our water heater burst",
      quote:
        "Water poured across our hallway and bedrooms late at night. ARSS extracted everything, set up industrial dehumidifiers, saved our subfloor, and worked directly with our insurance adjuster.",
    },
    {
      author: "Brenda Sanders",
      initials: "BS",
      avatarColor: "#d97706",
      location: "Hebron, Carrollton TX",
      role: "Property Owner",
      title: "Fresh indoor air after complete duct cleaning",
      quote:
        "After our remodeling project, ARSS performed a deep rotary brush and HEPA air duct cleaning. The difference in airflow and dust reduction was noticeable immediately.",
    },
  ],
};

function CarrolltonTxPage() {
  return <AreaPageTemplate config={carrolltonConfig} />;
}
