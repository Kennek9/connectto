export const DECEMBER_EDITION_DATE = "2026-12-03";

export const DECEMBER_CANDIDATES = [
  {
    id: "discovery-loop", name: "Discovery Loop", stageId: "seed", website: "https://www.discoveryloop.com/",
    category: "AI Science, Biotech & Healthcare", region: "North America", hq: "United States", productForm: "Software",
    summary: "AI systems for automated research in machine learning, science and engineering.",
    audience: "Researchers and engineers working on scientific and technical problems.", products: ["Automated research systems"],
    amount: "$1.2B", date: "2026-12-02", round: "Seed", leadInvestor: "Radical Ventures and Khosla Ventures", investors: ["Lightspeed", "Kleiner Perkins", "Alphabet"],
    relationship: "Company announcement", fundingUrl: "https://www.discoveryloop.com/blog/our-seed-round/", productUrl: "https://www.discoveryloop.com/blog/announcing-discovery-loop/",
    founders: ["Jeff Dean", "Sanjay Ghemawat", "Quoc Le", "Oriol Vinyals"], founderUrl: "https://www.discoveryloop.com/blog/announcing-discovery-loop/",
    detail: "Discovery Loop is developing automated research systems. Its founding team's experience and funding support inclusion, but independently assessed research outcomes and commercial deployments remain limited in public sources.",
  },
  {
    id: "rival-security", name: "Rival Security", stageId: "seed", website: "https://rival.security/",
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "Boston, United States and Tel Aviv, Israel", productForm: "Software",
    summary: "AI agents for investigating and remediating enterprise security tasks.",
    audience: "Enterprise security operations and vulnerability management teams.", products: ["Security agent platform"],
    amount: "$10M", date: "2026-11-30", round: "Seed", leadInvestor: "CRV", investors: ["Maple Capital", "Squared Circle Ventures", "Guillermo Rauch"],
    relationship: "Company announcement", fundingUrl: "https://rival.security/blog/rival-is-coming-out-of-stealth", productUrl: "https://rival.security/blog/rival-is-coming-out-of-stealth",
    founders: ["Omer Horev", "Guy Kaplan"], founderUrl: "https://rival.security/blog/rival-is-coming-out-of-stealth",
    detail: "Rival provides configurable security agents and charges for successful runs. Customer and performance figures in its launch materials are company-reported, not independently audited.",
  },
  {
    id: "ora", name: "Ora", stageId: "series-a", website: "https://ora.ai/",
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "San Francisco, United States and Tel Aviv, Israel", productForm: "Software",
    summary: "Infrastructure that helps businesses make their websites usable by AI agents.",
    audience: "Businesses adapting websites and online services for AI agents.", products: ["Agent experience infrastructure"],
    amount: "Undisclosed (Seed and Series A combined: $75M)", total: "$75M", date: "2026-12-02", round: "Series A", leadInvestor: "Bessemer Venture Partners", investors: ["Sequoia Capital", "Index Ventures"],
    relationship: "Company announcement", fundingUrl: "https://www.newswire.com/newsroom/en/computers-technology-and-internet/ora-raises-75m-to-adapt-the-internet-for-its-most-important-new-user-th-1255940", productUrl: "https://www.newswire.com/newsroom/en/computers-technology-and-internet/ora-raises-75m-to-adapt-the-internet-for-its-most-important-new-user-th-1255940",
    founders: ["Assaf Elovic", "Liad Yosef"], founderUrl: "https://www.indexventures.com/companies/ora/", founderRelationship: "Investor portfolio",
    dateNote: "The $75M figure combines Seed and Series A; the Series A amount was not separately disclosed.",
    detail: "Ora assesses and adapts business websites for AI agents. It names partners and customers, while usage and conversion figures are company or investor reported.",
  },
  {
    id: "kernel", name: "Kernel", stageId: "series-b", website: "https://www.kernel.sh/",
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "Browser infrastructure, authentication and payments for AI agents using the web.",
    audience: "Developers and companies building agents that interact with websites.", products: ["Cloud browsers", "Agent authentication and payments"],
    amount: "$60M", total: "$82M", date: "2026-12-01", round: "Series B", leadInvestor: "Lightspeed Venture Partners", investors: ["Accel", "Y Combinator"],
    relationship: "Company announcement", fundingUrl: "https://dev.kernel.sh/blog/series-b-announcement", productUrl: "https://dev.kernel.sh/blog/series-b-announcement",
    founders: ["Catherine Jue", "Rafael Garcia"], founderUrl: "https://www.ycombinator.com/companies/kernel/jobs", founderRelationship: "Investor portfolio",
    detail: "Kernel provides cloud browsers and integrations for agents. It reports more than 4,000 companies have used its browsers; this usage figure is company-reported.",
  },
  {
    id: "new-lantern", name: "New Lantern", stageId: "series-b", website: "https://newlantern.ai/",
    category: "AI Science, Biotech & Healthcare", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "Cloud radiology workspace with imaging, worklists and AI-assisted reporting.",
    audience: "Radiologists and medical imaging practices.", products: ["Radiology viewer", "Curie AI reporting"],
    amount: "$55M", date: "2026-11-30", round: "Series B", leadInvestor: "Bessemer Venture Partners",
    relationship: "Investor announcement", fundingUrl: "https://www.bvp.com/news/partnering-with-new-lantern-to-solve-radiology-s-capacity-problem", productUrl: "https://newlantern.ai/",
    founders: ["Shiva Suri"], founderUrl: "https://www.veryfrontier.com/news/new-lantern-55m-series-b-ai-radiology-workspace", founderRelationship: "Media report", founderState: "Reported",
    detail: "New Lantern combines image viewing, worklists and AI-assisted reporting. Radiologists retain responsibility for reviewing clinical reports; adoption and revenue claims require separate verification.",
  },
];

const EVENTS = [
  ["rocket-new", "corporate", "2026-11-29", "Rocket.new announces a planned shutdown", "TechCrunch reported that Rocket told users its service would shut down on 31 December 2026 and asked them to export their code and data. The shutdown was planned, not yet completed as of this edition.", "https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/", "Reported", "Media report citing company notice"],
  ["groq", "talent", "2026-12-02", "Sachin Gupta becomes Groq CEO", "Groq published a letter from new CEO Sachin Gupta, formerly a Google Cloud infrastructure leader. Its $1B equity funding figure is a company statement, not a newly named financing round.", "https://groq.com/blog/letter-from-the-ceo-building-the-new-groq-as-the-fast-ai-cloud", "Direct", "Company announcement"],
  ["ultromics", "talent", "2026-12-02", "Ultromics appoints Shantanu Gaur CEO", "Ultromics announced Shantanu Gaur as chief executive and said co-founder Ross Upton will become chief scientific officer. The company described a focus on commercial growth for its cardiac AI platform.", "https://www.prnewswire.com/news-releases/ultromics-appoints-shantanu-gaur-as-ceo-302954393.html", "Direct", "Company press release"],
  ["nuritas", "talent", "2026-11-19", "Nuritas appoints Michael Halvorsen commercial chief", "Business & Finance reported the appointment of Michael Halvorsen as chief commercial officer. The article date is shown; the precise appointment date was not specified.", "https://businessandfinance.com/news/new-and-notable-appointments-in-association-with-one4all-rewards-springboard-communications-deloitte-cipd-and-more/", "Reported", "Media report"],
  ["lila-sciences", "partnership", "2026-12-01", "Amazon launches Discovery Labs using Lila's platform", "Amazon committed up to $100M to its Discovery Labs program, which uses Lila's AI platform and autonomous labs for nine initial research programs. The commitment is a program ceiling, not Lila financing or confirmed revenue.", "https://www.lila.ai/news/amazon-taps-lilas-autonomous-labs-for-nine-of-its-hardest-problems", "Direct", "Company announcement"],
  ["sakana-ai", "corporate", "2026-11-30", "Sakana establishes a defense subsidiary", "Sakana AI announced Sakana Defense, established on 27 November for defense and intelligence. Ren Ito is its CEO and Motoki Sato is its COO.", "https://sakana.ai/sakana-defense/", "Direct", "Company announcement"],
  ["sakana-ai", "product", "2026-12-02", "Sakana Chat arrives on iOS and Android", "Sakana AI released a free mobile app for Sakana Chat in eight initial markets. The company says additional models and paid plans are planned, not already available in the app.", "https://sakana.ai/sakana-ai-app/", "Direct", "Company announcement"],
  ["fish-audio", "product", "2026-11-30", "Fish Audio releases native Voice Agents SDKs", "Fish Audio's changelog lists version 1.0.0 native iOS and Android SDKs for live voice agent calls. Applications supply their own user interface.", "https://docs.fish.audio/developer-guide/getting-started/changelog", "Direct", "Company changelog"],
  ["fish-audio", "product", "2026-12-02", "Fish Audio introduces S3 Pro and Transcribe 2", "Fish Audio announced S3 Pro text-to-speech and the Transcribe 2 speech-to-text series. The published benchmark and latency claims are provider-reported; some older model IDs are scheduled for retirement on 31 December.", "https://docs.fish.audio/developer-guide/getting-started/changelog", "Direct", "Company changelog"],
  ["model-ml", "funding", "2026-12-02", "Microsoft's M12 makes a strategic investment", "Model ML announced an investment from M12 following its $250M Series B. The investment amount and a new named round were not disclosed, so its Series B classification is unchanged.", "https://modelml.com/articles/m12-microsoft-s-venture-fund-invests-in-model-ml-the-personal-ai-platform-for-financial-institutions", "Direct", "Company announcement"],
  ["langchain", "corporate", "2026-12-01", "LangChain postpones self-serve data policy update", "LangChain moved its updated self-serve terms to 15 December. Its FAQ says affected users may opt out of training; enterprise agreements remain separate. The company says data sent before the effective date will not be used for training under this change.", "https://kb.langchain.com/articles/1355426865-faqs-tos-privacy-policy-dpa-update-effective-december-1-2026", "Direct", "Company policy FAQ"],
  ["phaidra", "product", "2026-12-01", "Phaidra expands NVIDIA DSX platform support", "Phaidra announced support across NVIDIA MaxLPS, DSX Exchange and DSX Flex for AI-factory power, cooling and operations. The announcement does not establish a universal savings figure.", "https://www.phaidra.ai/blog/phaidra-expands-support-across-the-nvidia-dsx-ai-factory-platform-to-enable-end-to-end-ai-factory-optimization", "Direct", "Company announcement"],
];

const LABELS = { seed: "Seed", "series-a": "Series A", "series-b": "Series B", "series-c": "Series C" };

export function applyDecemberEdition(previousCompanies, newCandidates) {
  const previousById = new Map(previousCompanies.map(company => [company.id, company]));
  const companies = [...previousCompanies, ...newCandidates].map(company => structuredClone(company));
  const byId = new Map(companies.map(company => [company.id, company]));
  const addedSources = new Map();

  for (const company of companies) {
    const previous = previousById.get(company.id);
    company.previouslyTracked = Boolean(previous);
    company.historicalRanking = previous?.selected ? { date: "2026-11-29", stageId: previous.stageId, stage: previous.stage, rank: previous.editorialRank, rationale: previous.rankRationale } : null;
    if (previous) company.refresh.searchedAt = DECEMBER_EDITION_DATE;
  }

  for (const [id, type, date, title, detail, href, evidenceState, relationship] of EVENTS) {
    const company = byId.get(id);
    const source = { href, label: "Source", relationship, publicationDate: date, lastChecked: DECEMBER_EDITION_DATE, evidenceState };
    const event = { id: `${id}-${date}-${type}`, companyId: id, type, date, title, detail, source, evidenceState, status: evidenceState, lastReviewed: DECEMBER_EDITION_DATE };
    company.events.push(event);
    const lens = type === "funding" ? "capital" : type === "product" ? "technology" : type === "talent" ? "team" : "traction";
    company.companyDetails.research[lens].facts.unshift({ ...event, eventId: event.id, label: "Reviewed update" });
    company.refresh.checkedAt = DECEMBER_EDITION_DATE;
    company.refresh.addedEventCount += 1;
    const sources = addedSources.get(id) || [];
    sources.push({ ...source, claim: title });
    addedSources.set(id, sources);
  }

  const rocket = byId.get("rocket-new");
  const rocketSource = addedSources.get("rocket-new")[0];
  const rocketNote = "Rocket.new told users it plans to shut down on 31 December 2026. It is excluded from the current ranking because of the announced wind-down; the shutdown has not yet occurred.";
  rocket.status = "Service shutdown announced";
  rocket.currentIndependentStatus = { status: "Service shutdown announced", evidence: rocketNote, source: rocketSource, checkedSources: [rocketSource.href], lastReviewed: DECEMBER_EDITION_DATE };
  rocket.recordStatus = "under-review";
  rocket.exclusionReason = "shutting-down";
  rocket.refresh.change = { note: rocketNote, publicSummary: rocketNote, source: rocketSource };
  byId.get("model-ml").companyDetails.research.network.connections.investors.unshift({ title: "M12", date: "2026-12-02", evidenceState: "Direct", source: addedSources.get("model-ml")[0] });

  const rankings = Object.fromEntries(Object.keys(LABELS).map(stage => [stage, previousCompanies.filter(company => company.selected && company.stageId === stage && company.id !== "rocket-new").sort((a, b) => a.editorialRank - b.editorialRank).map(company => company.id)]));
  for (const [stage, position, id] of [["seed", 7, "discovery-loop"], ["seed", 40, "rival-security"], ["series-a", 24, "ora"], ["series-b", 19, "kernel"], ["series-b", 31, "new-lantern"]]) rankings[stage].splice(position - 1, 0, id);
  rankings["series-a"].splice(rankings["series-a"].indexOf("lila-sciences"), 1);
  rankings["series-a"].splice(7, 0, "lila-sciences");
  const displaced = new Set(Object.values(rankings).flatMap(ids => ids.splice(50)));
  const chosen = new Map(Object.entries(rankings).flatMap(([stage, ids]) => ids.map((id, index) => [id, { stage, rank: index + 1 }])));

  for (const company of companies) {
    const position = chosen.get(company.id);
    const candidate = DECEMBER_CANDIDATES.find(record => record.id === company.id);
    if (position) {
      company.selected = true;
      company.selectionStatus = "selected";
      company.recordStatus = null;
      company.stageId = position.stage;
      company.stage = LABELS[position.stage];
      company.cohort = position.stage;
      company.cohortCutoff = DECEMBER_EDITION_DATE;
      company.editorialRank = position.rank;
    } else if (displaced.has(company.id)) {
      company.selected = false;
      company.selectionStatus = "alternate";
      company.recordStatus = "not-selected";
      company.editorialRank = null;
    } else if (company.id === "rocket-new") {
      company.selected = false;
      company.selectionStatus = "excluded";
      company.editorialRank = null;
    }

    let rationale = company.rankRationale;
    if (candidate) rationale = `${candidate.detail} Selected for this edition based on the disclosed financing, team and product evidence.`;
    if (company.id === "rocket-new") rationale = rocketNote;
    if (displaced.has(company.id)) rationale = `The company remains eligible but moved to the ${LABELS[company.stageId]} alternate list after new additions. This is not a finding that it stopped operating.`;
    if (company.id === "lila-sciences") rationale += " It rises from #10 to #8 because Amazon's Discovery Labs commitment adds a concrete partnership; the program ceiling is not financing, and scientific outcomes remain to be demonstrated.";
    if (company.id === "groq") rationale += " A new CEO outlined its infrastructure strategy; planned 2027 capacity is not counted as current deployment.";
    company.rankRationale = rationale;
    company.whySelected = rationale;
    const evidence = company.rankingReview?.evidence || [
      { ...company.funding.source, claim: `${company.name} financing${company.profile.currentSource.href === company.funding.source.href ? " and product" : ""}` },
      ...(company.profile.currentSource.href === company.funding.source.href ? [] : [{ ...company.profile.currentSource, claim: `${company.name} product and use case` }]),
    ];
    const updates = addedSources.get(company.id) || [];
    company.rankingReview = { ...company.rankingReview, date: DECEMBER_EDITION_DATE, decision: company.selectionStatus, rationale, evidence: [...new Map([...evidence, ...updates].map(item => [item.href, item])).values()] };
    company.companyDetails.why = [{ label: "Editorial assessment", title: company.selected ? "Why selected" : "Selection review", detail: rationale, date: DECEMBER_EDITION_DATE, evidenceState: "Editorial" }];
    company.events.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    company.signals = company.events.filter(event => event.type !== "funding");
  }
  return companies;
}
