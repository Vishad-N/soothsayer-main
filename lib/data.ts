/**
 * Site content, taken from soothsayeranalytics.com on 25 November 2026.
 * Industry tags on case studies are inferred from their titles.
 */

export type IndustryKey = "mfg" | "retail" | "ins" | "energy" | "health" | "cross";

export interface CaseStudy { title: string; industry: IndustryKey; slug: string }
export interface Capability { id: string; name: string; summary: string; livePath: string }
export interface Office { name: string; region: string; address: string; lat: number; lon: number; timeZone: string }
export interface Role { title: string; group: string; city: string; experience: string; board: string }
export interface TeamMember { name: string; role: string }
export interface TitledPath { title: string; path: string }
export interface NewsItem { title: string; slug: string }

export const SITE = "https://soothsayeranalytics.com";
export const live = (path: string) => SITE + path;
export const caseUrl = (slug: string) => live("/case-studies/" + slug);

export const EMAIL = "info@soothsayeranalytics.com";
export const PHONE = "844-44-SOOTH";
export const TEL = "+18444476684";

export const CAPABILITIES: readonly Capability[] = [
  { id: "generative-ai", name: "Generative AI", summary: "Assistants and agents that draft, summarise and answer from your own material.", livePath: "/generative-ai" },
  { id: "pattern", name: "Pattern recognition", summary: "Algorithms that surface connections hidden in large, messy datasets.", livePath: "/pattern-recognition" },
  { id: "predictive", name: "Predictive analytics", summary: "Historical data turned into forward estimates you can plan against.", livePath: "/predictive-analytics" },
  { id: "optimization", name: "Optimization", summary: "The best workable plan when many constraints compete.", livePath: "/optimization" },
  { id: "unstructured", name: "Unstructured data", summary: "Insight from documents, notes, logs and media that never fit a table.", livePath: "/unstructured-data" },
  { id: "nlp", name: "Text analytics and NLP", summary: "Meaning pulled from text and placed in your business context.", livePath: "/text-analytics-nlp" },
  { id: "vision", name: "Computer vision", summary: "Images and video read for inspection, detection and measurement.", livePath: "/computer-vision" },
  { id: "iot", name: "IoT and big data", summary: "Sensors, simulation and algorithms joined for connected operations.", livePath: "/iot-big-data" },
];

export const INDUSTRIES: Record<IndustryKey, { name: string; livePath: string }> = {
  mfg: { name: "Manufacturing and automotive", livePath: "/manufacturing-and-automotive" },
  retail: { name: "Supply chain and retail", livePath: "/specialized-consulting-retail" },
  ins: { name: "Insurance", livePath: "/insurance" },
  energy: { name: "Energy and utilities", livePath: "/specialized-consulting-energy" },
  health: { name: "Healthcare", livePath: "/specialized-consulting-healthcare" },
  cross: { name: "Cross-industry", livePath: "/case-studies" },
};

export const CASES: readonly CaseStudy[] = [
  { title: "AI-guided idea intake for a global manufacturing group", industry: "mfg", slug: "ai-guided-idea-intake-for-a-global-manufacturing-group" },
  { title: "AI-powered invoice processing for a global manufacturing group", industry: "mfg", slug: "ai-powered-invoice-processing-for-a-large-manufacturing-group" },
  { title: "AI-powered sales order processing for a large manufacturing group", industry: "mfg", slug: "ai-powered-sales-order-processing-for-a-large-manufacturing-group" },
  { title: "AI-powered document processing for finance operations", industry: "cross", slug: "ai-powered-document-processing-for-finance-operations" },
  { title: "Item demand forecasting for a large outdoor clothing company", industry: "retail", slug: "ai-driven-item-demand-forecasting-for-a-large-outdoor-clothing-company" },
  { title: "Coupon optimization to raise retail profitability", industry: "retail", slug: "maximizing-profitability-through-al-driven-coupon-optimization-a-case-study-in-enhancing-retail-success" },
  { title: "Generative AI for hospitality financial analysis", industry: "cross", slug: "leveraging-generative-ai-to-transform-hospitality-financial-analysis" },
  { title: "Rethinking port and freight operations with AI", industry: "retail", slug: "revolutionizing-port-and-freight-operations-a-soothsayer-al-initiative" },
  { title: "Integrated financial reporting for a leading port operator", industry: "cross", slug: "integrated-financial-reporting-system-for-a-leading-port-operator" },
  { title: "Fine-tuned LLM information extractor for a fintech company", industry: "cross", slug: "fine-tuned-llm-based-information-extractor-for-fin-tech-company" },
  { title: "Multilingual legal chatbot for a food, beverage and pharma systems supplier", industry: "mfg", slug: "multilingual-legal-assistance-chatbot-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors" },
  { title: "Enterprise ChatGPT for a food, beverage and pharma systems supplier", industry: "mfg", slug: "enterprise-chat-gpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors" },
  { title: "Electricity and gas price forecasting for predictive procurement", industry: "energy", slug: "ai-driven-electricity-and-gas-price-forecasting-for-predictive-procurement" },
  { title: "Customer segmentation for an MRO supplier", industry: "mfg", slug: "ai-driven-customer-segmentation-for-an-mro-supplier" },
  { title: "Dynamic grid stability checks for a large power utility", industry: "energy", slug: "ai-driven-dynamic-grid-stability-check-for-a-large-power-utility" },
  { title: "Demand forecasting for an auto glass repair and replacement company", industry: "mfg", slug: "opportunities-demand-forecasting-for-auto-glass-repair-and-replacement-company" },
  { title: "Auto glass parts prediction with an automated training pipeline", industry: "mfg", slug: "predicting-autoglass-parts-and-building-automated-training-pipeline" },
  { title: "Optimum straightening-machine settings for oil drilling pipes", industry: "mfg", slug: "predicting-optimum-parameters-for-straightening-machines-for-manufacturing-oil-drilling-pipes" },
  { title: "Furnace and quench tower efficiency for a Fortune 500 chemical maker", industry: "mfg", slug: "increasing-efficiency-of-furnaces-and-quench-towers-for-a-fortune-500-chemical-manufacturer" },
  { title: "Automated resume assessment for a recruitment outsourcing provider", industry: "cross", slug: "cognitive-automation-of-resume-assessment-candidate-review-for-a-recruitment-process-outsourcing-service-provider" },
  { title: "Automating ML training for an auto glass service provider", industry: "mfg", slug: "optimizing-and-automating-ml-model-training-pipeline-for-a-leading-auto-glass-service-provider" },
  { title: "Cloud foundations and customer behaviour for a furniture maker", industry: "mfg", slug: "building-foundational-cloud-capabilities-and-explaining-customer-behaviors-for-a-large-furniture-manufacturer" },
  { title: "Measuring confounding characteristics in text data", industry: "cross", slug: "investigating-the-nature-and-measuring-the-degree-of-presence-of-confounding-characteristics-of-text-data" },
  { title: "MRO spare parts deduplication for a chemical manufacturer", industry: "mfg", slug: "mro-spare-parts-deduplication-for-a-multinational-chemical-manufacturer" },
  { title: "Fraudulent claim detection for a large auto service provider", industry: "ins", slug: "detecting-fraudulent-claims-for-a-large-auto-service-provider" },
  { title: "Predictive modelling for a climate control systems maker", industry: "mfg", slug: "predictive-modeling-for-a-climate-control-systems-manufacturer" },
  { title: "Inventory optimization for an animal health distributor", industry: "retail", slug: "ai-based-inventory-optimization-for-an-animal-health-distribution-company" },
  { title: "Summer reading slide analysis for an education non-profit", industry: "cross", slug: "quantify-summer-reading-slide-and-improve-reading-using-machine-learning-for-an-education-focused-non-profit-organization" },
  { title: "Multivariate revenue forecasting for a fibre composites maker", industry: "mfg", slug: "artificial-intelligence-ai-driven-multivariate-revenue-forecasting-for-a-very-large-fiber-composites-manufacturer" },
  { title: "Raw material demand and price prediction for a chemical maker", industry: "mfg", slug: "ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer" },
  { title: "Underwriting model forecasting claim expenses", industry: "ins", slug: "ai-based-underwriting-model-forecasting-claim-expenses-for-a-leading-healthcare-insurance-provider" },
  { title: "Reducing incurred claims and handling costs for an insurer", industry: "ins", slug: "taking-action-to-reduce-incurred-claims-handling-costs-for-a-major-insurance-co" },
  { title: "Agent and underwriter segmentation for a policy provider", industry: "ins", slug: "machine-learning-driven-agent-and-underwriter-segmentation-for-a-large-commercial-and-personal-insurance-policy-provider" },
  { title: "Fake proof-of-purchase detection for an auto service provider", industry: "ins", slug: "fake-proof-of-purchase-detection-for-a-large-auto-service-provider" },
  { title: "Duplicate claim detection with machine learning", industry: "ins", slug: "detecting-duplicate-claims-via-machine-learning" },
  { title: "AI chatbot for a medical insurer's service representatives", industry: "ins", slug: "ai-chatbot-for-customer-representatives-for-a-medical-insurance-provider" },
  { title: "Vision-based quality inspection for an appliance maker", industry: "mfg", slug: "deep-learning-vision-based-quality-inspection-for-a-leading-appliance-manufacturer" },
  { title: "Brake rotor crack detection with computer vision", industry: "mfg", slug: "ai-based-comprehensive-brake-rotor-degradation-assessment-crack-detection-using-computer-vision-for-automotive-testing" },
  { title: "Recommendation engine for a timeshare exchange network", industry: "cross", slug: "building-a-recommendation-engine-for-largest-timeshare-vacation-exchange-network-in-the-world" },
  { title: "Big data environment for an international manufacturer", industry: "mfg", slug: "building-a-big-data-environment-for-a-large-international-manufacturer" },
  { title: "Key process parameter prediction for an integrated steel maker", industry: "mfg", slug: "predicting-key-process-parameters-for-a-large-integrated-steel-manufacturer" },
  { title: "Mining email for customer sentiment at a manufacturer", industry: "mfg", slug: "market-intelligence-mining-emails-and-finding-actual-customer-sentiment-for-a-large-manufacturing-firm" },
  { title: "Reading technician notes on emergency calls for a utility", industry: "energy", slug: "understanding-emergency-call-specifics-using-technician-notes-for-a-leading-utility-company" },
  { title: "Demand forecasting for a school meals distributor", industry: "retail", slug: "demand-forecasting-for-a-large-distributor-of-school-meals" },
  { title: "Unstructured report analysis for a chemical maker", industry: "mfg", slug: "unstructured-report-analysis-for-a-leading-chemical-manufacturer" },
  { title: "Cutting simulation cost and time with machine learning", industry: "cross", slug: "using-advanced-machine-learning-to-reduce-the-costs-and-time-of-simulations" },
  { title: "Ship-from-store optimization for a leading retailer", industry: "retail", slug: "ship-from-store-optimization-for-a-leading-retailer" },
  { title: "Loss reduction and yield for a ductile iron pipe maker", industry: "mfg", slug: "data-analytics-to-reduce-loss-and-optimize-yieldcase-for-a-large-ductile-iron-pipe-manufacturer" },
  { title: "Vehicle scheduling and route optimization", industry: "retail", slug: "advanced-ai-based-vehicle-scheduling-and-route-optimization" },
  { title: "Plant processes and gas emissions at a paper maker", industry: "mfg", slug: "understanding-internal-plant-processes-effect-on-gas-emissions-using-data-analytics-for-a-large-paper-manufacturer" },
  { title: "Patient clustering and churn for an autism support provider", industry: "health", slug: "machine-learning-driven-patient-clustering-churn-for-a-large-national-provider-for-autism-support-aba-therapy" },
  { title: "Acetylene slippage optimization at an olefin plant", industry: "mfg", slug: "acetylene-slippage-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
  { title: "CGC compressor performance at an olefin plant", industry: "mfg", slug: "optimizing-cgc-compressor-performance-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
  { title: "CWT optimization at an olefin plant", industry: "mfg", slug: "cwt-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
  { title: "Debutanizer optimization at an olefin plant", industry: "mfg", slug: "debutanizer-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
  { title: "Deethanizer optimization at an olefin plant", industry: "mfg", slug: "deethanizer-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
  { title: "Demethanizer optimization at an olefin plant", industry: "mfg", slug: "demethanizer-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics" },
];

export const casesFor = (industry: IndustryKey) => CASES.filter((c) => c.industry === industry);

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

/** `board` is the short label for the departure board (24 characters at most). */
export const ROLES: readonly Role[] = [
  { title: "Prompt Engineer", group: "Michigan", city: "Livonia", experience: "0 to 2 years", board: "PROMPT ENGINEER" },
  { title: "Data Scientist", group: "Michigan", city: "Livonia", experience: "2+ years", board: "DATA SCIENTIST" },
  { title: "Database Administrator", group: "Michigan", city: "Livonia and US sites", experience: "Master's + 12 months", board: "DATABASE ADMIN" },
  { title: "AI Intern", group: "India", city: "Hyderabad", experience: "0 to 1 year", board: "AI INTERN" },
  { title: "Junior AI Engineer", group: "India", city: "Hyderabad", experience: "2+ years", board: "JUNIOR AI ENGINEER" },
  { title: "Data Engineer", group: "India", city: "Hyderabad", experience: "4 to 6 years", board: "DATA ENGINEER" },
  { title: "Data Scientist / ML Engineer, Computer Vision", group: "India", city: "Hyderabad", experience: "4 to 5 years", board: "VISION ML ENGINEER" },
  { title: "Senior Cloud Engineer", group: "India", city: "Hyderabad", experience: "8 to 10 years", board: "SENIOR CLOUD ENGINEER" },
  { title: "Senior Gen AI Engineer", group: "India", city: "Hyderabad", experience: "6 to 10 years", board: "SENIOR GEN AI ENGINEER" },
  { title: "Senior Full Stack AI Engineer", group: "India", city: "Hyderabad", experience: "6 to 10 years", board: "SR FULL STACK AI ENG" },
  { title: "Senior AI Scientist, ML and Data Engineering", group: "India", city: "Hyderabad", experience: "6 to 10 years", board: "SENIOR AI SCIENTIST" },
  { title: "Delivery Lead, AI/ML Practice", group: "India", city: "Hyderabad", experience: "See posting", board: "AI DELIVERY LEAD" },
  { title: "Mid-Level Full Stack Developer, Gen AI", group: "India", city: "Hyderabad", experience: "See posting", board: "FULL STACK DEVELOPER" },
  { title: "Generative AI / LLM Engineer (4 positions)", group: "India", city: "Hyderabad", experience: "See posting", board: "GEN AI LLM ENGINEER" },
  { title: "Senior Azure Full Stack Engineer, Gen AI", group: "India", city: "India", experience: "8+ years", board: "SR AZURE FULL STACK" },
  { title: "Senior Azure Full Stack Engineer, Front End", group: "India", city: "India", experience: "8+ years", board: "SR AZURE FRONT END" },
  { title: "Senior Azure DevOps Engineer, IaC", group: "India", city: "India", experience: "8+ years", board: "SR AZURE DEVOPS" },
  { title: "Technical and Proposal Writer", group: "India", city: "Remote, India", experience: "5 years", board: "PROPOSAL WRITER" },
  { title: "Sales Representative, AI Solutions (Soothsayer Mazrui AI)", group: "UAE", city: "Abu Dhabi", experience: "See posting", board: "AI SALES REP" },
  { title: "Senior Power BI Developer", group: "Offshore", city: "Offshore", experience: "6+ years", board: "SR POWER BI DEVELOPER" },
  { title: "Cloud / Big Data Architect", group: "Offshore", city: "Offshore", experience: "8+ years", board: "BIG DATA ARCHITECT" },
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
