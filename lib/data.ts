/**
 * Site content that editors do not change, taken from soothsayeranalytics.com on 25 November 2026.
 * Case studies, blog posts, media articles and jobs are read through lib/content.
 */

export type IndustryKey = "mfg" | "retail" | "ins" | "energy" | "health" | "cross";

export interface CaseStudy { title: string; industry: IndustryKey; slug: string }
export interface Capability { id: string; name: string; summary: string; path: string }
export interface Office { name: string; region: string; address: string; lat: number; lon: number; timeZone: string }
export interface Role { slug: string; title: string; group: string; city: string; experience: string; board: string }
export interface TeamMember { name: string; role: string }
export interface TitledPath { title: string; path: string }
export interface NewsItem { title: string; slug: string }

export const SITE = "https://soothsayeranalytics.com";
export const caseHref = (slug: string) => "/case-studies/" + slug;

export const EMAIL = "info@soothsayeranalytics.com";
export const PHONE = "844-44-SOOTH";
export const TEL = "+18444476684";

export const CAPABILITIES: readonly Capability[] = [
  { id: "generative-ai", name: "Generative AI", summary: "Assistants and agents that draft, summarise and answer from your own material.", path: "/generative-ai" },
  { id: "pattern", name: "Pattern recognition", summary: "Algorithms that surface connections hidden in large, messy datasets.", path: "/pattern-recognition" },
  { id: "predictive", name: "Predictive analytics", summary: "Historical data turned into forward estimates you can plan against.", path: "/predictive-analytics" },
  { id: "optimization", name: "Optimization", summary: "The best workable plan when many constraints compete.", path: "/optimization" },
  { id: "unstructured", name: "Unstructured data", summary: "Insight from documents, notes, logs and media that never fit a table.", path: "/unstructured-data" },
  { id: "nlp", name: "Text analytics and NLP", summary: "Meaning pulled from text and placed in your business context.", path: "/text-analytics-nlp" },
  { id: "vision", name: "Computer vision", summary: "Images and video read for inspection, detection and measurement.", path: "/computer-vision" },
  { id: "iot", name: "IoT and big data", summary: "Sensors, simulation and algorithms joined for connected operations.", path: "/iot-big-data" },
];

export const INDUSTRIES: Record<IndustryKey, { name: string }> = {
  mfg: { name: "Manufacturing and automotive" },
  retail: { name: "Supply chain and retail" },
  ins: { name: "Insurance" },
  energy: { name: "Energy and utilities" },
  health: { name: "Healthcare" },
  cross: { name: "Cross-industry" },
};

export const casesIn = (cases: readonly CaseStudy[], industry: IndustryKey) => cases.filter((c) => c.industry === industry);

export const CLIENTS: readonly string[] = ["Ford", "Johnson & Johnson", "DHL", "Whirlpool", "Dow", "United States Steel", "SABIC", "Flagstar Bank", "VIUM Capital", "Gulftainer"];

/** Every client logo on the live About page. */
export const CLIENTS_AMERICAS: readonly string[] = [
  "Abercrombie & Fitch",
  "Advanced RPO",
  "Alliance Data",
  "Allied Mineral Products",
  "American Electric Power",
  "American Signature",
  "Covetrus",
  "Crown Equipment Corporation",
  "DexKo Global",
  "Dow",
  "Dun & Bradstreet",
  "Express",
  "Flagstar Bank",
  "Ford",
  "Grange Insurance",
  "IGS Energy",
  "Indorama Ventures",
  "Johnson & Johnson",
  "Kids Read Now",
  "Kimball Midwest",
  "Link Engineering Company",
  "Medical Mutual of Ohio",
  "Motorists Insurance Group",
  "MRM//McCann",
  "Nationwide Children's Hospital",
  "NiSource",
  "Owens Corning",
  "Patagonia",
  "Pet Supplies Plus",
  "Preferred Meals",
  "Quicken Loans",
  "Rite Aid",
  "Safelite Autoglass",
  "Spot",
  "Stanley Steemer",
  "Steelcase",
  "Timken",
  "United States Steel",
  "United Wheels Inc.",
  "Verso Corporation",
  "Visteon",
  "VIUM Capital",
  "Wendy's",
  "Whirlpool",
  "Worthington Industries",
  "Wyndham Hotels & Resorts",
  "York",
];

export const CLIENTS_EMEA: readonly string[] = [
  "Adient",
  "Alba Aluminium",
  "Autoliv",
  "Brose Fahrzeugteile",
  "DHL",
  "GEA",
  "Gulftainer",
  "Kanoo Travel",
  "KSA Ministry of Education",
  "Mediclinic Group",
  "Midal Cables",
  "NASCO Insurance Group",
  "SABIC",
  "Schindler Group",
  "Sipchem",
  "Solidarity",
  "Tatweer Education Holding Company",
  "Vallourec",
];

export const OFFICES: readonly Office[] = [
  { name: "Livonia", region: "Michigan, USA (global HQ)", address: "20361 Middlebelt Rd, Livonia, MI 48152", lat: 42.37, lon: -83.35, timeZone: "America/Detroit" },
  { name: "Dublin", region: "Ohio, USA", address: "565 Metro Place South, Dublin, Ohio 43017", lat: 40.1, lon: -83.12, timeZone: "America/New_York" },
  { name: "Windsor", region: "Ontario, Canada", address: "3475 Wheelton Dr., Windsor, Ontario N8W 0A6", lat: 42.31, lon: -83.0, timeZone: "America/Toronto" },
  { name: "Hyderabad", region: "India", address: "2nd Floor, Jyothi Imperial, above South India Shopping Mall, Gachibowli, Hyderabad 500032", lat: 17.44, lon: 78.35, timeZone: "Asia/Kolkata" },
  { name: "Abu Dhabi", region: "United Arab Emirates", address: "7th and 8th Floors, Tower 3, Mazyad Mall Business Towers, Mohamed Bin Zayed City, PO Box 109806", lat: 24.45, lon: 54.38, timeZone: "Asia/Dubai" },
  { name: "Al-Khobar", region: "Saudi Arabia", address: "Azizia, P.O. Box 4068, Al-Khobar 31952", lat: 26.22, lon: 50.2, timeZone: "Asia/Riyadh" },
  { name: "Al-Khor", region: "Qatar", address: "AXIS, P.O. Box 17938, Al-Khor", lat: 25.68, lon: 51.5, timeZone: "Asia/Qatar" },
  { name: "Salmiya", region: "Kuwait", address: "Salem Mubarak Street, 5th Floor, Office 8, P.O. Box 2240, Salmiya 22023", lat: 29.33, lon: 48.08, timeZone: "Asia/Kuwait" },
  { name: "Bahrain", region: "Kingdom of Bahrain", address: "Office 41, Mandarine Business Suites", lat: 26.22, lon: 50.58, timeZone: "Asia/Bahrain" },
];

export const TEAM: readonly TeamMember[] = [
  { name: "Gaurav Agrawal", role: "Chief Executive Officer" },
  { name: "Ritu Agrawal", role: "President" },
  { name: "Dr. Dakshinamurthy Kolluru", role: "Chief Scientist" },
  { name: "Akshay Deshpande", role: "Senior Director, Artificial Intelligence" },
];

export const TRAINING: readonly TitledPath[] = [
  { title: "AI and Deep Learning Accelerated Course", path: "/artificial-intelligence-deep-learning-accelerated-certificate-course" },
  { title: "Advanced Certificate Program in Big Data Analytics", path: "/education-certification-advanced-certification-program" },
  { title: "Blockchain for CXOs Workshop", path: "/blockchain-for-cxos-workshop" },
  { title: "Internet of Things Leadership Seminar", path: "/leadership-seminar-internet-of-things-iot" },
];

export const NEWS: readonly NewsItem[] = [
  { title: "Altair names Soothsayer Analytics a regional system integrator", slug: "altair-names-soothsayer-analytics-regional-system-integrator" },
  { title: "Gulftainer partners with Microsoft and Soothsayer on digital transformation", slug: "gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation" },
  { title: "Joint venture announced with Mazrui Energy Services", slug: "soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement" },
  { title: "Stake acquired in Go Prodigii to extend ESG performance analysis", slug: "soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level" },
  { title: "Soothsayer Analytics expands to Canada", slug: "soothsayer-analytics-expands-to-canada" },
  { title: "Prime3SG partners to complement its engineering services portfolio", slug: "prime3sg-partners-with-soothsayer-analytics-to-complement-its-industry-leading-engineering-services-portfolio" },
];
