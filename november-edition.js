// Dates on events are announcement dates; source check dates remain separate.
export const INITIAL_REVIEW_DATE = "2026-11-20";
export const NOVEMBER_DATE = "2026-11-23";
export const PREVIOUS_EDITION_DATE = "2026-10-10";

export const NOVEMBER_CANDIDATES = [
  {
    id: "different", name: "Different", stageId: "seed", website: "https://www.different.ai/",
    category: "Horizontal Applications", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "AI campaign planning and execution for B2B marketing teams.", audience: "B2B marketing teams running demand-generation campaigns.", products: ["AI marketing system"],
    amount: "$48M", date: "2026-10-20", round: "Seed", relationship: "Company-provided press release", fundingState: "Reported", leadInvestor: "General Catalyst", investors: ["Lightspeed Venture Partners"],
    fundingUrl: "https://www.prnewswire.com/news-releases/different-emerges-from-stealth-with-48m-for-ai-that-runs-demand-generation-for-lean-b2b-marketing-teams-302913497.html",
    productUrl: "https://www.different.ai/blog/introducing-different", founders: ["Ajeet Singh", "Abhishek Pani", "Abhinav Yajurvedi"], founderUrl: "https://www.different.ai/blog/introducing-different",
    detail: "Different describes AI-assisted campaign execution across channels and names Descope and Motif as early customers. The reported outcomes are company claims.",
  },
  {
    id: "ravical", name: "Ravical", stageId: "seed", website: "https://ravical.com/",
    category: "Vertical Applications", region: "Europe", hq: "Ghent, Belgium", productForm: "Software",
    summary: "AI workflow software for accounting and tax firms.", audience: "Accounting and tax firms applying their expertise across client work.", products: ["Accounting workflow platform"],
    amount: "$17M", total: "$25M", date: "2026-10-29", round: "Seed", relationship: "Company announcement", leadInvestor: "MMC Ventures", investors: ["Lakestar", "Pitchdrive", "Shapers"],
    fundingUrl: "https://ravical.com/blog/ravical-secures-17m-to-help-accounting-firms-break-the-link-between-growth-and-headcount",
    productUrl: "https://ravical.com/blog/ravical-secures-17m-to-help-accounting-firms-break-the-link-between-growth-and-headcount", founders: ["Joris Van Der Gucht", "Ken Bastiaensen", "Benjamin Vandermarliere"],
    detail: "Ravical reports that more than 100 accounting firms in Europe build on its platform. This is a company-reported adoption figure.",
  },
  {
    id: "finpilot", name: "Finpilot", stageId: "series-a", website: "https://finpilot.ai/",
    category: "Vertical Applications", region: "North America", hq: "Seattle, United States", productForm: "Software",
    summary: "AI-assisted investment operations for institutional capital.", audience: "Endowments, foundations, pensions and other institutional investment teams.", products: ["Connected investment data", "AI agents"],
    amount: "$10M", date: "2026-11-04", round: "Series A", relationship: "Company announcement", leadInvestor: "Lobby Capital", investors: ["Madrona"],
    fundingUrl: "https://finpilot.ai/blog/finpilot-raises-10m-series-a", productUrl: "https://finpilot.ai/blog/finpilot-raises-10m-series-a", founders: ["Lakshay Chauhan", "John Alberg"], founderUrl: "https://www.madrona.com/finpilot-reimagining-the-financial-analysts-journey-with-ai/",
    detail: "Finpilot connects investment records and documents with agents for recurring analysis and reporting. It names institutional users in its financing announcement.",
  },
  {
    id: "hadrian", name: "Hadrian", stageId: "series-b", website: "https://hadrian.io/",
    category: "Vertical Applications", region: "Europe", hq: "Amsterdam, Netherlands", productForm: "Software",
    summary: "Agentic offensive security and exposure management.", audience: "Security teams testing and managing external attack surfaces.", products: ["Atlas", "Nova"],
    amount: "$40M", total: "$65M", date: "2026-10-06", round: "Series B", relationship: "Company announcement", leadInvestor: "Forgepoint Capital International and SmartFin", investors: ["HV Capital", "Motive Partners", "Picus Capital", "Oetker Ventures"],
    fundingUrl: "https://hadrian.io/blog/hadrian-40m-raised-to-tackle-the-ai-hacking-cyber-security-crisis", productUrl: "https://hadrian.io/blog/hadrian-40m-raised-to-tackle-the-ai-hacking-cyber-security-crisis", founders: ["Rogier Fischer", "Olivier Beg", "Maurice Clin", "Prash Somaiya", "Peter Hix", "Matan Shavit", "Melvin Lammerts"], founderUrl: "https://hadrian.io/company",
    detail: "Hadrian describes Atlas for attack-surface mapping and Nova for AI-supported penetration testing. The announcement reports a $40M Series B.",
  },
  {
    id: "casap", name: "Casap", stageId: "series-b", website: "https://www.casap.ai/",
    category: "Vertical Applications", region: "North America", hq: "United States", productForm: "Software",
    summary: "AI agents for card disputes and financial-services operations.", audience: "Banks and financial institutions managing disputes and fraud.", products: ["Dispute agents", "Fraud operations"],
    amount: "$56M", total: "$90M", date: "2026-10-28", round: "Series B", relationship: "Company-provided press release", fundingState: "Reported", leadInvestor: "Base10 Partners", investors: ["Experian", "Synchrony"],
    fundingUrl: "https://www.prnewswire.com/news-releases/casap-raises-56m-series-b-to-deliver-agentic-outcomes-for-financial-services-302921778.html",
    productUrl: "https://www.casap.ai/", founders: ["Shanthi Shanmugam", "Saisi Peter"], founderUrl: "https://www.casap.ai/",
    detail: "Casap describes agents for dispute intake, investigation and resolution. Its company site reports use by more than 100 financial institutions.",
  },
  {
    id: "se3", name: "SE3", stageId: "series-a", website: "https://se3.ai/",
    category: "Robotics, Autonomy & Defense", region: "Europe", hq: "Munich, Germany", productForm: "Software",
    summary: "Spatial intelligence software for autonomous drones and ground vehicles.", audience: "Defense organizations and manufacturers of unmanned systems.", products: ["Spatial intelligence platform"],
    amount: "$30M", date: "2026-11-12", round: "Series A", relationship: "Company announcement", leadInvestor: "Accel", investors: ["Keen Venture Partners", "Lakestar", "Seedcamp"],
    fundingUrl: "https://se3.ai/articles/se3-raises-30m-led-by-accel/", productUrl: "https://se3.ai/articles/se3-raises-30m-led-by-accel/", founders: ["Lukas Köstler", "Simon Klenk", "Daniel Cremers"],
    detail: "SE3 describes software that combines sensor data from unmanned systems. It reports deployments and contracts; those operating claims have not been independently audited.",
  },
  {
    id: "fractile", name: "Fractile", stageId: "series-c", website: "https://fractile.com/",
    category: "Compute, Chips & Data Centers", region: "Europe", hq: "London, United Kingdom", productForm: "Hardware + Software",
    summary: "AI inference chips and systems designed for high memory bandwidth.", audience: "Organizations developing and deploying advanced AI models.", products: ["AI inference hardware", "AI systems software"],
    amount: "$720M", date: "2026-11-11", round: "Series C", relationship: "Company statement reported by Reuters", fundingState: "Reported", leadInvestor: "Thrive Capital, Founders Fund, Lightspeed and Redpoint", investors: ["Balderton Capital"],
    fundingUrl: "https://www.reuters.com/legal/transactional/uk-backed-ai-chip-startup-fractile-hits-7-billion-valuation-funding-round-2026-11-11/", productUrl: "https://www.gov.uk/government/news/sovereign-ai-and-british-business-bank-invest-in-british-firm-developing-the-next-generation-of-ai-hardware", founders: ["Walter Goodwin"], founderUrl: "https://fractile.com/jobs",
    detail: "Fractile is developing chips and systems for AI inference. Reported plans to ship the first systems in 2027 are future milestones, not evidence of completed deployment.",
  },
  {
    id: "metano", name: "Metano", stageId: "seed", website: "https://metano.ai/", reviewedAt: NOVEMBER_DATE,
    category: "Vertical Applications", region: "North America", hq: "San Jose, United States", productForm: "Software",
    summary: "Security and governance software for AI agents.", audience: "Enterprise security teams managing AI agents across systems.", products: ["Agent security platform", "Hive"],
    amount: "$12M", date: "2026-11-19", round: "Seed", relationship: "Company announcement", leadInvestor: "Sierra Ventures", investors: ["Correlation Ventures", "High Alpha", "360 ONE"],
    fundingUrl: "https://metano.ai/resources/metano-emerges-from-stealth", productUrl: "https://metano.ai/resources/metano-emerges-from-stealth", founders: ["Neelima Rustagi", "Ratnesh Pandey"], founderUrl: "https://metano.ai/about",
    detail: "Metano announced a generally available platform for agent discovery and runtime controls. Its effectiveness and customer scale require independent verification.",
  },
  {
    id: "dulo", name: "Dulo", stageId: "seed", website: "https://dulo.com/", reviewedAt: NOVEMBER_DATE,
    category: "Foundation Models & Research", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "Foundation models for hardware and engineering design.", audience: "Engineering teams designing and validating hardware.", products: ["Hardware design foundation models"],
    amount: "$130M", date: "2026-10-29", round: "Seed", relationship: "Media report", fundingState: "Reported", investors: ["Eric Schmidt", "John Doerr", "Construct Capital", "Lowercarbon Capital"],
    fundingUrl: "https://www.theinformation.com/articles/sebastian-thrun-raises-130-million-ai-engineering-startup-dulo", productUrl: "https://dulo.com/", founders: ["Sebastian Thrun", "Adrian Aoun"], founderUrl: "https://aoun.net/",
    detail: "Dulo describes foundation models for hardware design. Its funding is reported by The Information; public customer and product-deployment evidence is still limited.",
  },
  {
    id: "genesis-ai", name: "Genesis AI", stageId: "series-a", website: "https://www.genesis.ai/", reviewedAt: NOVEMBER_DATE,
    category: "Robotics, Autonomy & Defense", region: "Europe", hq: "Paris, France and San Carlos, United States", productForm: "Hardware + Software",
    summary: "General-purpose robots and models for physical manipulation.", audience: "Organizations evaluating general-purpose robotic systems.", products: ["Eno", "GENE", "Genesis World"],
    amount: "$500M", date: "2026-11-17", round: "Series A", relationship: "Company-provided press release", leadInvestor: "Premji Invest, Khosla Ventures and Eclipse", investors: ["NVIDIA", "AMD Ventures", "Bpifrance"],
    fundingUrl: "https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-3-5b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302941249.html", productUrl: "https://www.genesis.ai/news/press-release-gene-265", founders: ["Zhou Xian", "Théophile Gervet"],
    detail: "Genesis describes a robot, manipulation model and simulation stack. Its site presents targeted customer deployments as a future plan, not completed fleet-scale deployment.",
  },
  {
    id: "mirendil", name: "Mirendil", stageId: "series-a", website: "https://mirendil.com/", reviewedAt: NOVEMBER_DATE,
    category: "Foundation Models & Research", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "AI research tools and models for automating research and development.", audience: "Researchers and engineers working on AI and scientific problems.", products: ["Lor", "Mirendil-Base", "Fern"],
    amount: "$1B", date: "2026-11-12", round: "Series A", relationship: "Company announcement", leadInvestor: "Kleiner Perkins and Clearlake Capital", investors: ["Battery Ventures", "Google", "M13", "Pear VC", "S32"],
    fundingUrl: "https://mirendil.com/news/series-a/", productUrl: "https://mirendil.com/news/series-a/", founders: ["Behnam Neyshabur", "Harsh Mehta", "Shayan Salehian", "Tara Rezaei"], founderUrl: "https://www.linkedin.com/in/bneyshabur/", founderRelationship: "Founder statement",
    detail: "Mirendil describes research models and Lor, which it says is in private beta. The company's reported training results are not independent benchmarks.",
  },
  {
    id: "model-ml", name: "Model ML", stageId: "series-b", website: "https://modelml.com/", reviewedAt: NOVEMBER_DATE,
    category: "Vertical Applications", region: "Europe", hq: "London, United Kingdom and New York, United States", productForm: "Software",
    summary: "AI agents for financial and professional services workflows.", audience: "Banking, investment and consulting teams.", products: ["Finance agents", "Agent Task Manager"],
    amount: "$250M", total: "$350M", date: "2026-11-17", round: "Series B", relationship: "Investor announcement", leadInvestor: "General Atlantic and QED Investors", investors: ["Evolution Equity Partners", "Airtree", "Forestay Capital", "Y Combinator"],
    fundingUrl: "https://www.generalatlantic.com/media-article/model-ml-raises-250-million-at-1-5-billion-valuation-18-months-after-launching-from-stealth/", productUrl: "https://modelml.com/", founders: ["Chaz Englander", "Arnie Englander"], founderUrl: "https://www.ycombinator.com/companies/model-ml",
    detail: "Model ML describes AI agents for financial workflows. Growth figures in the funding release are company-reported and do not establish independently audited revenue.",
  },
  {
    id: "lancedb", name: "LanceDB", stageId: "series-b", website: "https://www.lancedb.com/", reviewedAt: NOVEMBER_DATE,
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "Data infrastructure for multimodal AI training and retrieval.", audience: "Researchers, model builders and AI platform teams.", products: ["Lance", "LanceDB Enterprise"],
    amount: "$57.5M", total: "$98.5M", date: "2026-11-17", round: "Series B", relationship: "Company announcement", leadInvestor: "Bessemer Venture Partners and Innovation Endeavors", investors: ["Theory Ventures", "Dimension", "Swift Ventures", "CRV", "Y Combinator"],
    fundingUrl: "https://www.lancedb.com/blog/lancedb-series-b-funding", productUrl: "https://www.lancedb.com/blog/lancedb-series-b-funding", founders: ["Chang She", "Lei Xu"], founderUrl: "https://builder.aws.com/content/2zfMhMKZXrTgPiRjDleR4vGPfmQ/from-spicy-food-to-dollar30m-series-a-the-lancedb-journey-of-building-a-multimodal-lakehouse-lets-build-a-startup-s3e1", founderRelationship: "Interview with co-founder",
    detail: "LanceDB describes a multimodal data platform and names customers including Runway and Microsoft AI. Its revenue and download figures are company-reported.",
  },
  {
    id: "linq", name: "Linq", stageId: "series-b", website: "https://linqapp.com/", reviewedAt: NOVEMBER_DATE,
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "Birmingham, United States", productForm: "Software",
    summary: "Messaging infrastructure connecting AI agents and customers.", audience: "Developers and businesses building conversational AI agents.", products: ["Messaging APIs", "Voice APIs"],
    amount: "$90M", date: "2026-11-18", round: "Series B", relationship: "Financing counsel announcement", leadInvestor: "Andreessen Horowitz", investors: ["TQ Ventures", "Mucker Capital", "Abstract", "Anthos", "Left Lane Capital"],
    fundingUrl: "https://catalyze.gunder.com/en/news-insights/client-news/linq-announces-dollar90-million-series-b", productUrl: "https://linqapp.com/", founders: ["Elliott Potter", "Patrick Sullivan", "Jared Mattsson"], founderUrl: "https://www.prnewswire.com/news-releases/linq-raises-90-million-in-new-funding-led-by-andreessen-horowitz-to-build-the-infrastructure-platform-for-ai-agents-302944728.html",
    detail: "Linq supplies messaging APIs for AI agents. The company reports processing more than one billion messages; that figure is not independently audited.",
  },
];

export const FINANCING_UPDATES = {
  paid: { leadInvestor: "Lightspeed Venture Partners", stage: "Seed", amount: "$21.6M", date: "2025-09-28", publicationDate: "2025-09-30", href: "https://www.goodwinlaw.com/en/news-and-events/news/2025/09/announcements-technology-paid-ai-21-million-seed-round", relationship: "Financing counsel announcement", note: "Paid's 2025 Seed was reported as $21.6M by its financing counsel; the company rounded it to $21M. This is the same round, not a new 2026 raise." },
  boltz: { leadInvestor: "Bessemer Venture Partners", stage: "Series A", amount: "$110M", date: "2026-11-18", href: "https://www.boltz.com/series-a", note: "Boltz announced a $110M Series A led by Bessemer Venture Partners, following its Seed round." },
  town: { leadInvestor: "Forerunner Ventures and Menlo Ventures", stage: "Series B", amount: "$108M", date: "2026-10-19", href: "https://www.town.com/press/series-b", note: "Town announced a $108M Series B co-led by Forerunner and Menlo Ventures." },
  sekai: { leadInvestor: "Khosla Ventures", stage: "Series B", amount: "Undisclosed", date: "2026-11-04", href: "https://sekai.ai/blog/keith-rabois-leads-our-series-b", note: "Sekai announced a Series B led by Khosla Ventures. It reports approximately $60M raised to date but does not state the Series B amount." },
  langchain: { leadInvestor: "CapitalG", stage: "Series C", amount: "$300M", date: "2026-11-13", href: "https://www.langchain.com/blog/series-c", note: "LangChain announced a $300M Series C led by CapitalG." },
  "isomorphic-labs": { leadInvestor: "Greenoaks and Sequoia Capital", stage: "Series C", amount: "$5B", date: "2026-11-17", href: "https://www.prnewswire.com/news-releases/isomorphic-labs-announces-5-billion-series-c-funding-302942062.html", note: "Isomorphic Labs announced a $5B Series C co-led by Greenoaks and Sequoia Capital.", state: "Reported" },
  serval: { leadInvestor: "Sequoia", stage: "Series C", amount: "$150M", date: "2026-10-29", href: "https://www.serval.com/blog/we-raised-150m-to-make-everyone-a-builder", note: "Serval announced a $150M Series C led by Sequoia." },
  "furiosa-ai": { stage: "Series D", amount: "$620M", date: "2026-10-28", href: "https://furiosa.ai/blog/furiosaai-620-million-series-d", note: "FuriosaAI announced a $620M Series D. The company is now beyond this index's Seed–Series C scope." },
  "resolve-ai": { leadInvestor: "DST Global and Salesforce Ventures", stage: "Series A", amount: "$40M extension; $125M initial", date: "2026-04-16", href: "https://resolve.ai/news/Series-A-extension-and-Resolve-AI-Labs", note: "The $40M April extension is a separate financing from the $125M February Series A. The prior edition incorrectly treated the two announcements as the same event." },
  "gradient-labs": { leadInvestor: "Octopus Ventures and CommerzVentures", stage: "Series A", amount: "$13M extension; $26M total", date: "2026-06-01", href: "https://commerzventures.com/news/gradient", relationship: "Investor announcement", state: "Reported", note: "The investor reports $13M of new financing, increasing the total Series A to $26M. The prior edition displayed the total as if it were the new tranche." },
  "slingshot-ai": { leadInvestor: "Radical Ventures and Forerunner Ventures", stage: "Series A", amount: "$53M extension", date: "2025-07-22", href: "https://slingshotai.com/press", relationship: "Company press page citing reporting", state: "Reported", note: "Slingshot's press page cites reporting of $53M in additional Series A funding and says the company had raised $93M in total." },
};

export const LIFECYCLE_UPDATES = {
  typedef: { date: "2026-10-30", title: "Factory acquires Typedef", href: "https://www.typedef.ai/blog/factory-acquires-typedef", note: "Typedef announced that Factory acquired the company. Its historical profile remains available." },
  techwolf: { date: "2026-11-16", title: "SAP completes its acquisition of TechWolf", href: "https://news.sap.com/2026/11/sap-completes-acquisition-of-techwolf/", note: "SAP confirmed that the previously announced acquisition has completed. TechWolf is no longer ranked as an independent company." },
  vellum: { date: "2026-11-07", publicationDate: null, status: "under-review", reason: "operating-status", title: "Vellum starts winding down its hosted assistant", href: "https://www.vellum.ai/vellum-assistant-platform-shutdown", note: "Vellum says it began turning off hosted assistants on 7 November. Self-hosted assistants can continue to work. The company's ongoing operating status is unresolved, so it is removed from the ranking pending review; this does not establish bankruptcy." },
  pathai: { date: "2026-11-04", status: "under-review", reason: "operating-status", title: "Roche describes a unified PathAI offering", href: "https://diagnostics.roche.com/global/en/diagnostics-insights/pathai-roche-digital-pathology.html", note: "Roche describes a unified offering with PathAI after announcing a definitive acquisition agreement. This review did not find a clear closing notice; PathAI's independent status is under review, and it is temporarily unranked without asserting that the acquisition has closed." },
};

export const REVIEWED_NEWS = [
  ["unconventional-ai", "corporate", "2026-10-26", "Unconventional AI agrees to acquire NeuReality", "The companies announced an acquisition agreement; the announcement says closing remains subject to customary conditions.", "https://unconventional.ws/blog/unconventional-ai-to-acquire-neureality/"],
  ["browser-use", "product", "2026-10-31", "BU Ultrafast becomes available in the US", "Browser Use made its Ultrafast browser agent available on its US cloud plans.", "https://browser-use.com/posts/bu-ultrafast-is-live"],
  ["fish-audio", "product", "2026-11-10", "Fish Audio introduces Live 3", "Fish Audio introduced a full-duplex voice model that can listen while speaking.", "https://fish.audio/blog/introducing-live-3/"],
  ["inception", "product", "2026-10-19", "Inception introduces Mercury 3", "Inception released its Mercury 3 diffusion language model.", "https://www.inceptionlabs.ai/blog/introducing-mercury-3"],
  ["maisa-ai", "customer", "2026-10-22", "Santander scales automation with Maisa", "Maisa described supporting Santander's AI process automation across operations and markets.", "https://maisa.ai/blog/santander-scales-ai-process-automation-with-maisa"],
  ["sycamore", "product", "2026-11-03", "Sycamore Build becomes generally available", "Sycamore announced general availability of its platform for building enterprise agents and applications.", "https://sycamore.so/press-releases/sycamore-launches-sycamore-build/"],
  ["differential-bio", "partnership", "2026-10-15", "Differential Bio expands its FermBase partnership", "Differential Bio and FermBase by CREMER announced a strategic partnership for fermentation development and scale-up.", "https://www.differential.bio/news/strategic-partnership-fermbase-by-cremer"],
  ["arondite", "operations", "2026-11-12", "Arondite opens an Oslo office", "Arondite announced its first international office in Norway and plans to invest in its Nordic operations over five years.", "https://www.arondite.com/newsrooms/arondite-expands-to-natos-northern-flank-with-nordic-investment"],
  ["cellbyte", "product", "2026-10-19", "Cellbyte introduces version 2.0", "Cellbyte introduced an updated platform for pharmaceutical market-access workflows.", "https://www.cellbyte.com/blog/introducing-cellbyte-2-0"],
  ["apptronik", "talent", "2026-04-28", "Apptronik adds product and commercial leaders", "Apptronik appointed Daniel Chu as chief product officer alongside additional software, services, marketing and people leaders.", "https://apptronik.com/news-collection/apptronik-accelerates-commercialization-with-key-executive-hires"],
  ["archetype-ai", "product", "2026-11-03", "Archetype AI introduces a Newton trial", "Archetype AI announced a 14-day cloud trial for building physical AI agents with sensor data.", "https://www.archetypeai.io/blog/newton-free-trial"],
  ["corridor", "product", "2026-10-21", "Corridor introduces Argos", "Corridor introduced a model that selects security guidance for coding agents.", "https://www.corridor.dev/research/argos/"],
  ["gradient-labs", "product", "2026-11-18", "Gradient Labs agents reach Google Cloud Marketplace", "Gradient Labs announced that financial-services teams can procure its agents through Google Cloud Marketplace.", "https://gradient-labs.ai/blog/ai-agents-on-google-cloud-marketplace"],
  ["liquid-ai", "product", "2026-11-16", "Liquid AI releases d1.2", "Liquid AI released d1.2 and d1.2-ultra with audio input and additional decision tasks.", "https://www.liquid.ai/blog/d1-2"],
  ["gamma", "product", "2026-10-06", "Gamma introduces Gamma 5", "Gamma announced its next version with new presentation and workflow capabilities.", "https://gamma.app/insights/introducing-gamma-5-your-story-your-style-your-tools"],
  ["deepgram", "corporate", "2026-10-29", "Deepgram announces its acquisition of Daily", "Deepgram announced it is acquiring Daily, the company behind Pipecat, for its conversational voice AI stack.", "https://deepgram.com/blog/daily-pipecat-deepgram"],
  ["resolve-ai", "product", "2026-11-18", "Resolve AI introduces SRE-1", "Resolve AI introduced a model trained to investigate production alerts.", "https://resolve.ai/news/introduces-SRE-1-model-and-primary-on-call"],
  ["mastra", "product", "2026-11-18", "Mastra expands Factory", "Mastra announced app previews, Slack collaboration and expanded model support for Factory.", "https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory"],
  ["nebulock", "product", "2026-10-05", "Nebulock expands detection controls", "Nebulock described detection versioning, reference tables and role-based access controls.", "https://nebulock.io/blog/nebulog-detection-improvements-open-source-release-and-role-based-access-control"],
  ["botpress", "corporate", "2026-11-06", "Botpress discloses a security incident", "Botpress reported unauthorized access to internal tools and bot configurations in 16 customer workspaces; its disclosure describes the response and remaining uncertainty.", "https://botpress.com/blog/security-incident-disclosure-november-2026/"],
  ["proximie", "talent", "2026-11-16", "Proximie appoints a US delivery leader", "Proximie appointed Sujata Deshpande as vice president of delivery and customer success for its US transformation team.", "https://www.proximie.com/press-releases/proximie-expands-us-transformation-team-with-new-leadership-as-demand-for-surgical-intelligence-grows"],
  ["prophet-security", "funding", "2026-02-25", "Prophet Security receives strategic investment", "Prophet announced investment from Amex Ventures and Citi Ventures without disclosing the amount or a new named round.", "https://www.prnewswire.com/news-releases/prophet-security-accelerates-the-agentic-ai-soc-movement-with-strategic-investments-from-amex-ventures-and-citi-ventures-302696588.html", "Reported", "Company-provided press release"],
  ["fiddler-ai", "corporate", "2026-11-03", "Fiddler signs acquisition agreement", "Fiddler announced an agreement to be acquired by CrowdStrike. Completion was not established in this review.", "https://www.fiddler.ai/blog/fiddler-joins-crowdstrike"],
  ["coderabbit", "customer", "2026-11-12", "CodeRabbit reports passing $100M in ARR", "CodeRabbit says annual recurring revenue grew from $10M to more than $100M in just over a year. This is a company-reported metric, not independently audited revenue.", "https://www.coderabbit.ai/blog/coderabbit-100-million-arr"],
  ["fastbreak-ai", "talent", "2026-11-02", "Fastbreak AI promotes Jason Smith to CRO", "Fastbreak AI promoted Jason Smith to chief revenue officer, responsible for sales and business development.", "https://www.fastbreak.ai/news-press/promotion-chief-revenue-officer"],
  ["fastbreak-ai", "corporate", "2026-10-06", "Fastbreak AI acquires two travel businesses", "Fastbreak announced the acquisitions of Groupbook and Competition Travel to expand its sports travel offering.", "https://www.fastbreak.ai/news-press/fastbreak-ai-acquires-groupbook-and-competition-travel"],
  ["apptronik", "partnership", "2026-11-12", "Apptronik and GXO expand robot trials", "The companies signed a letter of intent for expanded Apollo trials. A potential rollout of up to 1,000 robots depends on the trials and agreed performance criteria.", "https://apptronik.com/news-collection/gxo-and-apptronik-expand-partnership-to-scale-humanoid-deployment"],
  ["cradle", "customer", "2026-11-17", "argenx expands use of Cradle's platform", "Cradle says argenx is expanding use of its protein engineering platform to more scientists and antibody discovery programs.", "https://www.cradle.bio/blog/argenx-antibody"],
  ["inductive-bio", "product", "2026-11-06", "Inductive reports an OpenADMET challenge result", "Inductive says its Beacon models placed first in the CYP Direct Inhibition blind challenge. This benchmark result is not evidence of clinical efficacy.", "https://www.inductive.bio/news/inductive-places-first-in-openadmet-cyp-inhibition-challenge"],
  ["scaled-cognition", "product", "2026-10-20", "Scaled Cognition introduces Voice", "Scaled Cognition introduced a text-to-speech model for customer-experience applications.", "https://www.scaledcognition.com/blog/introducing-scaled-cognition-voice"],
  ["rebellions", "funding", "2026-03-30", "Rebellions announces $400M pre-IPO funding", "Rebellions announced a $400M pre-IPO round led by Mirae Asset Financial Group and the Korea National Growth Fund. It is not labelled Series D, so the last explicitly named Series C remains the ranking stage; the announcement does not establish a completed IPO.", "https://rebellions.ai/newsroom/rebellions-closes-400-million-pre-ipo-and-launches-rebelrack-and-rebelpod-to-accelerate-global-expansion/"],
  ["bria", "corporate", "2026-11-05", "CTech reports restructuring at Bria", "CTech reports that Bria is cutting about 20 of 60 employees and that VP of Research Ron Mokady has departed. It reports CTO Misha Feinstein will lead R&D. The report does not establish that the company has closed.", "https://www.calcalistech.com/ctechnews/article/5nu7gxmim", "Reported", "Media report"],
  ["thinking-machines-lab", "funding", "2026-11-06", "Business Insider reports a potential funding round", "Business Insider reported that Thinking Machines Lab was nearing a $5B round led by Accel. The company had not confirmed completion in the sources reviewed, so the ranking stage is unchanged.", "https://www.businessinsider.com/thinking-machines-lab-is-closing-5-billion-new-round-2026-11", "Reported", "Media report"],
  ["lila-sciences", "funding", "2026-06-03", "Bloomberg reports Series B discussions", "Bloomberg reported that Lila Sciences was in discussions to raise approximately $2B in a Series B. Completion and terms were not confirmed in this review; private-market databases give conflicting accounts.", "https://news.bloomberglaw.com/private-equity/lila-sciences-said-in-talks-for-funds-at-8-5-billion-valuation", "Reported", "Media report"],
  ["thinking-machines-lab", "product", "2026-11-20", "Thinking Machines releases Inkling 2 Mini", "Thinking Machines released an open-weight multimodal model and its weights. Benchmark comparisons are company-reported.", "https://thinkingmachines.ai/news/inkling-2-mini/", "Direct", "Company announcement", NOVEMBER_DATE],
  ["isomorphic-labs", "partnership", "2026-11-19", "Isomorphic Labs and MSD announce an oncology collaboration", "The companies will research small-molecule candidates against an oncology target. The agreement does not establish clinical efficacy.", "https://www.msd.com/news/msd-and-isomorphic-labs-enter-strategic-research-collaboration/", "Direct", "Partner announcement", NOVEMBER_DATE],
  ["lila-sciences", "product", "2026-11-20", "Lila Sciences describes its MOSAIC model", "Lila describes a model translating between molecular structures and spectral data. The reported results are research-stage evidence.", "https://www.lila.ai/news/seeing-molecules-from-any-direction", "Direct", "Company announcement", NOVEMBER_DATE],
  ["inception", "corporate", "2026-11-19", "The Information reports acquisition talks involving Inception", "The Information reports that NVIDIA is in advanced talks to acquire Inception. A signed agreement or completed acquisition was not confirmed in this review.", "https://www.theinformation.com/articles/nvidia-nears-acquisition-diffusion-ai-developer-500-million", "Reported", "Media report", NOVEMBER_DATE],
];

const LABELS = { seed: "Seed", "series-a": "Series A", "series-b": "Series B", "series-c": "Series C" };
const STAGES = Object.fromEntries(Object.entries(LABELS).map(([id, label]) => [label, id]));

function sourceFor(href, date, evidenceState = "Direct", relationship = "Company announcement", lastChecked = INITIAL_REVIEW_DATE) {
  return { href, label: "Source", relationship, publicationDate: date, lastChecked, evidenceState };
}

function addEvent(company, type, date, title, detail, source) {
  if (company.events.some((event) => event.source?.href === source.href && event.type === type)) return;
  const event = { id: `${company.id}-${date}-${type}`, companyId: company.id, type, date, title, detail, source, evidenceState: source.evidenceState, status: source.evidenceState, lastReviewed: source.lastChecked };
  company.events.unshift(event);
  const lens = type === "funding" ? "capital" : type === "product" ? "technology" : type === "talent" ? "team" : "traction";
  company.companyDetails.research[lens].facts.unshift({ ...event, eventId: event.id, label: "Reviewed update" });
  if (!company.refresh.checkedAt || company.refresh.checkedAt < source.lastChecked) company.refresh.checkedAt = source.lastChecked;
  company.refresh.addedEventCount += 1;
}

export function applyNovemberEdition(octoberCompanies, candidates) {
  const companies = [...octoberCompanies, ...candidates].map((company) => structuredClone(company));
  const byId = new Map(companies.map((company) => [company.id, company]));
  for (const company of companies) {
    const previous = octoberCompanies.find((item) => item.id === company.id);
    company.previouslyTracked = Boolean(previous);
    company.historicalRanking = previous?.selected ? {
      date: PREVIOUS_EDITION_DATE, stageId: previous.stageId, stage: previous.stage,
      rank: previous.editorialRank, rationale: previous.rankRationale,
    } : null;
  }

  for (const [id, update] of Object.entries(FINANCING_UPDATES)) {
    const company = byId.get(id);
    const source = sourceFor(update.href, update.publicationDate || update.date, update.state || "Direct", update.relationship);
    company.historicalFunding = structuredClone(company.funding);
    company.funding = { ...company.funding, amount: update.amount, round: update.stage, stage: update.stage, date: update.date, eventDate: update.date, publishedAt: source.publicationDate, source, sourceUrl: source.href, sourceStatus: source.evidenceState, evidenceState: source.evidenceState, datePrecision: "day", note: update.note };
    company.latestRound = structuredClone(company.funding);
    company.currentStage = update.stage;
    company.profile.funding = { ...company.profile.funding, latestRoundDate: update.date, latestRoundAmount: update.amount, latestRoundStage: update.stage };
    if (update.leadInvestor) {
      company.companyDetails.research.capital.leadInvestor = update.leadInvestor;
      company.companyDetails.research.capital.notableBackers = [];
      company.companyDetails.research.network.connections.investors = [{ title: update.leadInvestor, date: update.date, evidenceState: source.evidenceState, source }];
    }
    company.stageEvidence.push({ round: update.stage, stage: update.stage, amount: update.amount, eventDate: update.date, source });
    const sameRound = company.events.find((event) => event.type === "funding" && event.date === update.date);
    if (sameRound) {
      Object.assign(sameRound, { title: `${company.name}: ${update.amount} ${update.stage}`, detail: update.note, source, evidenceState: source.evidenceState, status: source.evidenceState, lastReviewed: source.lastChecked });
      for (const fact of company.companyDetails.research.capital.facts) {
        if (fact.eventId === sameRound.id) Object.assign(fact, { title: sameRound.title, detail: update.note, source, evidenceState: source.evidenceState, lastReviewed: source.lastChecked });
      }
      if (!company.refresh.checkedAt || company.refresh.checkedAt < source.lastChecked) company.refresh.checkedAt = source.lastChecked;
    } else {
      addEvent(company, "funding", update.date, `${company.name}: ${update.amount} ${update.stage}`, update.note, source);
    }
    company.refresh.change = { note: update.note, publicSummary: update.note, source };
    if (id === "resolve-ai") company.rankingCorrection = { note: update.note, source };
    if (!STAGES[update.stage]) company.recordStatus = "stage-changed";
  }

  const boltz = byId.get("boltz");
  boltz.historicalWebsite = boltz.website;
  boltz.domain = "boltz.com";
  boltz.website = { href: "https://www.boltz.com/", label: "boltz.com" };
  boltz.companyDetails.links.website = { ...sourceFor(boltz.website.href, null), label: "Company website", relationship: "Company website" };
  const boltzFounders = ["Gabriele Corso", "Jeremy Wohlwend", "Saro Passaro"];
  const boltzFounderSource = sourceFor("https://www.bvp.com/news/boltz-building-towards-programmable-molecular-design", "2026-11-18", "Direct", "Lead investor announcement", NOVEMBER_DATE);
  boltz.founders = { names: boltzFounders, source: boltzFounderSource, evidenceState: "Direct" };
  boltz.founderNames = boltzFounders;
  boltz.profile.founders = boltzFounders.join(" · ");
  boltz.companyDetails.research.network.connections.founders = boltzFounders.map(title => ({ title, source: boltzFounderSource, evidenceState: "Direct" }));
  boltz.companyDetails.research.team.facts = [{ label: "Founding team", title: boltzFounders.join(" · "), detail: "Gabriele Corso is CEO, Jeremy Wohlwend is CTO, and Saro Passaro leads research.", date: "2026-11-18", evidenceState: "Direct", source: boltzFounderSource }];
  boltz.companyDetails.research.team.conclusion = "The lead investor identifies three co-founders.";

  const paid = byId.get("paid");
  const paidFounders = ["Manny Medina", "Manoj Ganapthy", "Raj Dosanjh", "Arnon Shimoni"];
  const paidFounderSource = sourceFor("https://paid.ai/blog/paid-raises-21-6-million-seed-round", "2025-09-28");
  paid.founders = { names: paidFounders, source: paidFounderSource, evidenceState: "Direct" };
  paid.founderNames = paidFounders;
  paid.profile.founders = paidFounders.join(" · ");
  paid.profile.funding.totalDisclosed = "$33.3M";
  paid.companyDetails.research.capital.totalDisclosed = "$33.3M";
  paid.companyDetails.research.network.connections.founders = paidFounders.map(title => ({ title, source: paidFounderSource, evidenceState: "Direct" }));
  paid.companyDetails.research.team.facts = [{ label: "Founding team", title: paidFounders.join(" · "), detail: "", date: "2025-09-28", evidenceState: "Direct", source: paidFounderSource }];
  paid.companyDetails.research.team.conclusion = "The company identifies four co-founders.";

  for (const [id, update] of Object.entries(LIFECYCLE_UPDATES)) {
    const company = byId.get(id);
    const source = sourceFor(update.href, update.publicationDate === null ? null : update.date);
    company.recordStatus = update.status || "archived";
    company.exclusionReason = update.reason || "acquired";
    company.refresh.change = { note: update.note, publicSummary: update.note, source };
    addEvent(company, "corporate", update.date, update.title, update.note, source);
    if (id === "vellum") {
      company.summary = "Personal AI assistant whose hosted service is being discontinued; company status is under review.";
      company.profile.whatItDoes = company.summary;
      company.companyDetails.research.business.facts.unshift({ ...company.events[0], eventId: company.events[0].id, label: "Operating status" });
    }
  }

  for (const [id, type, date, title, detail, href, evidenceState, relationship, lastChecked] of REVIEWED_NEWS) {
    addEvent(byId.get(id), type, date, title, detail, sourceFor(href, date, evidenceState, relationship, lastChecked));
  }

  const rankings = Object.fromEntries(Object.keys(LABELS).map((stageId) => [stageId,
    octoberCompanies.filter((company) => company.selected && company.stageId === stageId)
      .sort((a, b) => a.editorialRank - b.editorialRank).map((company) => company.id),
  ]));
  const removed = new Set([...Object.keys(LIFECYCLE_UPDATES), ...Object.keys(FINANCING_UPDATES).filter((id) => byId.get(id).historicalRanking?.stage !== FINANCING_UPDATES[id].stage)]);
  for (const stageId of Object.keys(rankings)) rankings[stageId] = rankings[stageId].filter((id) => !removed.has(id));
  const insert = (stage, position, id) => rankings[stage].splice(position - 1, 0, id);
  insert("seed", 38, "different");
  insert("seed", 39, "ravical");
  insert("seed", 32, "metano");
  insert("seed", 35, "dulo");
  insert("series-a", 10, "boltz");
  insert("series-a", 25, "se3");
  insert("series-a", 42, "finpilot");
  insert("series-a", 51, "slingshot-ai");
  insert("series-a", 5, "genesis-ai");
  insert("series-a", 14, "mirendil");
  insert("series-b", 15, "town");
  insert("series-b", 35, "sekai");
  insert("series-b", 40, "hadrian");
  insert("series-b", 41, "casap");
  insert("series-b", 12, "model-ml");
  insert("series-b", 16, "lancedb");
  insert("series-b", 23, "linq");
  insert("series-c", 5, "isomorphic-labs");
  insert("series-c", 9, "langchain");
  insert("series-c", 18, "serval");
  rankings["series-c"].splice(rankings["series-c"].indexOf("coderabbit"), 1);
  insert("series-c", 10, "coderabbit");
  insert("series-c", 24, "fractile");
  const alternates = new Set(Object.values(rankings).flatMap((ids) => ids.splice(50)));
  const chosen = new Map(Object.entries(rankings).flatMap(([stage, ids]) => ids.map((id, index) => [id, { stage, rank: index + 1 }])));

  for (const company of companies) {
    const position = chosen.get(company.id);
    company.selected = Boolean(position);
    if (position) {
      company.selectionStatus = "selected";
      company.stageId = position.stage;
      company.stage = LABELS[position.stage];
      company.cohort = position.stage;
      company.cohortCutoff = NOVEMBER_DATE;
      company.recordStatus = null;
      company.editorialRank = position.rank;
    } else {
      company.editorialRank = null;
      if (alternates.has(company.id)) {
        company.selectionStatus = "alternate";
        company.recordStatus = "not-selected";
      } else if (["archived", "stage-changed", "under-review"].includes(company.recordStatus)) {
        company.selectionStatus = "excluded";
      }
    }
    const entry = NOVEMBER_CANDIDATES.find((item) => item.id === company.id);
    const decision = company.id === "vellum" ? company.refresh.change.publicSummary
      : company.id === "slingshot-ai" ? `${company.refresh.change.publicSummary} Ash remains an eligible mental-health conversation product; it remains an alternate after this edition's additions. This is not an assessment of clinical efficacy.`
      : company.id === "coderabbit" ? "CodeRabbit reports passing $100M in annual recurring revenue; this company-reported figure is not independently audited. Its code-review product and developer distribution support a higher position in this edition."
      : company.id === "bria" ? "Licensed-data visual generation targets enterprise provenance concerns. CTech reports substantial layoffs and a research leadership departure; the company remains in the ranking while its operating progress is monitored."
      : company.id === "inception" ? `${company.rankRationale} The Information reports acquisition talks with NVIDIA; a completed acquisition was not confirmed.`
      : alternates.has(company.id) ? `The company remains eligible, but this edition places it below the 50 selected ${LABELS[company.stageId]} companies after additions and confirmed stage migrations.`
      : entry ? `${entry.detail} Selected for its sourced product and financing; adoption claims remain company-reported.`
      : FINANCING_UPDATES[company.id] || LIFECYCLE_UPDATES[company.id]
        ? `${company.refresh.change.publicSummary} ${company.rankRationale}`
        : company.rankRationale;
    company.rankRationale = decision;
    company.whySelected = decision;
    company.rankingReview = { ...company.rankingReview, date: NOVEMBER_DATE, decision: company.selectionStatus, rationale: decision };
    const additions = company.events.filter((event) => event.lastReviewed >= INITIAL_REVIEW_DATE).map((event) => ({ ...event.source, claim: event.title }));
    company.rankingReview.evidence = [...new Map([...(company.rankingReview.evidence || []), ...additions].map((item) => [item.href, item])).values()];
    company.companyDetails.why = [{ label: "Editorial assessment", title: company.selected ? "Why selected" : "Selection review", detail: decision, date: NOVEMBER_DATE, evidenceState: "Editorial" }];
    company.events.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    company.signals = company.events.filter((event) => event.type !== "funding");
  }
  return companies;
}
