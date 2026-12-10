/* Shared behaviour for every page. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- tools slideshow ---------- */
const tileItem = ([name, mono, col, icon]) =>
  `<div class="tile">${icon
    ? `<i class="ico"><img src="${esc(icon)}" alt="" loading="eager" decoding="async"></i>`
    : `<i style="background:${col}">${esc(mono)}</i>`}<b>${esc(name)}</b></div>`;
function buildMarquee(trackId, list) {
  const t = document.getElementById(trackId);
  if (!t) return;
  const html = list.map(tileItem).join("");
  t.innerHTML = html + html;                       // duplicated for a seamless loop
}

/* ---------- renderers (each is a no-op when its container is absent) ---------- */
function renderFixes() {
  const el = $("#fixGrid"); if (!el) return;
  el.innerHTML = FIXES.map(([cat, p, fix]) =>
    `<div class="fcard rv"><div class="jt">${esc(cat)}</div><h3>${esc(p)}</h3>
       <div class="fix"><b>The fix.</b> ${esc(fix)}</div></div>`).join("");
}

const CATS = [["all","All work"],["automation","Automation"],["ai","AI agents"],["funnels","Funnels & websites"],["integrations","Integrations"]];

function renderFilters() {
  const el = $("#filters"); if (!el) return;
  el.innerHTML = CATS.map(([k, l], i) =>
    `<button data-cat="${k}" class="${i === 0 ? 'on' : ''}">${esc(l)}</button>`).join("");
}

function renderWork(cat) {
  const el = $("#wgrid"); if (!el) return;
  const limit = Number(el.dataset.limit || 0);
  let list = cat === "all" ? PROJECTS : PROJECTS.filter(p => p.cat === cat);
  if (limit) list = list.slice(0, limit);
  el.innerHTML = list.map(p => `
    <a class="wcard rv" href="project.html?p=${encodeURIComponent(p.slug)}" aria-label="${esc(p.t)} — open the project">
      <div class="shot">
        <img src="${esc(p.img)}" alt="${esc(p.t)}" loading="eager" decoding="async" width="1200" height="675">
        ${p.video ? `<span class="vplay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Video</span>` : ""}
      </div>
      <div class="bod">
        <span class="tag">${esc(p.tag)}</span>
        <h3>${esc(p.t)}</h3>
        <p>${esc(p.d)}</p>
        <span class="open">Open the project <i aria-hidden="true">&rsaquo;</i></span>
      </div>
    </a>`).join("");
  observeReveals();
}

/* ---------- one project, full view (project.html?p=slug) ---------- */
function renderProject() {
  const el = $("#pdetail"); if (!el) return;
  const slug = new URLSearchParams(location.search).get("p");
  let i = PROJECTS.findIndex(p => p.slug === slug);
  if (i < 0) i = 0;
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  document.title = `${p.t} — Shodunke Samuel`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", p.d);

  const media = p.video
    ? `<video class="pmedia" src="${esc(p.video)}"${p.poster ? ` poster="${esc(p.poster)}"` : ""} ${p.sound ? 'controls playsinline preload="metadata"' : 'autoplay muted loop playsinline controls preload="metadata"'} width="1280" height="720">
         Your browser cannot play this video. <a href="${esc(p.video)}">Download it instead</a>.
       </video>`
    : `<img class="pmedia" src="${esc(p.img)}" alt="${esc(p.t)}" width="1200" height="675">`;

  el.innerHTML = `
    <div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="projects.html">Projects</a><span>/</span>${esc(p.tag)}</div>
    <div class="phead">
      <div>
        <span class="tag">${esc(p.tag)}</span>
        <h1 class="h1">${esc(p.t)}</h1>
        <p class="leadline">${esc(p.d)}</p>
      </div>
    </div>
    <div class="pmediawrap">${media}</div>
    ${p.video ? `<p class="pnote">${p.sound ? "Sound on — press play." : "Silent preview — it loops, and you can scrub with the controls."}</p>` : ""}
    <div class="pbody">
      <div class="pblock">
        <h2>Overview</h2>
        <p>${esc(p.ov)}</p>
      </div>
      <div class="pblock">
        <h2>What I did</h2>
        <ul>${p.impl.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <div class="pblock">
        <h2>Outcome</h2>
        <p>${esc(p.out)}</p>
      </div>
    </div>
    <div class="pnav">
      <a class="btn btn-ghost" href="projects.html">&larr; All projects</a>
      <a class="btn btn-navy" href="project.html?p=${encodeURIComponent(next.slug)}">Next: ${esc(next.t)} <span aria-hidden="true">&rsaquo;</span></a>
    </div>
    <div class="cta rv" style="margin-top:48px">
      <div>
        <h2>Want something like this?</h2>
        <p>Tell me where leads or time are being lost and I'll tell you whether this build fits — or if something smaller would do.</p>
      </div>
      <div class="btns">
        <a class="btn btn-amber" href="contact.html#book" data-book>Book a free call</a>
        <a class="btn btn-ghost" href="#" data-chat>Ask a question</a>
      </div>
    </div>`;
  observeReveals();
}

function renderWho() {
  const box = $("#icaBox");
  if (box) box.innerHTML = ICA.map(([k, v]) =>
    `<div class="irow"><b>${esc(k)}</b><p>${esc(v)}</p></div>`).join("");
  const nich = $("#nichGrid");
  if (nich) nich.innerHTML = NICHES.map(([n, d]) =>
    `<div class="nc"><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("");
}

function renderProcess() {
  const st = $("#stepGrid");
  if (st) st.innerHTML = STEPS.map(([n, h, p]) =>
    `<div class="step rv"><em>${esc(n)}</em><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
  const jn = $("#jnyGrid");
  if (jn) jn.innerHTML = JSTEPS.map(([h, p], i) =>
    `<div class="jstep rv"><i>${i + 1}</i><b>${esc(h)}</b><span>${esc(p)}</span></div>`).join("");
}

function renderAbout() {
  const box = $("#expBox");
  if (box) box.innerHTML = `<div class="top"><h3>${esc(EXP.role)} — ${esc(EXP.co)}</h3>
      <span class="when">${esc(EXP.when)}</span></div>
    <p class="sum">${esc(EXP.sum)}</p>
    <ul>${EXP.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="stackrow">${EXP.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`;
  const facts = $("#factRow");
  if (facts) facts.innerHTML = FACTS.map(([k, v]) =>
    `<div class="fact"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("");
  const sk = $("#skGrid");
  if (sk) sk.innerHTML = SKILLS.map(([cat, items]) =>
    `<div class="skcat rv"><b>${esc(cat)}</b><ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
}

function renderReviews() {
  const main = $("#rvMain"), more = $("#rvMore");
  if (!main || !more) return;
  const [m, ...rest] = REVIEWS;
  main.innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span>
    <blockquote>“${esc(m.q)}”</blockquote>
    <div class="rvmeta"><b>${esc(m.t)}</b><span>${esc(m.d)}</span>
      <span class="tags">${m.tags.map(t => `<i>${esc(t)}</i>`).join("")}</span></div>`;
  more.innerHTML = rest.map(r => `<div class="rvmini rv"><span class="stars" aria-hidden="true">★★★★★</span>
    <blockquote>“${esc(r.q)}”</blockquote>
    <div class="rm"><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div></div>`).join("");
}

const link = (href, text, ext) =>
  `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(text)}</a>`;

function fill(h) {
  return String(h)
    .replace(/\{\{email\}\}/g, link("mailto:" + SITE.email, SITE.email))
    .replace(/\{\{wa\}\}/g, link("https://wa.me/" + SITE.whatsapp, "WhatsApp", true))
    .replace(/\{\{contact\}\}/g, link("contact.html", "Contact"))
    .replace(/\{\{projects\}\}/g, link("projects.html", "Projects"))
.replace(/\{\{leak\}\}/g, link("leak-checks.html", "Leak Checks"))
    .replace(/\{\{about\}\}/g, link("about.html", "About"))
    .replace(/\{\{cv\}\}/g, link(SITE.resume, "CV", true))
    .replace(/\{\{cal\}\}/g, SITE.calendar ? link(SITE.calendar, "his booking page (30 mins, free)", true) : "");
}

function renderFAQ() {
  const el = $("#faqList"); if (!el) return;
  const items = QA.filter(x => x.faq);
  el.innerHTML = items.map((x, i) =>
    `<details${i === 0 ? ' open' : ''}><summary>${esc(x.q)}<span class="chev">
       <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span></summary>
       <div class="a">${fill(x.a)}</div></details>`).join("");
}

function renderWhen() {
  const el = $("#tl"); if (!el) return;
  const WHEN = [
    ["Before the call","Pick a time that suits you, or send a brief. I read your note first so we can skip the small talk."],
    ["On the call","We talk through your situation: what is slowing the business down, what you use today, and what a good result looks like."],
    ["After the call","You get a short written summary with the next steps and, if it is a project, a quote. No obligation."]
  ];
  el.innerHTML = WHEN.map(([h, p], i) =>
    `<li><em>0${i + 1}</em><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join("");
}

function renderChecklist() {
  const el = $("#chkList"); if (!el) return;
  let n = 0;
  el.innerHTML = CHECKLIST.map(([num, title, sub, items]) => `
    <div class="cgroup rv">
      <h3><em>${esc(num)}</em>${esc(title)}</h3>
      <p>${esc(sub)}</p>
      <ol>${items.map(it => { n++; return `<li><input type="checkbox" id="c${n}" aria-label="${esc(it)}"><span><label for="c${n}">${esc(it)}</label></span></li>`; }).join("")}</ol>
    </div>`).join("");
}

/* ---------- reveal on scroll ---------- */
let io;
function observeReveals() {
  const pending = $$(".rv:not(.in)");
  if (!("IntersectionObserver" in window)) { pending.forEach(el => el.classList.add("in")); return; }
  if (!io) io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  pending.forEach(el => io.observe(el));
  // failsafe: if the observer never fires (headless preview, print, bots), reveal anyway
  setTimeout(() => pending.forEach(el => { if (!el.classList.contains("in")) el.classList.add("in"); }), 2200);
}

/* ===================== SITE ASSISTANT =====================
 Follows the AI Assistant Knowledge Base script (Part 2 wins on overlap):
 approved answers only, first-person as Samuel's representation, never
 invents prices/timelines/results. Off-script -> honest fallback + book
 a call. First reply asks for name + email and keeps asking (gently, one
 line) until given or the visitor says stop; once known, replies address
 the visitor by name. Name, email, business, need and the full
 transcript are emailed to Samuel via SITE.transcript (FormSubmit). */
const CHIPS = [["Services","What services do you offer?"],["Pricing","How much do you charge?"],["Book a call","How do I book a call?"],["See projects","Can I see examples of your work?"]];
const cbn = s => (" " + (s || "").toLowerCase().normalize("NFD")
.replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ")
.replace(/\s+/g, " ").trim() + " ");

let cbBuilt = false, cbBusy = false;

/* answers that stay on topic best with a way to act on them */
const BOOK_IDS = ["p1-pricing","p1-freecall","p1-contact","p1-ownership","p1-deposit","p1-ghlpay","p1-timeline","p1-support","p1-smsreg","p1-agency","p1-replyspeed","p1-freecall","s2-fixghlmake","s2-startrightaway","s2-guarantee","s2-contract","s2-unhappy","s2-hosting","s2-seo","s2-gdpr","s2-copy","s2-nda","p1-industries","p1-fixsetup"];

function cbBookBtn() {
if (!SITE.calendar) return "";
return `<a class="cbcta" href="${esc(SITE.calendar)}" target="_blank" rel="noopener">
Book a free 30-min call <span aria-hidden="true">&#8594;</span></a>`;
}

/* ---------- script-following matcher ---------- */
function cbMatch(text) {
const t = cbn(text);
let best = null, bs = 0;
for (const it of QA) {
if (it.id === "fallback") continue;
let s = 0;
for (const k of it.k) {
const kk = cbn(k).trim();
if (kk && t.indexOf(" " + kk + " ") > -1) s += Math.max(1, kk.split(" ").length);
}
if (it.q) { /* the scripted question itself is the strongest trigger */
const qq = cbn(it.q).trim();
if (qq && t.indexOf(" " + qq + " ") > -1) s += qq.split(" ").length + 3;
}
if (s > bs) { bs = s; best = it; }
}
return bs > 0 ? best : null;
}

/* ---------- visitor details: name, email, business, need ---------- */
const CB_SID = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const cbLog = [];
let cbSent = 0, cbTimer = 0;
let cbName = "", cbEmail = "", cbBiz = "", cbNeed = "";
let cbAwaitName = false, cbAwaitEmail = false, cbStopAsking = false, cbOffScript = 0;

const cbPlain = h => String(h).replace(/<a [^>]*>([^<]*)<\/a>/g, "$1")
.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
.replace(/\s+/g, " ").trim();

function cbCapName(raw) {
let v = String(raw).trim()
.replace(/^(hi|hello|hey)[,! ]+/i, "")
.replace(/^(my name is|the name is|name:?|i am|i'm|im|it's|it is)\s+/i, "")
.replace(/[.!?]+$/, "").trim();
if (!v || v.length > 40 || v.indexOf("@") > -1 || v.split(/\s+/).length > 4) return "";
if (!/^[A-Za-z][A-Za-z'’.\- ]*$/.test(v)) return "";
return v.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

/* capture details from a visitor message; returns true if the message
 was just a name/email answer (no question in it) */
function cbCapture(raw) {
const plain = String(raw).trim();
const em = plain.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
const hadName = cbName, hadEmail = cbEmail;
if (em) cbEmail = em[0];
let justDetail = false;
if (!cbName) {
const n = cbCapName(plain.replace(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i, "").trim());
const selfIntro = /\b(my name is|i am|i'm|im|it's|it is|name:?)\b/i.test(plain) || (cbAwaitName && plain.indexOf("?") === -1);
if (n && plain.indexOf("?") === -1 && selfIntro) { cbName = n; justDetail = selfIntro && !cbMatch(plain); }
}
if (em && plain.replace(em[0], "").trim().length < 25 && plain.indexOf("?") === -1) justDetail = true;
if (!cbBiz) {
const b = plain.match(/\b(i (run|own|manage|have)|my (business|company|clinic|agency|salon|practice) (is|[a-z]* )?(a|an|the)?|we (are|run|offer))\b[^.?!]{0,60}/i);
if (b && plain.indexOf("?") === -1 || (b && cbName && cbEmail)) cbBiz = plain.slice(0, 140);
}
if (!cbNeed) {
const nd = plain.match(/\b(i need|i want|looking for|trying to|we need|need help (with|to)|help me (with|to))\b[^.?!]{0,80}/i);
if (nd) cbNeed = nd[0].trim().slice(0, 140);
}
if (/\bstop\b/i.test(plain)) { cbStopAsking = true; cbAwaitName = cbAwaitEmail = false; }
return { justDetail, gotName: !!cbName && !hadName, gotEmail: !!cbEmail && !hadEmail };
}

function cbAskLine() {
if (cbStopAsking || (cbName && cbEmail)) return "";
if (!cbName && !cbEmail) return "So I can pass this to Samuel properly, what's your name and email?";
if (!cbName) return "Thanks — and what's your name, so I can address you properly?";
return "And what's the best email to reach you on" + (cbName ? ", " + cbName : "") + "?";
}

function cbNamePrefix() {
return cbName ? esc(cbName) + ", " : "";
}

function cbReply(text) {
const best = cbMatch(text);
if (!best) {
cbOffScript++;
const fb = QA.find(x => x.id === "fallback");
let out = fill(fb ? fb.a : "I'm not sure about that, and I don't want to guess.");
out += (cbOffScript % 2 === 1) ? cbBookBtn() : "";
return out;
}
const out = fill(best.a);
return BOOK_IDS.includes(best.id) ? out + cbBookBtn() : out;
}

/* ---------- conversation log, emailed to Samuel ---------- */
function cbTranscript() {
return cbLog.map(m => `${m.who === "me" ? "Visitor" : "Assistant"}: ${m.text}`).join("\n");
}

function cbRecord(who, text) {
const plain = cbPlain(text);
cbLog.push({ who, t: new Date().toISOString(), text: plain });
clearTimeout(cbTimer);
cbTimer = setTimeout(cbSend, 2200);
}

function cbPayload() {
return {
_subject: `Site assistant conversation${cbName ? " — " + cbName : ""} — ${new Date().toLocaleString("en-GB")}`,
session: CB_SID,
page: location.pathname,
started: cbLog[0] ? cbLog[0].t : "",
messages: cbLog.length,
visitor_name: cbName || "not given",
visitor_email: cbEmail || "not given",
reply_to: cbEmail || "",
visitor_business: cbBiz || "not given",
visitor_need: cbNeed || "not given",
transcript: cbTranscript()
};
}

function cbSend() {
if (!SITE.transcript || !cbLog.length || cbLog.length <= cbSent) return;
const body = cbPayload();
const n = cbLog.length;
fetch(SITE.transcript, {
method: "POST",
credentials: "omit",
headers: { "Content-Type": "application/json", Accept: "application/json" },
body: JSON.stringify(body)
}).then(r => r.json().then(j => {
if (j && String(j.success) !== "false") cbSent = n;
else try { localStorage.setItem("cb-unsent-" + CB_SID, JSON.stringify(body)); } catch (e) {}
}))
.catch(() => { try { localStorage.setItem("cb-unsent-" + CB_SID, JSON.stringify(body)); } catch (e) {} });
}

/* transcripts that could not be emailed (form not yet activated, offline) are retried next visit */
function cbRetry() {
if (!SITE.transcript) return;
const keys = [];
try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf("cb-unsent-") === 0) keys.push(k); } } catch (e) { return; }
keys.slice(0, 4).forEach(k => {
let body = null;
try { body = JSON.parse(localStorage.getItem(k)); } catch (e) { return; }
if (!body) return;
fetch(SITE.transcript, {
method: "POST",
credentials: "omit",
headers: { "Content-Type": "application/json", Accept: "application/json" },
body: JSON.stringify(body)
}).then(r => r.json().then(j => {
if (j && String(j.success) !== "false") localStorage.removeItem(k);
})).catch(() => {});
});
}

/* keepalive fetch, not sendBeacon: beacon sends cookies, and the endpoint's CORS
 rejects credentialed wildcard-origin requests */
function cbFlush() {
if (!SITE.transcript || cbLog.length <= cbSent) return;
const body = cbPayload(), n = cbLog.length;
try {
fetch(SITE.transcript, {
method: "POST",
credentials: "omit",
keepalive: true,
headers: { "Content-Type": "application/json", Accept: "application/json" },
body: JSON.stringify(body)
}).then(r => r.json().then(j => {
if (j && String(j.success) !== "false") cbSent = n;
else try { localStorage.setItem("cb-unsent-" + CB_SID, JSON.stringify(body)); } catch (e) {}
})).catch(() => { try { localStorage.setItem("cb-unsent-" + CB_SID, JSON.stringify(body)); } catch (e) {} });
} catch (e) {}
}

function cbScroll() { const m = document.getElementById("cbm"); if (m) m.scrollTop = m.scrollHeight; }

function cbAdd(who, html) {
const m = document.getElementById("cbm"); if (!m) return;
const d = document.createElement("div");
d.className = "cbm2 " + (who === "me" ? "cbme" : "cbbot");
d.innerHTML = html; m.appendChild(d); cbScroll();
cbRecord(who, html);
}

function cbChips() {
const c = document.getElementById("cbc"); if (!c) return;
c.innerHTML = "";
CHIPS.forEach(([label, msg]) => {
const b = document.createElement("button");
b.type = "button"; b.textContent = label;
b.onclick = () => cbAsk(msg);
c.appendChild(b);
});
}

function cbAsk(raw) {
if (cbBusy) return;
cbBusy = true;
const cap = cbCapture(raw);
cbAdd("me", esc(raw));
let answer;
const isQuestion = String(raw).indexOf("?") > -1 || !!cbMatch(raw);
if (cap.justDetail && !isQuestion) {
/* they just handed over their name/email: acknowledge, ask for the
 missing piece next, or confirm when both are in */
if (!cbName) {
cbAwaitEmail = false;
answer = fill("Thanks — noted. What's your name, so I can address you properly, and the best email to reach you on?");
} else if (!cbEmail) {
answer = fill("Thanks, " + esc(cbName) + " — noted. What's the best email to reach you on? I'll send Samuel this whole conversation.");
} else {
answer = fill("Perfect, thanks " + esc(cbName) + " — I have your name and email, and I'll pass this whole conversation to Samuel so he can reply to you personally.") + cbBookBtn();
}
} else {
answer = cbReply(raw);
if (cbName && cbEmail && (cap.gotName || cap.gotEmail)) {
answer = fill("Thanks " + esc(cbName) + " — I have your name and email now, and Samuel will see this whole conversation.") + "<br><br>" + answer;
} else if (!cbStopAsking && (!cbName || !cbEmail)) {
const ask = cbAskLine();
if (ask) answer = answer + "<br><br>" + fill(ask);
}
}
/* address by name from now on (simple, safe prefix on plain opening text) */
if (cbName && !cap.justDetail) {
const p = esc(cbName) + ", ";
if (answer.indexOf(p) !== 0 && /^[A-Za-z]/.test(answer)) {
const firstWord = answer.split(/[< ,.]/)[0] || "";
const keepCase = /^(i|i'm|yes|no)\b/i.test(answer) || firstWord !== firstWord.toLowerCase();
answer = p + (keepCase ? answer : answer.charAt(0).toLowerCase() + answer.slice(1));
}
}
cbAwaitName = !cbName && !cbStopAsking;
cbAwaitEmail = !cbEmail && !cbStopAsking;
const m = document.getElementById("cbm");
const dots = document.createElement("div");
dots.className = "cbdots"; dots.innerHTML = "<i></i><i></i><i></i>";
m.appendChild(dots); cbScroll();
setTimeout(() => {
dots.remove(); cbAdd("bot", answer); cbChips(); cbBusy = false;
if (cbName && cbEmail) cbSend();
}, 520);
}

function cbBuild() {
if (cbBuilt) return;
const el = document.createElement("div");
el.id = "cb"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Site assistant");
el.innerHTML = `<div id="cbh"><img src="${esc(SITE.photo)}" alt=""><div>
<b>Samuel's assistant</b><span>Answers from my approved script · this chat is emailed to me</span></div>
<button id="cbhc" type="button" aria-label="Close">×</button></div>
<div id="cbm"></div>
<div id="cbc"></div>
<form id="cbf" autocomplete="off"><input id="cbi" type="text" maxlength="400" aria-label="Your question">
<button id="cbs" type="submit" aria-label="Send">&#8594;</button></form>`;
document.body.appendChild(el);
document.getElementById("cbhc").onclick = () => el.classList.remove("on");
document.getElementById("cbf").addEventListener("submit", e => {
e.preventDefault();
const i = document.getElementById("cbi"), v = (i.value || "").trim();
if (!v) return;
i.value = "";
cbAsk(v);
});
addEventListener("pagehide", cbFlush);
document.addEventListener("visibilitychange", () => { if (document.hidden) cbFlush(); });
cbBuilt = true;
}

function cbOpen() {
cbBuild();
const el = document.getElementById("cb");
el.classList.add("on");
if (!el.dataset.greeted) {
el.dataset.greeted = "1";
cbAdd("bot", fill("Hi! I'm Samuel's assistant. I can answer questions about his CRM, automation and AI services, or help you book a time. What can I help you with?"));
cbChips();
}
setTimeout(() => { const i = document.getElementById("cbi"); if (i) i.focus(); }, 80);
}


/* ---------- forms ---------- */
function initForms() {
if (window.__formsBound) return; window.__formsBound = true;
  /* posts to the same endpoint the assistant uses; if it is not reachable the
     visitor's mail client opens with the message already filled in */
  function postLead(fields, done, fallback) {
    if (!SITE.transcript) return fallback();
    fetch(SITE.transcript, {
      method: "POST",
      credentials: "omit",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields)
    }).then(r => r.json().then(j => {
      if (r.ok && (!j || String(j.success) !== "false")) done(); else fallback();
    })).catch(fallback);
  }

  function mailto(subject, body) {
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const brief = $("#briefForm");
  if (brief) brief.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(brief); const okEl = $("#briefOk"); const btn = brief.querySelector('button[type="submit"]'); const fail = msg => { if (okEl) { okEl.innerHTML = msg; okEl.classList.add("on"); } if (btn) { btn.disabled = false; btn.textContent = "Send it to Samuel"; } }; if (!String(d.get("name") || "").trim()) return fail("Please add your name so I know who to reply to."); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || "").trim())) return fail("Please add a valid email address — that's where Samuel replies."); if (btn) { btn.disabled = true; btn.textContent = "Sending…"; } if (okEl) { okEl.innerHTML = "Sending your message to Samuel…"; okEl.classList.add("on"); }
    const subject = `Project enquiry — ${d.get("need") || "not sure yet"}`;
    const body = [
      `Name: ${d.get("name") || ""}`,
      `Email: ${d.get("email") || ""}`,
      d.get("company") ? `Company: ${d.get("company")}` : "",
      `Needs: ${d.get("need") || ""}`,
      "", String(d.get("message") || "")
    ].filter(Boolean).join("\n");
    postLead({
      _subject: subject,
      name: d.get("name") || "",
      email: d.get("email") || "",
      company: d.get("company") || "",
      need: d.get("need") || "not sure yet",
      message: String(d.get("message") || ""),
      source: location.pathname
    }, () => {
      const ok = $("#briefOk");
      ok.innerHTML = `Your message has been sent to Samuel's inbox — he'll read it and reach out to you shortly. Want a faster answer? <a href="${esc(SITE.calendar || "contact.html#book")}" target="_blank" rel="noopener">Book a free 30-minute call</a>.`; if (btn) { btn.disabled = false; btn.textContent = "Sent ✓"; } brief.reset();
      ok.classList.add("on");
    }, () => { fail(`The direct send didn't go through — your email app is opening with your message filled in. If it doesn't, write to <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>.`); mailto(subject, body); });
  });

  const grab = $("#grabForm");
  if (grab) grab.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(grab);
    $("#grabOk").classList.add("on");
    const dl = $("#grabDl");
    if (dl) { dl.hidden = false; dl.focus(); }
    postLead({
      _subject: `Checklist download — ${d.get("name") || d.get("email") || ""}`,
      name: d.get("name") || "",
      email: d.get("email") || "",
      note: "Downloaded the lead follow-up checklist",
      source: location.pathname
    }, () => {}, () => {});
  });
}

/* ---------- chrome ---------- */
function initChrome() {
  document.documentElement.classList.add("hasjs");
  setTimeout(cbRetry, 2500);

  /* every "Book a free call" points at the booking calendar once it is set */
  $$("[data-book]").forEach(a => {
    if (!SITE.calendar) return;
    a.href = SITE.calendar; a.target = "_blank"; a.rel = "noopener";
  });

  const y = $("#ftYear"); if (y) y.textContent = `© ${new Date().getFullYear()} Shodunke Samuel. Lagos, Nigeria — remote.`;

  const hdr = $("#hdr");
  if (hdr) {
    const onScroll = () => hdr.classList.toggle("stuck", window.scrollY > 8);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
  }

  const burger = $("#burger"), nav = $("#nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", e => {
      if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  const filters = $("#filters");
  if (filters) filters.addEventListener("click", e => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    renderWork(b.dataset.cat);
  });

  const faq = $("#faqList");
  if (faq) faq.addEventListener("toggle", e => {
    if (e.target.open) faq.querySelectorAll("details").forEach(d => { if (d !== e.target) d.open = false; });
  }, true);

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-chat]");
    if (t) { e.preventDefault(); cbOpen(); }
  });

  initForms();
}

document.addEventListener("DOMContentLoaded", () => {
  try { initForms(); } catch (e) {}
buildMarquee("mq1t", TOOLS_A);
  buildMarquee("mq2t", TOOLS_B);
  renderFixes(); renderFilters(); renderWork("all"); renderProject(); renderWho();
  renderProcess(); renderAbout(); renderReviews(); renderFAQ();
  renderWhen(); renderChecklist();
  initChrome();
  observeReveals();
});

