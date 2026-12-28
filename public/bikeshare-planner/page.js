/* Draws the page. The planning is in planner.js and the wording in text.js. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const TRIPS = [1, 2, 3, 4, 5, 6, 7, 8], VANS = [5, 10, 15, 20, 25, 30];
const FARE = 17.056 / 7.8;                 // 2025 revenue / rides, Toronto Parking Authority annual report
const state = {trips: 2, van: 20, riders: 'low', night: '2025-10-24', station: null};
let data = null, lang = 'en', T = TEXT.en;

const num = v => { const r = Math.abs(v) < 9.95 ? Math.round(v * 10) / 10 : Math.round(v); return (r < 0 ? '−' : '') + (Math.abs(v) < 9.95 ? Math.abs(r).toFixed(1) : Math.abs(r)); };
const signed = v => (v > 0.04 ? '+' : '') + num(v);
const name = s => data.stations[s].name.replace(/ - SMART$/, '');

// Results for one way of counting riders and one van size, on all 43 mornings
const done = new Map();
function result(riders = state.riders, van = state.van) {
  const key = riders + van;
  if (!done.has(key)) done.set(key, Planner.evaluate(data, data.cases[riders], van, TRIPS.length));
  return done.get(key);
}
const more = v => v < 0.05 ? '' : num(v);  // empty when there is nothing more to gain

// ---- controls ----
function segment(id, options, key) {
  $(id).innerHTML = options.map(([v, label]) => `<button type="button" data-v="${v}">${label}</button>`).join('');
  $(id).onclick = e => { const b = e.target.closest('button'); if (b) set({[key]: typeof state[key] === 'number' ? +b.dataset.v : b.dataset.v}); };
}
const press = (id, value) => { for (const b of $(id).children) if (b.dataset.v) b.setAttribute('aria-pressed', b.dataset.v === String(value)); };
function set(change) {
  Object.assign(state, change);
  if (change.trips || change.van || change.riders || change.night) state.station = null;
  draw();
}

// ---- result ----
function drawResult() {
  const r = result(), n = state.trips, plan = r.byTrips[n], theirs = r.operatorAvoids, top = VANS[VANS.length - 1];
  const bikes = Planner.average(data.nights.map(k => k.operator_bikes)), stops = Planner.average(data.nights.map(k => k.operator_stops));
  $('avoided').textContent = num(plan.avoids);
  $('compare').innerHTML = [
    [num(plan.avoids), num(theirs)],
    [Math.round(plan.moved), Math.round(bikes)],
    [Math.round(plan.stops), Math.round(stops)],
    [(plan.avoids / plan.moved).toFixed(1), (theirs / bikes).toFixed(1)],
    [num(plan.avoids / plan.stops), num(theirs / stops)]
  ].map((c, i) => `<tr><td>${T.rows[i]}</td><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('');
  $('next').textContent = [
    n < TRIPS.length ? T.moreTrip(more(r.byTrips[n + 1].avoids - plan.avoids)) : '',
    state.van < top ? T.moreVan(more(result(state.riders, top).byTrips[n].avoids - plan.avoids)) : T.biggest].join(' ').trim();
  const [lo, hi] = Planner.range(r.rows, n), gap = num(Math.abs(plan.fewer));
  $('riders-note').textContent = state.riders === 'low' ? T.estimated
    : `${T.recorded} ${lo > 0 ? T.ahead(gap) : hi < 0 ? T.behind(gap) : T.noise(gap, plan.fewer > 0)}`;
}

// ---- the two column charts ----
function columns(id, items, max, operator, key) {
  const plot = 210 - 28 - 20, px = v => Math.max(0, v) / max * plot;
  $(id).innerHTML = items.map(i => `<button type="button" data-v="${i.v}" aria-label="${esc(i.say)}"><span class="v">${i.label}</span>`
    + `<span class="add" style="height:${px(i.add).toFixed(1)}px"></span><span class="bar" style="height:${px(i.base).toFixed(1)}px"></span><span class="k">${i.v}</span></button>`).join('')
    + `<span class="op" style="bottom:${(28 + px(operator)).toFixed(1)}px"></span>`;
  $(id).onclick = e => { const b = e.target.closest('button'); if (b) { set({[key]: +b.dataset.v}); $(id).querySelector(`[data-v="${b.dataset.v}"]`).focus(); } };
  press(id, state[key]);
}
function drawColumns() {
  const r = result(), n = state.trips, operator = r.operatorAvoids, wide = result(state.riders, 30).byTrips[n];
  const total = r.byTrips.map(b => b.avoids), vans = VANS.map(v => result(state.riders, v).byTrips[n].avoids);
  const max = Math.max(...total, ...vans, operator), added = t => total[t] - total[t - 1];
  columns('c-trips', TRIPS.map(t => ({v: t, label: signed(added(t)), add: Math.max(added(t), 0), base: Math.min(total[t], total[t - 1]), say: T.tripSay(t, num(added(t)), num(total[t]))})), max, operator, 'trips');
  columns('c-van', VANS.map((v, i) => ({v, label: num(vans[i]), add: vans[i], base: 0, say: T.vanSay(v, num(vans[i]))})), max, operator, 'van');
  const worth = t => T.tripWorth(t, more(added(t)), Math.round(added(t) * FARE));
  $('n-trips').textContent = [worth(n), n < TRIPS.length ? worth(n + 1) : '', T.dashed(num(operator))].filter(Boolean).join(' ');
  const step = (a, b) => T.vanStep(a, b, more(vans[VANS.indexOf(b)] - vans[VANS.indexOf(a)]));
  $('v-sub').textContent = T.vanSub(n);
  $('n-van').textContent = `${step(10, 20)} ${step(20, 30)} ${T.vanWhy(Math.round(wide.moved / n))}`;
}

// ---- one night: map and trips ----
const tonight = () => { const k = data.nights.findIndex(x => x.day === state.night); return {k, night: data.nights[k], row: result().rows[k]}; };
function drawMap() {
  const {k, night, row} = tonight(), trips = row.trips.slice(0, state.trips), svg = $('map');
  const W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
  const lon = data.stations.map(s => s.lon), lat = data.stations.map(s => s.lat), cos = Math.cos(43.65 * Math.PI / 180);
  const x0 = Math.min(...lon), x1 = Math.max(...lon), y0 = Math.min(...lat), y1 = Math.max(...lat);
  const scale = Math.min((W - 56) / ((x1 - x0) * cos), (H - 64) / (y1 - y0));
  const at = (x, y) => [W / 2 + (x - (x0 + x1) / 2) * cos * scale, H / 2 - 6 - (y - (y0 + y1) / 2) * scale];
  const spot = s => at(data.stations[s].lon, data.stations[s].lat), size = b => 8 + Math.sqrt(b) * 1.3;
  let out = `<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ink)"/></marker></defs>`;
  for (const ring of data.outlines) out += `<path d="M${ring.map(p => at(p[0], p[1]).map(v => v.toFixed(1)).join(',')).join('L')}Z" fill="var(--land)" stroke="var(--rule)"/>`;
  const [, shore] = at(x0, y0);
  out += `<text x="${W / 2}" y="${Math.min(H - 10, shore + 34)}" text-anchor="middle" fill="var(--ink2)" style="font-weight:400">Lake Ontario</text>`;
  const stop = new Map();                            // station -> bikes and trip numbers
  trips.forEach((t, i) => { for (const [s, b] of [[t.from, -t.bikes], [t.to, t.bikes]]) { const o = stop.get(s) || {bikes: 0, n: []}; o.bikes += b; o.n.push(i + 1); stop.set(s, o); } });
  data.stations.forEach((_, s) => { if (!stop.has(s)) { const [x, y] = spot(s); out += `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/>`; } });
  for (const t of trips) {
    const [ax, ay] = spot(t.from), [bx, by] = spot(t.to), d = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / d, uy = (by - ay) / d;
    const ra = size(Math.abs(stop.get(t.from).bikes)) + 1, rb = size(Math.abs(stop.get(t.to).bikes)) + 3, bend = Math.min(28, d * .14);
    if (d > ra + rb) out += `<path d="M${ax + ux * ra},${ay + uy * ra}Q${(ax + bx) / 2 - uy * bend},${(ay + by) / 2 + ux * bend} ${bx - ux * rb},${by - uy * rb}" fill="none" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#tip)"/>`;
  }
  for (const [s, o] of stop) { const [x, y] = spot(s), label = o.n.length > 3 ? `${o.n.length}×` : o.n.join(' ');
    out += `<circle cx="${x}" cy="${y}" r="${size(Math.abs(o.bikes))}" fill="var(--${o.bikes < 0 ? 'out' : 'in'})" stroke="var(--paper)" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="${o.bikes < 0 ? '#171717' : '#fff'}"${o.n.length > 1 ? ' style="font-size:10px"' : ''}>${label}</text>`; }
  const [sx, sy] = spot(state.station), so = stop.get(state.station);
  const ring = (so ? size(Math.abs(so.bikes)) : 3.5) + 4, side = sx < W * .3 ? 'start' : sx > W * .7 ? 'end' : 'middle';
  out += `<circle cx="${sx}" cy="${sy}" r="${ring}" fill="none" stroke="var(--ink)" stroke-width="2"/>`
    + `<text class="name" x="${side === 'start' ? Math.max(8, sx - ring) : side === 'end' ? Math.min(W - 8, sx + ring) : sx}" y="${sy < 40 ? sy + ring + 14 : sy - ring - 6}" text-anchor="${side}">${esc(name(state.station))}</text>`;
  data.stations.forEach((st, s) => { const [x, y] = spot(s); out += `<circle class="hit" data-s="${s}" cx="${x}" cy="${y}" r="15"><title>${esc(name(s))}</title></circle>`; });
  svg.innerHTML = out;

  const link = i => `<a href="#s-why" data-s="${i}">${esc(name(i))}</a>`;
  $('list').innerHTML = trips.map((t, i) => `<li><span class="n">${i + 1}</span><span>${T.route(t.bikes, link(t.from), link(t.to))}</span><span class="g">${T.expects(num(t.gain))}</span></li>`).join('');
  const after = row.after[state.trips], count = new Map();
  for (const r of result().rows) for (const s of new Set(r.trips.slice(0, state.trips).map(t => t.to))) count.set(s, (count.get(s) || 0) + 1);
  const [often, nights] = [...count].sort((a, b) => b[1] - a[1])[0];
  $('night-note').textContent = T.night({
    expected: num(Planner.sum(trips.map(t => t.gain))), planned: Planner.sum(trips.map(t => t.bikes)), moved: after.moved,
    avoids: num(row.after[0].failures - after.failures), gap: num(Math.abs(after.fewer)), more: after.fewer > 0,
    same: Math.abs(after.fewer) < 0.05, often: name(often), nights});
}

// ---- one station: failures for every starting count ----
function drawCurve() {
  const {night, row} = tonight(), s = state.station, riders = data.cases[state.riders], svg = $('curve');
  const totals = Planner.curvesFor(data, night, riders)[s], W = svg.clientWidth, H = svg.clientHeight;
  $('station').value = s;
  if (!totals || !W) { svg.innerHTML = ''; $('read').textContent = ''; $('why').textContent = T.noCount; return; }
  const g = totals.map(v => v / riders.plan_divisor), docks = g.length - 1, top = Math.max(...g) * 1.06 || 1;
  const x = b => 28 + b / docks * (W - 40), y = v => H - 22 - v / top * (H - 34);
  const change = Planner.sum(row.trips.slice(0, state.trips).map(t => (t.to === s ? t.bikes : 0) - (t.from === s ? t.bikes : 0)));
  const from = night.expected_6am[s], to = from + change, low = Math.min(...g), good = g.map((v, i) => v <= low + .25 ? i : -1).filter(i => i >= 0);
  const step = top > 40 ? 20 : top > 20 ? 10 : top > 8 ? 5 : top > 3 ? 2 : 1, ticks = []; for (let v = 0; v <= top; v += step) ticks.push(v);
  const every = docks > 40 ? 10 : 5, colour = change < 0 ? 'var(--out)' : 'var(--in)';
  svg.innerHTML = `<rect x="${x(good[0]) - 3}" y="10" width="${x(good[good.length - 1]) - x(good[0]) + 6}" height="${H - 32}" fill="var(--raised)"/>`
    + ticks.map(v => `<line x1="28" x2="${W - 12}" y1="${y(v)}" y2="${y(v)}" stroke="var(--rule)"/><text x="22" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')
    + Array.from({length: Math.floor(docks / every) + 1}, (_, i) => `<text x="${x(i * every)}" y="${H - 6}" text-anchor="middle">${i * every}</text>`).join('')
    + `<path d="M${g.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('L')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`
    + `<line id="cross" y1="10" y2="${H - 22}" stroke="var(--edge)" visibility="hidden"/>`
    + `<circle cx="${x(from)}" cy="${y(g[from])}" r="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`
    + (change ? `<circle cx="${x(to)}" cy="${y(g[to])}" r="6.5" fill="${colour}" stroke="var(--paper)" stroke-width="2"/>` : '');
  const rest = T.best(good[0], good[good.length - 1]);
  $('read').textContent = rest;
  svg.onpointermove = svg.onpointerdown = e => {
    const b = Math.max(0, Math.min(docks, Math.round((e.clientX - svg.getBoundingClientRect().left - 28) / (W - 40) * docks))), c = svg.querySelector('#cross');
    c.setAttribute('x1', x(b)); c.setAttribute('x2', x(b)); c.setAttribute('visibility', 'visible');
    $('read').textContent = T.at(b, num(g[b]));
  };
  svg.onpointerleave = () => { svg.querySelector('#cross').setAttribute('visibility', 'hidden'); $('read').textContent = rest; };
  $('why').textContent = T.why({from, before: num(g[from]), change, after: num(g[to])});
}

function draw() {
  if (state.station == null) { const t = tonight().row.trips[0]; state.station = t ? t.to : 0; }
  press('trips', state.trips); press('van', state.van); press('riders', state.riders);
  drawResult(); drawColumns(); drawMap(); drawCurve(); drawDoubt();
}
function drawDoubt() {
  const r = result(), n = state.trips, hoped = Planner.average(r.rows.map(row => Planner.sum(row.trips.slice(0, n).map(t => t.gain))));
  $('doubt-sub').textContent = T.doubtSub(n, state.van);
  $('hope').textContent = T.hope(num(hoped), num(r.byTrips[n].avoids));
  $('doubt').innerHTML = Object.entries(T.cases).map(([c, label]) => {
    const r = result(c), b = r.byTrips[n], [lo, hi] = Planner.range(r.rows, n);
    return `<tr><td>${label}</td><td>${num(b.avoids)}</td><td>${num(r.operatorAvoids)}</td><td>${signed(b.fewer)}<br><span class="small">${T.range(num(lo), num(hi))}</span></td></tr>`;
  }).join('');
}
const pick = e => {
  const t = e.target.closest('[data-s]'); if (!t) return;
  state.station = +t.dataset.s; drawMap(); drawCurve();
  if (t.tagName === 'A') { e.preventDefault(); $('s-why').scrollIntoView({block: 'nearest'}); $('station').focus({preventScroll: true}); }
};

// ---- language ----
// ?lang=ko, or the site's own language cookie, or English
const fixed = [...document.querySelectorAll('[data-t]')].map(el => [el, el.dataset.t, el.innerHTML]);
function speak(next) {
  lang = next; T = TEXT[lang];
  document.documentElement.lang = lang; document.title = T.title;
  for (const [el, key, english] of fixed) el.innerHTML = lang === 'en' ? english : T.fixed[key];
  press('lang', lang);
  if (!data) return;
  segment('riders', Object.entries(T.riders), 'riders');
  $('night').innerHTML = data.nights.map(n => `<option value="${esc(n.day)}">${esc(T.date(new Date(n.day + 'T12:00:00')))}</option>`).join('');
  $('night').value = state.night;
  draw();
}
function remember(choice = lang) {
  try { document.cookie = `portfolio-locale=${choice};path=/;max-age=31536000;samesite=lax`; } catch (error) { /* the page still switches */ }
}
function firstLanguage() {
  const asked = new URLSearchParams(location.search).get('lang');
  if (TEXT[asked]) { remember(asked); return asked; }
  try { return document.cookie.match(/(?:^|; )portfolio-locale=(ko|en)/)?.[1] || 'en'; } catch (error) { return 'en'; }
}

async function start() {
  $('lang').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    speak(b.dataset.v);
    remember();
  };
  speak(firstLanguage());
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error(response.status);
    data = await response.json();
  } catch (error) { $('wait').textContent = T.failed; return; }
  segment('trips', TRIPS.map(v => [v, v]), 'trips');
  segment('van', VANS.map(v => [v, v]), 'van');
  $('night').onchange = e => set({night: e.target.value});
  $('station').innerHTML = data.stations.map((_, s) => [name(s), s]).sort((a, b) => a[0].localeCompare(b[0])).map(([n, s]) => `<option value="${s}">${esc(n)}</option>`).join('');
  $('station').onchange = e => { state.station = +e.target.value; drawMap(); drawCurve(); };
  $('map').onclick = $('list').onclick = pick;
  $('wait').hidden = true; $('tool').hidden = $('notes').hidden = false;
  speak(lang);
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; drawMap(); drawCurve(); } });
}
start();
}
