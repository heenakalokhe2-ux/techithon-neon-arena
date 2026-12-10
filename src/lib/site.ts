export const FEST_NAME = "TECHITHON'27";
export const UNIVERSITY = "Atharva University";
// Festival opening: 18 Feb 2027, 9:00 AM IST
export const FEST_START = new Date("2027-02-18T09:00:00+05:30");
export const CONTACT = {
  email: "techithon@atharvauniversity.edu.in",
  phone: "+91 22 4000 2727",
  address: "Atharva University, Charkop, Kandivali (W), Mumbai, Maharashtra 400067",
};
export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/arena", label: "Tech Arena" },
  { to: "/schedule", label: "Schedule" },
  { to: "/gallery", label: "Gallery" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
] as const;

export const SPONSOR_TIERS = [
  { tier: "Title Partner", names: ["NovaCore Systems"] },
  { tier: "Platinum", names: ["Quantix Labs", "CloudNine Infra"] },
  { tier: "Gold", names: ["ByteForge", "Helix Robotics", "SecureLayer"] },
  { tier: "Community", names: ["DevCircle Mumbai", "Open Source Club", "WomenInTech India", "MakerSpace"] },
];

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · ${FEST_NAME}` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · ${FEST_NAME}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
