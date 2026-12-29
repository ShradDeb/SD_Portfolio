{
const S = window.SITE, $ = i => document.getElementById(i);
const e = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Content ---------- */
const pts = a => `<ul class="pts">${a.map(x => `<li>${e(x)}</li>`).join('')}</ul>`;
const panel = p => `<article class="w stage" id="${e(p.id)}"><div><h2>${e(p.title)}</h2><small>${e(p.when)}</small><p class="lead">${e(p.lead)}</p>
<div class="nums">${p.stats.map(s => `<div><b>${e(s[0])}</b><span>${e(s[1])}</span></div>`).join('')}</div>
<details><summary>How it was done</summary>${pts(p.points)}<small>${e(p.stack)}</small></details>${p.note ? `<small>${e(p.note)}</small>` : ''}</div><div class="slot" data-shape="${e(p.shape)}"></div></article>`;
$('p0').innerHTML = S.projects.slice(0, 1).map(panel).join('');
$('p1').innerHTML = S.projects.slice(1).map(panel).join('');
$('more').innerHTML = S.more.map(m => `<div><h3>${e(m[0])}</h3><small>${e(m[1])}</small><p>${e(m[2])}</p></div>`).join('');
$('jobs').innerHTML = S.jobs.map((j, i) => `<details${i ? '' : ' open'} id="job-${i}"><summary><div><h3>${e(j.org)}</h3><small>${e(j.role)}, ${e(j.when)}</small></div><div class="n">${j.stat ? `<b>${e(j.stat)}</b><small>${e(j.what)}</small>` : ''}</div></summary>${pts(j.points)}</details>`).join('');
$('sk').innerHTML = S.skills.map(s => `<div><dt>${e(s[0])}</dt><dd>${e(s[1])}</dd></div>`).join('');
$('ed').innerHTML = S.education.map(d => `<li><b>${e(d[0])}</b><span>${e(d[1])}</span><span class="dim">${e(d[2])}</span></li>`).join('');
$('upd').textContent = 'Updated ' + S.updated;
$('news').innerHTML = S.updates.map(u => `<li><span class="dim">${e(u[0])}</span><br><a href="${e(u[2])}">${e(u[1])}</a></li>`).join('');

/* ---------- Ask: TF-IDF retrieval over the resume ---------- */
const docs = [];
S.projects.forEach(p => { const src = [p.title, '#' + p.id]; docs.push([p.lead, src, p.when + ' ' + p.stack]); p.points.forEach(t => docs.push([t, src, p.when])) });
S.more.forEach(m => docs.push([m[2], [m[0], '#more'], m[0]]));
S.jobs.forEach((j, i) => j.points.forEach(t => docs.push([t, [`${j.org}, ${j.role}`, '#job-' + i], j.org + ' ' + j.role])));
S.skills.forEach(s => docs.push([s[1], ['Skills: ' + s[0], '#skills'], s[0]]));
S.education.forEach(d => docs.push([`${d[0]}, ${d[1]}, ${d[2]}`, ['Education', '#education'], 'education degree study university']));
const STOP = new Set('a an and are as at be by did do does for from had has have her how i in is it its me my of on or she that the their them they this to was were what when where which who with you your any about experience experienced work worked know use used tell can ever'.split(' '));
const stem = w => w.length < 4 ? w : w.replace(/(ations?|ating|ated|ates?|ers?|ing|ed|es|s|e)$/, '');
const words = s => (s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/a\/b|[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(stem);
// Related words, so a question need not use the resume's own vocabulary
const NEAR = { llm: 'rubrics guardrails prompt bedrock qwen2', genai: 'llm rag guardrails prompt', generative: 'llm rag bedrock', semiconductor: 'wafer micron chip die wet', chip: 'wafer semiconductor steiner', healthcare: 'clinical ray imaging medications insulin patient pharmacists medical', health: 'clinical imaging medications insulin patient', medical: 'clinical ray imaging medications insulin', cloud: 'aws gcp bigquery bedrock', platforms: 'aws gcp', leadership: 'led owned roadmap partnerships stakeholder', lead: 'led owned roadmap', team: 'partnerships led', manage: 'roadmap owned stakeholder', experiment: 'tests hypothesis quasi', statistics: 'statistical hypothesis tests', production: 'deployed maintained monitoring', deploy: 'deployed maintained', mlops: 'deployed maintained monitoring airflow', rag: 'retrieved chunks citations', search: 'retrieved chunks', embeddings: 'minilm', vision: 'imaging ray', dashboards: 'tableau', safety: 'guardrails unsafe escalates', responsible: 'guardrails unsafe', school: 'university', degree: 'university', nlp: 'emotion review idf', reinforcement: 'policy', pipelines: 'etl airflow automated' };
const near = {}; for (const k in NEAR) near[stem(k)] = words(NEAR[k]);
const tf = docs.map(d => { const m = {}; for (const w of words(d[0])) m[w] = (m[w] || 0) + 1; for (const w of words(d[1][0] + ' ' + d[2])) m[w] = (m[w] || 0) + .5; return m });
const df = {}; tf.forEach(m => { for (const w in m) df[w] = (df[w] || 0) + 1 });
const idf = w => Math.log(1 + docs.length / df[w]);
const len = tf.map(m => Math.hypot(...Object.keys(m).map(w => m[w] * idf(w))));
function ask(q) {
  const v = {}; for (const w of words(q)) { if (df[w]) v[w] = 1; for (const n of near[w] || []) if (df[n] && !v[n]) v[n] = .35 }
  const ql = Math.hypot(...Object.keys(v).map(w => v[w] * idf(w))) || 1;
  const top = tf.map((m, i) => [Object.keys(v).reduce((s, w) => s + (m[w] || 0) * v[w] * idf(w) ** 2, 0) / ql / len[i], i]).sort((a, b) => b[0] - a[0]).filter(x => x[0] > .08).slice(0, 3);
  $('hits').innerHTML = top.map(([s, i]) => { const [t, src] = docs[i];
    const m = t.split(/(a\/b|[\p{L}0-9]+)/iu).map((x, k) => k % 2 && v[words(x)[0]] ? `<mark>${e(x)}</mark>` : e(x)).join('');
    return `<li><div><p>${m}</p><small><a href="${e(src[1])}">${e(src[0])}</a></small></div><div class="sim">Similarity ${s.toFixed(2)}<i style="--s:${Math.min(100, s * 100)}%"></i></div></li>` }).join('')
    || (q.trim() ? '<li><p>Nothing in my résumé matches that closely enough to quote. Email me and ask.</p></li>' : '');
}
$('chips').innerHTML = S.asks.map(a => `<button type="button" class="pill q">${e(a)}</button>`).join('');
$('chips').onclick = v => { const b = v.target.closest('button'); if (b) { $('q').value = b.textContent; ask(b.textContent) } };
$('q').oninput = () => ask($('q').value);
$('qf').onsubmit = v => { v.preventDefault(); ask($('q').value) };
$('hits').onclick = v => { const h = v.target.closest('a')?.getAttribute('href'); if (h?.startsWith('#job-')) $(h.slice(1)).open = true };
const hot = window.claude?.hot, begin = d => { $('q').value = d?.q ?? S.asks[0]; ask($('q').value) };
const FIELDS = ['mn', 'me', 'mm'];
hot?.snapshot?.(() => ({ q: $('q').value, form: FIELDS.map(i => $(i).value), open: $('meet').open }));
const restore = d => { if (d?.q == null) return; begin(d); d.form?.forEach((v, i) => $(FIELDS[i]).value = v); if (d.open && !$('meet').open) $('meet').showModal() };
begin(hot?.data); restore(hot?.data); hot?.ready?.(restore);

/* ---------- Book a 1:1 ---------- */
const MAIL = 'debatashraddha@gmail.com', say = t => $('mr').textContent = t;
$('book').onclick = () => { say(''); $('meet').showModal() };
$('mx').onclick = () => $('meet').close();
$('meet').onclick = v => { if (v.target === $('meet')) $('meet').close() };
$('mf').onsubmit = async v => {
  v.preventDefault(); if ($('mh').value) return;
  const [name, email, message] = FIELDS.map(i => $(i).value.trim());
  if (!name || !message) return say('Please fill in every field.');
  if (!S.bookingEndpoint) {
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent('1:1 request from ' + name)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
    return say(`Almost there. Your request is in an email draft: press send in your email app. If no draft opened, write to ${MAIL}.`);
  }
  $('ms').disabled = true; say('Sending…');
  try {
    const r = await fetch(S.bookingEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email, message, subject: '1:1 request from ' + name }) });
    if (!r.ok) throw r.status;
    $('mf').reset(); say('Request sent. I will reply by email.');
  } catch { say(`That did not go through. Please try again, or write to ${MAIL}.`) }
  $('ms').disabled = false;
};

/* ---------- Routing: iterated 1-Steiner heuristic over the Hanan grid ---------- */
const svg = $('net'), G = 26, start = [[.1, .2], [.3, .75], [.42, .16], [.52, .5], [.66, .86], [.72, .28], [.9, .6], [.16, .5], [.88, .12]];
let pins = start.map(p => [...p]), cols = 20, rows = 16, steiner = true, drag = -1;
const at = p => [1 + Math.round(p[0] * (cols - 2)), 1 + Math.round(p[1] * (rows - 2))], d = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
function tree(n) {
  const E = [], best = n.map(p => [d(p, n[0]), 0]), out = new Set(n.keys()); let L = 0; out.delete(0);
  while (out.size) { let k = -1; for (const i of out) if (k < 0 || best[i][0] < best[k][0]) k = i; out.delete(k); L += best[k][0]; E.push([best[k][1], k]); for (const i of out) { const q = d(n[i], n[k]); if (q < best[i][0]) best[i] = [q, k] } }
  return { L, E };
}
function route(P) {
  let n = [...P], t = tree(n);
  for (let r = 0; r < P.length; r++) {
    let b = null;
    for (const x of new Set(P.map(p => p[0]))) for (const y of new Set(P.map(p => p[1]))) { const q = tree([...n, [x, y]]); if (q.L < (b ? b.L : t.L)) b = { L: q.L, c: [x, y] } }
    if (!b) break; n.push(b.c); t = tree(n);
    for (let i = n.length - 1; i >= P.length; i--) if (t.E.filter(x => x.includes(i)).length < 3) { const m = n.filter((_, j) => j !== i), u = tree(m); if (u.L <= t.L) { n = m; t = u } }
  }
  return { n, ...t };
}
function draw() {
  const w = svg.clientWidth, h = svg.clientHeight; if (!w) return;
  cols = Math.floor(w / G); rows = Math.floor(h / G); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const X = x => x * G + (w - cols * G) / 2, Y = y => y * G + (h - rows * G) / 2, P = pins.map(at), m = tree(P), s = route(P), r = steiner ? s : { n: P, ...m };
  const wires = r.E.map(([a, b]) => { const p = r.n[a], q = r.n[b]; return `M${X(p[0])} ${Y(p[1])}H${X(q[0])}V${Y(q[1])}` }).join('');
  const f = document.activeElement?.dataset?.i;
  svg.innerHTML = `<defs><pattern id="dot" width="${G}" height="${G}" patternUnits="userSpaceOnUse" x="${X(0) - G / 2}" y="${Y(0) - G / 2}"><circle cx="${G / 2}" cy="${G / 2}" r="1.2" fill="var(--line)"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#dot)"/><path d="${wires}" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + r.n.slice(P.length).map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="var(--hot)"/>`).join('')
    + P.map((p, i) => `<g class="pin" data-i="${i}" tabindex="0" role="button" aria-label="Pin ${i + 1}, arrow keys move it"><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="23" fill="transparent"/><rect class="p" x="${X(p[0]) - 10}" y="${Y(p[1]) - 10}" width="20" height="20" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="3.5"/></g>`).join('');
  if (f != null) svg.querySelector(`[data-i="${f}"]`)?.focus({ preventScroll: true });
  const cut = m.L ? Math.round((1 - s.L / m.L) * 100) : 0;
  $('read').textContent = `${r.L} units of wire. ` + (steiner ? (cut ? `Junctions save ${cut}%.` : 'Junctions save nothing here.') : (cut ? `Junctions would save ${cut}%.` : 'Junctions would not help.'));
}
const c01 = x => Math.max(0, Math.min(1, x));
svg.addEventListener('pointerdown', v => { const g = v.target.closest('.pin'); if (g) { drag = +g.dataset.i; v.preventDefault() } });
// Listeners sit on window because every redraw replaces the pin being dragged
addEventListener('pointermove', v => { if (drag < 0) return; const b = svg.getBoundingClientRect(); pins[drag] = [c01((v.clientX - b.left) / b.width), c01((v.clientY - b.top) / b.height)]; draw() });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => drag = -1);
svg.addEventListener('touchmove', v => { if (drag >= 0) v.preventDefault() }, { passive: false });
svg.addEventListener('keydown', v => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[v.key], i = v.target.dataset?.i; if (!k || i == null) return; v.preventDefault(); const a = at(pins[i]); pins[i] = [c01((a[0] + k[0] - 1) / (cols - 2)), c01((a[1] + k[1] - 1) / (rows - 2))]; draw() });
const mode = b => { steiner = b; $('st').setAttribute('aria-pressed', b); $('mst').setAttribute('aria-pressed', !b); draw() };
$('st').onclick = () => mode(true); $('mst').onclick = () => mode(false);
$('new').onclick = () => { const u = []; while (u.length < 9) { const p = [Math.random(), Math.random()]; if (u.every(q => d(at(p), at(q)) > 3)) u.push(p) } pins = u; draw() };
const ro = new ResizeObserver(draw); ro.observe(svg); draw();

/* ---------- Particles: one set of points, a shape per section ---------- */
const NX = 224, NZ = 84, N = NX * NZ, R = Math.random, gauss = () => (R() + R() + R() + R() - 2) / 1.15;
// Loss surface. Same function feeds the drawing and the descent.
const HILLS = [[-1.25, .1, .62, .5], [.95, -.45, .52, .45], [.1, .55, .38, .5], [-.35, -.6, -.42, .42], [.55, .35, -.62, .4], [-1.9, -.5, -.3, .5], [1.75, .4, .42, .5], [-.65, .5, -.28, .33]];
const loss = (x, z) => HILLS.reduce((s, [a, b, h, r]) => s + h * Math.exp(-((x - a) ** 2 + (z - b) ** 2) / (r * r)), 0) + .05 * Math.sin(5 * x) * Math.cos(4 * z) + .8;
const make = f => { const a = new Float32Array(N * 4); for (let i = 0; i < N; i++) a.set(f(i, i / N), i * 4); return a };
const GREY = -1;
// Each shape returns [x, y, z, tone]. Tone 0..1 runs through the colour ramp, -1 is graphite.
const shapes = {
  land: make(i => { const x = ((i % NX) / (NX - 1) - .5) * 5.2, z = ((i / NX | 0) / (NZ - 1) - .5) * 2.7, y = loss(x, z) - .8; return [x, y, z, c01(.42 + y * .85)] }),
  chip: (() => { const g = route(start.map(at)), seg = [];
    const U = p => [(p[0] / cols - .5) * 1.7, (p[1] / rows - .5) * 1.7];
    for (const [a, b] of g.E) { const p = U(g.n[a]), q = U(g.n[b]); seg.push([p[0], p[1], q[0], p[1]], [q[0], p[1], q[0], q[1]]) }
    const L = seg.map(s => Math.abs(s[2] - s[0]) + Math.abs(s[3] - s[1])), T = L.reduce((a, b) => a + b), P = start.map(at).map(U), q = Math.round(Math.sqrt(N * .5));
    return make((i, u) => {
      if (u < .5) return [((i % q) / (q - 1) - .5) * 2, -.12, ((i / q | 0) / (q - 1) - .5) * 2, GREY];
      if (u < .6) { const s = R() * 4 | 0, k = R() * 2 - 1, y = -.12 - R() * .12; return s < 2 ? [k, y, s ? 1 : -1, GREY] : [s < 3 ? 1 : -1, y, k, GREY] }
      if (u < .87) { let k = R() * T, j = 0; while (k > L[j] && j < seg.length - 1) k -= L[j++]; const s = seg[j], f = L[j] ? k / L[j] : 0, w = (R() - .5) * .045, h = s[1] === s[3], x = s[0] + (s[2] - s[0]) * f + (h ? 0 : w), z = s[1] + (s[3] - s[1]) * f + (h ? w : 0); return [x, .14 + R() * .02, z, c01((x + 1) / 2)] }
      const p = P[i % P.length], y = R() * .3 - .12; return [p[0] + (R() - .5) * .1, y, p[1] + (R() - .5) * .1, c01((p[0] + 1) / 2)] }) })(),
  vial: (() => { const prof = [[0, -.95], [.46, -.95], [.5, -.9], [.5, .32], [.44, .45], [.22, .56], [.2, .66], [.29, .67], [.29, .9], [.27, .93], [0, .93]];
    const L = prof.slice(1).map((p, i) => Math.hypot(p[0] - prof[i][0], p[1] - prof[i][1]) * (p[0] + prof[i][0] + .1)), T = L.reduce((a, b) => a + b);
    return make((i, u) => { const a = R() * 6.2832;
      if (u < .5) { let k = R() * T, j = 0; while (k > L[j] && j < L.length - 1) k -= L[j++]; const f = k / L[j], r = prof[j][0] + (prof[j + 1][0] - prof[j][0]) * f, y = prof[j][1] + (prof[j + 1][1] - prof[j][1]) * f; return [r * Math.cos(a), y, r * Math.sin(a), GREY] }
      if (u < .62) { const r = .45 * Math.sqrt(R()); return [r * Math.cos(a), -.05, r * Math.sin(a), .12] }
      const r = .45 * R() ** .35, y = -.9 + R() * .85; return [r * Math.cos(a), y, r * Math.sin(a), c01((y + .95) * .5)] }) })(),
  pages: (() => { const K = 5, LN = 17, words = [];
    for (let l = 0; l < LN; l++) { const w = []; let x = -.56; const end = l % 6 === 5 ? .1 : .56; while (x < end) { const n = .05 + R() * .16; w.push([x, Math.min(x + n, end)]); x += n + .035 } words.push(w) }
    return make((i, u) => { const pg = i % K, z = (pg - 2) * .34, near = pg === 3;
      if (u < .22) { const s = R() * 4 | 0, k = R() * 2 - 1; return s < 2 ? [k * .68, s ? .92 : -.92, z, GREY] : [s < 3 ? .68 : -.68, k * .92, z, GREY] }
      const l = R() * LN | 0, w = words[l], q = w[R() * w.length | 0], hit = near && l > 5 && l < 9; return [q[0] + R() * (q[1] - q[0]) + 0, .78 - l * .097 + R() * .03, z + (hit ? .12 : 0), hit ? c01(.35 + (q[0] + .56) * .55) : GREY] }) })(),
  clusters: (() => { const C = [[-.45, .3, .1, .42, .4, .02], [.5, .42, -.3, .27, .2, .3], [.38, -.42, .3, .22, .14, .55], [-.5, -.55, -.35, .18, .1, .72], [.02, -.1, -.75, .15, .07, .88], [.86, 0, .25, .11, .05, 1], [-.92, -.1, .5, .1, .04, .42]];
    return make((i, u) => { let j = 0, k = u; while (j < 6 && k > C[j][4]) k -= C[j++][4]; const c = C[j]; return [c[0] + gauss() * c[3], c[1] + gauss() * c[3], c[2] + gauss() * c[3], c[5]] }) })(),
  wafer: make((i, u) => { if (u < .06) { const a = R() * 6.2832; return [Math.cos(a), R() * .03, Math.sin(a), GREY] }
    for (;;) { const x = R() * 2 - 1, z = R() * 2 - 1, r = Math.hypot(x, z), g = v => { const f = (v * 6.5 + 20) % 1; return f > .07 && f < .93 }; if (r > .97 || !g(x) || !g(z) || (z > .92 && Math.abs(x) < .06)) continue; return [x, 0, z, .5 + .5 * Math.sin(3.2 * x + 2.2 * z + 1.5 * r)] } }),
  bowl: make(i => { const r = Math.sqrt((i + .5) / N) * 1.5, a = i * 2.39996; return [r * Math.cos(a), r * r * .55 - .55, r * Math.sin(a), c01(r / 1.5)] })
};
// Resting pose per shape: tilt, turn, spin per second, sway
const pose = { land: [.62, 0, 0, .07], chip: [.72, .6, 0, .35], vial: [.2, 0, .25, 0], pages: [.12, -.62, 0, .16], clusters: [.15, 0, .12, 0], wafer: [.95, 0, .1, 0], bowl: [.5, 0, .1, 0] };
const cv = $('sky'), gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
if (!gl) document.documentElement.classList.add('nogl'), $('loss').textContent = '', $('again').hidden = true;
else {
  const prog = gl.createProgram(), add = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(prog, o) };
  add(gl.VERTEX_SHADER, `attribute vec4 a,b;attribute float r;uniform float m,t,unit,size,fade,dark;uniform vec2 res,c,rot;varying vec4 col;
vec3 ramp(float k){if(k<-.5)return mix(vec3(.44,.44,.47),vec3(.62,.62,.66),dark);
 vec3 A=mix(vec3(0.,.52,.62),vec3(.2,.86,.9),dark),B=mix(vec3(.08,.32,.95),vec3(.33,.55,1.),dark),C=mix(vec3(.9,.13,.42),vec3(1.,.36,.6),dark),D=mix(vec3(.96,.55,.05),vec3(1.,.76,.3),dark);
 return k<.33?mix(A,B,k/.33):k<.68?mix(B,C,(k-.33)/.35):mix(C,D,(k-.68)/.32);}
void main(){float s=smoothstep(0.,1.,clamp(m*1.6-r*.6,0.,1.));vec3 p=mix(a.xyz,b.xyz,s);
 p+=vec3(sin(r*91.+t),cos(r*57.+t),sin(r*33.-t))*s*(1.-s)*.7;
 float cy=cos(rot.y),sy=sin(rot.y),cx=cos(rot.x),sx=sin(rot.x);
 p=vec3(p.x*cy+p.z*sy,p.y,p.z*cy-p.x*sy);p=vec3(p.x,p.y*cx-p.z*sx,p.z*cx+p.y*sx);
 float k=4./(4.-p.z);vec2 q=(c+vec2(p.x,-p.y)*unit*k)/res*2.-1.;
 gl_Position=vec4(q.x,-q.y,0.,1.);gl_PointSize=size*k*(.8+.4*r);
 col=vec4(mix(ramp(a.w),ramp(b.w),s),fade*clamp(.72+p.z*.32,.28,1.)*(a.w<-.5&&b.w<-.5?.6:1.));}`);
  add(gl.FRAGMENT_SHADER, `precision mediump float;varying vec4 col;uniform vec4 flat4;void main(){float d=length(gl_PointCoord-.5);float k=smoothstep(.5,.32,d);gl_FragColor=flat4.a>0.?vec4(flat4.rgb,flat4.a*k):vec4(col.rgb,col.a*k);}`);
  ['a', 'b', 'r'].forEach((n, i) => gl.bindAttribLocation(prog, i, n)); gl.linkProgram(prog); gl.useProgram(prog);
  const U = {}; for (const n of ['m', 't', 'unit', 'size', 'fade', 'dark', 'res', 'c', 'rot', 'flat4']) U[n] = gl.getUniformLocation(prog, n);
  const buf = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b };
  const vb = {}; for (const k in shapes) vb[k] = buf(shapes[k]);
  const rnd = buf(Float32Array.from({ length: N }, R)), trailBuf = gl.createBuffer(), zero = buf(new Float32Array(4000));
  gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const bind = (loc, b, n) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0) };
  const slots = [...document.querySelectorAll('.slot')].map(el => ({ el, k: el.dataset.shape }));
  let dark = 0, ink = [0, 0, 0];
  const theme = () => { ink = getComputedStyle(document.body).color.match(/[\d.]+/g).slice(0, 3).map(x => x / 255); dark = ink[0] > .5 ? 1 : 0 };
  theme(); const mo = new MutationObserver(theme); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

  // Gradient descent with momentum
  let trail = [], ball = null;
  const drop = (x, z) => { ball = { x, z, vx: 0, vz: 0, n: 0 }; trail = [[x, loss(x, z), z]]; if (still) while (ball) step() };
  function step() {
    const b = ball, h = .001, gx = (loss(b.x + h, b.z) - loss(b.x - h, b.z)) / (2 * h), gz = (loss(b.x, b.z + h) - loss(b.x, b.z - h)) / (2 * h);
    b.vx = .9 * b.vx - .0016 * gx; b.vz = .9 * b.vz - .0016 * gz; b.x = Math.max(-2.5, Math.min(2.5, b.x + b.vx)); b.z = Math.max(-1.3, Math.min(1.3, b.z + b.vz)); b.n++;
    const y = loss(b.x, b.z); trail.push([b.x, y, b.z]);
    const done = b.n > 60 && Math.hypot(b.vx, b.vz) < .0004 || b.n > 600;
    if (done || b.n % 6 === 0) $('loss').textContent = done ? `Settled at loss ${y.toFixed(2)} after ${b.n} steps. Click the surface to try elsewhere.` : `Step ${b.n}, loss ${y.toFixed(2)}`;
    if (done) ball = null;
  }
  let mx = 0, my = 0, view = null;
  addEventListener('pointermove', v => { mx = v.clientX / innerWidth - .5; my = v.clientY / innerHeight - .5 }, { passive: true });
  const project = ([x, y, z]) => { const [rx, ry] = view.rot, X = x * Math.cos(ry) + z * Math.sin(ry), Z = z * Math.cos(ry) - x * Math.sin(ry), Y = y * Math.cos(rx) - Z * Math.sin(rx), W = Z * Math.cos(rx) + y * Math.sin(rx), k = 4 / (4 - W); return [view.c[0] + X * view.unit * k, view.c[1] - Y * view.unit * k] };
  $('land').onclick = v => { if (!view) return; let best = 1e9, hit; const a = shapes.land; for (let i = 0; i < N; i++) { const p = [a[i * 4], a[i * 4 + 1], a[i * 4 + 2]], q = project(p), D = (q[0] - v.clientX) ** 2 + (q[1] - v.clientY) ** 2; if (D < best) { best = D; hit = p } } drop(hit[0], hit[2]) };
  $('again').onclick = () => { const s = Math.min(2.2, innerWidth / 2 / (view?.unit || 300) * .8); drop((R() * 2 - 1) * s, (R() * 2 - 1) * 1.1) };

  let last = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) return;
    const T = still ? 0 : now / 1000, dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr) }
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const at = slots.map(s => { const r = s.el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * (s.k === 'land' ? .6 : s.k === 'bowl' ? .56 : .5), unit: s.k === 'land' ? Math.max(r.width / 4.3, r.height / 1.75) : s.k === 'bowl' ? Math.min(r.width / 3.6, r.height / 2.5) : Math.min(r.width, r.height) / (s.k === 'chip' ? 2.75 : 2.35) } });
    const mid = H / 2; let i = 0; while (i < at.length - 2 && at[i + 1].y <= mid) i++;
    const A = at[i], B = at[i + 1], gap = B.y - A.y, u = c01((c01((mid - A.y) / gap) - .3) / .4), m = still ? Math.round(u) : u, ee = m * m * (3 - 2 * m), mix = (p, q) => p + (q - p) * ee;
    const Pa = pose[slots[i].k], Pb = pose[slots[i + 1].k], turn = p => p[1] + (T * p[2]) % 6.2832 + Math.sin(T * .35) * p[3] + (still ? 0 : mx * .22);
    const dim = Math.abs(2 * ee - 1), far = gap > H * 1.5, low = W < 821 ? .12 : .6;
    view = { c: [mix(A.x, B.x), mix(A.y, B.y)], unit: mix(A.unit, B.unit), rot: [mix(Pa[0], Pb[0]) + (still ? 0 : my * .12), mix(turn(Pa), turn(Pb))] };
    if (view.c[1] < -H || view.c[1] > 2 * H) return;
    gl.uniform1f(U.m, m); gl.uniform1f(U.t, T); gl.uniform1f(U.unit, view.unit); gl.uniform1f(U.size, dpr * (W < 821 ? 2 : 2.5)); gl.uniform1f(U.fade, far ? c01(1 - 8 * Math.min(m, 1 - m)) : low + (1 - low) * dim); gl.uniform1f(U.dark, dark);
    gl.uniform2f(U.res, W, H); gl.uniform2f(U.c, ...view.c); gl.uniform2f(U.rot, ...view.rot); gl.uniform4f(U.flat4, 0, 0, 0, 0);
    bind(0, vb[slots[i].k], 4); bind(1, vb[slots[i + 1].k], 4); bind(2, rnd, 1); gl.drawArrays(gl.POINTS, 0, N);
    if (i === 0 && m < .3) {
      if (ball && now - last > 14) { last = now; step(); if (ball) step() }
      if (trail.length) { const L = Float32Array.from(trail.flatMap(p => [p[0], p[1] - .775, p[2], 0])), n = trail.length; gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf); gl.bufferData(gl.ARRAY_BUFFER, L, gl.DYNAMIC_DRAW); bind(0, trailBuf, 4); bind(1, trailBuf, 4); bind(2, zero, 1); gl.uniform1f(U.m, 0);
        gl.uniform4f(U.flat4, ...ink, 1 - m / .3); gl.uniform1f(U.size, dpr * 5); gl.drawArrays(gl.POINTS, 0, n); gl.uniform1f(U.size, dpr * 24); gl.drawArrays(gl.POINTS, n - 1, 1) }
    }
  }
  drop(-1.05, .02); requestAnimationFrame(frame);
}
const jump = () => { if (location.hash === '#book') return $('book').click(); const t = location.hash.length > 1 && $(location.hash.slice(1)); if (t) { if (t.tagName === 'DETAILS') t.open = true; t.scrollIntoView() } };
jump();
}
