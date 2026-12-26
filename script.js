{
// ---------------- Edit your content here ----------------
const GH = 'https://github.com/somanath-reddy-alamuru/';
const RIQ = GH + 'HCL-Hackathon-indrajit';
const CV = 'assets/Alamuru_Somanath_Reddy_Resume.pdf';
const MAIL = 'alamurusomanathreddy@gmail.com';

// Every numbered mark on the page opens one of these: [title, what it shows, link]
const sources = {
  1: ['ResearchIQ test results', '18 questions, run on 10 December 2026. 103 claims were generated, and the 3 that failed the quote check were dropped. The README lists every score, including the weak ones.', RIQ + '#results-core-set'],
  2: ['How ResearchIQ works', 'The README follows a question from the router through search, answering and checking.', RIQ + '#architecture'],
  3: ['Who built what', 'The README assigns every file to one team member. Reading PDFs, the database, the index build and deployment are listed under Somanath.', RIQ + '#project-structure-and-ownership'],
  4: ['SQL notebook', 'The code, the database, and all eight test questions with their saved output.', GH + 'nl-sql-agentic-assistance'],
  5: ['Helpdesk code', 'The Spring Boot backend, React frontend and Python service, with the 22 support articles it searches.', GH + 'helpdesk'],
  6: ['Promo Finder code', 'The README explains each step and how to run the included demo script without an API key.', GH + 'kuku-promo-finder'],
  7: ['Aria code', 'The README lists every tool, the known limits and the bugs that were fixed.', GH + 'aria-voice-companion'],
  8: ['Résumé', 'Education, internship and results are listed in the PDF.', CV],
  9: ['Food project files', 'These numbers come from the project’s saved results. The code isn’t public, so email me if you’d like to go through it.', 'mailto:' + MAIL],
  11: ['Bus tracker project files', 'The stops, routes and arrival rule come from the project’s own code. It’s a team project that isn’t public on my GitHub, so email me if you’d like to talk through it.', 'mailto:' + MAIL],
  10: ['ResearchIQ library page', 'The live app lists all ten papers with their page, text chunk and figure counts.', 'https://hcl-hackathon-indrajit.vercel.app/']
};

const routes = [
  ['Lookup', 'How does this paper split documents?', ['Search by meaning and by keyword', 'Merge both lists and rerank', 'Write claims, each with an exact quote', 'Check every quote and number in code'], 'Right paper found: 5 of 5'],
  ['Visual', 'What does Figure 2 show?', ['Find the figure by its number', 'Load the image, caption and nearby text', 'Read the image with a vision model', 'Label the answer as an AI reading'], 'Right paper found: 4 of 4'],
  ['Compare', 'How do these two methods differ?', ['Search each paper on 7 dimensions', 'Check each cell against its source', 'Build the comparison table', 'Add trade-offs and limitations'], 'Evidence found: 43%'],
  ['Not in library', 'Tell me about a paper you don’t have', ['Notice that the paper isn’t loaded', 'Say so, and list the papers it has'], 'See the screenshot above']
];

const shots = [
  ['assets/shot-ask.webp', 'ResearchIQ replying that Self-RAG is not one of the papers in its collection, and listing the ten it has', 'I asked about a paper it doesn’t have. It told me, instead of guessing.'],
  ['assets/shot-scores.webp', 'ResearchIQ evaluation page with recall at 82%, claims passing the citation check at 97% and abstention accuracy at 87%', 'The app publishes its own test scores, including the ones that need work.']
];

// [title, status, text, honest note, tech, source, links, size, picture, caption]
const bars = [['Screen time', .98], ['Protein per kg', .81], ['Protein', .59], ['7-day weight', .58]];
const projects = [
  ['AI helpdesk', 'Runs locally', 'Reads a support ticket, searches 22 help articles, and suggests a category, a priority and a reply.', 'If no article matches, it doesn’t ask the model at all. It hands the ticket to a person.', 'Spring Boot, React, TypeScript, FastAPI, LangGraph, MySQL', 5, [['View on GitHub', GH + 'helpdesk']], 'w3',
    '<ol class="flow"><li>A ticket comes in</li><li>Search 22 help articles</li><li class="split"><span><b>Match</b>Suggest a reply</span><span><b>No match</b>Send to a person</span></li></ol>', 'How a ticket moves through it'],
  ['Questions to SQL', 'Notebook', 'Type a question in English, get a SQL query and its result from a small shop database.', 'It sends the whole schema to the model. That’s fine for eight tables, and wouldn’t scale to hundreds.', 'Python, Gemini, SQLite, Pandas', 4, [['View on GitHub', GH + 'nl-sql-agentic-assistance']], 'w3',
    '<div class="sql"><p>Which products have less than 20 units in stock?</p><p class="row head"><span>Product</span><span>In stock</span></p><p class="row"><span>Samsung Galaxy M14</span><b>5</b></p><p class="row"><span>Boldfit Yoga Mat</span><b>1</b></p></div>', 'Saved output from the notebook, sample data'],
  ['Explainable food advice', 'College project', 'Predicts next-day health signals and shows which habits pushed each prediction.', 'It uses synthetic data and the accuracy was mixed, so it’s a study in explaining models, not health advice.', 'Random Forest, XGBoost, LSTM, SHAP, LIME', 9, [], 'w2',
    `<div class="shap"><p>What moved next-day glucose</p>${bars.map(([n, v]) => `<div><span>${n}</span><i style="--v:${v * 100}%"></i></div>`).join('')}</div>`, 'Top 4 features by mean SHAP value'],
  ['Promo Finder', 'Runs locally', 'Reads a screenplay and picks the 20 to 60 seconds most likely to hook someone.', 'The model only rates lines. Plain Python sets the timestamps, so they can’t be made up.', 'Python, Streamlit, LLM APIs, pytest', 6, [['View on GitHub', GH + 'kuku-promo-finder']], 'w2',
    '<div class="clip"><p><small>Opens on</small>“Get out of my bakery. Both of you!”</p><p><small>Cuts at</small>“Who told you that, Mira? Your sister?”</p><span>00:26 to 00:55</span></div>', 'Real pick from the demo script, keyword mode'],
  ['Aria', 'Runs locally', 'A voice assistant that sets reminders, takes notes, checks the weather and drafts emails.', 'My favourite bug: it heard its own voice and took it as a command. Now it stops listening while it talks.', 'React, Node.js, Express, Gemini', 7, [['View on GitHub', GH + 'aria-voice-companion']], 'w2',
    '<img src="assets/shot-aria.webp" alt="" loading="lazy">', 'Screenshot of the app']
];

const more = [
  ['Clear Energy', 'Dashboard for sites, meters, contracts and invoices. React and Express.', GH + 'clear-energy-platform'],
  ['Care Plan Taskboard', 'Task board for dialysis centre staff. TypeScript, with tests.', GH + 'care_plan_taskboard'],
  ['NeetCode solutions', 'Algorithm practice in C++.', GH + 'neetcode-submissions']
];

const skills = [
  ['AI and search', 'RAG, Hybrid search, BM25, Reranking, Embeddings, LangGraph, Gemini API, ChromaDB'],
  ['Machine learning', 'scikit-learn, XGBoost, Pandas, NumPy, SHAP, LIME'],
  ['Backend', 'Python, FastAPI, Java, Spring Boot, WebSocket, JWT, MySQL, SQLite, Firebase'],
  ['Getting it online', 'Git, Render, Vercel'],
  ['Also know', 'C, C++, PostgreSQL, FAISS']
];

// The ask box searches these: [answer, extra words to match, source]
const facts = [
  ['I’m Alamuru Somanath Reddy, a final-year Computer Science student at NIT Calicut. I mostly work on document search, LLM apps and backends.', 'who introduce yourself name background summary', 8],
  ['I worked with a team on BusSync, a live bus tracker for NIT Calicut: an Android app and a Spring Boot backend. It was a two-month, faculty-guided internship from June to July 2026. You can drive the bus further down this page.', 'internship intern experience job role company campus work professional built build nit calicut bus bussync tracker', 8],
  ['The bus app divides the road distance left by an average speed of 5 metres a second. Buses go out and back on the same road, so it includes the turn at each end.', 'eta arrival time calculate distance route map gps live tracking', 11],
  ['ResearchIQ, probably. It answers questions about ten research papers and shows the page, figure or table it used. I built it with three teammates at the HCLTech hackathon in December 2026.', 'best project proud strongest hackathon hcl rag', 2],
  ['In ResearchIQ, plain code checks each claim before you see it. The quote has to exist in the paper and the numbers have to match. Claims that fail get fixed or dropped.', 'hallucination hallucinate making up invent stop prevent trust reliable accuracy verify verification wrong', 2],
  ['We tested ResearchIQ on 18 questions. 100 of 103 claims passed the quote check, and the right passage usually ranked first. It’s a small test set, so treat those as early signs.', 'evaluate evaluation metrics score performance results test measure groundedness numbers', 1],
  ['ResearchIQ struggles when a question spans several papers: it finds only 43% of the evidence. It also answered two questions it should have refused. I’d fix those first.', 'weakness limitation fail failure problem fix next better challenge improve broken doesnt yet working work', 1],
  ['I wrote ResearchIQ’s PDF reading: two-column pages, scans, figures and tables, plus storage and deployment. My teammates built search, answer checking and the interface.', 'contribution own role part responsible personally did pdf ingestion', 3],
  ['Yes, once so far. I led a team of four on ResearchIQ, split the files so nobody blocked anyone, and reviewed and merged the pull requests.', 'leadership leader manage collaboration teamwork lead', 3],
  ['ResearchIQ treats text inside papers as data, not instructions. The team added five checks against prompt injection. We’ve only tested that with two attacks so far, and both were blocked.', 'security secure injection attack guard safety guardrails', 2],
  ['ResearchIQ uses Python, FastAPI, Gemini, ChromaDB, BM25, FlashRank and SQLite, with a Next.js frontend.', 'stack technology tech tools architecture deploy', 2],
  ['My AI helpdesk uses LangGraph to sort tickets using 22 help articles. If nothing matches, it passes the ticket to a person.', 'agent agents agentic langgraph langchain ticket support triage', 5],
  ['I made a small notebook that turns English questions into SQL for an eight-table shop database, using Gemini.', 'sql database text query nl natural language', 4],
  ['For a college project I compared Random Forest, XGBoost and LSTM models, and used SHAP and LIME to explain their predictions. The data was synthetic and the accuracy was mixed.', 'machine learning ml model explainable health nutrition diet deep', 9],
  ['Promo Finder picks 20 to 60 second clips from screenplays. The model rates lines, and Python sets the timestamps.', 'video screenplay script media clip streamlit', 6],
  ['Aria is a voice assistant I built with React and Node.js. It handles reminders, notes, weather and email drafts.', 'voice speech assistant jarvis react node javascript frontend', 7],
  ['Yes, Spring Boot is what I used for the bus tracking and helpdesk backends. I also use FastAPI, MySQL and SQLite.', 'java api server skill backend spring boot fastapi', 8],
  ['Mostly Python, Java and SQL. I use C++ for algorithm practice, and I know C.', 'programming language code skill know cpp python', 8],
  ['My CGPA is 8.06 out of 10 in Computer Science at NIT Calicut. I graduate in 2027.', 'gpa grade marks education degree college university study graduate graduation available', 8],
  ['I ranked 9650 in JEE Advanced 2023 and 6161 in JEE Main.', 'exam rank entrance iit', 8],
  ['I was second runner-up in the Lam Research Challenge 2026, a hardware and software contest.', 'award achievement prize win won competition contest', 8],
  ['Applied AI, mainly. I’m also interested in quantitative finance and markets.', 'interest hobby finance trading fintech why motivation looking want', 8],
  ['Email is best: alamurusomanathreddy@gmail.com. I’m also on LinkedIn and GitHub, linked at the bottom of the page.', 'contact email hire reach phone linkedin talk interview', 8]
];
const hints = ['What’s your best project?', 'What doesn’t work yet?', 'Have you led a team?', 'What did you do at NIT Calicut?'];
// ---------------- End of content ----------------

const $ = id => document.getElementById(id);
const icon = '<svg class="gh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.200 19.500c.5.1.7-.2.7-.5v-1.700c-2.800.6-3.400-1.300-3.400-1.300-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.1-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.8.1-.6.3-1.100.6-1.300-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.2-.4-1.300.1-2.600 0 0 .8-.3 2.700 1a9.400 9.400 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .5 1.300.2 2.400.1 2.600.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.900V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>';
const cite = n => `<a class="cite" data-s="${n}" href="${sources[n][2]}" aria-label="Source ${n}: ${sources[n][0]}">${n}</a>`;

$('projects').innerHTML = projects.map(([t, st, d, h, s, n, l, w, pic, cap]) => `<article class="card ${w}"><figure class="pic">${pic}<figcaption>${cap}</figcaption></figure><div class="ttl"><h3>${t} ${cite(n)}</h3><span>${st}</span></div><p>${d}</p><p class="honest">${h}</p><p class="stack">${s}</p>${l.length ? `<p class="go">${l.map(([a, u]) => `<a href="${u}" aria-label="${a}: ${t}">${icon}${a}</a>`).join('')}</p>` : '<p class="go none">Code isn’t public yet</p>'}</article>`).join('');
$('skills').innerHTML = skills.map(([t, l]) => `<h4>${t}</h4><p class="tags">${l.split(', ').map(x => `<span>${x}</span>`).join('')}</p>`).join('');
$('more').innerHTML = more.map(([t, d, u]) => `<li><a href="${u}"><b>${t}</b><span>${d}</span></a></li>`).join('');

// Screenshot switcher
document.querySelector('.shots .seg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const [src, alt, cap] = shots[b.dataset.shot];
  $('shot').src = src; $('shot').alt = alt; $('shotcap').textContent = cap;
  for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b);
});

// ResearchIQ routes
$('routes').innerHTML = routes.map((r, i) => `<button type="button" data-i="${i}">${r[1]}</button>`).join('');
const show = i => {
  const [name, , steps, note] = routes[i];
  $('rname').textContent = name; $('measured').textContent = note;
  $('steps').innerHTML = steps.map((s, k) => `<li style="--k:${k}">${s}</li>`).join('');
  for (const b of $('routes').children) b.setAttribute('aria-pressed', b.dataset.i == i);
};
$('routes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
show(0);

// Ask box: BM25 over `facts`, with a refusal when too little of the question is covered
const stop = new Set('a an and are about at be been can could did do does done for from give had has have he her him his how i in is it its know me my of on or say she show tell that the their them there they thing this to up us use used using was we were what when where which will with would you your yes also any somanath reddy alamuru please ever live get got much many most make some like ai'.split(' '));
const stem = w => w.length > 4 ? w.replace(/(ations?|ings?|ed|es|e|s)$/, '') : w.replace(/s$/, '');
const words = s => (s.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9+]+/g) || []).filter(w => !stop.has(w)).map(stem);
const docs = facts.map(f => words(f[0] + ' ' + f[1] + ' ' + f[1]));
const avg = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const idf = t => { const n = docs.filter(d => d.includes(t)).length; return Math.log(1 + (docs.length - n + .5) / (n + .5)); };
const search = q => {
  const terms = [...new Set(words(q))];
  if (!terms.length) return /\bwho\b|yourself|about you/i.test(q) ? 0 : -1;
  const total = terms.reduce((n, t) => n + idf(t), 0);
  let best = -1, top = 0;
  docs.forEach((d, i) => {
    let score = 0, seen = 0;
    for (const t of terms) {
      const f = d.filter(x => x === t).length; if (!f) continue;
      seen += idf(t); score += idf(t) * f * 2.2 / (f + 1.2 * (.25 + .75 * d.length / avg));
    }
    if (seen / total >= .5 && score > top) { top = score; best = i; }
  });
  return best;
};
const ask = q => {
  const i = search(q), box = $('answer'), p = document.createElement('p'), who = document.createElement('p');
  who.className = 'asked'; who.textContent = q;
  p.className = 'reply';
  if (i < 0) p.textContent = 'That’s not on this page, so I won’t guess. Email me and I’ll answer it myself.';
  else p.innerHTML = `${facts[i][0]} ${cite(facts[i][2])}`;
  box.replaceChildren(who, p); box.hidden = false;
};
$('hints').innerHTML = hints.map(h => `<button type="button">${h}</button>`).join('');
$('hints').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('q').value = b.textContent; ask(b.textContent); } });
$('ask').addEventListener('submit', e => { e.preventDefault(); const q = $('q').value.trim(); if (q) ask(q); else $('q').focus(); });

// Sources
const dlg = $('src');
for (const c of document.querySelectorAll('.cite')) { c.href = sources[c.dataset.s][2]; c.setAttribute('aria-label', `Source ${c.dataset.s}: ${sources[c.dataset.s][0]}`); }
document.addEventListener('click', e => {
  const c = e.target.closest('.cite');
  if (!c || e.ctrlKey || e.metaKey || e.shiftKey || !dlg.showModal) return;
  e.preventDefault();
  const [t, x, u] = sources[c.dataset.s];
  $('stitle').textContent = t; $('stext').textContent = x; $('slink').href = u;
  $('slink').textContent = u.startsWith('mailto') ? 'Email me' : 'Open source';
  dlg.showModal();
});
$('sclose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

// Light that follows the pointer round panels, and a gentle tilt on the portrait
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = { x: -999, y: -999 };
document.addEventListener('pointermove', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  const c = e.target.closest?.('.card,.ask,.how,.tricky');
  if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--x', `${e.clientX - r.left}px`); c.style.setProperty('--y', `${e.clientY - r.top}px`); }
}, { passive: true });
if (!calm && matchMedia('(hover: hover)').matches) for (const c of document.querySelectorAll('.card')) {
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(1000px) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 5}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 6}deg)`; });
  c.addEventListener('pointerleave', () => { c.style.transform = ''; });
}
const photo = document.querySelector('.photo');
if (!calm && matchMedia('(hover: hover)').matches) {
  photo.addEventListener('pointermove', e => { const r = photo.getBoundingClientRect(); photo.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 9}deg`); photo.style.setProperty('--rx', `${(.5 - (e.clientY - r.top) / r.height) * 7}deg`); });
  photo.addEventListener('pointerleave', () => { photo.style.setProperty('--ry', '0deg'); photo.style.setProperty('--rx', '0deg'); });
}

// Stars: they drift behind the page, then gather into a picture wherever a data-stars box is on screen
const sky = $('sky'), pen = sky.getContext('2d'), N = innerWidth < 760 ? 460 : 980, LOOSE = 130;
const figures = {
  bus: c => { c.lineWidth = 3; c.beginPath(); c.roundRect(28, 52, 244, 112, 24); c.moveTo(28, 122); c.lineTo(272, 122); for (const x of [84, 138, 192]) { c.moveTo(x, 54); c.lineTo(x, 120); } c.stroke(); for (const x of [86, 216]) { c.beginPath(); c.arc(x, 166, 20, 0, 7); c.stroke(); } c.beginPath(); c.arc(256, 142, 5, 0, 7); c.fill(); },
  page: c => { c.lineWidth = 3; c.beginPath(); c.roundRect(62, 14, 132, 176, 12); for (const [y, w] of [[48, 88], [74, 100], [100, 70]]) { c.moveTo(80, y); c.lineTo(80 + w, y); } c.stroke(); c.clearRect(146, 96, 92, 92); c.beginPath(); c.arc(192, 142, 40, 0, 7); c.moveTo(221, 171); c.lineTo(254, 204); c.moveTo(174, 142); c.lineTo(188, 156); c.lineTo(212, 128); c.stroke(); },
  hi: c => { c.font = 'italic 400 210px Newsreader,Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineWidth = 3; c.strokeText('hi', 150, 186); }
};
const outline = {};
const sample = () => { for (const [name, draw] of Object.entries(figures)) {
  const o = document.createElement('canvas'); o.width = 300; o.height = 220; const c = o.getContext('2d', { willReadFrequently: true });
  c.strokeStyle = c.fillStyle = '#000'; c.lineCap = c.lineJoin = 'round'; draw(c);
  const px = c.getImageData(0, 0, 300, 220).data, all = [];
  for (let i = 3; i < px.length; i += 4) if (px[i] > 120) { const n = (i - 3) / 4; all.push([n % 300, Math.floor(n / 300)]); }
  outline[name] = Array.from({ length: N }, (_, i) => all[Math.floor((i * .61803 % 1) * all.length)]);
} };
let stars = [], sw = 0, sh = 0, last = 0;
const seed = () => {
  const d = Math.min(devicePixelRatio || 1, 2); sw = innerWidth; sh = innerHeight;
  sky.width = sw * d; sky.height = sh * d; pen.setTransform(d, 0, 0, d, 0, 0);
  if (!stars.length) stars = Array.from({ length: N }, (_, i) => ({ fx: Math.random(), fy: Math.random(), x: sw * .72, y: sh * .45, r: Math.random() * .9 + .5, v: Math.random() * .00010 + .00003, p: Math.random() * 6.3, warm: Math.random() < .28, a: 0, i }));
};
const spots = [...document.querySelectorAll('[data-stars]')];
const scene = () => {                             // the picture that is most on screen
  let best = null, most = .3;
  for (const el of spots) { const b = el.getBoundingClientRect(); if (!b.height) continue; const v = (Math.min(b.bottom, sh) - Math.max(b.top, 0)) / Math.min(b.height, sh); if (v > most) { most = v; best = [el.dataset.stars, b]; } }
  return best;
};
const paint = (t, jump) => {
  pen.clearRect(0, 0, sw, sh);
  const light = document.documentElement.dataset.theme === 'light', now = scene(), pull = jump ? 1 : .12, top = (scrollY * .12) % sh;
  for (const s of stars) {
    let x = s.fx * sw, y = (s.fy * sh - top + sh) % sh, a = s.i < LOOSE ? (light ? 0 : .35 + .35 * Math.sin(t / 1100 + s.p)) : 0, held = false;
    if (now) {
      const [kind, b] = now;
      if (kind === 'orbit') {
        if (s.i >= LOOSE) { const k = s.i % 3, q = s.p + t / (k ? 9000 : -13000), R = b.width * (.64 + k * .09 + s.r * .02), h = b.width * .5, tilt = k ? -.38 : .32, ox = Math.cos(q) * R, oy = Math.sin(q) * R * .3; x = b.left + b.width / 2 + ox * Math.cos(tilt) - oy * Math.sin(tilt); y = b.top + h * 1.2 + ox * Math.sin(tilt) + oy * Math.cos(tilt); a = (light ? .3 : .3) + .3 * Math.sin(t / 900 + s.p); held = true; }
      } else {
        const z = Math.min(b.width / 300, b.height / 220), [px, py] = outline[kind][s.i];
        x = b.left + (b.width - 300 * z) / 2 + px * z + Math.sin(t / 1300 + s.p) * 1.4; y = b.top + (b.height - 220 * z) / 2 + py * z + Math.cos(t / 1500 + s.p) * 1.4; a = .66 + .3 * Math.sin(t / 800 + s.p); held = true;
        const dx = x - mouse.x, dy = y - mouse.y, m = Math.hypot(dx, dy); if (m < 70) { x += dx / (m || 1) * (70 - m) * .7; y += dy / (m || 1) * (70 - m) * .7; }
      }
    }
    const far = Math.abs(y - s.y) > sh * .6 && !held; s.x += (x - s.x) * (far ? 1 : pull); s.y += (y - s.y) * (far ? 1 : pull); s.a += (a - s.a) * (jump ? 1 : .07);
    if (s.a < .02) continue;
    pen.globalAlpha = Math.min(1, s.a); pen.fillStyle = light ? (s.warm ? '#c8562a' : '#3a4f94') : s.warm ? '#ffb48f' : '#d3ddff';
    pen.beginPath(); pen.arc(s.x, s.y, s.r, 0, 6.3); pen.fill();
  }
  if (!light && !now) { pen.strokeStyle = '#9db4ff'; pen.lineWidth = .7; for (const s of stars) { if (s.i >= LOOSE) break; const d = Math.hypot(s.x - mouse.x, s.y - mouse.y); if (d < 150) { pen.globalAlpha = .4 * (1 - d / 150); pen.beginPath(); pen.moveTo(mouse.x, mouse.y); pen.lineTo(s.x, s.y); pen.stroke(); } } }
  pen.globalAlpha = 1;
};

// The little bus along the bottom shows how far down the page you are
const road = $('road'), van = road.querySelector('.van'); let mark = [], at = 0, was = 0;
const stopsOnRoad = () => {
  road.querySelectorAll('b').forEach(x => x.remove());
  const room = document.documentElement.scrollHeight - innerHeight;
  mark = [...document.querySelectorAll('main > section')].map(x => { const b = document.createElement('b'), p = Math.min(1, Math.max(0, (x.offsetTop - 96) / room)); b.style.left = p * 100 + '%'; road.append(b); return [p, b]; });
};
const roll = jump => {
  const room = document.documentElement.scrollHeight - innerHeight, p = room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0;
  at += (p - at) * (jump ? 1 : .14); if (Math.abs(p - was) > .0008) road.toggleAttribute('data-back', p < was); was = p;
  van.style.transform = `translateX(${at * (road.clientWidth - 40)}px)`; road.style.setProperty('--p', at);
  for (const [m, b] of mark) b.toggleAttribute('data-on', at >= m - .005);
};
const loop = t => {
  if (document.hidden) return;
  const step = Math.min(50, t - last); last = t; for (const s of stars) { s.fx += s.v * step / 16; if (s.fx > 1.01) { s.fx = -.01; s.x = -4; } }
  paint(t); roll(); requestAnimationFrame(loop);
};
sample(); seed(); stopsOnRoad();
if (calm) { const still = () => { paint(0, true); roll(true); }; still(); addEventListener('scroll', still, { passive: true }); }
else { requestAnimationFrame(loop); document.addEventListener('visibilitychange', () => { if (!document.hidden) requestAnimationFrame(loop); }); }
document.fonts?.ready.then(() => { sample(); stopsOnRoad(); if (calm) paint(0, true); });
addEventListener('resize', () => { if (innerWidth !== sw || Math.abs(innerHeight - sh) > 120) { seed(); paint(performance.now(), true); } stopsOnRoad(); });
new ResizeObserver(stopsOnRoad).observe(document.body);

const links = [...document.querySelectorAll('.nav nav a')];
const spy = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) for (const a of links) a.toggleAttribute('data-on', a.hash === '#' + e.target.id); }, { rootMargin: '-45% 0px -50%' });
for (const x of document.querySelectorAll('main > section')) spy.observe(x);

// Theme and copy
$('theme').addEventListener('click', () => {
  const r = document.documentElement, now = r.dataset.theme, flip = () => { r.dataset.theme = now === 'dark' ? 'light' : 'dark'; paint(performance.now(), calm); };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(flip).ready.catch(() => {}); else flip();
  try { localStorage.setItem('theme', now === 'dark' ? 'light' : 'dark'); } catch {}
});
$('copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(MAIL); b.textContent = 'Copied'; } catch { b.textContent = MAIL; }
  setTimeout(() => { b.textContent = 'Copy address'; }, 3000);
});
}
