/**
 * Copy for the six industry pages, from "Soothsayer Website Industry Pages" dated 24 November 2026.
 * Generated from that document so the wording matches it. Layout choices live in lib/industries.ts.
 * Healthcare and Insurance follow their "Industry Page: Copy and Layout" documents of 4 December 2026,
 * and Finance the one of 3 December. Manufacturing and Retail follow their documents of 8 December. Those add the sections in `extended`; add it to the other two as their copy arrives.
 */

export interface IndustryCopy {
  slug: string; name: string; title: string; description: string;
  h1: string; subhead: string; body: string; primary: string; secondary: string;
  sectors: { heading: string; lead?: string; closing?: string; items: { name: string; text: string }[] };
  work: { lead?: string; areas: { theme: string; heading: string; body: string; points: string[] }[] };
  stories: { sector: string; headline: string; body: string }[];
  cta: { heading: string; button: string };
  extended?: ExtendedCopy;
}

export interface Titled { title: string; items: string[] }
export interface ExtendedCopy {
  eyebrow: string;
  /** The line set in bold under the headline. */
  lead: string;
  results: { figure: string; text: string }[];
  production: { heading: string; intro: string; cards: { title: string; text: string }[]; bandStrong: string; band: string };
  functions: {
    heading: string; intro: string;
    segments: { name: string; uses: string[]; see: string }[];
    /** With `see` the centre can be selected like a function; without it, it is only a label. */
    center: { name: string; text?: string; see?: string };
  };
  systems: {
    heading: string; intro: string;
    sources: { title: string; groups: Titled[] };
    connect: { title: string; groups: Titled[] };
    cloud: { title: string; foundation: { title: string; text: string }; ai: { title: string; items: string[] } };
    results: { title: string; groups: Titled[] };
    securityStrong: string; security: string;
  };
  /** The 8 December documents drop the directory of named products; their pages also run the sections in the document order. */
  directory?: { heading: string; intro: string; cards: Titled[]; after: string; small: string };
  storiesLink: string;
}

export const INDUSTRY_COPY: readonly IndustryCopy[] = [
  {
    "slug": "manufacturing",
    "name": "Manufacturing",
    "sectors": {
      "items": [
        {
          "name": "Petrochemicals",
          "text": "We work on olefin plants: furnaces, quench and caustic towers, compressors and columns."
        },
        {
          "name": "Automotive",
          "text": "We built models for design simulation, for driver thermal comfort, for crack detection on test rigs, and for part prediction in aftermarket glass."
        },
        {
          "name": "Steel",
          "text": "We estimate chemistry live at the intermediate stages. We predict pipe straightness, and we analyze losses on casting lines."
        },
        {
          "name": "Aluminum",
          "text": "We blend raw materials across grades, suppliers and emission limits. We also inspect moving cable with cameras at the line."
        }
      ],
      "heading": "Proven across the manufacturing landscape",
      "lead": "Continuous plants and discrete lines fail in different ways, and their data is different too. These four are the sectors where we have built and delivered.",
      "closing": "Our portfolio also includes chemicals, paper, consumer appliances, cable and ductile iron pipe."
    },
    "work": {
      "areas": [
        {
          "theme": "The process",
          "heading": "Keep the plant inside its limits.",
          "body": "In a continuous plant the instrument shows the problem too late. By then it has cost yield, quality or compliance. We forecast the deviation hours ahead, and the alert goes into the system the plant already runs.",
          "points": [
            "Forty models give two olefin plants one to four hours of warning",
            "Operators read steel chemistry live and do not wait for the lab",
            "A reactor makes less waste gas and holds product quality",
            "We traced emission exceedances to the settings that cause them",
            "Furnace and quench tower efficiency analyzed for a Fortune 500 chemicals company"
          ]
        },
        {
          "theme": "What you buy",
          "heading": "Buy the right thing, at the right time, from the right supplier.",
          "body": "Buyers hear about demand late. The same physical part often sits under several codes, each with its own stock and reorder point. We forecast plant consumption and supplier prices together, clean the catalog underneath, and put the recommendation inside the requisition and quotation process buyers already use.",
          "points": [
            "Buyers get a six-month plan: what to order, when, from whom, at what price",
            "Reviewers confirm nine in ten flagged duplicates across 1.7 million materials",
            "We rank suppliers and set target prices across 300,000 MRO materials",
            "A blending optimizer orders raw material across grades, contracts and emission limits",
            "Demos cover commodity timing, spend exposure and supply disruption"
          ]
        },
        {
          "theme": "The product",
          "heading": "Catch the defect, then name its cause.",
          "body": "On a discrete line, detection alone removes bad parts at the end. If the system names the cause, engineers can correct the process upstream. We build both, and the system holds line speed with a low false alarm rate.",
          "points": [
            "We predict final pipe straightness 40 minutes before the sensor reads it",
            "Cameras classify wiring connections pass or fail above 95% accuracy",
            "The line catches lens defects and names the cause about 60% of the time",
            "Cameras catch 2 mm defects on cable that moves 60 meters a minute"
          ]
        },
        {
          "theme": "The equipment",
          "heading": "Watch the asset, and have the part ready.",
          "body": "Equipment fails on its own schedule, and an unplanned trip costs far more than the repair. We forecast the conditions that damage an asset, and we make the spare easy to find when somebody needs it.",
          "points": [
            "A compressor drum level is forecast before it reaches an unsafe limit",
            "Line losses were traced across availability, performance and quality",
            "Demos cover asset health, spares planning and stamping line drift"
          ]
        },
        {
          "theme": "The design",
          "heading": "Decide the design before you build it.",
          "body": "A simulation run takes hours, and it does not tell you why the result moved. We build models that predict the result and show which design features drive it. Test rigs get the same treatment.",
          "points": [
            "An automaker now runs one in ten of its design simulations",
            "We predict driver thermal comfort above 80% accuracy",
            "Cameras measure crack growth on a test rig without a machine stop"
          ]
        },
        {
          "theme": "What the plant knows",
          "heading": "Make the written record answerable.",
          "body": "Procedures, policies and engineering knowledge sit in documents nobody has time to read. We make the documents answerable, and each answer shows the source passage.",
          "points": [
            "Non-specialists can now query a library of quality procedures",
            "An assistant answers from internal policies and product knowledge",
            "Employees ask legal questions in their own language and get cited answers"
          ]
        }
      ],
      "lead": "The work divides by what you are deciding about. Six areas, each with its own data and its own owner. They are not independent, and most engagements move from one into the next."
    },
    "stories": [],
    "cta": {
      "heading": "Tell us which decision you want to improve.",
      "button": "Book a working session"
    },
    "title": "AI for Manufacturing: Process, Quality and Procurement | Soothsayer Analytics",
    "description": "AI for process and discrete manufacturers, from petrochemicals, steel and aluminum to automotive and medical devices. Process monitoring, inspection, procurement and engineering, built on the data your plants already record.",
    "h1": "Enterprise AI that reaches the plant floor.",
    "subhead": "We help manufacturers turn the data they already have into measurable gains in yield, quality, cost and uptime.",
    "body": "Manufacturers are being asked to do more with less: tighter margins, volatile supply chains, rising energy costs, stricter emission limits and a shrinking pool of experienced people. Plants have spent decades digitizing, yet most of that data still goes unused while critical decisions rest on instinct. The manufacturers that pull ahead will be the ones that turn what they already know into faster, better decisions across the entire operation.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data",
    "extended": {
      "eyebrow": "Manufacturing",
      "lead": "The next leap in manufacturing productivity will come from better decisions.",
      "results": [
        {
          "figure": "1 to 4 hours",
          "text": "of warning before process deviations, from 40 models at two olefin plants"
        },
        {
          "figure": "~$13M",
          "text": "saved per plant on coal purchasing, compared with manual ordering, at an aluminum and copper producer"
        },
        {
          "figure": "9 in 10",
          "text": "flagged duplicates confirmed by reviewers across 1.7 million materials at a global chemicals manufacturer"
        }
      ],
      "production": {
        "heading": "Built to reach production.",
        "intro": "AI pilots in manufacturing stall for the same three reasons. We built how we work around all three.",
        "cards": [
          {
            "title": "Your data lives in many systems",
            "text": "We connect to the DCS, historian, LIMS, MES, ERP and shared drives from day one and build on the data where it already lives."
          },
          {
            "title": "Real work is full of exceptions",
            "text": "Every alert, part and purchase ends up somewhere named: done, waiting, or with a person and the reason."
          },
          {
            "title": "Someone has to own it after go-live",
            "text": "We run it, tune it and keep it accurate as the plant changes. Or we hand it to your team, code and all."
          }
        ],
        "bandStrong": "We do not start from a blank page.",
        "band": "We build on components already running in production for other clients, so the first version runs on your data sooner and goes live with fewer surprises."
      },
      "functions": {
        "heading": "AI across your operation.",
        "intro": "Eight functions, and we build AI for each one. Select a function to see where AI goes to work.",
        "segments": [
          {
            "name": "Engineering and R&D",
            "uses": [
              "Simulation surrogate models",
              "Crack measurement on test rigs",
              "Engineering knowledge search"
            ],
            "see": "The design"
          },
          {
            "name": "Production and Process",
            "uses": [
              "Early warning on process deviations",
              "Furnace, quench tower and column performance",
              "Emissions control"
            ],
            "see": "The process"
          },
          {
            "name": "Quality",
            "uses": [
              "Inline camera inspection",
              "Defect cause analysis",
              "Quality predicted before the sensor reads it"
            ],
            "see": "The product"
          },
          {
            "name": "Maintenance and Reliability",
            "uses": [
              "Forecasting damaging conditions",
              "Line loss analysis",
              "Spare parts that are easy to find"
            ],
            "see": "The equipment"
          },
          {
            "name": "Procurement and Sourcing",
            "uses": [
              "Price and consumption forecasting",
              "Duplicate materials cleanup",
              "Raw material blending"
            ],
            "see": "What you buy"
          },
          {
            "name": "Supply Chain Planning",
            "uses": [
              "Demand forecasting",
              "Inventory targets",
              "Supplier delay warnings"
            ],
            "see": "What you buy"
          },
          {
            "name": "Sales and Customer Service",
            "uses": [
              "Customer orders into the ERP",
              "Quotes from RFQs and drawings",
              "Customer inquiry replies"
            ],
            "see": "Finance page"
          },
          {
            "name": "Finance and Accounting",
            "uses": [
              "Supplier invoices into the ERP",
              "Cash application",
              "Close and reporting"
            ],
            "see": "Finance page"
          }
        ],
        "center": {
          "name": "AI expertise across every function"
        }
      },
      "systems": {
        "heading": "Works with the systems you already run.",
        "intro": "AI works on your data where it already lives, and results go back into the tools your people use every day.",
        "sources": {
          "title": "Your systems",
          "groups": [
            {
              "title": "Plant floor",
              "items": [
                "Sensors, PLCs and SCADA",
                "DCS and historian",
                "Process models and advanced control",
                "MES and LIMS"
              ]
            },
            {
              "title": "Enterprise",
              "items": [
                "ERP and MRP",
                "PLM and engineering",
                "QMS",
                "CMMS and EAM",
                "Planning and procurement"
              ]
            },
            {
              "title": "Documents and people",
              "items": [
                "Drawings and specifications",
                "SOPs, manuals and work instructions",
                "Emails, PDFs and scans",
                "Images and video"
              ]
            }
          ]
        },
        "connect": {
          "title": "Connect",
          "groups": [
            {
              "title": "How data comes in",
              "items": [
                "APIs and web services",
                "Database connectors",
                "OPC UA and MQTT",
                "File exports",
                "EDI and secure transfer",
                "Email and document intake"
              ]
            },
            {
              "title": "How it runs",
              "items": [
                "Batch, scheduled or real time",
                "Read-only access to source systems",
                "Human approval before anything is written back"
              ]
            }
          ]
        },
        "cloud": {
          "title": "Data and AI on your cloud",
          "foundation": {
            "title": "Data foundation",
            "text": "Cleaned, linked and governed data. Azure, Microsoft Fabric, Databricks, Snowflake, AWS or Google Cloud."
          },
          "ai": {
            "title": "AI across the operation",
            "items": [
              "Predict: deviations, failures, prices",
              "Optimize: furnaces, setpoints, blends",
              "See: defects and cracks from images",
              "Read: drawings, certificates, invoices",
              "Act: agents that draft and route work",
              "Answer: with the source shown"
            ]
          }
        },
        "results": {
          "title": "Where results land",
          "groups": [
            {
              "title": "In your systems",
              "items": [
                "Alerts in the DCS or historian",
                "Work orders in CMMS or EAM",
                "Holds and records in MES and QMS",
                "Requisitions and orders in ERP"
              ]
            },
            {
              "title": "With your people",
              "items": [
                "Operator screens",
                "Dashboards in Power BI",
                "Alerts in Teams, email or mobile"
              ]
            }
          ]
        },
        "securityStrong": "Security and governance across every layer.",
        "security": "Single sign-on, role-based access and audit trails. Read-only access to control systems. Your data stays in your environment."
      },
      "storiesLink": "See our case studies"
    }
  },
  {
    "slug": "energy",
    "name": "Energy",
    "sectors": {
      "items": [
        {
          "name": "Oil and gas",
          "text": "We help operators protect asset integrity by forecasting corrosion and wall loss, so inspection and maintenance go where the risk is."
        },
        {
          "name": "Gas and electric utilities",
          "text": "We turn customer complaints and field crew notes into a clear picture of what keeps going wrong, and where."
        },
        {
          "name": "Transmission and grid",
          "text": "We help planners work through grid stability studies faster, so their attention goes to the cases that put reliability at risk."
        }
      ],
      "heading": "From the pipe wall to the power grid",
      "closing": "We also work in energy markets and brokerage. Our olefin and petrochemical process work sits under Manufacturing."
    },
    "work": {
      "areas": [
        {
          "theme": "The network",
          "heading": "Grids and pipelines are carrying more variability than they were built for.",
          "body": "Renewables, distributed generation, electrification and large new loads such as data centers are changing how power and fuel move. The number of studies, telemetry streams and alarms has grown faster than the teams that review them. Analytics can do the screening so engineers spend their time on decisions.",
          "points": [
            "Load, demand and renewable output forecasting",
            "System planning and interconnection studies",
            "Outage prediction and restoration",
            "Production and throughput optimization"
          ]
        },
        {
          "theme": "The asset",
          "heading": "Aging infrastructure drives cost and risk across the sector.",
          "body": "Lines, pipe, transformers, vessels and rotating equipment are being asked to run longer and harder. Inspection and sensor data is sparse, inconsistent and spread across systems, so maintenance still runs mostly on calendars. Basing decisions on actual condition cuts unplanned downtime and puts capital where the risk is.",
          "points": [
            "Predictive maintenance and failure forecasting",
            "Integrity management and inspection planning",
            "Capital planning and replacement prioritization",
            "Emissions and leak detection"
          ]
        },
        {
          "theme": "The field",
          "heading": "Field and customer operations generate more insight than anyone reads.",
          "body": "Work orders, technician notes, inspection remarks and customer calls show what is going wrong and where. Most of it is free text, so it rarely reaches reporting. Turning that record into structured data improves first-time fixes, reduces repeat visits and shows where service is breaking down.",
          "points": [
            "Field service and work order optimization",
            "Customer experience and complaint analytics",
            "Workforce scheduling and dispatch",
            "Safety and incident analysis"
          ]
        },
        {
          "theme": "The market",
          "heading": "Volatility has made forecasting a core commercial skill.",
          "body": "Energy prices move with weather, geopolitics, fuel mix and policy. Lead times for critical equipment keep stretching. Companies that forecast price, demand and supply well buy, hedge and contract on better terms than companies that react.",
          "points": [
            "Price and demand forecasting",
            "Procurement and contract timing",
            "Spare parts and inventory planning",
            "Trading, hedging and portfolio risk"
          ]
        },
        {
          "theme": "The knowledge",
          "heading": "Experienced staff are retiring faster than their knowledge is being captured.",
          "body": "Decades of procedures, standards, engineering reports and operating experience sit in documents few people can find when they need them. As retirements rise and regulation grows, that gap gets more expensive. Generative AI grounded in the company's own record makes it usable on shift, in the field and in compliance work, and it traces every answer to its source.",
          "points": [
            "Knowledge assistants for operators and engineers",
            "Regulatory reporting and compliance",
            "Procedure and document management",
            "Training and onboarding"
          ]
        }
      ]
    },
    "stories": [
      {
        "sector": "Transmission",
        "headline": "A planner screens hundreds of contingencies at a time.",
        "body": "Dynamic simulations ran for every case the planning standards require, and experts then inspected each signal profile by eye. Models classify the cases and name the channels behind each call. Accuracy reached 98% across most contingency types."
      },
      {
        "sector": "Gas And Electric Utility",
        "headline": "A million field notes became a map of what recurs.",
        "body": "Complaints and technician findings were logged as free text across seven states, in many styles. A parser pulls the known field events out, and clustering surfaces the rest. It was the company's first AI deployment."
      },
      {
        "sector": "Energy Markets",
        "headline": "A broker times electricity contracts at twelve hubs.",
        "body": "Prices move with weather, demand and fuel mix. Aggregate models were too coarse and nodal models too fine. Forecasts run at two weeks, twelve weeks and twelve months, validated against retail rates and served through an API."
      },
      {
        "sector": "Oil And Gas Integrity",
        "headline": "Integrity engineers see which asset breaches first.",
        "body": "Corrosion management needs more than wall thickness readings. Each measurement point ties to feed slate, chemistry and geometry, and the model forecasts the date it crosses the retirement limit. The action queue comes out in due-date order."
      }
    ],
    "cta": {
      "heading": "Tell us which review is costing you the most time.",
      "button": "Book a working session"
    },
    "title": "AI for Energy: Grid, Field Service, Asset Integrity and Procurement | Soothsayer Analytics",
    "description": "AI for utilities, grid operators and oil and gas producers. Contingency screening, field service text, corrosion and wall thickness forecasting, and energy and spares procurement, built on the data you already hold.",
    "h1": "Expert judgment is the scarcest resource in energy. AI makes it go further.",
    "subhead": "We help utilities, grid operators and oil and gas producers turn simulation output, sensor readings and field notes into decisions on reliability, integrity and cost.",
    "body": "Engineers and experts are being asked to do more: more units, more studies, more field reports. Demand is rising, assets are aging, and process conditions keep shifting. AI gives them the reach to meet it. With models working alongside them, an engineer can screen every contingency, read across every field note and follow every asset's trend, then apply their judgment to the calls that shape reliability, integrity and cost.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data"
  },
  {
    "slug": "retail",
    "name": "Retail",
    "sectors": {
      "items": [
        {
          "name": "Grocery and convenience",
          "text": "We help grocers and convenience and fuel retailers forecast fresh and fast-moving items by store, so waste falls and shelves stay full."
        },
        {
          "name": "Apparel, footwear and specialty",
          "text": "We help fashion and specialty retailers commit seasonal buys earlier and set markdowns before margin leaks away."
        },
        {
          "name": "Home, furniture and pet",
          "text": "We help retailers with long-tail assortments place slow-moving stock where it sells and decide what ships from where."
        },
        {
          "name": "E-commerce and omnichannel",
          "text": "We help retailers fulfill online orders from the right store or warehouse and show each customer what they are likely to buy next."
        }
      ],
      "heading": "From the buy to the basket",
      "closing": "Our portfolio also covers hospitality and food service."
    },
    "work": {
      "areas": [
        {
          "theme": "The forecast",
          "heading": "Planning horizons have stretched while the signal has gotten noisier.",
          "body": "Assortments grow, channels multiply and promotions overlap, so last year's shape explains less than it used to. Most teams still forecast at a level the business does not operate at, then split the result by rule. Forecasting item by item and store by store changes which inventory, labor and markdown decisions are even possible.",
          "points": [
            "Demand forecasting by item, store and channel",
            "New product and seasonal forecasting",
            "Promotional lift and cannibalization",
            "Long-horizon buying and open-to-buy"
          ]
        },
        {
          "theme": "The inventory",
          "heading": "Stock in the wrong place costs as much as stock you do not have.",
          "body": "Service level, working capital and markdown are one decision seen three ways. Retailers hold inventory across stores, distribution centers and e-commerce warehouses, and the allocation rules rarely keep up with where demand has moved. Deciding placement from forecast demand rather than from historic splits releases cash and lifts in-stock rates at the same time.",
          "points": [
            "Inventory optimization and safety stock",
            "Allocation and replenishment across stores and DCs",
            "Order sourcing across stores and warehouses",
            "Markdown and clearance planning"
          ]
        },
        {
          "theme": "The customer",
          "heading": "Retailers hold more customer data than they can act on.",
          "body": "Transactions, loyalty records, service contacts and browsing sit in separate systems, so the picture of a customer is rarely whole. Campaigns go out against segments that were drawn once and never revisited. Scoring customers on current behavior makes targeting, pricing and retention measurable instead of habitual.",
          "points": [
            "Customer segmentation and lifetime value",
            "Churn, lapse and next-purchase prediction",
            "Promotion and coupon depth optimization",
            "Personalization and recommendation",
            "Product descriptions and content at catalog scale"
          ]
        },
        {
          "theme": "The store and the channel",
          "heading": "Fulfillment has become a store decision.",
          "body": "Online orders, store pickup, ship from store and returns all draw on the same stock and the same staff. Store networks and labor plans are set once a year and run every day against demand that moves every hour. Deciding where each order ships from, and staffing stores against forecast demand, protects the delivery promise and the margin together.",
          "points": [
            "Ship from store and order routing",
            "Store labor forecasting and scheduling",
            "Returns prediction and routing",
            "Site selection and catchment analysis"
          ]
        },
        {
          "theme": "What you buy",
          "heading": "Sourcing has become a risk decision as much as a cost decision.",
          "body": "Lead times move, vendors concentrate and tariffs change the arithmetic mid-season. Buying teams negotiate hard on price while the real exposure sits in availability. Forecasting vendor price and lead time together shows which commitments to make early and which to keep open.",
          "points": [
            "Vendor price and lead time forecasting",
            "Buy timing and contract strategy",
            "Vendor risk and concentration analysis",
            "Spend analytics and catalog cleanup",
            "Product matching across vendor catalogs"
          ]
        }
      ]
    },
    "stories": [
      {
        "sector": "Apparel Retail",
        "headline": "A full season of demand, forecast 40% more accurately.",
        "body": "Seasonal buys were committed months ahead on last year's shape, and corrections came too late to matter. Models forecast the full season by item and store. Buyers commit earlier with less hedging."
      },
      {
        "sector": "Global Fulfillment",
        "headline": "Stock and fulfillment optimized across a thousand stores.",
        "body": "Orders were sourced by fixed rules across four continents, so the same item shipped from the wrong place. Allocation now follows forecast demand and cost to serve."
      },
      {
        "sector": "Food Distribution",
        "headline": "Every menu item at every school, forecast twice as accurately.",
        "body": "Demand was planned at the depot, then split by rule across hundreds of sites. Forecasting each item at each location more than doubled accuracy and cut waste."
      }
    ],
    "cta": {
      "heading": "Tell us which decision you want to improve.",
      "button": "Book a working session"
    },
    "title": "AI for Retail: Demand, Inventory, Pricing and Customer | Soothsayer Analytics",
    "description": "AI for grocers, fashion and specialty retailers and omnichannel brands. Demand forecasting by item and store, inventory placement, promotion and markdown, customer analytics and fulfillment, built on the transaction data you already hold.",
    "h1": "Enterprise AI that reaches the shelf.",
    "subhead": "We help retailers forecast demand, place inventory, price and promote, and serve customers on evidence rather than on last year's plan.",
    "body": "Assortments grow, channels multiply and promotions overlap, while customers expect the item on the shelf or at the door the moment they want it. Forecasting, replenishment, pricing and markdown decisions are made in the thousands every week, by teams that cannot inspect them all. AI can carry that volume, and merchants and planners can spend their judgment on the exceptions and the trade-offs that actually move margin.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data",
    "extended": {
      "eyebrow": "Retail",
      "lead": "Every retail decision is a bet on demand. AI makes it a better bet.",
      "results": [
        {
          "figure": "40%",
          "text": "more accurate full-season forecasts by item and store for an apparel retailer"
        },
        {
          "figure": "1,000+",
          "text": "stores with stock and fulfillment optimized for a global retailer"
        },
        {
          "figure": "2x",
          "text": "more accurate forecasts for every menu item at every school for a food distributor"
        }
      ],
      "production": {
        "heading": "Built to reach production.",
        "intro": "AI pilots in retail stall for the same three reasons. We built how we work around all three.",
        "cards": [
          {
            "title": "Your data lives in many systems",
            "text": "POS, e-commerce, merchandising, loyalty and warehouse systems each hold part of the picture. We connect to them where they are."
          },
          {
            "title": "Real work is full of exceptions",
            "text": "New items, promotions and stockouts break simple rules. Every forecast and order ends up named: accepted, adjusted with the reason, or with a planner."
          },
          {
            "title": "Someone has to own it after go-live",
            "text": "Seasons, assortments and customers change every year. We keep the models accurate, or hand them to your team, code and all."
          }
        ],
        "bandStrong": "We do not start from a blank page.",
        "band": "We build on components already running in production for other clients, so the first version runs on your data sooner and goes live with fewer surprises."
      },
      "functions": {
        "heading": "AI across your operation.",
        "intro": "Eight functions, and we build AI for each one. Select a function to see where AI goes to work.",
        "segments": [
          {
            "name": "Merchandising and Assortment",
            "uses": [
              "New product and seasonal forecasting",
              "Assortment and space decisions",
              "Product content at catalog scale"
            ],
            "see": "The forecast"
          },
          {
            "name": "Planning and Replenishment",
            "uses": [
              "Demand forecasting by item and store",
              "Replenishment and allocation",
              "Safety stock and inventory targets"
            ],
            "see": "The inventory"
          },
          {
            "name": "Pricing and Promotions",
            "uses": [
              "Promotional lift and cannibalization",
              "Coupon and price depth",
              "Markdown and clearance"
            ],
            "see": "The customer"
          },
          {
            "name": "Stores and Fulfillment",
            "uses": [
              "Ship from store and order sourcing",
              "Store labor forecasting",
              "Site selection"
            ],
            "see": "The store and the channel"
          },
          {
            "name": "E-commerce and Customer",
            "uses": [
              "Segmentation and lifetime value",
              "Churn and next purchase",
              "Personalization and recommendation"
            ],
            "see": "The customer"
          },
          {
            "name": "Sourcing and Vendors",
            "uses": [
              "Supplier price and lead time",
              "Open-to-buy and buy timing",
              "Vendor risk and concentration"
            ],
            "see": "What you buy"
          },
          {
            "name": "Customer Service",
            "uses": [
              "Service assistants grounded in order data",
              "Returns and refund checks",
              "Complaint analysis"
            ],
            "see": "The customer"
          },
          {
            "name": "Finance and Accounting",
            "uses": [
              "Vendor invoices into the ERP",
              "Sales and card reconciliation",
              "Close and reporting"
            ],
            "see": "Finance page"
          }
        ],
        "center": {
          "name": "AI expertise across every function"
        }
      },
      "systems": {
        "heading": "Works with the systems you already run.",
        "intro": "AI works on your data where it already lives, and results go back into the tools your people use every day.",
        "sources": {
          "title": "Your systems",
          "groups": [
            {
              "title": "Stores and channels",
              "items": [
                "POS and payments",
                "E-commerce and marketplaces",
                "Store operations and labor",
                "Loyalty, CRM and customer service"
              ]
            },
            {
              "title": "Merchandising and supply",
              "items": [
                "Merchandising and ERP",
                "Planning and replenishment",
                "Warehouse and order management",
                "Pricing and promotions",
                "Vendor EDI"
              ]
            },
            {
              "title": "Documents and people",
              "items": [
                "Product data and images",
                "Vendor documents and invoices",
                "Customer emails, chats and reviews",
                "Policies and store procedures"
              ]
            }
          ]
        },
        "connect": {
          "title": "Connect",
          "groups": [
            {
              "title": "How data comes in",
              "items": [
                "APIs and web services",
                "Database connectors",
                "POS polling and EDI 852",
                "File exports, EDI and secure transfer",
                "Email and document intake"
              ]
            },
            {
              "title": "How it runs",
              "items": [
                "Batch, scheduled or real time",
                "Read-only access to source systems",
                "Human approval before anything is written back"
              ]
            }
          ]
        },
        "cloud": {
          "title": "Data and AI on your cloud",
          "foundation": {
            "title": "Data foundation",
            "text": "Cleaned, linked and governed data. Azure, Microsoft Fabric, Databricks, Snowflake, AWS or Google Cloud."
          },
          "ai": {
            "title": "AI across the operation",
            "items": [
              "Predict: demand, churn, returns",
              "Optimize: stock, price, labor",
              "See: shelves and products from images",
              "Read: vendor documents and reviews",
              "Act: agents that answer and route",
              "Answer: with the source shown"
            ]
          }
        },
        "results": {
          "title": "Where results land",
          "groups": [
            {
              "title": "In your systems",
              "items": [
                "Orders and allocations in merchandising",
                "Prices and offers in pricing tools",
                "Order routing in order management",
                "Vouchers in ERP"
              ]
            },
            {
              "title": "With your people",
              "items": [
                "Planner and buyer workbenches",
                "Store manager dashboards",
                "Alerts in Teams, email or mobile"
              ]
            }
          ]
        },
        "securityStrong": "Security and governance across every layer.",
        "security": "Single sign-on, role-based access and audit trails. Customer data handled under your privacy rules. Your data stays in your environment."
      },
      "storiesLink": "See all case studies"
    }
  },
  {
    "slug": "finance",
    "name": "Finance",
    "sectors": {
      "items": [
        {
          "name": "Corporate finance and FP&A",
          "text": "We help finance teams forecast revenue by business unit, test scenarios against external drivers and shorten the planning cycle."
        },
        {
          "name": "Accounting and shared services",
          "text": "We help payables, receivables and order teams read incoming documents, match them automatically and close the month faster."
        },
        {
          "name": "Risk, audit and compliance",
          "text": "We help teams score every transaction rather than a sample, and work the riskiest items first."
        },
        {
          "name": "Banking and wealth",
          "text": "We help client-facing teams surface what is relevant to each client's own holdings instead of the same market summary for everyone."
        }
      ],
      "heading": "From the invoice to the investment case",
      "closing": "We also work with corporate development and private equity teams on deal sourcing and screening."
    },
    "work": {
      "areas": [
        {
          "theme": "The plan",
          "heading": "Planning cycles have shortened while the questions have gotten harder.",
          "body": "Boards want a view that reflects this quarter's conditions, not a budget set last fall. Revenue depends on drivers that sit outside the ERP: commodity prices, currency, PMI, weather and customer behavior. Forecasting from those drivers, business unit by business unit, lets finance answer a scenario question in the meeting it is asked in.",
          "points": [
            "Revenue and demand forecasting by business unit",
            "Driver-based planning and scenario testing",
            "Cost and margin forecasting",
            "Capital allocation and investment appraisal"
          ]
        },
        {
          "theme": "The ledger",
          "heading": "Accounting operations still run on documents and manual matching.",
          "body": "Invoices, purchase orders, sales orders and remittances arrive in whatever format a counterparty chooses, and each one is keyed, coded and matched by a person. Volume sets the headcount, and the exceptions that need real attention sit in the same queue as everything else. Reading those documents on arrival and matching them automatically leaves the team only the items that genuinely disagree.",
          "points": [
            "Invoice capture, coding and three-way matching",
            "Sales order and purchase order processing",
            "Remittance handling and cash application",
            "Exception routing and approval workflow",
            "Master data and counterparty matching"
          ]
        },
        {
          "theme": "The cash",
          "heading": "Working capital is back on the agenda after a decade of cheap money.",
          "body": "Collections teams work the aged debt report, which tells them what has already gone wrong. Payment behavior is visible long before the due date, in how a customer has paid before and what is happening in the account now. Predicting which invoices will run late, and by how much, turns collections from a monthly cleanup into a weekly plan and makes the cash forecast something treasury can act on.",
          "points": [
            "Late payment prediction by customer and invoice",
            "Collections prioritization and dispute analysis",
            "Cash flow and DSO forecasting",
            "Payment terms and early settlement decisions",
            "Credit risk and exposure by customer"
          ]
        },
        {
          "theme": "The close",
          "heading": "Month end is a reconciliation exercise before it is an analysis exercise.",
          "body": "Data arrives from several systems on different calendars, and the subledgers were assembled by hand all month. Accounts are tied out, intercompany is agreed and variances are explained, and only then does the reporting pack get built. By the time it is out, the questions have moved on. Automating the matching and the assembly turns the close from a monthly event into a continuous view.",
          "points": [
            "Account and intercompany reconciliation",
            "Close acceleration and variance explanation",
            "Management reporting and consolidation",
            "Commercial and category analytics",
            "Self-service reporting for business teams"
          ]
        },
        {
          "theme": "The exposure",
          "heading": "Controls were designed for sampling, not for every transaction.",
          "body": "Audit and fraud teams review a fraction of activity and hope it is representative. Patterns that only appear across the whole population never surface. Scoring every transaction lets a small team spend its hours on the items that deserve them, with the reason for the flag attached.",
          "points": [
            "Transaction scoring for fraud and audit",
            "Operational risk and control monitoring",
            "Anomaly detection in spend and payments",
            "Regulatory reporting and evidence"
          ]
        },
        {
          "theme": "The spend",
          "heading": "Spend is the largest cost line finance has the least visibility into.",
          "body": "Purchase records are inconsistently coded, the same supplier appears under several names, and the catalog grows faster than anyone cleans it. That makes benchmarking and negotiation guesswork. Classifying spend and forecasting supplier prices and terms gives finance a defensible position before the next contract.",
          "points": [
            "Spend classification and analytics",
            "Supplier price and terms benchmarking",
            "Contract and obligation extraction",
            "Supplier risk and concentration",
            "Catalog and master data cleanup"
          ]
        }
      ]
    },
    "stories": [
      {
        "sector": "Accounts Payable",
        "headline": "Fifteen hundred supplier invoices a week, with 99% less manual work.",
        "body": "Invoices arrived in every layout a supplier chose to send, and each one was keyed by hand. Extraction and validation now run on arrival, with exceptions routed to a person."
      },
      {
        "sector": "Order To Cash",
        "headline": "Customer purchase orders become order records within minutes.",
        "body": "Orders arrived in English and French, as PDFs and email text, and were retyped into the ERP. They are now read, validated and posted as order records minutes after they arrive."
      },
      {
        "sector": "Working Capital",
        "headline": "Finance sees which receivables will be paid late, before they are.",
        "body": "Collections worked the aged debt report, which told them what had already gone wrong. Payment behavior is now predicted per invoice, so the chase starts before the due date."
      },
      {
        "sector": "Reporting And Close",
        "headline": "Monthly reporting became a refresh every three hours.",
        "body": "The close took eight to twelve days of assembly and reconciliation across several systems before analysis could start. The pipeline now refreshes continuously and the pack is a view, not a build."
      },
      {
        "sector": "Revenue Planning",
        "headline": "Revenue forecast within 8% in every business unit.",
        "body": "Each unit planned on its own spreadsheet logic, so the consolidated number was never comparable. Models forecast each unit from its own drivers. Finance and unit heads now plan from the same view."
      }
    ],
    "cta": {
      "heading": "Tell us which number takes your team the longest to produce.",
      "button": "Book a working session"
    },
    "title": "AI for Finance and Accounting: Planning, Ledger, Working Capital and Spend | Soothsayer Analytics",
    "description": "AI for finance and accounting teams. Revenue forecasting, invoice and sales order processing, reconciliation and close acceleration, late payment prediction, transaction scoring and spend analytics, built on the ERP records you already hold.",
    "h1": "Enterprise AI that reaches the ledger.",
    "subhead": "We help finance, accounting and risk teams forecast revenue, process invoices and orders, predict late payment and shorten the close.",
    "body": "Planning cycles have shortened, working capital matters again, and the same teams are expected to answer scenario questions in hours rather than weeks. Underneath that, the ledger still runs on invoices, orders and remittances that arrive in whatever format a counterparty chooses to send, and on reconciliations done by hand. AI can read that record continuously, so the team spends its time on judgment and not on assembly.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data",
    "extended": {
      "eyebrow": "Finance",
      "lead": "Finance is asked to predict further ahead and close faster. AI makes both possible.",
      "results": [
        {
          "figure": "99%",
          "text": "less manual work on 1,500 supplier invoices a week"
        },
        {
          "figure": "3 hours",
          "text": "between reporting refreshes, where the monthly close took 8 to 12 days"
        },
        {
          "figure": "Within 8%",
          "text": "revenue forecast accuracy in every business unit"
        }
      ],
      "production": {
        "heading": "Built to reach production.",
        "intro": "AI pilots in finance stall for the same three reasons. We built how we work around all three.",
        "cards": [
          {
            "title": "Your data lives in many systems",
            "text": "ERP, bank files, inboxes, planning tools and spreadsheets. We connect to them where they are, old and new."
          },
          {
            "title": "Real work is full of exceptions",
            "text": "Every invoice, payment and account ends up named: matched, waiting, or with a person and the reason. Posting stays with your team."
          },
          {
            "title": "Someone has to own it after go-live",
            "text": "Suppliers, customers and formats change every month. We keep it accurate, or hand it to your team, code and all."
          }
        ],
        "bandStrong": "We do not start from a blank page.",
        "band": "We build on components already running in production for other clients, so the first version runs on your data sooner and goes live with fewer surprises."
      },
      "functions": {
        "heading": "AI across your operation.",
        "intro": "Eight parts of the finance function, one knowledge assistant at the center. Select one to see where AI goes to work.",
        "segments": [
          {
            "name": "Planning and FP&A",
            "uses": [
              "Revenue forecasting by business unit",
              "Scenario testing",
              "Cost and margin forecasting"
            ],
            "see": "The plan"
          },
          {
            "name": "Accounts Payable",
            "uses": [
              "Invoice capture and three-way match",
              "Non-PO approvals",
              "Duplicate and error checks"
            ],
            "see": "The ledger"
          },
          {
            "name": "Order to Cash",
            "uses": [
              "Sales order processing",
              "Cash application",
              "Customer master matching"
            ],
            "see": "The ledger"
          },
          {
            "name": "Credit and Collections",
            "uses": [
              "Late payment prediction",
              "Collections prioritization",
              "Dispute analysis"
            ],
            "see": "The cash"
          },
          {
            "name": "Close and Reporting",
            "uses": [
              "Account and intercompany reconciliation",
              "Variance explanation",
              "Management reporting"
            ],
            "see": "The close"
          },
          {
            "name": "Treasury",
            "uses": [
              "Cash flow forecasting",
              "DSO forecasting",
              "Payment terms decisions"
            ],
            "see": "The cash"
          },
          {
            "name": "Audit, Risk and Compliance",
            "uses": [
              "Transaction scoring",
              "Control monitoring",
              "Regulatory evidence"
            ],
            "see": "The exposure"
          },
          {
            "name": "Procurement and Spend",
            "uses": [
              "Spend classification",
              "Supplier price benchmarking",
              "Contract extraction"
            ],
            "see": "The spend"
          }
        ],
        "center": {
          "name": "Finance knowledge assistant",
          "text": "Answers from accounting policies, contracts and close checklists, with the source shown.",
          "see": "The ledger"
        }
      },
      "systems": {
        "heading": "Works with the systems you already run.",
        "intro": "If it holds data, we connect to it. AI works on your data where it already lives, and results go back into the tools your people use every day.",
        "sources": {
          "title": "Your systems",
          "groups": [
            {
              "title": "Ledger and operations",
              "items": [
                "ERP and general ledger",
                "AP, AR and expense tools",
                "Billing and order systems",
                "Procurement and contracts"
              ]
            },
            {
              "title": "Planning and control",
              "items": [
                "Planning and consolidation",
                "Close and reconciliation",
                "Treasury and banks",
                "Audit and GRC tools"
              ]
            },
            {
              "title": "Documents and people",
              "items": [
                "Invoices, orders and remittances",
                "Bank statements and lockbox files",
                "Contracts and policies",
                "Email inboxes and spreadsheets"
              ]
            }
          ]
        },
        "connect": {
          "title": "Connect",
          "groups": [
            {
              "title": "How data comes in",
              "items": [
                "APIs and web services",
                "Database connectors",
                "BAI2, camt.053, MT940 and lockbox files",
                "File exports, EDI and secure transfer",
                "Email and document intake"
              ]
            },
            {
              "title": "How it runs",
              "items": [
                "Batch, scheduled or real time",
                "Read-only access to source systems",
                "Human approval before anything is written back"
              ]
            }
          ]
        },
        "cloud": {
          "title": "Data and AI on your cloud",
          "foundation": {
            "title": "Data foundation",
            "text": "Cleaned, linked and governed data. Azure, Microsoft Fabric, Databricks, Snowflake, AWS or Google Cloud."
          },
          "ai": {
            "title": "AI across the operation",
            "items": [
              "Predict: revenue, late payment, cash",
              "Optimize: collections, terms, spend",
              "See: scanned documents and stamps",
              "Read: invoices, orders, remittances",
              "Act: agents that match and route",
              "Answer: with the source shown"
            ]
          }
        },
        "results": {
          "title": "Where results land",
          "groups": [
            {
              "title": "In your systems",
              "items": [
                "Vouchers and sales orders in ERP, ready to post",
                "Cash applications prepared",
                "Reconciliations in the close tool",
                "Forecasts in the planning tool"
              ]
            },
            {
              "title": "With your people",
              "items": [
                "Exception queues",
                "Dashboards in Power BI",
                "Alerts in Teams or email"
              ]
            }
          ]
        },
        "securityStrong": "Security and governance across every layer.",
        "security": "Single sign-on, role-based access, audit trails and segregation of duties. Posting stays with your team. Your data stays in your environment."
      },
      "directory": {
        "heading": "If it holds data, we connect to it.",
        "intro": "New or decades old, cloud or on premises. Names in brackets are earlier names of the same systems.",
        "cards": [
          {
            "title": "ERP and general ledger",
            "items": [
              "SAP S/4HANA, ECC (R/3) and Business One",
              "Oracle Fusion Cloud ERP, E-Business Suite, PeopleSoft",
              "JD Edwards EnterpriseOne and World (IBM i, AS/400)",
              "Microsoft Dynamics 365, Dynamics AX, NAV and GP",
              "Infor, Epicor, NetSuite, Sage Intacct, Sage X3, Sage 100 and 300",
              "Workday Financials, homegrown ledgers"
            ]
          },
          {
            "title": "AP, expense and procurement",
            "items": [
              "Coupa, SAP Ariba, SAP Concur",
              "Tipalti, BILL, AvidXchange, Basware",
              "DocuSign and email approvals"
            ]
          },
          {
            "title": "AR, credit and collections",
            "items": [
              "HighRadius, Billtrust, Esker, Versapay",
              "Lockbox and remittance portals"
            ]
          },
          {
            "title": "Close, consolidation and planning",
            "items": [
              "BlackLine, Trintech (Cadency), FloQast",
              "OneStream, Oracle Hyperion (HFM) and EPM, SAP BPC",
              "Anaplan, Workday Adaptive Planning, Pigment, Workiva"
            ]
          },
          {
            "title": "Treasury and banking",
            "items": [
              "Kyriba, GTreasury",
              "Bank portals and APIs, SWIFT",
              "BAI2, camt.053, MT940, EDI 820"
            ]
          },
          {
            "title": "Tax, audit and risk",
            "items": [
              "Vertex, Avalara, ONESOURCE",
              "AuditBoard, Diligent (ACL), SAP GRC, ServiceNow IRM"
            ]
          },
          {
            "title": "Banking and wealth",
            "items": [
              "FIS, Fiserv, Jack Henry, Temenos",
              "Bloomberg, LSEG (Refinitiv) data feeds"
            ]
          },
          {
            "title": "Documents",
            "items": [
              "SharePoint, OneDrive and network file shares",
              "Hyland OnBase, OpenText, Documentum, DocuWare, Laserfiche",
              "Email inboxes, scanned paper and PDFs"
            ]
          },
          {
            "title": "Data, cloud and reporting",
            "items": [
              "Microsoft Azure, Microsoft Fabric, AWS, Google Cloud",
              "Databricks, Snowflake, SQL Server, Oracle Database, IBM Db2, Teradata",
              "Power BI, Tableau, Qlik, Excel"
            ]
          }
        ],
        "after": "Not on the list? If it has an API, a database, a file export or an inbox, we can work with it.",
        "small": "Product names are trademarks of their owners and are shown as examples of systems we connect to."
      },
      "storiesLink": "See all case studies"
    }
  },
  {
    "slug": "insurance",
    "name": "Insurance",
    "sectors": {
      "items": [
        {
          "name": "Health and medical benefits",
          "text": "We help payers adjudicate routine claims automatically, forecast member and group cost, and see where utilization is moving."
        },
        {
          "name": "Auto and motor",
          "text": "We help carriers assemble claim packages, check the evidence inside them and find patterns in repair and provider behavior."
        },
        {
          "name": "Commercial and specialty",
          "text": "We help underwriters read submissions and certificates and decide from one assembled view of the evidence and the rules."
        },
        {
          "name": "Broking and distribution",
          "text": "We help brokers compare quotations across formats, and help carriers understand how their agents and underwriters actually behave."
        }
      ],
      "heading": "From the first notice of loss to the renewal",
      "closing": "Our portfolio also covers service operations and claims analytics for payers and carriers."
    },
    "work": {
      "areas": [
        {
          "theme": "The claim",
          "heading": "Claim volume sets the cost base, and most of it is routine.",
          "body": "A large share of claims could clear without a human if the system could tell which ones. Legacy rules engines decide that by configuration, which ages badly and costs a great deal to maintain. Learning the decision from history lets the routine volume clear automatically and sends adjusters the files that actually need judgment.",
          "points": [
            "Automated adjudication and straight-through processing",
            "Claim severity and reserve prediction",
            "Litigation and escalation risk",
            "Subrogation and recovery identification"
          ]
        },
        {
          "theme": "The submission",
          "heading": "Underwriters decide on submissions they cannot fully read.",
          "body": "A submission arrives as a bundle of documents written by somebody else for another purpose. Pricing and renewal decisions then rest on whichever parts got read. Forecasting expected cost at the member, group or policy level puts a number next to the judgment instead of behind it.",
          "points": [
            "Renewal and expected cost forecasting",
            "Risk scoring and pricing support",
            "Submission triage and appetite matching",
            "Portfolio and exposure analytics"
          ]
        },
        {
          "theme": "The evidence",
          "heading": "Proof arrives in every format except a structured one.",
          "body": "Certificates, estimates, invoices, police reports and medical records come in layouts that change by sender and by year. Keying them is slow, and the errors are invisible until a decision goes wrong. Extraction with cross-validation builds the same file every time, and flags what does not agree.",
          "points": [
            "Document extraction across varied layouts",
            "Cross-validation and completeness checks",
            "Quotation and policy comparison",
            "Intake triage and routing"
          ]
        },
        {
          "theme": "The pattern",
          "heading": "Rules catch the fraud they were written for and nothing else.",
          "body": "Organized patterns show up across claims, providers and repairers rather than inside any single file. Rules written after the last scheme do not find the next one. Learning normal behavior and flagging departures from it surfaces networks and documents that no rule described.",
          "points": [
            "Document authenticity and manipulation checks",
            "Provider and repairer behavior anomalies",
            "Network and collusion detection",
            "Investigation prioritization"
          ]
        },
        {
          "theme": "The conversation",
          "heading": "Service staff answer from systems that were never joined up.",
          "body": "Representatives move between legacy applications to answer one question, and the customer waits through it. Policy wording, claim status and entitlement each live somewhere different. An assistant grounded in those systems gives one answer with the source attached, and shortens handling time without new platforms.",
          "points": [
            "Contact center assistants grounded in policy and claim data",
            "Policy and coverage question answering",
            "Agent and distribution analytics",
            "Complaint and service quality analysis"
          ]
        }
      ]
    },
    "stories": [
      {
        "sector": "Health Claims",
        "headline": "An insurer reviews under 2% of claims by hand.",
        "body": "A legacy rules engine decided which claims needed review, and it needed constant configuration to stay current. Models learned the decision from claim history. The rules engine was retired."
      },
      {
        "sector": "Claims Litigation",
        "headline": "Claims heading for litigation are flagged with 96% accuracy.",
        "body": "Escalation was usually recognized once attorney involvement was already visible. Early signals in the claim record now flag the file while the handling choice is still open."
      },
      {
        "sector": "Auto Claims Fraud",
        "headline": "Checking fake proof of purchase takes 60% less time.",
        "body": "Investigators compared receipts and invoices against expected formats by eye, one document at a time. Manipulation checks now run on arrival and rank what to look at first."
      },
      {
        "sector": "Document Processing",
        "headline": "Nineteen fields read from certificates in varied layouts.",
        "body": "Certificates of insurance arrive in formats that change by broker and by year, and each was keyed by hand. A fine-tuned language model reads the fields regardless of layout."
      }
    ],
    "cta": {
      "heading": "Tell us which file takes your team the longest to build.",
      "button": "Book a working session"
    },
    "title": "AI for Insurance: Claims, Underwriting, Fraud and Service | Soothsayer Analytics",
    "description": "AI for carriers, payers and brokers. Claims adjudication, underwriting and renewal forecasting, document extraction, fraud detection and service operations, built on the files you already receive.",
    "h1": "Enterprise AI that reaches the claim file.",
    "subhead": "We help carriers, payers and brokers assemble claim and submission files, score the risk inside them and route the cases that need a person.",
    "body": "Loss costs are rising, litigation is more frequent and customers compare quotes in minutes. The evidence behind each decision arrives as PDFs, scans, photographs and free text, in layouts that change by sender. Teams absorb that variation by hand, which sets both how many files they can handle and how deep each look can be. AI can read and cross-check the file first, so adjusters and underwriters spend their time judging rather than collecting.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data",
    "extended": {
      "eyebrow": "Insurance",
      "lead": "Insurance decisions are only as good as the file behind them. AI builds a better file.",
      "results": [
        {
          "figure": "Under 2%",
          "text": "of health claims reviewed by hand, after a legacy rules engine was retired"
        },
        {
          "figure": "96%",
          "text": "accuracy flagging claims headed for litigation"
        },
        {
          "figure": "60%",
          "text": "less time checking fake proof of purchase on auto claims"
        }
      ],
      "production": {
        "heading": "Built to reach production.",
        "intro": "AI pilots in insurance stall for the same three reasons. We built how we work around all three.",
        "cards": [
          {
            "title": "Your data lives in many systems",
            "text": "Policy and claims cores, document stores, rating tools and contact centers, some of them decades old. We connect to them where they are."
          },
          {
            "title": "Real work is full of exceptions",
            "text": "Every claim, submission and document ends up named: cleared, flagged with the reason, or with an adjuster or underwriter."
          },
          {
            "title": "Someone has to own it after go-live",
            "text": "Fraud schemes, forms and regulations change. We keep the models accurate, or hand them to your team, code and all."
          }
        ],
        "bandStrong": "We do not start from a blank page.",
        "band": "We build on components already running in production for other clients, so the first version runs on your data sooner and goes live with fewer surprises."
      },
      "functions": {
        "heading": "AI across your operation.",
        "intro": "Eight functions, and we build AI for each one. Select a function to see where AI goes to work.",
        "segments": [
          {
            "name": "Claims",
            "uses": [
              "Straight-through adjudication",
              "Severity and reserve prediction",
              "Litigation risk"
            ],
            "see": "The claim"
          },
          {
            "name": "Underwriting",
            "uses": [
              "Submission triage and appetite matching",
              "Risk scoring and pricing support",
              "Renewal and expected cost forecasting"
            ],
            "see": "The submission"
          },
          {
            "name": "Intake and Documents",
            "uses": [
              "Document extraction across layouts",
              "Cross-validation and completeness checks",
              "Quotation and policy comparison"
            ],
            "see": "The evidence"
          },
          {
            "name": "Fraud and SIU",
            "uses": [
              "Document manipulation checks",
              "Provider and repairer anomalies",
              "Network and collusion detection"
            ],
            "see": "The pattern"
          },
          {
            "name": "Service and Contact Center",
            "uses": [
              "Assistants grounded in policy and claim data",
              "Coverage questions",
              "Complaint and service quality analysis"
            ],
            "see": "The conversation"
          },
          {
            "name": "Distribution and Agents",
            "uses": [
              "Agent and underwriter analytics",
              "Broker quote comparison",
              "Retention and lapse prediction"
            ],
            "see": "The conversation"
          },
          {
            "name": "Recovery and Subrogation",
            "uses": [
              "Subrogation identification",
              "Recovery prioritization",
              "Payment accuracy checks"
            ],
            "see": "The claim"
          },
          {
            "name": "Finance and Actuarial",
            "uses": [
              "Expected cost forecasting",
              "Reserve analysis support",
              "Invoice and payment processing"
            ],
            "see": "Finance page"
          }
        ],
        "center": { "name": "AI expertise across every function" }
      },
      "systems": {
        "heading": "Works with the systems you already run.",
        "intro": "If it holds data, we connect to it. AI works on your data where it already lives, and results go back into the tools your people use every day.",
        "sources": {
          "title": "Your systems",
          "groups": [
            {
              "title": "Core systems",
              "items": [
                "Policy administration",
                "Claims and billing",
                "Health payer platforms",
                "Rating and underwriting tools"
              ]
            },
            {
              "title": "Around the core",
              "items": [
                "Document and image stores",
                "Contact center and CRM",
                "Agency and broker systems",
                "Fraud and data services"
              ]
            },
            {
              "title": "Documents and people",
              "items": [
                "Claim forms, estimates and invoices",
                "Medical records and police reports",
                "Submissions and certificates",
                "Photos, calls and emails"
              ]
            }
          ]
        },
        "connect": {
          "title": "Connect",
          "groups": [
            {
              "title": "How data comes in",
              "items": [
                "APIs and web services",
                "Database connectors",
                "ACORD forms, EDI 837 and 835",
                "File exports, EDI and secure transfer",
                "Email and document intake"
              ]
            },
            {
              "title": "How it runs",
              "items": [
                "Batch, scheduled or real time",
                "Read-only access to source systems",
                "Human approval before anything is written back"
              ]
            }
          ]
        },
        "cloud": {
          "title": "Data and AI on your cloud",
          "foundation": {
            "title": "Data foundation",
            "text": "Cleaned, linked and governed data. Azure, Microsoft Fabric, Databricks, Snowflake, AWS or Google Cloud."
          },
          "ai": {
            "title": "AI across the operation",
            "items": [
              "Predict: severity, litigation, cost",
              "Optimize: routing, reserves, recovery",
              "See: photos and document tampering",
              "Read: claims, submissions, records",
              "Act: agents that assemble and route files",
              "Answer: with the source shown"
            ]
          }
        },
        "results": {
          "title": "Where results land",
          "groups": [
            {
              "title": "In your systems",
              "items": [
                "Notes, flags and decisions in the claims system",
                "Referrals in the SIU case tool",
                "Extracted fields in policy and underwriting",
                "Records in the document store"
              ]
            },
            {
              "title": "With your people",
              "items": [
                "Adjuster and underwriter queues",
                "Service desktop answers",
                "Dashboards and alerts"
              ]
            }
          ]
        },
        "securityStrong": "Security and governance across every layer.",
        "security": "Single sign-on, role-based access and audit trails. Personal and health information handled under your privacy rules. Your data stays in your environment."
      },
      "directory": {
        "heading": "If it holds data, we connect to it.",
        "intro": "New or decades old, cloud or on premises. Names in brackets are earlier names of the same systems.",
        "cards": [
          {
            "title": "Policy, claims and billing",
            "items": [
              "Guidewire PolicyCenter, ClaimCenter and BillingCenter",
              "Duck Creek, Sapiens, Majesco, Insurity, Origami Risk",
              "Mainframe and COBOL policy systems on IBM z/OS and AS/400"
            ]
          },
          {
            "title": "Health payer platforms",
            "items": [
              "TriZetto Facets and QNXT (Cognizant)",
              "HealthEdge HealthRules Payor",
              "EDI 837, 835, 270 and 271"
            ]
          },
          {
            "title": "Rating, underwriting and data",
            "items": [
              "Rating engines and spreadsheets",
              "Verisk (ISO), LexisNexis Risk Solutions",
              "ACORD forms and broker portals"
            ]
          },
          {
            "title": "Auto claims and repair",
            "items": [
              "CCC Intelligent Solutions",
              "Mitchell (Enlyte), Audatex (Solera)"
            ]
          },
          {
            "title": "Fraud and investigation",
            "items": [
              "Shift Technology, FRISS, SAS Fraud",
              "Verisk ClaimSearch (ISO ClaimSearch)"
            ]
          },
          {
            "title": "Service and distribution",
            "items": [
              "Genesys, NICE, Five9, Avaya",
              "Salesforce Financial Services Cloud, Microsoft Dynamics 365",
              "Applied Epic, Vertafore AMS360"
            ]
          },
          {
            "title": "Documents and images",
            "items": [
              "Hyland OnBase, IBM FileNet, OpenText, Documentum",
              "Vertafore ImageRight",
              "Email inboxes, scanned mail and PDFs"
            ]
          },
          {
            "title": "ERP and finance",
            "items": [
              "SAP, Oracle, PeopleSoft, Workday, Microsoft Dynamics 365"
            ]
          },
          {
            "title": "Data, cloud and reporting",
            "items": [
              "Microsoft Azure, Microsoft Fabric, AWS, Google Cloud",
              "Databricks, Snowflake, SQL Server, Oracle Database, IBM Db2, Teradata",
              "Power BI, Tableau, Qlik, Excel"
            ]
          }
        ],
        "after": "Not on the list? If it has an API, a database, a file export or an inbox, we can work with it.",
        "small": "Product names are trademarks of their owners and are shown as examples of systems we connect to."
      },
      "storiesLink": "See all case studies"
    }
  },
  {
    "slug": "healthcare",
    "name": "Healthcare",
    "sectors": {
      "items": [
        {
          "name": "Hospitals and health systems",
          "text": "We help operations and compliance teams see where clinical time goes and which record access needs review."
        },
        {
          "name": "Behavioral health and therapy",
          "text": "We help clinicians estimate how long a course of care will run and see which patients are at risk of stopping."
        },
        {
          "name": "Rehabilitation and home care",
          "text": "We help providers score and coach exercises done outside the clinic, from motion data rather than self-report."
        }
      ],
      "heading": "From the bedside to the back office",
      "closing": "Our work also covers medical coding and clinical supply and spend. Health plan and benefits work sits under Insurance."
    },
    "work": {
      "areas": [
        {
          "theme": "The record",
          "heading": "Your systems log every action, and nobody reads it back.",
          "body": "Every view, order and note in the electronic record carries a timestamp and a user. Health systems keep those logs for audit and almost never analyze them. We used them two ways for one hospital group: to measure how much time clinicians actually spend documenting, by role and by unit, and to flag record access that falls outside a role's normal pattern. The second came almost free once the first was built.",
          "points": [
            "A hospital group measured clinician documentation time from logs it already had",
            "Out-of-role access to patient records is flagged with the reason attached",
            "Compliance teams review exceptions instead of sampling after a complaint"
          ]
        },
        {
          "theme": "The course of care",
          "heading": "Families and payers want a length of treatment at intake.",
          "body": "Clinicians can usually answer only with a population average, because the intake assessment carries little signal about this particular patient. Early response data carries much more. We predict how long a course of therapy will run and which patients are likely to stop, and we score home exercise from motion capture so progress between sessions is measured rather than reported.",
          "points": [
            "Therapy duration predicted for 85% of patients after one month of data",
            "Patients likely to stop treatment are identified while something can be done",
            "Stroke patients exercising at home are scored and coached from motion data"
          ]
        },
        {
          "theme": "The back office",
          "heading": "Administrative work takes a larger share of the budget every year.",
          "body": "Coders work queues where most cases are clear and a minority carry the financial risk, and reviewing them in arrival order spends the same attention on both. Clinical supply has the same shape: the item master is duplicated and contracts are hard to compare across sites. Both are volume problems with a confidence score at the center of them.",
          "points": [
            "Coders let confident cases auto-approve and spend their time on the uncertain ones",
            "Clinical supply consumption is forecast, with the item master cleaned underneath",
            "Contract and price benchmarking across sites, from our procurement practice"
          ]
        }
      ]
    },
    "stories": [
      {
        "sector": "Hospital Operations",
        "headline": "A hospital group measured where clinician time actually goes.",
        "body": "Documentation burden was debated from survey data and anecdote. The electronic record already logged every action. Those logs became a direct measure of documentation time by role and by unit."
      },
      {
        "sector": "Patient Safety",
        "headline": "Out-of-role record access is flagged with the reason attached.",
        "body": "Privacy review was sampled and retrospective. The same access logs now show which views fall outside a role's normal pattern, and why each one was flagged."
      },
      {
        "sector": "Care Planning",
        "headline": "Therapy duration predicted for 85% of patients after one month.",
        "body": "Families and payers wanted a length of treatment at intake, and clinicians could only give a population average. One month of response data predicts duration for most patients."
      },
      {
        "sector": "Rehabilitation",
        "headline": "Home exercise scored and coached from motion data.",
        "body": "Stroke patients practiced between sessions with no record of whether the movement was correct. Motion capture now scores each repetition and coaches form during the session."
      }
    ],
    "cta": {
      "heading": "Tell us where your clinicians are losing their time.",
      "button": "Book a working session"
    },
    "title": "AI for Healthcare: Clinician Time, Record Access and Care Planning | Soothsayer Analytics",
    "description": "AI for health systems and care providers. Clinician documentation time, patient record access governance, therapy duration and outcome prediction, coding and clinical supply, built on the logs and records you already keep.",
    "h1": "Enterprise AI that reaches the care team.",
    "subhead": "We help health systems and care providers measure where clinical time goes, govern who reads patient records, and plan care from what the record actually shows.",
    "body": "Clinical staff are scarce and the administrative load on them keeps growing. Health systems already generate a detailed account of their own operations in access logs, scheduling data and clinical documentation, and almost none of it is read back. Our healthcare work starts there, in the record the organization already keeps about itself.",
    "primary": "See what we work on",
    "secondary": "Bring us a problem and we check your data",
    "extended": {
      "eyebrow": "Healthcare",
      "lead": "Clinicians spend more time documenting care than delivering it. AI gives that time back.",
      "results": [
        {
          "figure": "85%",
          "text": "of patients with therapy duration predicted after one month of data"
        },
        {
          "figure": "All",
          "text": "patient record access screened, with out-of-role access flagged and the reason attached"
        },
        {
          "figure": "Every",
          "text": "home exercise repetition scored from motion data for stroke patients"
        }
      ],
      "production": {
        "heading": "Built to reach production.",
        "intro": "AI pilots in healthcare stall for the same three reasons. We built how we work around all three.",
        "cards": [
          {
            "title": "Your data lives in many systems",
            "text": "EHR, audit logs, scheduling, revenue cycle and supply systems. We connect to them where they are, under your privacy controls."
          },
          {
            "title": "Real work is full of exceptions",
            "text": "Every access event, case and order ends up named: cleared, flagged with the reason, or with a clinician or reviewer."
          },
          {
            "title": "Someone has to own it after go-live",
            "text": "Workflows, staffing and coding rules change. We keep the models accurate, or hand them to your team, code and all."
          }
        ],
        "bandStrong": "We do not start from a blank page.",
        "band": "We build on components already running in production for other clients, so the first version runs on your data sooner and goes live with fewer surprises."
      },
      "functions": {
        "heading": "AI across your operation.",
        "intro": "Eight functions, and we build AI for each one. Select a function to see where AI goes to work.",
        "segments": [
          {
            "name": "Clinical Operations",
            "uses": [
              "Documentation time by role and unit",
              "Workflow and handoff analysis",
              "Staffing insight from activity logs"
            ],
            "see": "The record"
          },
          {
            "name": "Privacy and Compliance",
            "uses": [
              "Out-of-role access detection",
              "Exception review queues",
              "Audit evidence"
            ],
            "see": "The record"
          },
          {
            "name": "Care Planning",
            "uses": [
              "Therapy duration prediction",
              "Dropout risk",
              "Outcome tracking"
            ],
            "see": "The course of care"
          },
          {
            "name": "Rehabilitation and Home Care",
            "uses": [
              "Motion-based exercise scoring",
              "Home exercise coaching",
              "Progress reports between sessions"
            ],
            "see": "The course of care"
          },
          {
            "name": "Coding and Revenue Cycle",
            "uses": [
              "Coding confidence routing",
              "Documentation gap checks",
              "Claim checks before submission"
            ],
            "see": "The back office"
          },
          {
            "name": "Clinical Supply",
            "uses": [
              "Consumption forecasting",
              "Item master cleanup",
              "Contract and price benchmarking"
            ],
            "see": "The back office"
          },
          {
            "name": "Patient Access and Engagement",
            "uses": [
              "No-show prediction",
              "Patient retention",
              "Intake document reading"
            ],
            "see": "The course of care"
          },
          {
            "name": "Workforce and Staffing",
            "uses": [
              "Demand-based staffing",
              "Overtime forecasting",
              "Onboarding assistant"
            ],
            "see": "The record"
          }
        ],
        "center": { "name": "AI expertise across every function" }
      },
      "systems": {
        "heading": "Works with the systems you already run.",
        "intro": "If it holds data, we connect to it. AI works on your data where it already lives, and results go back into the tools your people use every day.",
        "sources": {
          "title": "Your systems",
          "groups": [
            {
              "title": "Clinical",
              "items": [
                "EHR and clinical documentation",
                "Audit and access logs",
                "Scheduling and patient access",
                "Devices, sensors and motion capture"
              ]
            },
            {
              "title": "Business",
              "items": [
                "Revenue cycle and coding",
                "Supply chain and ERP",
                "Workforce and scheduling",
                "Privacy monitoring"
              ]
            },
            {
              "title": "Documents and people",
              "items": [
                "Clinical notes and referrals",
                "Intake forms and scanned records",
                "Policies, procedures and protocols",
                "Patient messages"
              ]
            }
          ]
        },
        "connect": {
          "title": "Connect",
          "groups": [
            {
              "title": "How data comes in",
              "items": [
                "APIs and web services",
                "Database connectors",
                "HL7 v2 and FHIR APIs",
                "File exports, EDI and secure transfer",
                "Email and document intake"
              ]
            },
            {
              "title": "How it runs",
              "items": [
                "Batch, scheduled or real time",
                "Read-only access to source systems",
                "Human approval before anything is written back"
              ]
            }
          ]
        },
        "cloud": {
          "title": "Data and AI on your cloud",
          "foundation": {
            "title": "Data foundation",
            "text": "Cleaned, linked and governed data. Azure, Microsoft Fabric, Databricks, Snowflake, AWS or Google Cloud."
          },
          "ai": {
            "title": "AI across the operation",
            "items": [
              "Predict: duration, dropout, no-shows",
              "Optimize: staffing, supply, queues",
              "See: movement from motion capture",
              "Read: notes, intake forms, records",
              "Act: agents that route reviews",
              "Answer: with the source shown"
            ]
          }
        },
        "results": {
          "title": "Where results land",
          "groups": [
            {
              "title": "In your systems",
              "items": [
                "Flags and worklists in the EHR",
                "Review queues in privacy tools",
                "Coding worklists in revenue cycle",
                "Orders and forecasts in supply systems"
              ]
            },
            {
              "title": "With your people",
              "items": [
                "Clinician and therapist views",
                "Compliance dashboards",
                "Alerts in Teams or secure messaging"
              ]
            }
          ]
        },
        "securityStrong": "Security and governance across every layer.",
        "security": "Single sign-on, role-based access and audit trails. Patient data handled under your HIPAA and privacy controls. Your data stays in your environment."
      },
      "directory": {
        "heading": "If it holds data, we connect to it.",
        "intro": "New or decades old, cloud or on premises. Names in brackets are earlier names of the same systems.",
        "cards": [
          {
            "title": "EHR and clinical",
            "items": [
              "Epic (including Clarity and Caboodle), Oracle Health (Cerner)",
              "MEDITECH Expanse, MAGIC and Client/Server",
              "Altera (Allscripts Sunrise), athenahealth, eClinicalWorks, NextGen"
            ]
          },
          {
            "title": "Behavioral health and therapy",
            "items": [
              "Netsmart, Qualifacts (CareLogic, Credible)",
              "CentralReach, therapy practice management systems"
            ]
          },
          {
            "title": "Privacy and access monitoring",
            "items": [
              "EHR audit and access logs",
              "Imprivata FairWarning, Protenus"
            ]
          },
          {
            "title": "Interoperability",
            "items": [
              "HL7 v2 interfaces, FHIR APIs",
              "Mirth Connect, Rhapsody, InterSystems HealthShare"
            ]
          },
          {
            "title": "Revenue cycle and coding",
            "items": [
              "Epic Resolute, Oracle Health revenue cycle",
              "3M 360 Encompass (Solventum), Optum",
              "Waystar, clearinghouses, EDI 837 and 835"
            ]
          },
          {
            "title": "Supply chain and ERP",
            "items": [
              "Infor CloudSuite Healthcare (Lawson), Workday, Oracle (PeopleSoft)",
              "GHX, group purchasing contract files"
            ]
          },
          {
            "title": "Workforce and scheduling",
            "items": [
              "UKG (Kronos), Symplr (API Healthcare), QGenda"
            ]
          },
          {
            "title": "Documents",
            "items": [
              "SharePoint, OneDrive and network file shares",
              "Hyland OnBase, OpenText, Documentum, DocuWare, Laserfiche",
              "Email inboxes, scanned paper and PDFs"
            ]
          },
          {
            "title": "Data, cloud and reporting",
            "items": [
              "Azure Health Data Services, AWS HealthLake, Google Cloud Healthcare API",
              "Microsoft Azure, Microsoft Fabric, AWS, Google Cloud",
              "Databricks, Snowflake, SQL Server, Oracle Database, IBM Db2, Teradata",
              "Power BI, Tableau, Qlik, Excel"
            ]
          }
        ],
        "after": "Not on the list? If it has an API, a database, a file export or an inbox, we can work with it.",
        "small": "Product names are trademarks of their owners and are shown as examples of systems we connect to."
      },
      "storiesLink": "See all case studies"
    }
  }
];
