import assert from "node:assert/strict";
import { AS_OF, COMPANIES, COMPANY_BY_ID, OCTOBER_COMPANIES, SNAPSHOT_COMPANIES, STAGE_ORDER, disclosedMillions } from "../data.js";
import { rankedCompanies, rankFor } from "../shared.js";
import { companySources } from "../evidence.js";
import { state, parseUrl } from "../state.js";
import { renderRanking } from "../pages/ranking.js";
import { renderArchive } from "../pages/archive.js";
import { renderCompany, renderRankAuditDrawer, renderSignals } from "../pages/company-signals-search.js";

assert.equal(AS_OF, "2026-11-23");
assert.equal(COMPANIES.length, 227, "Retain the October candidates and add fourteen reviewed companies");
assert.equal(COMPANIES.filter(company => company.selected).length, 200);
assert.equal(COMPANIES.filter(company => company.selectionStatus === "alternate").length, 14);
assert.equal(COMPANIES.filter(company => company.selectionStatus === "excluded").length, 13);
assert.equal(new Set(COMPANIES.map(company => company.id)).size, COMPANIES.length);
assert.equal(new Set(COMPANIES.map(company => company.domain)).size, COMPANIES.length, "Do not publish the same company twice under different IDs");
for (const stage of STAGE_ORDER.filter(stage => stage.open)) {
  const rows = rankedCompanies(stage.id);
  assert.equal(rows.length, 50);
  assert.deepEqual(rows.map(company => rankFor(company)), Array.from({ length: 50 }, (_, index) => index + 1));
  assert.equal(stage.eligibleCount, 50 + stage.alternateCount);
  state.stage = stage.id;
  state.query = "";
  state.category = "all";
  state.visibleCount = 50;
  const html = renderRanking();
  assert.match(html, /10 Oct 2026/);
  assert.equal((html.match(/class="ranking-row"/g) || []).length, 50);
}
for (const company of COMPANIES) {
  assert.equal(company.rankingReview.date, AS_OF);
  assert.ok(company.rankingReview.rationale.length > 50, `${company.id}: missing decision rationale`);
  assert.ok(company.rankingReview.evidence.length >= 1);
  const sources = new Set(companySources(company).map(source => source.href));
  for (const evidence of company.rankingReview.evidence) {
    assert.ok(sources.has(new URL(evidence.href).href), `${company.id}: ranking evidence is absent from source library`);
    assert.ok(!evidence.publicationDate || evidence.publicationDate <= AS_OF, `${company.id}: future evidence`);
  }
  const ids = company.events.map(event => event.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(company.events.every(event => event.date && event.date <= AS_OF));
  const old = SNAPSHOT_COMPANIES.find(record => record.id === company.id);
  const previous = OCTOBER_COMPANIES.find(record => record.id === company.id && record.selected);
  if (old) {
    assert.deepEqual(company.sourceRecord, old.sourceRecord, `${company.id}: archive source changed`);
  }
  if (previous) {
    assert.equal(company.historicalRanking.rank, previous.editorialRank);
    assert.equal(company.historicalRanking.stageId, previous.stageId);
    assert.equal(company.historicalRanking.date, "2026-10-10");
  } else {
    assert.equal(company.historicalRanking, null, "Do not invent a prior rank for a new or previously unselected company");
  }
  if (!old) {
    assert.ok(company.products.length && company.audience);
  }
  if (!company.selected) assert.equal(rankFor(company), null);
}
// Independent behavioral expectations from dated financing and lifecycle sources.
for (const [id, stage, rank] of [["wafer", "series-a", 23], ["typesafe-ai", "series-a", 22], ["physicsx", "series-c", 7], ["positron", "series-c", 16], ["celero-communications", "series-c", 34], ["boltz", "series-a", 11], ["town", "series-b", 17], ["langchain", "series-c", 9], ["coderabbit", "series-c", 10], ["se3", "series-a", 27], ["fractile", "series-c", 24]]) {
  assert.equal(COMPANY_BY_ID[id].stageId, stage);
  assert.equal(rankFor(COMPANY_BY_ID[id]), rank);
}
for (const id of ["xtend", "arize-ai", "hailo", "blaxel", "mistral-ai", "clay", "tensorzero", "terray-therapeutics", "typedef", "techwolf", "furiosa-ai", "vellum", "pathai"]) assert.equal(rankFor(COMPANY_BY_ID[id]), null);
assert.equal(COMPANY_BY_ID.xtend.exclusionReason, "public");
assert.equal(COMPANY_BY_ID["terray-therapeutics"].recordStatus, "stage-conflict");
assert.equal(COMPANY_BY_ID["resolve-ai"].funding.amount, "$40M extension; $125M initial");
assert.equal(COMPANY_BY_ID["resolve-ai"].funding.date, "2026-04-16");
assert.ok(COMPANY_BY_ID["resolve-ai"].events.some(event => event.type === "funding" && event.date === "2026-02-04"), "Retain the initial Series A alongside the extension");
assert.equal(COMPANY_BY_ID["gradient-labs"].funding.amount, "$13M extension; $26M total");
assert.equal(COMPANY_BY_ID["gradient-labs"].events.filter(event => event.type === "funding" && event.date === "2026-06-01").length, 1, "The Series A extension and its total are not separate rounds");
assert.equal(COMPANY_BY_ID["slingshot-ai"].funding.amount, "$53M extension");
assert.equal(COMPANY_BY_ID.paid.funding.source.publicationDate, "2025-09-30");
assert.equal(COMPANY_BY_ID.paid.events.filter(event => event.type === "funding" && event.date === "2025-09-28").length, 1, "Rounded reports must not create a second Seed round");
assert.deepEqual(COMPANY_BY_ID.paid.founders.names, ["Manny Medina", "Manoj Ganapthy", "Raj Dosanjh", "Arnon Shimoni"]);
assert.match(COMPANY_BY_ID.paid.companyDetails.research.team.facts[0].title, /Arnon Shimoni/, "The team details must show the corrected founder list");
assert.equal(COMPANY_BY_ID.vellum.recordStatus, "under-review");
assert.equal(COMPANY_BY_ID.pathai.recordStatus, "under-review", "Roche's unified offering does not itself establish the acquisition closing date");
assert.ok(COMPANY_BY_ID.vellum.events.some(event => event.date === "2026-11-07" && event.source.publicationDate === null), "An undated shutdown notice must not gain a fabricated publication date");
assert.equal(COMPANY_BY_ID.rebellions.currentStage, "Series C", "Pre-IPO funding without a named Series D must not advance the stage");
assert.ok(COMPANY_BY_ID.rebellions.events.some(event => event.type === "funding" && event.date === "2026-03-30" && event.detail.includes("$400M")));
assert.doesNotMatch(COMPANY_BY_ID.town.funding.note, /latest named round is the explicit Series A/i);
assert.equal(COMPANY_BY_ID.boltz.funding.source.lastChecked, "2026-11-20", "A later edition must not change an earlier source-check date");
assert.deepEqual(COMPANY_BY_ID.boltz.founders.names, ["Gabriele Corso", "Jeremy Wohlwend", "Saro Passaro"], "Research contributors must not be presented as co-founders");
assert.doesNotMatch(COMPANY_BY_ID.boltz.companyDetails.research.team.facts[0].title, /Hannes Stark/);
assert.ok(COMPANY_BY_ID["thinking-machines-lab"].events.some(event => event.date === "2026-11-20" && event.lastReviewed === "2026-11-23" && event.title.includes("Inkling 2 Mini")));
assert.equal(COMPANY_BY_ID.inception.selected, true, "Reported negotiations must not be treated as a completed acquisition");
assert.ok(COMPANY_BY_ID.inception.events.some(event => event.source.relationship === "Media report" && event.title.includes("acquisition talks")));
assert.equal(disclosedMillions("€55.5M"), null, "Euro funding cannot be presented as dollars without conversion");
assert.equal(disclosedMillions("Up to $105M"), null, "A funding ceiling cannot be counted as a closed amount");
assert.equal(disclosedMillions("¥32B (about $200M)"), 200, "A disclosed dollar equivalent remains comparable");
assert.equal(COMPANY_BY_ID.n8n.funding.amount, "$180M");
assert.equal(COMPANY_BY_ID["nexos-ai"].funding.amount, "$30M");
assert.equal(COMPANY_BY_ID["browser-use"].funding.date, "2025-03-22");
assert.equal(COMPANY_BY_ID["general-intuition"].currentStage, "Series A", "Unnamed capital must not advance the stage");
assert.equal(COMPANY_BY_ID.nscale.currentStage, "Series C", "A proposed IPO must not be treated as completed");
for (const [id, stage] of [["different", "seed"], ["ravical", "seed"], ["metano", "seed"], ["dulo", "seed"], ["finpilot", "series-a"], ["se3", "series-a"], ["genesis-ai", "series-a"], ["mirendil", "series-a"], ["hadrian", "series-b"], ["casap", "series-b"], ["model-ml", "series-b"], ["lancedb", "series-b"], ["linq", "series-b"], ["fractile", "series-c"]]) {
  assert.equal(COMPANY_BY_ID[id].stageId, stage);
  assert.ok(COMPANY_BY_ID[id].selected && COMPANY_BY_ID[id].funding.source.href, `${id}: new candidate needs a rank and financing source`);
}
assert.equal(COMPANY_BY_ID["fiddler-ai"].selected, true, "A signed acquisition agreement alone must not be treated as a completed acquisition");
assert.equal(COMPANY_BY_ID["furiosa-ai"].currentStage, "Series D");
assert.equal(COMPANY_BY_ID.techwolf.exclusionReason, "acquired");
assert.ok(COMPANY_BY_ID.proximie.events.some(event => event.type === "talent" && event.date === "2026-11-16"));

state.companyId = "resolve-ai";
state.lens = "capital";
const corrected = renderCompany();
assert.match(corrected, /\$40M extension/);
assert.match(corrected, /\$125M/);
state.companyId = "different";
assert.match(renderCompany(), /First appearance/);
assert.match(renderRankAuditDrawer({ type: "rank", companyId: "different" }), /Supporting evidence/);
assert.doesNotMatch(renderCompany(), /rank null|rank undefined/i);
state.companyId = "xtend";
assert.match(renderCompany(), /NYSE/);
state.companyId = "boltz";
assert.match(renderCompany(), /view=archive&amp;stage=seed&amp;edition=2026-10-10#archive-boltz|view=archive&stage=seed&edition=2026-10-10#archive-boltz/);
state.companyId = "cellbyte";
assert.match(renderCompany(), /Not ranked in the previous edition/);
state.stage = "seed";
const archive = renderArchive();
assert.match(archive, /22 Aug 2026/);
assert.equal((archive.match(/class="archive-entry"/g) || []).length, 50);
assert.match(archive, /id="archive-wafer"/);
assert.match(archive, /id="archive-unconventional-ai"/);
assert.doesNotMatch(archive, /id="archive-gradium"/);
state.archiveEdition = "2026-10-10";
const octoberArchive = renderArchive();
assert.match(octoberArchive, /10 Oct 2026/);
assert.match(octoberArchive, /id="archive-gradium"/);
assert.doesNotMatch(octoberArchive, /id="archive-different"/);
assert.equal((octoberArchive.match(/class="archive-entry"/g) || []).length, 50);

const originalWindow = globalThis.window;
try {
  const oldSignal = SNAPSHOT_COMPANIES.find(company => company.id === "wafer").events[0].id;
  globalThis.window = { location: { href: `http://top-seed.test/?view=signals&stage=seed&signal=${oldSignal}` } };
  parseUrl();
  assert.equal(state.stage, "series-a", "Existing signal links follow the company into its new cohort");
  assert.match(renderSignals(), new RegExp(`id="signal-${oldSignal}"`));
  globalThis.window.location.href = "http://top-seed.test/editions/2026-08-22/";
  parseUrl();
  assert.equal(state.view, "archive");
  globalThis.window.location.href = "http://top-seed.test/editions/2026-10-10/?view=archive&edition=2026-08-22";
  parseUrl();
  assert.equal(state.archiveEdition, "2026-08-22", "An explicit archive selection overrides the starting path");
} finally {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
}
console.log("Ranking edition passed: 4 × 50, 227 decisions, migrations, exclusions, both historical editions and old signal links.");
