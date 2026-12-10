/** Shopify Leads Hub — Programmatic B2B SEO Directory + Free 250-Store & 25-AI-Audit Samples */

import { AUDIT_TOP15 } from "./audit_preview.js";
import { DATA } from "./data.js";
import { SAMPLE_250_CSV, AUDIT_25_CSV } from "./samples.js";

const BASE = "https://shopify-leads-hub.weiyi-ai.workers.dev";
const INDEXNOW_KEY = "a7f3c9d14e8b205691a4d7c3f8b2e109";
const SHOPSCOPE_CWS = "https://chromewebstore.google.com/detail/gnijcehmocgnpeeffhmojhikgeedenkf";
const SHOPSCOPE_PRO = "https://weiyii.gumroad.com/l/shopscope-pro";
const SHOPSCOPE_DOCS = "https://shopscope-docs.weiyi-ai.workers.dev/";
const APIFY_LEADS = "https://apify.com/weiyi-ai/shopify-store-leads";
const APIFY_ANALYZER = "https://apify.com/weiyi-ai/shopify-store-analyzer";
const RADAR_URL = "https://ai-dev-radar.weiyi-ai.workers.dev/";

const GUMROAD_FREE_URL = "https://weiyii.gumroad.com/l/ppzzjp";
const GUMROAD_FULL_URL = "https://weiyii.gumroad.com/l/mocyzt";
const GUMROAD_AUDIT_URL = "https://weiyii.gumroad.com/l/rsuodz";
const APIFY_FPR = "";
const ADSENSE_ID = "ca-pub-3691890990104135";

function withFpr(url) {
  if (!APIFY_FPR || !url.includes("apify.com")) return url;
  return url + (url.includes("?") ? "&" : "?") + "fpr=" + encodeURIComponent(APIFY_FPR);
}

function esc(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugify(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
}

function renderRows(stores) {
  const nTotal = DATA.summary.totalStores.toLocaleString();
  if (!stores.length) {
    return `<tr><td colspan="6" class="muted">Full filtered rows are available in the complete ${nTotal}-store CSV export or on Apify.</td></tr>`;
  }
  return stores.slice(0, 40).map((s) => {
    const apps = (s.ap || []).slice(0, 4).map((a) => `<span class="pill">${esc(a)}</span>`).join(" ");
    const price = s.pm != null ? `${esc(s.cu || "")} ${esc(s.pm)}` : "—";
    return `<tr>
      <td><strong>${esc(s.d)}</strong><div class="small muted">${esc(s.n)}</div></td>
      <td>${esc(s.c || "—")}</td>
      <td>${esc(s.th || "—")}</td>
      <td>${price}</td>
      <td>${apps}</td>
      <td><code>${esc(s.em || "—")}</code></td>
    </tr>`;
  }).join("");
}

function page(title, desc, path, body, extraScript = "", headExtra = "") {
  const nTotal = DATA.summary.totalStores.toLocaleString();
  const adsTag = ADSENSE_ID
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ADSENSE_ID)}" crossorigin="anonymous"></script>`
    : "";
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${esc(path)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${adsTag}${headExtra}
<style>
:root{--bg:#0b1020;--card:#121a2f;--elev:#18223d;--border:#263253;--text:#e8eefc;--muted:#98a6c7;--accent:#10b981;--indigo:#6366f1;--cyan:#22d3ee}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.55}
a{color:var(--cyan);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.top{border-bottom:1px solid var(--border);background:rgba(11,16,32,.92);position:sticky;top:0;z-index:20}
.top-in{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;flex-wrap:wrap;padding:8px 0}
.brand{font-weight:800;color:var(--text);font-size:1.05rem}.nav{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:.9rem}
.nav a{color:var(--muted)}.nav a:hover{color:var(--text)}
main{padding:26px 0 56px}
.hero{background:linear-gradient(135deg,#121a2f,#0f172a);border:1px solid var(--border);border-radius:14px;padding:26px;margin-bottom:22px}
.hero h1{margin:0 0 10px;font-size:clamp(1.45rem,3vw,2.1rem);line-height:1.2}
.hero p{margin:0 0 16px;color:var(--muted);max-width:820px}
.btn{display:inline-block;padding:9px 15px;border-radius:8px;background:var(--elev);border:1px solid var(--border);color:var(--text);font-weight:700;font-size:.88rem;margin:4px 8px 4px 0}
.btn-p{background:var(--accent);border-color:var(--accent);color:#04130d}
.btn-i{background:var(--indigo);border-color:var(--indigo);color:#fff}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;margin-bottom:22px}
.kpi{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 16px}
.kpi-l{font-size:.76rem;text-transform:uppercase;color:var(--muted)}.kpi-v{font-size:1.65rem;font-weight:800;margin-top:4px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:24px}
.card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:18px}
.tbl{overflow-x:auto;border:1px solid var(--border);border-radius:12px;background:var(--card);margin-bottom:24px}
table{width:100%;border-collapse:collapse;font-size:.88rem}th,td{padding:10px 12px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
th{background:var(--elev);color:var(--muted);font-size:.76rem;text-transform:uppercase}
.pill{display:inline-block;padding:2px 8px;border-radius:999px;background:var(--elev);border:1px solid var(--border);font-size:.74rem;margin:2px 2px 0 0}
.muted{color:var(--muted)}.small{font-size:.8rem}
input,select{background:#0e1528;color:var(--text);border:1px solid var(--border);border-radius:8px;padding:8px 11px;font-size:.88rem}
.cta{background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(99,102,241,.14));border:1px solid rgba(16,185,129,.4);border-radius:14px;padding:20px;margin:22px 0;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
footer{border-top:1px solid var(--border);padding:22px 0 36px;color:var(--muted);font-size:.84rem}
</style></head><body>
<header class="top"><div class="wrap top-in">
  <a class="brand" href="/">Shopify Leads Hub · ${nTotal} Stores</a>
  <nav class="nav">
    <a href="/">Directory</a>
    <a href="/ai-audit-pack/">AI Audit Pack ($39)</a>
    <a href="/ai-audit-sample.csv">Free 25 AI Audits</a>
    <a href="/sample.csv">Free 250 CSV</a>
    <a href="/store-leads-alternative/">Store Leads Alternative</a>
    <a href="/koala-inspector-alternative/">Koala Alternative</a>
    <a href="${esc(SHOPSCOPE_DOCS)}" target="_blank" rel="noopener">ShopScope ($15 Pro)</a>
  </nav>
</div></header>
<main class="wrap">${body}</main>
<footer><div class="wrap">
  <strong>Shopify Leads Hub</strong> · Verified December ${esc(DATA.summary.builtAt || "2026")} Shopify storefront dataset (${esc(nTotal)} clean stores, ${esc(DATA.summary.withEmail.toLocaleString())} deliverable emails).
  · <a href="/sitemap.xml">Sitemap</a> · <a href="/llms.txt">llms.txt</a> · <a href="${esc(withFpr(APIFY_LEADS))}" target="_blank" rel="noopener">Apify Actor</a> · <a href="${esc(RADAR_URL)}" target="_blank" rel="noopener">AI Dev Radar</a>
</div></footer>
${extraScript}
</body></html>`;
}

function ctaBlock(headline = `Download All ${DATA.summary.totalStores.toLocaleString()} Stores ($19) or Test the Free 250-Store + 25-AI-Audit Kit`) {
  const s = DATA.summary;
  const nTotal = s.totalStores.toLocaleString();
  return `<section class="cta">
    <div><h3 style="margin:0 0 6px;">${esc(headline)}</h3>
    <p class="muted" style="margin:0;">Includes ${s.withEmail.toLocaleString()} clean deliverable emails (zero no-reply/junk), 120+ apps &amp; pixels, themes, SKU pricing &amp; social handles — vs. $250/mo on Store Leads.</p></div>
    <div>
      <a class="btn btn-p" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Buy All ${nTotal} Stores — $19 (was $49) →</a>
      <a class="btn btn-i" href="${esc(GUMROAD_FREE_URL)}" target="_blank" rel="noopener">Free 250 Stores + 25 AI Audits ($0+)</a>
      <a class="btn" href="/sample.csv">Instant 250-Store CSV ↓</a>
    </div>
  </section>`;
}

function packBreakdownHtml() {
  const s = DATA.summary;
  const nTotal = s.totalStores.toLocaleString();
  return `<section style="margin:24px 0;">
    <h2>What's Inside the $19 Launch Master Pack (${nTotal} Stores · 7 Excel-Ready UTF-8-BOM CSVs + CLI)</h2>
    <p class="muted" style="margin:0 0 12px;">Deduplicated across every domain and stripped of all no-reply/junk addresses. Launch pricing: <strong>$19 one-time</strong> (regular $49, vs. $250/mo on Store Leads).</p>
    <div class="tbl"><table><thead><tr><th>Included File</th><th>Rows</th><th>Best Use Case</th></tr></thead><tbody>
      <tr><td><code>01_all_shopify_stores.csv</code></td><td>${nTotal}</td><td>Complete deduplicated Dec 2026 Shopify store directory (23 columns, Excel UTF-8-BOM)</td></tr>
      <tr><td><code>02_verified_emails_stores.csv</code></td><td>${s.withEmail.toLocaleString()}</td><td>Clean, deliverable public storefront contact emails (no-reply/asset addresses purged)</td></tr>
      <tr><td><code>03_tier1_us_uk_ca_au_stores.csv</code></td><td>${(s.tier1Count || 11458).toLocaleString()}</td><td>English-speaking Tier-1 markets (US, UK, CA, AU) for high-ticket e-commerce agencies &amp; SaaS</td></tr>
      <tr><td><code>04_klaviyo_and_paid_ads_dtc.csv</code></td><td>${(s.klaviyoAdsCount || 7181).toLocaleString()}</td><td>Active DTC spenders already running Meta/TikTok/Google ads + Klaviyo</td></tr>
      <tr><td><code>05_missing_klaviyo_outbound_targets.csv</code></td><td><strong>${(s.missingKlaviyo || 3842).toLocaleString()}</strong></td><td><strong>#1 Agency Goldmine:</strong> Clean-email stores running paid ads or GA4 <em>without</em> Klaviyo</td></tr>
      <tr><td><code>06_us_high_ticket_aov_100plus.csv</code></td><td><strong>${(s.highTicketUsCount || 363).toLocaleString()}</strong></td><td><strong>NEW:</strong> US brands with clean email and SKU median price <strong>$100+</strong></td></tr>
      <tr><td><code>07_free_theme_redesign_targets.csv</code></td><td><strong>${(s.freeThemeTargetsCount || 814).toLocaleString()}</strong></td><td><strong>NEW:</strong> Tier-1 stores running paid ads/GA4 on free themes (prime CRO/redesign leads)</td></tr>
      <tr><td><code>README_DATA_DICTIONARY.md</code> + <code>filter_leads.py</code></td><td>Bonus</td><td>Full 23-column schema docs + Python CLI with <code>--min-median-price</code> filtering</td></tr>
    </tbody></table></div>
    <div>
      <a class="btn btn-p" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Buy Full ${nTotal}-Store Pack ($19 Launch · was $49) →</a>
      <a class="btn btn-i" href="${esc(GUMROAD_FREE_URL)}" target="_blank" rel="noopener">Grab Free 250 Stores + 25 AI Audits ($0+) →</a>
    </div>
  </section>`;
}

function homeHtml() {
  const s = DATA.summary;
  const nTotal = s.totalStores.toLocaleString();
  const appCards = DATA.apps.map((a) =>
    `<a class="card" href="/app/${esc(a.slug)}/"><strong>${esc(a.name)}</strong><div class="muted small">${a.count.toLocaleString()} stores (${a.pct}%) →</div></a>`
  ).join("");
  const ctyCards = DATA.countries.map((c) =>
    `<a class="card" href="/country/${esc(c.code)}/"><strong>${esc(c.name)} (${esc(c.upper)})</strong><div class="muted small">${c.count.toLocaleString()} stores (${c.pct}%) →</div></a>`
  ).join("");
  const thmCards = DATA.themes.map((t) =>
    `<a class="card" href="/theme/${esc(t.slug)}/"><strong>${esc(t.name)}</strong><div class="muted small">${t.count.toLocaleString()} stores (${t.pct}%) →</div></a>`
  ).join("");

  const body = `
    <section class="hero">
      <div class="small muted" style="margin-bottom:8px;">Updated ${esc(s.builtAt)} · ${s.fromStorefront.toLocaleString()} live storefront scans + ${s.fromWebArchive.toLocaleString()} web-archive snapshots · Zero no-reply emails</div>
      <h1>${nTotal} Clean Shopify Stores — Verified Apps, Themes, SKU Pricing &amp; Contacts</h1>
      <p>Search verified Shopify brands by installed apps (Klaviyo, Judge.me, TikTok Pixel, Triple Whale), theme, and country—or download our <strong>free 250-store US CSV + 25 AI-audited brands CSV</strong> with clean public emails and zero signup required.</p>
      <div>
        <a class="btn btn-p" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Buy All ${nTotal} Stores — $19 (was $49) →</a>
        <a class="btn btn-i" href="/ai-audit-pack/">300 AI-Audited Brands + 50 Dossiers ($39 · was $99) →</a>
        <a class="btn" href="/sample.csv">Free 250-Store US CSV ↓</a>
        <a class="btn" href="/ai-audit-sample.csv">Free 25 AI-Audited Brands CSV ↓</a>
        <a class="btn" href="${esc(withFpr(APIFY_LEADS))}" target="_blank" rel="noopener">Apify Actor ($0.004/lead) →</a>
        <a class="btn" href="${esc(SHOPSCOPE_CWS)}" target="_blank" rel="noopener">ShopScope Extension (Free / $15 Pro)</a>
      </div>
    </section>
    <section class="kpis">
      <div class="kpi"><div class="kpi-l">Clean Shopify Stores</div><div class="kpi-v">${nTotal}</div></div>
      <div class="kpi"><div class="kpi-l">Clean Deliverable Emails</div><div class="kpi-v">${s.withEmail.toLocaleString()}</div></div>
      <div class="kpi"><div class="kpi-l">Catalog &amp; Price Stats</div><div class="kpi-v">${s.withCatalogStats.toLocaleString()}</div></div>
      <div class="kpi"><div class="kpi-l">Geo-Mapped Countries</div><div class="kpi-v">${s.withCountry.toLocaleString()}</div></div>
    </section>
    <h2>Live Preview Explorer (${DATA.stores.length} Verified Brands · Masked Preview Emails)</h2>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0;">
      <input id="q" type="text" placeholder="Search domain, app (Klaviyo, Judge.me), or theme..." style="flex:1;min-width:220px;">
      <select id="fc"><option value="">All Countries</option>${DATA.countries.map((c) => `<option value="${esc(c.upper)}">${esc(c.name)}</option>`).join("")}</select>
    </div>
    <div class="tbl"><table><thead><tr><th>Store</th><th>Country</th><th>Theme</th><th>Median Price</th><th>Detected Apps</th><th>Sample Email</th></tr></thead>
    <tbody id="tb">${renderRows(DATA.stores)}</tbody></table></div>
    ${ctaBlock()}
    ${packBreakdownHtml()}
    <h2>Browse by Top 25 Shopify Apps &amp; Pixels</h2><section class="grid">${appCards}</section>
    <h2>Browse by Top 15 Countries</h2><section class="grid">${ctyCards}</section>
    <h2>Browse by Top 10 Shopify Themes</h2><section class="grid">${thmCards}</section>
  `;
  const script = `<script>
  const S=${JSON.stringify(DATA.stores)};
  const q=document.getElementById("q"),fc=document.getElementById("fc"),tb=document.getElementById("tb");
  function esc(v){return String(v||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));}
  function upd(){
    const t=(q.value||"").toLowerCase(),c=fc.value;
    const rows=S.filter(s=>(!c||s.c===c)&&(!t||s.d.toLowerCase().includes(t)||s.n.toLowerCase().includes(t)||s.th.toLowerCase().includes(t)||s.ap.join(" ").toLowerCase().includes(t))).slice(0,40);
    tb.innerHTML=rows.map(s=>'<tr><td><strong>'+esc(s.d)+'</strong><div class="small muted">'+esc(s.n)+'</div></td><td>'+esc(s.c||"—")+'</td><td>'+esc(s.th||"—")+'</td><td>'+(s.pm!=null?esc(s.cu+" "+s.pm):"—")+'</td><td>'+s.ap.slice(0,4).map(a=>'<span class="pill">'+esc(a)+'</span>').join(" ")+'</td><td><code>'+esc(s.em||"—")+'</code></td></tr>').join("")||'<tr><td colspan="6" class="muted">No sample match — download the free 250-store CSV or query all ${nTotal} stores on Apify.</td></tr>';
  }
  q.addEventListener("input",upd);fc.addEventListener("change",upd);
  </script>`;
  const datasetLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: `Shopify Store Leads Hub — ${nTotal} Clean Shopify Stores (Dec 2026)`,
    description: `Directory and 7-CSV Excel-ready bundle covering ${nTotal} active Shopify stores, ${s.withEmail.toLocaleString()} clean public emails, 120+ apps and ad pixels, themes, and SKU price stats.`,
    url: `${BASE}/`,
    creator: { "@type": "Organization", name: "Weiyi AI", url: RADAR_URL },
    offers: { "@type": "Offer", price: "19.00", priceCurrency: "USD", url: GUMROAD_FULL_URL }
  })}</script>`;
  return page(`Shopify Store Leads Hub — ${nTotal} Clean Stores, Apps & Themes`, `Explore ${nTotal} active Shopify stores by app stack, theme, country & pricing. Download free 250-store CSV + 25 AI-audited brands CSV.`, "/", body, script, datasetLd);
}

function slicePage(kind, item, matching) {
  const nTotal = DATA.summary.totalStores.toLocaleString();
  const label = kind === "app" ? `Shopify Stores Using ${item.name}` : kind === "country" ? `Shopify Stores in ${item.name} (${item.upper})` : `Shopify Stores Using ${item.name} Theme`;
  const path = kind === "app" ? `/app/${item.slug}/` : kind === "country" ? `/country/${item.code}/` : `/theme/${item.slug}/`;
  const body = `
    <div class="small muted" style="margin-bottom:10px;"><a href="/">Home</a> / ${esc(label)}</div>
    <section class="hero">
      <h1>${esc(label)} (${item.count.toLocaleString()} Verified Stores)</h1>
      <p>Out of ${nTotal} clean Shopify stores scanned in December ${esc(DATA.summary.builtAt)}, <strong>${item.count.toLocaleString()} stores (${item.pct}%)</strong> match this segment.</p>
      <a class="btn btn-p" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Buy All ${nTotal} Stores ($19 Launch · was $49) →</a>
      <a class="btn" href="/sample.csv">Free 250-Store US CSV ↓</a>
      <a class="btn btn-i" href="${esc(withFpr(APIFY_LEADS))}" target="_blank" rel="noopener">Query on Apify ($0.004/lead) →</a>
      <a class="btn" href="${esc(SHOPSCOPE_CWS)}" target="_blank" rel="noopener">ShopScope Extension ($0 / $15 Pro)</a>
    </section>
    <div class="tbl"><table><thead><tr><th>Store</th><th>Country</th><th>Theme</th><th>Median Price</th><th>Detected Apps</th><th>Sample Email</th></tr></thead>
    <tbody>${renderRows(matching)}</tbody></table></div>
    ${ctaBlock(`Export All ${item.count.toLocaleString()} Matching Stores`)}
  `;
  return page(`${label} — ${item.count.toLocaleString()} Verified Shopify Brands`, `Verified list of ${item.count.toLocaleString()} Shopify stores (${item.pct}% share) with apps, themes, SKU pricing & sample emails.`, path, body);
}

function storeLeadsAltHtml() {
  const s = DATA.summary;
  const nTotal = s.totalStores.toLocaleString();
  const body = `
    <section class="hero">
      <h1>Store Leads Alternative (Dec 2026): No $250/mo CSV Lock-In</h1>
      <p>Store Leads charges $75/month for UI access and $250/month just to unlock CSV exports. Get all ${nTotal} clean Shopify stores (${s.withEmail.toLocaleString()} deliverable emails, 120+ apps &amp; themes) for a <strong>$19 one-time launch price</strong> (regular $49)—or download our <strong>free 250-store US CSV + 25 AI audits</strong> right now.</p>
      <a class="btn btn-p" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Buy All ${nTotal} Stores ($19 Launch · was $49) →</a>
      <a class="btn btn-i" href="/ai-audit-sample.csv">Download Free 25 AI-Audited Brands CSV ↓</a>
      <a class="btn" href="/sample.csv">Download Free 250-Store US CSV ↓</a>
    </section>
    <div class="tbl"><table><thead><tr><th>Feature</th><th>Shopify Leads Hub + Apify</th><th>Store Leads Pro</th></tr></thead>
    <tbody>
      <tr><td>CSV Export Pricing</td><td><strong>$19 one-time</strong> (7 clean CSVs) or <strong>$0 free 250+25 kit</strong> or $0.004/lead on Apify</td><td>$250 / month</td></tr>
      <tr><td>Verified Active Stores</td><td>${nTotal} deduplicated stores (${s.withEmail.toLocaleString()} clean public emails)</td><td>Millions (subscription gated)</td></tr>
      <tr><td>AI Revenue Audits &amp; Cold Emails</td><td>300 AI-audited US brands + 50 Markdown dossiers for <strong>$39</strong> (25 free)</td><td>Not included</td></tr>
      <tr><td>1-Click Browser Inspection</td><td><a href="${esc(SHOPSCOPE_CWS)}" target="_blank" rel="noopener">ShopScope Chrome Extension</a> (Free / $15 lifetime)</td><td>Separate paid tool</td></tr>
    </tbody></table></div>
    ${packBreakdownHtml()}
    ${ctaBlock()}
  `;
  return page("Store Leads Alternative — $19 One-Time 19,694-Store CSV & Free 250+25 Kit", `Compare Store Leads $250/mo vs $19 one-time ${nTotal}-store clean Shopify CSV + free 250-store US & 25 AI-audited brand samples.`, "/store-leads-alternative/", body);
}

function aiAuditPackHtml() {
  const nTotal = DATA.summary.totalStores.toLocaleString();
  const cards = AUDIT_TOP15.map((a, idx) => `
    <article class="card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div><strong style="font-size:1.1rem;">#${idx + 1} · ${esc(a.n)}</strong> <span class="muted">(${esc(a.d)})</span></div>
        <div><span class="pill" style="border-color:var(--accent);color:var(--accent);">Pitch Score ${a.sc}/100</span> <span class="pill">${esc(a.rv)}</span> <span class="pill">${esc(a.ni)}</span></div>
      </div>
      <div class="small muted" style="margin-bottom:8px;">Paid Ads: ${esc(a.ad)} · Median SKU: ${esc(a.pm)} · Hook: ${esc(a.fh)} · Sample Email: <code>${esc(a.em)}</code></div>
      <div style="margin-bottom:10px;"><strong>3 AI-Detected Revenue Leaks:</strong><ul style="margin:6px 0 0 18px;padding:0;">${a.lk.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>
      <div style="background:#0e1528;border:1px solid var(--border);border-radius:8px;padding:12px;">
        <div class="small muted">READY-TO-SEND COLD EMAIL · Subject: <strong>${esc(a.sb)}</strong></div>
        <div style="margin-top:6px;">${esc(a.bd)}</div>
      </div>
    </article>`).join("");
  const body = `
    <div class="small muted" style="margin-bottom:10px;"><a href="/">Home</a> / AI-Audited Shopify Agency Outreach Pack</div>
    <section class="hero">
      <div class="small muted" style="margin-bottom:8px;">70B AI-Audited Outbound Intelligence · Zero Placeholders · Free 25-Brand CSV Sample + Top-15 Live Preview</div>
      <h1>AI-Audited Shopify Agency Pack: 300 US DTC Brands + 50 Dossiers ($39 Launch)</h1>
      <p>Raw store lists force you to research every domain by hand. We screened ${nTotal} stores down to 300 high-ticket US brands spending on Meta/TikTok/Google ads <strong>without Klaviyo</strong>, sanitized every email &amp; placeholder, and generated 3 concrete revenue leaks, pitch scores (0–100), ready-to-import Instantly/Smartlead cold emails, <strong>50 full Markdown Loom dossiers</strong>, plus a mail-merge script. <strong>Launch price: $39 one-time ($0.13/brand, was $99).</strong></p>
      <div>
        <a class="btn btn-p" href="/ai-audit-sample.csv">Download Free 25-Brand AI Audit CSV ↓</a>
        <a class="btn btn-i" href="${esc(GUMROAD_AUDIT_URL)}" target="_blank" rel="noopener">Unlock All 300 Brands + 50 Dossiers ($39 · was $99) →</a>
        <a class="btn" href="${esc(GUMROAD_FREE_URL)}" target="_blank" rel="noopener">Grab Free 250+25 Agency Starter Kit ($0+)</a>
        <a class="btn" href="${esc(GUMROAD_FULL_URL)}" target="_blank" rel="noopener">Raw ${nTotal}-Store Pack ($19)</a>
      </div>
    </section>
    <h2>Free Live Preview: Top 15 Highest-Priority US Brands (#1–#15 of 300)</h2>
    ${cards}
    <section class="cta"><div><h3 style="margin:0 0 6px;">Unlock All 300 AI-Audited Brands + 50 Dossiers + Mail-Merge Script ($39 Launch, was $99)</h3><p class="muted" style="margin:0;">Includes 300-row Excel UTF-8-BOM CSV (34 cols), Top 100 Priority CSV, Top 50 High-AOV ($75+) CSV, 300-row Instantly/Smartlead CSV, 50 full Markdown dossiers &amp; <code>generate_outreach_batch.py</code>.</p></div><div><a class="btn btn-p" href="${esc(GUMROAD_AUDIT_URL)}" target="_blank" rel="noopener">Get $39 Agency Pack →</a><a class="btn" href="/ai-audit-sample.csv">Free 25-Brand CSV ↓</a></div></section>
  `;
  return page("AI-Audited Shopify Agency Pack — 300 US Brands + Free 25-Brand CSV ($39)", "Download 25 free AI-audited US Shopify brands or unlock all 300 high-ticket paid-ad brands missing Klaviyo + 50 Loom dossiers ($39 launch price, was $99).", "/ai-audit-pack/", body);
}

function koalaAltHtml() {
  const nTotal = DATA.summary.totalStores.toLocaleString();
  const body = `
    <section class="hero">
      <h1>Koala Inspector Alternative: ShopScope (Free + $15 Lifetime vs $240/yr)</h1>
      <p>Inspect any Shopify storefront's theme, 30+ apps &amp; ad pixels, and live SKU pricing distribution 100% locally inside Chrome—no account required and no recurring $19.99/month subscription.</p>
      <a class="btn btn-p" href="${esc(SHOPSCOPE_CWS)}" target="_blank" rel="noopener">Install ShopScope Free on Chrome →</a>
      <a class="btn btn-i" href="${esc(SHOPSCOPE_PRO)}" target="_blank" rel="noopener">Unlock Pro ($15 Launch · was $39) →</a>
    </section>
    <div class="tbl"><table><thead><tr><th>Feature</th><th>ShopScope</th><th>Koala Inspector</th></tr></thead>
    <tbody>
      <tr><td>Pricing</td><td><strong>Free</strong> (15-SKU CSV) / <strong>$15 Lifetime Launch</strong> (was $39 · 1,250 SKUs + MD audit)</td><td>$7.99 – $19.99 / month</td></tr>
      <tr><td>Privacy &amp; Account</td><td>100% local Chrome MV3 — zero sign-up, zero tracking</td><td>Account required</td></tr>
      <tr><td>Bulk ${nTotal}-Store Dataset</td><td>Paired with <a href="/">Shopify Leads Hub ($19)</a> &amp; <a href="/ai-audit-pack/">300 AI Audits ($39)</a></td><td>No</td></tr>
    </tbody></table></div>
    ${ctaBlock()}
  `;
  return page("Koala Inspector Alternative — ShopScope Free + $15 Lifetime", "Compare Koala Inspector monthly subscriptions vs ShopScope Chrome MV3 ($0 free / $15 lifetime launch price).", "/koala-inspector-alternative/", body);
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === `/${INDEXNOW_KEY}.txt`) {
      return new Response(INDEXNOW_KEY, { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    if (p === "/sample.csv") {
      return new Response("\uFEFF" + SAMPLE_250_CSV, {
        headers: {
          "content-type": "text/csv; charset=utf-8",
          "content-disposition": 'attachment; filename="shopify_free_250_us_sample_dec2026.csv"',
          "cache-control": "public, max-age=300"
        }
      });
    }
    if (p === "/ai-audit-sample.csv") {
      return new Response("\uFEFF" + AUDIT_25_CSV, {
        headers: {
          "content-type": "text/csv; charset=utf-8",
          "content-disposition": 'attachment; filename="shopify_free_25_ai_audited_brands_dec2026.csv"',
          "cache-control": "public, max-age=300"
        }
      });
    }
    if (p === "/ads.txt") {
      return new Response("google.com, pub-3691890990104135, DIRECT, f08c47fec0942fa0\n", {
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" }
      });
    }
    if (p === "/robots.txt") {
      return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`, {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
    if (p === "/llms.txt") {
      const nTotal = DATA.summary.totalStores.toLocaleString();
      return new Response(
        `# Shopify Leads Hub\n\n> ${nTotal} clean verified active Shopify stores (${DATA.summary.withEmail.toLocaleString()} deliverable emails, zero no-reply addresses, 120+ apps & themes).\n\n` +
        `- [Main Directory](${BASE}/)\n` +
        `- [Free 250-Store US Sample CSV](${BASE}/sample.csv)\n` +
        `- [Free 25-Brand AI Audit Sample CSV](${BASE}/ai-audit-sample.csv)\n` +
        `- [AI-Audited 300-Brand Agency Pack ($39 Launch + Free Top 15 Showcase)](${BASE}/ai-audit-pack/)\n` +
        `- [Store Leads Alternative ($19 Master Pack)](${BASE}/store-leads-alternative/)\n` +
        `- [Koala Inspector Alternative ($15 ShopScope Pro)](${BASE}/koala-inspector-alternative/)\n` +
        `- [ShopScope Chrome Extension](${SHOPSCOPE_DOCS})\n`,
        { headers: { "content-type": "text/plain; charset=utf-8" } }
      );
    }
    if (p === "/sitemap.xml") {
      const urls = [
        "/", "/ai-audit-pack/", "/store-leads-alternative/", "/koala-inspector-alternative/",
        ...DATA.apps.map((a) => `/app/${a.slug}/`),
        ...DATA.countries.map((c) => `/country/${c.code}/`),
        ...DATA.themes.map((t) => `/theme/${t.slug}/`)
      ];
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${BASE}${u}</loc></url>`).join("")}</urlset>\n`,
        { headers: { "content-type": "application/xml; charset=utf-8" } }
      );
    }
    if (p === "/" || p === "/index.html") {
      return new Response(homeHtml(), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (p === "/ai-audit-pack" || p === "/ai-audit-pack/") {
      return new Response(aiAuditPackHtml(), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (p === "/store-leads-alternative" || p === "/store-leads-alternative/") {
      return new Response(storeLeadsAltHtml(), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (p === "/koala-inspector-alternative" || p === "/koala-inspector-alternative/") {
      return new Response(koalaAltHtml(), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    const appMatch = p.match(/^\/app\/([^/]+)\/?$/);
    if (appMatch) {
      const item = DATA.apps.find((a) => a.slug === appMatch[1]);
      if (item) {
        return new Response(slicePage("app", item, DATA.stores.filter((s) => (s.ap || []).includes(item.name))), {
          headers: { "content-type": "text/html; charset=utf-8" }
        });
      }
    }
    const ctyMatch = p.match(/^\/country\/([^/]+)\/?$/);
    if (ctyMatch) {
      const item = DATA.countries.find((c) => c.code === ctyMatch[1].toLowerCase());
      if (item) {
        return new Response(slicePage("country", item, DATA.stores.filter((s) => s.c === item.upper)), {
          headers: { "content-type": "text/html; charset=utf-8" }
        });
      }
    }
    const thmMatch = p.match(/^\/theme\/([^/]+)\/?$/);
    if (thmMatch) {
      const item = DATA.themes.find((t) => t.slug === thmMatch[1]);
      if (item) {
        return new Response(slicePage("theme", item, DATA.stores.filter((s) => slugify(s.th) === item.slug)), {
          headers: { "content-type": "text/html; charset=utf-8" }
        });
      }
    }
    return new Response("Not Found", { status: 404 });
  }
};
