export const checklistData = [
    {
        id: "A",
        title: "A — IDEA, PROBLEM & VISION",
        description: "Foundation of the startup. Defining the core reason for existence.",
        range: "A1-A4",
        items: [
            {
                id: "A1",
                title: "Problem Statement",
                description: "Define the core issue clearly.",
                details: [
                    "Real, painful, frequent problem",
                    "Solves economic, time, risk, or efficiency pain",
                    "AI-based or non-AI clearly defined"
                ]
            },
            {
                id: "A2",
                title: "Market Pain Points",
                description: "Why current solutions fail.",
                details: [
                    "Why existing solutions fail",
                    "Cost, delay, complexity, trust gaps"
                ]
            },
            {
                id: "A3",
                title: "Value Proposition (USP)",
                description: "One-line clarity on your solution.",
                details: [
                    "We help X solve Y using Z better than alternatives"
                ]
            },
            {
                id: "A4",
                title: "Vision, Mission & Grow Mantra",
                description: "Long-term impact and purpose.",
                details: [
                    "Long-term impact",
                    "Why this company must exist"
                ]
            }
        ]
    },
    {
        id: "B",
        title: "B — MARKET, DEMAND & OPPORTUNITY",
        description: "Quantifying the potential and understanding the battlefield.",
        range: "B1-B4",
        items: [
            { id: "B1", title: "Market Opportunity", description: "Sizing the market.", details: ["TAM / SAM / SOM", "CAGR", "India vs Global market sizing"] },
            { id: "B2", title: "Market Dynamics & Drivers", description: "External forces affecting the market.", details: ["Regulation", "Technology shift", "Consumer behavior", "Cost pressure"] },
            { id: "B3", title: "Market Research", description: "Gathering real intelligence.", details: ["Interviews", "Search trends", "Global benchmarks"] },
            { id: "B4", title: "Demand Validation", description: "Proving people want this.", details: ["Will users pay?", "Frequency & urgency"] }
        ]
    },
    {
        id: "C",
        title: "C — CUSTOMER & COMPETITION",
        description: "Knowing who you serve and who you fight.",
        range: "C1-C4",
        items: [
            { id: "C1", title: "Customer Persona", description: "Detailed profile of the ideal user.", details: ["B2B / B2C / B2G", "Geography", "Buying power"] },
            { id: "C2", title: "Competitive Landscape", description: "Mapping the players.", details: ["Direct competitors", "Indirect substitutes"] },
            { id: "C3", title: "Competitive Advantage Matrix", description: "How you win.", details: ["Price", "Features", "Speed", "Trust", "Distribution"] },
            { id: "C4", title: "Switching Cost & Entry Barriers", description: "Defensibility.", details: ["Lock-in", "Network effects", "Regulation"] }
        ]
    },
    {
        id: "D",
        title: "D — PRODUCT, TECHNOLOGY & INNOVATION",
        description: "Building the solution.",
        range: "D1-D5",
        items: [
            { id: "D1", title: "Product Architecture", description: "Evolution roadmap.", details: ["MVP → v1 → scale"] },
            { id: "D2", title: "Key Features & Key Message", description: "Core functionality.", details: ["What truly matters", "Avoid over-engineering"] },
            { id: "D3", title: "Technology Stack", description: "The engine under the hood.", details: ["Frontend", "Backend", "AI/ML", "Cloud"] },
            { id: "D4", title: "Integration Capability", description: "Connecting with the ecosystem.", details: ["APIs", "ERP", "CRM", "Partners"] },
            { id: "D5", title: "Innovation Modules", description: "Advanced tech differentiators.", details: ["Predictive maintenance", "Demand forecasting", "Environmental monitoring"] }
        ]
    },
    {
        id: "E",
        title: "E — DATA, PRIVACY & SECURITY",
        description: "Handling information responsibly.",
        range: "E1-E3",
        items: [
            { id: "E1", title: "Data Management", description: "Lifecycle of data.", details: ["Collection", "Storage", "Access control"] },
            { id: "E2", title: "Privacy & Security", description: "Compliance and protection.", details: ["GDPR", "India DPDP Act", "Encryption", "Cybersecurity"] },
            { id: "E3", title: "Compliance & Ethics", description: "Ethical standards.", details: ["Data misuse prevention", "Trust protection"] }
        ]
    },
    {
        id: "F",
        title: "F — BUSINESS MODEL & OPERATIONS",
        description: "How the engine runs.",
        range: "F1-F3",
        items: [
            { id: "F1", title: "Business Model", description: "Structure of value delivery.", details: ["SaaS", "Marketplace", "Platform", "Enterprise"] },
            { id: "F2", title: "Business Canvas", description: "Strategic overview.", details: ["Value", "Channels", "Partners", "Costs", "Revenue"] },
            { id: "F3", title: "Supplier & Distribution", description: "Operational backbone.", details: ["Deal setup", "Sub-contracts", "System people"] }
        ]
    },
    {
        id: "G",
        title: "G — PRICING, REVENUE & UNIT ECONOMICS",
        description: "The financial physics of the business.",
        range: "G1-G4",
        items: [
            { id: "G1", title: "Pricing Strategy", description: "How you charge.", details: ["Freemium", "Subscription", "Usage-based", "Premium"] },
            { id: "G2", title: "Revenue Streams", description: "Sources of income.", details: ["Core revenue", "Upsells", "Services", "Licensing"] },
            { id: "G3", title: "Unit Economics", description: "Profitability per unit.", details: ["CAC", "LTV", "Gross margin"] },
            { id: "G4", title: "Cost Structure & Break-Even", description: "Financial timeline.", details: ["Fixed vs variable", "Profit timeline"] }
        ]
    },
    {
        id: "H",
        title: "H — GO-TO-MARKET & GROWTH",
        description: "Acquiring customers.",
        range: "H1-H4",
        items: [
            { id: "H1", title: "Go-To-Market Strategy", description: "Initial launch.", details: ["Sales channels", "Onboarding", "Funnel"] },
            { id: "H2", title: "Marketing Strategy", description: "Creating awareness.", details: ["Brand", "Viral loops", "Performance marketing", "Community"] },
            { id: "H3", title: "Partnerships", description: "Leverage.", details: ["Strategic", "Distribution", "Technology"] },
            { id: "H4", title: "Non-Stop Scale Strategy", description: "Expansion path.", details: ["Tier-1 → Tier-3", "India → Global"] }
        ]
    },
    {
        id: "I",
        title: "I — VALIDATION, TRACTION & PROOF",
        description: "Evidence of success.",
        range: "I1-I3",
        items: [
            { id: "I1", title: "Startup Validation", description: "Proof points.", details: ["Problem validation", "Product validation", "Business validation", "Brand validation"] },
            { id: "I2", title: "Metrics & Milestones", description: "Key Performance Indicators.", details: ["Users", "Revenue", "Retention"] },
            { id: "I3", title: "Case Studies & Examples", description: "Social proof.", details: ["Real-world usage", "Industrial applications"] }
        ]
    },
    {
        id: "J",
        title: "J — TEAM, CULTURE & GOVERNANCE",
        description: "The people factor.",
        range: "J1-J3",
        items: [
            { id: "J1", title: "Founders & Leadership", description: "Top management.", details: ["Skill balance", "Role clarity"] },
            { id: "J2", title: "Team & Experts", description: "Execution force.", details: ["Tech", "Business", "Domain"] },
            { id: "J3", title: "Culture & People Systems", description: "Operational environment.", details: ["ESOP", "Hiring", "Performance vs loyalty"] }
        ]
    },
    {
        id: "K",
        title: "K — LEGAL, IPR & COMPLIANCE",
        description: "The rules of the game.",
        range: "K1-K3",
        items: [
            { id: "K1", title: "Business Setup (India + Global)", description: "Incorporation.", details: ["Private Ltd / LLP / Corp", "MCA / Global equivalents"] },
            { id: "K2", title: "IPR Strategy", description: "Intellectual Property.", details: ["Trademark", "Patent", "Copyright", "IP ownership"] },
            { id: "K3", title: "Contracts & Policies", description: "Legal agreements.", details: ["Client", "Vendor", "Privacy", "Terms"] }
        ]
    },
    {
        id: "L",
        title: "L — FINANCE, CFO & ACCOUNTING",
        description: "Money management.",
        range: "L1-L3",
        items: [
            { id: "L1", title: "Finance Systems", description: "Tracking money.", details: ["Accounting", "MIS", "Audit"] },
            { id: "L2", title: "Virtual CFO Role", description: "Strategic finance.", details: ["Cash flow", "Burn rate", "Compliance", "Investor reporting"] },
            { id: "L3", title: "Financial Projections", description: "Future outlook.", details: ["3–5 years", "Scenario planning"] }
        ]
    },
    {
        id: "M",
        title: "M — FUNDING & INVESTORS ECOSYSTEM",
        description: "Fuel for growth.",
        range: "M1-M3",
        items: [
            { id: "M1", title: "Funding Stages", description: "Capital lifecycle.", details: ["Bootstrapping", "Angel", "Seed", "Series A+"] },
            { id: "M2", title: "Investor Ecosystem", description: "Who invests.", details: ["India angels & VCs", "Global funds", "Accelerators"] },
            { id: "M3", title: "Funding Readiness", description: "Prep work.", details: ["Pitch deck", "Due diligence", "Use of funds"] }
        ]
    },
    {
        id: "N",
        title: "N — VALUATION & ESOP",
        description: "What it's worth.",
        range: "N1-N3",
        items: [
            { id: "N1", title: "Valuation Methods", description: "Calculating worth.", details: ["DCF", "Market multiples", "Comparable transactions"] },
            { id: "N2", title: "Certified Valuations", description: "Official reports.", details: ["CA valuation", "Merchant banker", "IBBI registered valuer"] },
            { id: "N3", title: "ESOP Valuation", description: "Employee equity.", details: ["Equity planning", "Retention strategy"] }
        ]
    },
    {
        id: "O",
        title: "O — RISK, STABILITY & FAILURE PREVENTION",
        description: "Staying alive.",
        range: "O1-O3",
        items: [
            { id: "O1", title: "Founder Psychology", description: "Mental resilience.", details: ["Ego management", "Burnout prevention"] },
            { id: "O2", title: "Operational Risks", description: "Business threats.", details: ["One-customer dependency", "Cost explosion"] },
            { id: "O3", title: "Proactive Stability Management", description: "Risk mitigation.", details: ["Risk register", "Backup systems"] }
        ]
    },
    {
        id: "P",
        title: "P — SCALE, IPO & EXIT",
        description: "The big league.",
        range: "P1-P3",
        items: [
            { id: "P1", title: "Scaling Systems", description: "Growth infrastructure.", details: ["Automation", "Process maturity"] },
            { id: "P2", title: "IPO Readiness", description: "Public market prep.", details: ["Governance", "Financial discipline", "Compliance"] },
            { id: "P3", title: "Exit Scenarios", description: "Liquidity events.", details: ["Acquisition", "IPO", "Strategic sale"] }
        ]
    },
    {
        id: "Q",
        title: "Q — MEDIA, COMMUNITY & BRAND",
        description: "Reputation and network.",
        range: "Q1-Q3",
        items: [
            { id: "Q1", title: "Press & PR", description: "Media presence.", details: ["Trust building", "Visibility"] },
            { id: "Q2", title: "Startup Communities", description: "Ecosystem engagement.", details: ["India & global", "Forums", "Accelerators"] },
            { id: "Q3", title: "Founder Networks", description: "Peer support.", details: ["Mentors", "Alumni", "Ecosystem leverage"] }
        ]
    },
    {
        id: "R",
        title: "R — SUSTAINABILITY & GLOBAL IMPACT",
        description: "Responsibility.",
        range: "R1-R2",
        items: [
            { id: "R1", title: "Sustainable Business Model", description: "Long-term viability.", details: ["Long-term growth", "Responsible innovation"] },
            { id: "R2", title: "Global Challenges", description: "Macro impact.", details: ["Climate", "Cost", "Efficiency"] }
        ]
    },
    {
        id: "S",
        title: "S — FUTURE & ACTION",
        description: "What's next.",
        range: "S1-S3",
        items: [
            { id: "S1", title: "Future Roadmap", description: "The path forward.", details: ["Product", "Market", "Revenue"] },
            { id: "S2", title: "Benefits", description: "Value delivered.", details: ["Customers", "Investors", "Society"] },
            { id: "S3", title: "Call to Action", description: "Getting started.", details: ["Build", "Invest", "Partner"] }
        ]
    }
];
