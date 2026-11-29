export const CURRENT_EDITION_DATE = "2026-11-29";

export const LATE_NOVEMBER_CANDIDATES = [
  {
    id: "embo", name: "Embo", stageId: "seed", website: "https://embo.com/",
    category: "Robotics, Autonomy & Defense", region: "North America", hq: "San Francisco, United States", productForm: "Software",
    summary: "World models and robot foundation models for general-purpose humanoids.",
    audience: "Robotics teams developing adaptable humanoid systems.", products: ["Robot world models"],
    amount: "$110M", date: "2026-11-23", round: "Seed", leadInvestor: "Andreessen Horowitz", investors: ["Khosla Ventures", "DST Global", "NVIDIA"],
    relationship: "Company announcement", fundingUrl: "https://embo.com/introducing-embo", productUrl: "https://embo.com/introducing-embo",
    founders: ["Danijar Hafner", "Wilson Yan"], founderUrl: "https://www.theinformation.com/briefings/exclusive-ex-google-deepmind-researchers-raising-100-million-build-world-models", founderRelationship: "Media report", founderState: "Reported",
    detail: "Embo is developing a robot foundation model based on world models and robot experience. The launch describes its research direction; it does not establish commercial deployment or independent benchmark results.",
  },
  {
    id: "lute", name: "Lute", stageId: "seed", website: "https://www.lute.one/",
    category: "Robotics, Autonomy & Defense", region: "Europe", hq: "Warsaw, Poland and San Mateo, United States", productForm: "Hardware + Software",
    summary: "Touch-aware foundation models and data collection for industrial and retail robots.",
    audience: "Retailers, logistics operators and robotics integrators.", products: ["Lute-0", "Tactile data collection"],
    amount: "Undisclosed (pre-seed and seed combined: $20M)", total: "$20M", date: "2026-11-25", round: "Seed", leadInvestor: "OTB Ventures and FORWARD.one", investors: ["Credo Ventures", "Seedcamp", "Inovo VC"],
    relationship: "Company announcement", fundingUrl: "https://www.lute.one/news/seed", productUrl: "https://www.lute.one/news/seed",
    founders: ["Paweł Budzianowski", "Krzysztof Walas"], founderUrl: "https://www.forward.one/portfolio-companies/lute", founderRelationship: "Investor portfolio",
    dateNote: "The $20M figure combines pre-seed and Seed; the Seed tranche alone was not disclosed.",
    detail: "Lute introduced its Lute-0 video-action model and says its models are in use at an automotive parts distributor. The deployment and performance claims are company-reported.",
  },
  {
    id: "alecto", name: "Alecto", stageId: "seed", website: "https://alectolegal.com/",
    category: "Vertical Applications", region: "Europe", hq: "London, United Kingdom", productForm: "Software + Services",
    summary: "AI-supported consumer legal services, initially for property transactions.",
    audience: "Consumers buying and selling property in the United Kingdom.", products: ["Conveyancing services"],
    amount: "$20M", date: "2026-11-16", round: "Seed", leadInvestor: "Insight Partners", investors: ["Firstminute Capital", "Blue Lion Global"],
    relationship: "Company announcement", fundingUrl: "https://alectolegal.com/press/alecto-raises-20m-seed-round", productUrl: "https://alectolegal.com/press/alecto-raises-20m-seed-round",
    founders: ["Will Rice"], founderUrl: "https://alectolegal.com/press/alecto-raises-20m-seed-round",
    detail: "Alecto provides consumer legal services with an initial focus on UK property conveyancing. Its revenue and transaction-volume figures are company-reported; international expansion is planned for 2027.",
  },
  {
    id: "dante-security", name: "Dante Security", stageId: "seed", website: "https://www.dantesecurity.ai/",
    category: "Data, Infrastructure & Developer Tools", region: "Asia-Pacific", hq: "Tel Aviv, Israel", productForm: "Software",
    summary: "AI-agent security and human accountability for enterprise systems.",
    audience: "Enterprise security and compliance teams supervising AI agents.", products: ["Agent discovery", "Agent accountability"],
    amount: "$10M", date: "2026-11-24", round: "Seed", leadInvestor: "NFX", investors: ["Alpha Drive", "Inovia"],
    relationship: "Media report", fundingState: "Reported", fundingUrl: "https://www.calcalistech.com/ctechnews/article/h18nob7kml", productUrl: "https://www.dantesecurity.ai/",
    founders: ["Moshe Lipsker", "Gabi Beyo", "Shai Feinberg"], founderUrl: "https://www.calcalistech.com/ctechnews/article/h18nob7kml", founderRelationship: "Media report", founderState: "Reported",
    detail: "Dante describes software that discovers AI agents, traces their actions and assigns human owners. The $10M Seed and founders were reported by CTech; deployment scale is not independently verified.",
  },
  {
    id: "zipher", name: "Zipher", stageId: "series-a", website: "https://zipher.ai/",
    category: "Data, Infrastructure & Developer Tools", region: "North America", hq: "New York, United States and Tel Aviv, Israel", productForm: "Software",
    summary: "AI agents that manage and optimize enterprise data workloads.",
    audience: "Enterprise data-platform and infrastructure teams.", products: ["Autonomous data workload platform"],
    amount: "$45M", total: "$53M", date: "2026-11-24", round: "Series A", leadInvestor: "Maor Investments and Glilot Capital", investors: ["TLV Partners"],
    relationship: "Media report", fundingState: "Reported", fundingUrl: "https://www.calcalistech.com/ctechnews/article/bkreuwq1xg", productUrl: "https://zipher.ai/zipher-is-out-of-stealth-data-infrastructure-for-agents-by-agents/",
    founders: ["Dan Coster", "Yoav Gill Ben Ephraim"], founderUrl: "https://zipher.ai/about/",
    dateNote: "CTech reports a $45M Series A after an $8M Seed. The company's $53M figure combines both rounds.",
    detail: "Zipher describes agents that select infrastructure and schedule data-processing jobs. The company names Hertz and reports performance improvements; those results are not independently audited here.",
  },
];

const EVENTS = [
  ["corridor", "corporate", "2026-10-28", "Corridor joins Cognition", "Corridor's founders announced the company is joining Cognition to work on Devin Security. Axios subsequently reported the acquisition as completed; its terms were not disclosed.", "https://cognition.com/blog/corridor-joining-cognition", "Direct", "Founders' announcement"],
  ["fiddler-ai", "corporate", "2026-11-23", "CrowdStrike discloses proposed Fiddler purchase price", "CrowdStrike's filing gives $400M as the base consideration and expects closing in its fiscal fourth quarter of 2027. The transaction had not yet closed in the filing.", "https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/R18.htm", "Direct", "Acquirer SEC filing"],
  ["sakana-ai", "product", "2026-11-25", "Sakana AI introduces Namazu Small", "Sakana AI announced a 30-billion-parameter model built on NVIDIA Nemotron 3 Nano. Details of on-premises availability were planned for December.", "https://sakana.ai/namazu-small/", "Direct", "Company announcement"],
  ["sakana-ai", "product", "2026-11-26", "Sakana Marlin adds research modes", "Sakana AI announced Twilight 2.0 and Midnight 2.0 research modes and redesigned PowerPoint export.", "https://sakana.ai/marlin-update-2/", "Direct", "Company announcement"],
  ["fish-audio", "product", "2026-11-25", "Fish Audio adds Drama 3 audio infill to its API", "The company's community update says the API can regenerate edited portions of existing recordings while preserving the voice.", "https://www.reddit.com/r/FishAudio_Official/comments/1y5h5nd/fish_audio_update_nov_19_nov_25/", "Direct", "Company community update"],
  ["thinking-machines-lab", "talent", "2026-11-22", "Andy Arditi joins Thinking Machines", "Arditi wrote that he joined Thinking Machines to work on AI safety and alignment; the article is his personal account.", "https://www.andyrdt.com/posts/joining-thinking-machines", "Direct", "Researcher's announcement"],
  ["paxton-ai", "partnership", "2026-11-25", "Paxton joins Harvey's connector library", "Paxton says Harvey customers can search Paxton legal research from their Harvey workspace through a read-only connector.", "https://www.paxton.ai/post/paxton-harvey-connector-library", "Direct", "Company announcement"],
  ["browserbase", "product", "2026-11-24", "Browserbase demonstrates a shopping agent", "Browserbase described a shopping-agent demonstration built with Stripe, Linq, Vercel and Parallel. The announcement is not an independently verified production reliability result.", "https://www.browserbase.com/blog/how-our-black-friday-agent-shops-for-you", "Direct", "Company announcement"],
  ["deepgram", "product", "2026-11-20", "Deepgram adds per-request agent payments on AWS", "Deepgram lists selected speech APIs on AWS Marketplace with x402 and Amazon Bedrock AgentCore payments.", "https://developers.deepgram.com/changelog/2026/11/20", "Direct", "Company documentation"],
  ["together-ai", "partnership", "2026-11-10", "Together AI signs an infrastructure agreement with Rackspace", "Rackspace announced a multiyear agreement to provide dedicated infrastructure for Together AI inference. Deployment and any additional capacity remain subject to the agreement's stated conditions.", "https://ir.rackspace.com/news-releases/news-release-details/rackspace-and-together-ai-announce-strategic-agreement-support", "Direct", "Partner announcement"],
  ["together-ai", "corporate", "2026-11-21", "Together AI discloses a prompt-sample security incident", "Together AI said an unauthorized party downloaded stored customer prompt samples after a repository credential was exposed. The company said it was still assessing affected data and customers.", "https://www.together.ai/blog/security-event-prompt-leakage-for-requests-in-june-and-july-of-2026", "Direct", "Company security notice"],
  ["black-forest-labs", "technical", "2026-11-26", "FLUX 3 Action appears on robot benchmark", "Poke & Wiggle's 26 November leaderboard placed FLUX 3 Action first among the listed robot models, with about 30% aggregate task success. This is one benchmark, not general deployment performance.", "https://pokeandwiggle.com/leaderboard", "Direct", "Independent benchmark"],
  ["axelera-ai", "funding", "2026-11-24", "Bloomberg reports Axelera funding discussions", "Bloomberg reported discussions to raise an additional $400M. A completed round, its named stage and final terms were not established; the recorded financing stage remains unchanged.", "https://www.bloomberg.com/news/articles/2026-11-24/ai-chipmaker-axelera-in-talks-to-raise-additional-400-million", "Reported", "Media report"],
];

const LABELS = { seed: "Seed", "series-a": "Series A", "series-b": "Series B", "series-c": "Series C" };

function addEvent(company, [id, type, date, title, detail, href, evidenceState, relationship]) {
  const source = { href, label: "Source", relationship, publicationDate: date, lastChecked: CURRENT_EDITION_DATE, evidenceState };
  const event = { id: `${id}-${date}-${type}`, companyId: id, type, date, title, detail, source, evidenceState, status: evidenceState, lastReviewed: CURRENT_EDITION_DATE };
  company.events.push(event);
  const lens = type === "funding" ? "capital" : ["product", "technical"].includes(type) ? "technology" : type === "talent" ? "team" : "traction";
  company.companyDetails.research[lens].facts.unshift({ ...event, eventId: event.id, label: "Reviewed update" });
  company.refresh.checkedAt = CURRENT_EDITION_DATE;
  company.refresh.addedEventCount += 1;
  return source;
}

export function applyLateNovemberEdition(previousCompanies, newCandidates) {
  const previousById = new Map(previousCompanies.map(company => [company.id, company]));
  const companies = [...previousCompanies, ...newCandidates].map(company => structuredClone(company));
  const byId = new Map(companies.map(company => [company.id, company]));
  for (const company of companies) {
    const previous = previousById.get(company.id);
    company.previouslyTracked = Boolean(previous);
    company.historicalRanking = previous?.selected ? { date: "2026-11-23", stageId: previous.stageId, stage: previous.stage, rank: previous.editorialRank, rationale: previous.rankRationale } : null;
    if (previous) company.refresh.searchedAt = CURRENT_EDITION_DATE;
  }

  const addedSources = new Map();
  for (const event of EVENTS) {
    const company = byId.get(event[0]);
    const source = addEvent(company, event);
    const entries = addedSources.get(company.id) || [];
    entries.push({ ...source, claim: event[3] });
    addedSources.set(company.id, entries);
  }

  const fishSource = { href: "https://docs.fish.audio/api-reference/introduction", label: "Fish Audio API documentation", relationship: "Company documentation", publicationDate: null, lastChecked: CURRENT_EDITION_DATE, evidenceState: "Direct" };
  byId.get("fish-audio").companyDetails.research.technology.facts.unshift({ label: "API documentation", title: "Drama 3 audio infill", detail: "The API documentation describes an endpoint for regenerating part of a recording with Drama 3.", date: null, evidenceState: "Direct", source: fishSource, lastReviewed: CURRENT_EDITION_DATE });
  addedSources.get("fish-audio").push({ ...fishSource, claim: "Drama 3 audio infill API documentation" });

  const corridor = byId.get("corridor");
  const corridorSource = addedSources.get("corridor")[0];
  corridor.status = "Acquired by Cognition";
  corridor.currentIndependentStatus = { status: "Acquired by Cognition", evidence: "The founders announced joining Cognition; Axios reported the completed acquisition.", source: corridorSource, checkedSources: [corridorSource.href, "https://www.axios.com/newsletters/axios-pro-rata-bf07a8d0-6507-4e3a-9c54-c60287fbd335"], lastReviewed: CURRENT_EDITION_DATE };
  corridor.recordStatus = "archived";
  corridor.exclusionReason = "acquired";
  corridor.refresh.change = { note: corridor.currentIndependentStatus.evidence, publicSummary: corridor.currentIndependentStatus.evidence, source: corridorSource };

  const fiddler = byId.get("fiddler-ai");
  const fiddlerSource = addedSources.get("fiddler-ai")[0];
  fiddler.currentIndependentStatus = { status: "Acquisition agreement pending", evidence: "CrowdStrike disclosed $400M base consideration and expected closing in its fiscal fourth quarter of 2027; the filing does not say the deal has closed.", source: fiddlerSource, checkedSources: [fiddlerSource.href], lastReviewed: CURRENT_EDITION_DATE };

  const toma = byId.get("toma");
  const tomaSource = { href: "https://www.toma.com/", label: "Toma website", relationship: "Company website", publicationDate: null, lastChecked: CURRENT_EDITION_DATE, evidenceState: "Direct" };
  const tomaNote = "The current homepage describes AI coworkers for automotive enterprises. An earlier reviewed snapshot described an applied research collective; the date and reason for the change, and the status of the automotive service, are not confirmed.";
  toma.summary = "AI software for automotive enterprises; the current service scope needs confirmation.";
  toma.profile.whatItDoes = toma.summary;
  toma.profile.shortDescription = toma.summary;
  toma.companyDetails.productSummary = toma.summary;
  const previousTomaFact = toma.companyDetails.research.business.facts[0];
  previousTomaFact.label = "10 October website snapshot";
  previousTomaFact.detail = "The 10 October website snapshot described an applied research collective and linked to a legacy automotive login.";
  const previousTomaEvidence = toma.rankingReview.evidence.find(item => item.href === "https://toma.com/");
  if (previousTomaEvidence) previousTomaEvidence.claim = previousTomaFact.detail;
  toma.companyDetails.research.business.facts.unshift({ label: "Current website", title: "Automotive AI coworkers", detail: tomaNote, date: null, evidenceState: "Direct", source: tomaSource, lastReviewed: CURRENT_EDITION_DATE });
  toma.companyDetails.research.business.conclusion = tomaNote;
  toma.refresh.checkedAt = CURRENT_EDITION_DATE;
  toma.refresh.profileChange = { note: tomaNote, source: tomaSource };

  const rankings = Object.fromEntries(Object.keys(LABELS).map(stage => [stage, previousCompanies.filter(company => company.selected && company.stageId === stage && company.id !== "corridor").sort((a, b) => a.editorialRank - b.editorialRank).map(company => company.id)]));
  for (const [stage, position, id] of [["seed", 17, "embo"], ["seed", 29, "lute"], ["seed", 38, "alecto"], ["seed", 41, "dante-security"], ["series-a", 35, "zipher"]]) rankings[stage].splice(position - 1, 0, id);
  rankings["series-c"].splice(rankings["series-c"].indexOf("together-ai"), 1);
  rankings["series-c"].splice(3, 0, "together-ai");
  const displaced = new Set(Object.values(rankings).flatMap(ids => ids.splice(50)));
  const chosen = new Map(Object.entries(rankings).flatMap(([stage, ids]) => ids.map((id, index) => [id, { stage, rank: index + 1 }])));

  for (const company of companies) {
    const position = chosen.get(company.id);
    const candidate = LATE_NOVEMBER_CANDIDATES.find(record => record.id === company.id);
    if (position) {
      company.selected = true;
      company.selectionStatus = "selected";
      company.recordStatus = null;
      company.stageId = position.stage;
      company.stage = LABELS[position.stage];
      company.cohort = position.stage;
      company.cohortCutoff = CURRENT_EDITION_DATE;
      company.editorialRank = position.rank;
    } else if (displaced.has(company.id)) {
      company.selected = false;
      company.selectionStatus = "alternate";
      company.recordStatus = "not-selected";
      company.editorialRank = null;
    } else if (company.id === "corridor") {
      company.selected = false;
      company.selectionStatus = "excluded";
      company.editorialRank = null;
    }

    let rationale = company.rankRationale;
    if (candidate) rationale = `${candidate.detail} Selected for the current index using its reported financing and product evidence.`;
    if (company.id === "corridor") rationale = "Corridor joined Cognition and is no longer ranked as an independent company. The original Series A record and earlier ranking remain in the archive.";
    if (displaced.has(company.id)) rationale = `The company remains eligible, but moved to the ${LABELS[company.stageId]} alternate list after this edition's additions. This is not a finding that it stopped operating.`;
    if (company.id === "fiddler-ai") rationale = `${rationale} CrowdStrike's acquisition agreement remains pending; the company is retained until a completed transaction is confirmed.`;
    if (company.id === "toma") rationale = `${tomaNote} Its Series A classification is retained while the scope is reviewed.`;
    if (company.id === "together-ai") rationale = "Together AI retains a leading position for its model and inference infrastructure, but moves from #2 to #4 after its disclosure of unauthorized access to customer prompt samples. The number of affected customers and final scope were still under review.";
    company.rankRationale = rationale;
    company.whySelected = rationale;
    const evidence = company.rankingReview?.evidence || [
      { ...company.funding.source, claim: `${company.name} financing${company.profile.currentSource.href === company.funding.source.href ? " and product" : ""}` },
      ...(company.profile.currentSource.href === company.funding.source.href ? [] : [{ ...company.profile.currentSource, claim: `${company.name} product and use case` }]),
    ];
    const updates = addedSources.get(company.id) || [];
    if (company.id === "toma") updates.push({ ...tomaSource, claim: "Current website and conflicting earlier profile" });
    company.rankingReview = { ...company.rankingReview, date: CURRENT_EDITION_DATE, decision: company.selectionStatus, rationale, evidence: [...new Map([...evidence, ...updates].map(item => [item.href, item])).values()] };
    company.companyDetails.why = [{ label: "Editorial assessment", title: company.selected ? "Why selected" : "Selection review", detail: rationale, date: CURRENT_EDITION_DATE, evidenceState: "Editorial" }];
    company.events.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    company.signals = company.events.filter(event => event.type !== "funding");
  }
  return companies;
}
