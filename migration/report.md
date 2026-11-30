# Migration report

Source: https://soothsayeranalytics.com. Written by `scripts/migrate.ts`. Dry run: nothing was sent to Sanity.

| Type | In the CSV | Read |
|---|---|---|
| Case study | 57 | 57 |
| Blog post | 7 | 7 |
| Media article | 17 | 17 |
| Job (listed now) | 21 | 21 |

Case study PDFs saved: 56 of 57 (58.1 MB).

A PDF check reads only the uncompressed parts of a file, so a PDF with no marker is not proven safe. Scan the files before launch. Comment forms were not carried across.

## Failures

- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/Gulftainer-Partners-copy.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/Mask%20group.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/quote-1.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/Soothsayer-logo%202.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/image%20123.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/phone.png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/fax(1).png
- /media/gulftainer-partners-with-microsoft-and-soothsayer-analytics-for-digital-transformation: Image returned 404: /home-assets/img/mail.png
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/media-top-image-12.jpg
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/Soothsayer-logo%201.png
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/Logo-278x78.png
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/Media-bottom-image-1.jpg
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/media-bottom-image-2.jpg
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/Frame%20253.png
- /media/soothsayer-analytics-and-mazrui-energy-services-joint-venture-announcement: Image returned 404: /home-assets/img/Frame%202531.png
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/Blog-1%201.png
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/image%20118.png
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/%E2%80%9C.svg
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/%E2%80%9C%20(1).svg
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/Soothsayer-logo%202.png
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/image%20117.png
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: Image returned 404: /home-assets/img/1872%20[Converted]%201.png

## Empty bodies

- /case-studies/ai-guided-idea-intake-for-a-global-manufacturing-group: no text
- /case-studies/ai-powered-invoice-processing-for-a-large-manufacturing-group: no text
- /case-studies/ai-powered-sales-order-processing-for-a-large-manufacturing-group: no text

## Short bodies (check against the old page)

None.

## Mismatches

- /case-studies/multilingual-legal-assistance-chatbot-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors: headline "Multilingual Legal Assistance Chatbot for largest system supplier for food, beverage and pharmaceutical sectors" and browser title "Powering Global Customer Support: A Multilingual Legal Chatbot Case Study" look unrelated
- /case-studies/predicting-optimum-parameters-for-straightening-machines-for-manufacturing-oil-drilling-pipes: headline "Predicting Optimum Parameters for Straightening Machines for Manufacturing Oil Drilling Pipes" and browser title "AI-Driven Solution Reduces Pipe Defects and Waste in Industry 4.0" look unrelated
- /case-studies/understanding-emergency-call-specifics-using-technician-notes-for-a-leading-utility-company: headline "Understanding Emergency Call Specifics Using Technician Notes for a Leading Utility Company" and browser title "Text Mining of Unstructured Customer & Technician Comments for Improved Emergency Response Capabilities" look unrelated
- /case-studies/using-advanced-machine-learning-to-reduce-the-costs-and-time-of-simulations: headline "Using Advanced Machine Learning to Reduce the Costs and Time of Simulations" and browser title "Optimizing Simulations For A Large Automobile Manufacturer | Soothsayer Analytics" look unrelated
- /case-studies/ship-from-store-optimization-for-a-leading-retailer has another study's browser title (known). Headline: "Ship from Store Optimization for a Leading Retailer". Browser title: "Data Analytics for Loss Reduction and Yield Optimization".
- /case-studies/leveraging-generative-ai-to-transform-hospitality-financial-analysis: headline "Leveraging Generative AI to Transform Hospitality Financial Analysis" and browser title "How Soothsayer Analytics Uses Gen AI in Hospitality Finance" look unrelated
- /blog/a-i-optimization-demystified has another post's browser title (known). Headline: "A.I. Optimization Demystified". Browser title: "Building an Analytics Center of Excellence | Soothsayer Analytics".
- /media/altair-names-soothsayer-analytics-regional-system-integrator: headline "Altair Names Soothsayer Analytics Regional System Integrator" and browser title "Altair Partners with Soothsayer for Advanced AI Solutions" look unrelated
- /media/soothsayer-analytics-acquires-a-stake-in-go-prodigii-to-take-esg-performance-analysis-to-the-next-level: headline "Soothsayer-Analytics-acquires-a-stake-in-GoProdigii-to-take-ESG-performance-analysis-to-the-next-level" and browser title "Partnership With GoProdigii | Soothsayer Analytics" look unrelated
- /media/three-unique-masters-programs-launched-that-synthesize-core-engineering-and-data-science: headline "Three Unique Masters Programs Launched That Synthesize Core Engineering And Data Science" and browser title "Introduction of 3 New Master’s programs | Soothsayer Analytics" look unrelated
- /media/deep-learning-and-artificial-intelligence-what-leaders-and-practitioners-need-to-succeed: headline "Deep Learning And Artificial Intelligence What Leaders And Practitioners Need To Succeed" and browser title "DL & AI Leadership Seminar | Soothsayer Analytics" look unrelated
- /media/soothsayer-analytics-making-a-difference-for-businesses-and-the-community: headline "Soothsayer Analytics Making A Difference For Businesses And The Community" and browser title "Soothsayer Analytics Associate With Kids Read Now" look unrelated
- /media/insofe-and-soothsayer-analytics-announce-an-advanced-6-month-big-data-analytics-certificate-program-for-us-citizens: headline "Solidthinking Partners With Soothsayer Analytics To Expand Its Envision Platform" and browser title "Data Analytics Certificate Program For US Citizens | Soothsayer Analytics" look unrelated
- /media/insofe-and-soothsayer-analytics-announce-an-advanced-6-month-big-data-analytics-certificate-program-for-us-citizens: headline "Solidthinking Partners With Soothsayer Analytics To Expand Its Envision Platform" does not match the address
- /media/insofe-and-soothsayer-analytics-announce-an-advanced-6-month-big-data-analytics-certificate-program-for-us-citizens has a headline about Solidthinking (known): "Solidthinking Partners With Soothsayer Analytics To Expand Its Envision Platform"

## PDFs

- /case-studies/ship-from-store-optimization-for-a-leading-retailer: **not found** (404). Page value: "https://soothsayeranalytics.com/public/home/assets/documents/Ship-from-Store-Optimization-for-a\nLeading-Retailer.pdf". The address on the old page has a line break inside it, which is the likely cause.

## Required files

- /public/home/assets/Soothsayer-Verses-Technical-Validation-Report.pdf: saved at public/public/home/assets/Soothsayer-Verses-Technical-Validation-Report.pdf (1341 KB)
- /public/home/assets/img/Soothsayer-Analytics.jpg: saved at public/public/home/assets/img/Soothsayer-Analytics.jpg (429 KB)

## Review: unrelated or foreign-language text

None.

## Review: PDFs with active-content markers

None.

## Review: removed frames

None.

## Missing job details

- /careers/delivery-lead-aiml-practice: the page gives no experience
- /careers/mid-level-full-stack-developer-generative-ai-applications: the page gives no experience
- /careers/generative-aillm-engineer: the page gives no experience
- /careers/sales-representative-AI-solutions: the page gives no experience

## No publication date

None.

## No cover picture

None.

## Pages with only the site's default browser title (kept as it is on the live site)

- /case-studies/building-foundational-cloud-capabilities-and-explaining-customer-behaviors-for-a-large-furniture-manufacturer
- /case-studies/investigating-the-nature-and-measuring-the-degree-of-presence-of-confounding-characteristics-of-text-data
- /case-studies/ai-guided-idea-intake-for-a-global-manufacturing-group
- /case-studies/ai-powered-invoice-processing-for-a-large-manufacturing-group
- /case-studies/ai-powered-sales-order-processing-for-a-large-manufacturing-group
- /blog/closing-the-ai-gap-in-manufacturing
- /careers/prompt-engineer-michigan
- /careers/ai-intern-hyderabad
- /careers/senior-cloud-engineer
- /careers/data-engineer-hyderabad
- /careers/data-scientist-machine-learning-engineer-hyderabad
- /careers/junior-ai-engineer
- /careers/data-engineer
- /careers/senior-gen-ai-engineer
- /careers/senior-full-stack-ai-engineer
- /careers/senior-ai-scientist-ml-data-engineering-focus
- /careers/delivery-lead-aiml-practice
- /careers/sales-representative-AI-solutions
