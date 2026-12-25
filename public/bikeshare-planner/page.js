/* Draws the page. The planning itself is in planner.js. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const TRIPS = [1, 2, 3, 4, 5, 6, 7, 8], VANS = [5, 10, 15, 20, 25, 30];
const FARE = 17.056 / 7.8;                 // 2025 revenue / rides, Toronto Parking Authority annual report
const RIDERS = {low: 'With missing riders', recorded: 'Recorded trips only'};
const state = {trips: 2, van: 20, riders: 'low', night: '2025-10-24', station: null};
let data = null;

const num = v => { const r = Math.abs(v) < 9.95 ? Math.round(v * 10) / 10 : Math.round(v); return (r < 0 ? '−' : '') + (Math.abs(v) < 9.95 ? Math.abs(r).toFixed(1) : Math.abs(r)); };
const signed = v => (v > 0.04 ? '+' : '') + num(v);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const ordinal = n => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'][n];
const name = s => data.stations[s].name.replace(/ - SMART$/, '');
const dayName = d => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', {weekday: 'short', month: 'short', day: 'numeric'});

// Results for one way of counting riders and one van size, on all 43 mornings
const done = new Map();
function result(riders = state.riders, van = state.van) {
  const key = riders + van;
  if (!done.has(key)) done.set(key, Planner.evaluate(data, data.cases[riders], van, TRIPS.length));
  return done.get(key);
}
const avoided = (r, n) => r.none - r.byTrips[n].failures;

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
  const r = result(), n = state.trips, plan = r.byTrips[n], mine = avoided(r, n), theirs = r.none - r.operator;
  const bikes = Planner.average(data.nights.map(k => k.operator_bikes)), stops = Planner.average(data.nights.map(k => k.operator_stops));
  $('avoided').textContent = num(mine);
  $('compare').innerHTML = [
    ['Failed trips avoided', num(mine), num(theirs)],
    ['Bikes moved', Math.round(plan.moved), Math.round(bikes)],
    ['Stops', Math.round(plan.stops), Math.round(stops)],
    ['Avoided per bike moved', (mine / plan.moved).toFixed(1), (theirs / bikes).toFixed(1)],
    ['Avoided per stop', num(mine / plan.stops), num(theirs / stops)]
  ].map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('');

  const more = n < TRIPS.length ? avoided(r, n + 1) - mine : null, top = VANS[VANS.length - 1];
  const wide = state.van < top ? avoided(result(state.riders, top), n) - mine : null;
  const gain = v => v < 0.05 ? 'nothing more' : `${num(v)} more`;
  $('next').textContent = [
    more == null ? '' : `One more trip would avoid ${gain(more)}.`,
    wide == null ? 'This is the biggest van here.' : `A ${top}-bike van would avoid ${gain(wide)}.`].join(' ').trim();

  const [lo, hi] = Planner.range(r.rows, n);
  $('riders-note').textContent = state.riders === 'low'
    ? 'Riders who find no bike leave no record, so I estimate them. The gain depends on that estimate.'
    : 'These are only the trips that worked, so they lean toward what the operator did. '
      + (lo > 0 ? `Your plan still avoids ${num(r.operator - plan.failures)} more than the operator.`
        : hi < 0 ? `Here the operator does better, by ${num(plan.failures - r.operator)} a morning.`
        : 'Here your plan and the operator are too close to call.');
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
  const r = result(), n = state.trips, operator = r.none - r.operator;
  const total = [0, ...TRIPS].map(t => avoided(r, t)), vans = VANS.map(v => avoided(result(state.riders, v), n));
  const max = Math.max(...total, ...vans, operator);
  columns('c-trips', TRIPS.map(t => { const add = total[t] - total[t - 1];
    return {v: t, label: signed(add), add: Math.max(add, 0), base: Math.min(total[t], total[t - 1]), say: `${plural(t, 'trip')}: the last one adds ${num(add)}, ${num(total[t])} in all`}; }), max, operator, 'trips');
  columns('c-van', VANS.map((v, i) => ({v, label: num(vans[i]), add: vans[i], base: 0, say: `${v}-bike van: ${num(vans[i])} avoided`})), max, operator, 'van');
  const last = total[n] - total[n - 1], dollars = v => `$${Math.round(v * FARE)}`;
  const worth = (t, v) => v < 0.05 ? `A ${ordinal(t)} trip adds nothing on real mornings.` : `The ${ordinal(t)} trip adds ${num(v)}, worth about ${dollars(v)} a morning in fares.`;
  $('n-trips').textContent = `${worth(n, last)} ${n < TRIPS.length ? worth(n + 1, total[n + 1] - total[n]) : ''} Dashed line: what the operator's moves avoid (${num(operator)}).`;
  $('v-trips').textContent = plural(n, 'trip');
  const at = v => vans[VANS.indexOf(v)], step = (a, b) => { const d = at(b) - at(a); return d < 0.05 ? `${a} to ${b} adds nothing` : `${a} to ${b} adds ${num(d)}`; };
  $('n-van').textContent = `Going from ${step(10, 20)}. Going from ${step(20, 30)}: each extra bike at a station helps less than the one before.`;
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

  $('list').innerHTML = trips.map((t, i) => `<li><span class="n">${i + 1}</span><span>Load ${t.bikes} at <a href="#s-why" data-s="${t.from}">${esc(name(t.from))}</a>, drop at <a href="#s-why" data-s="${t.to}">${esc(name(t.to))}</a></span><span class="g">expects ${num(t.gain)}</span></li>`).join('');
  const after = row.after[Math.min(state.trips, trips.length)], planned = Planner.sum(trips.map(t => t.bikes)), gap = row.operator - after.failures;
  const mine = row.after[0].failures - after.failures, count = new Map();
  for (const r of result().rows) for (const s of new Set(r.trips.slice(0, state.trips).map(t => t.to))) count.set(s, (count.get(s) || 0) + 1);
  const [often, nights] = [...count].sort((a, b) => b[1] - a[1])[0];
  $('night-note').textContent = `At 9pm the plan expects to avoid ${num(Planner.sum(trips.map(t => t.gain)))} failed trips. `
    + (after.moved < planned ? `The van finds bikes and docks for ${after.moved} of the ${planned}. ` : '')
    + `Replayed on the real morning, it avoids ${num(mine)}, ${Math.abs(gap) < 0.05 ? 'the same as the operator' : `${num(Math.abs(gap))} ${gap > 0 ? 'more' : 'fewer'} than the operator's moves`}. `
    + `Over all 43 nights, the most common drop is ${name(often)}, on ${nights}.`;
}

// ---- one station: failures for every starting count ----
function drawCurve() {
  const {night, row} = tonight(), s = state.station, riders = data.cases[state.riders], svg = $('curve');
  const totals = Planner.curvesFor(data, night, riders)[s], W = svg.clientWidth, H = svg.clientHeight;
  $('station').value = s;
  if (!totals || !W) { svg.innerHTML = ''; $('read').textContent = ''; $('why').textContent = 'No count was saved for this station that night. Pick another night.'; return; }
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
  const rest = `Shaded: the best range, ${good[0] === good[good.length - 1] ? good[0] : `${good[0]} to ${good[good.length - 1]}`} bikes.`;
  $('read').textContent = rest;
  svg.onpointermove = svg.onpointerdown = e => {
    const b = Math.max(0, Math.min(docks, Math.round((e.clientX - svg.getBoundingClientRect().left - 28) / (W - 40) * docks))), c = svg.querySelector('#cross');
    c.setAttribute('x1', x(b)); c.setAttribute('x2', x(b)); c.setAttribute('visibility', 'visible');
    $('read').textContent = `With ${plural(b, 'bike')}: ${num(g[b])} failed trips expected.`;
  };
  svg.onpointerleave = () => { svg.querySelector('#cross').setAttribute('visibility', 'hidden'); $('read').textContent = rest; };
  $('why').textContent = `The 9pm forecast is ${plural(from, 'bike')} at 6am (open circle), with ${num(g[from])} failed trips expected. `
    + (change ? `The van ${change > 0 ? 'brings' : 'takes'} ${Math.abs(change)}, which makes it ${num(g[to])}.` : 'The van does not stop here: other stations gain more from the trips it has.');
}

function draw() {
  if (state.station == null) { const t = tonight().row.trips[0]; state.station = t ? t.to : 0; }
  press('trips', state.trips); press('van', state.van); press('riders', state.riders);
  drawResult(); drawColumns(); drawMap(); drawCurve(); drawDoubt();
}
function drawDoubt() {
  $('d-set').textContent = `${plural(state.trips, 'trip')} and a ${state.van}-bike van`;
  const r = result(), hoped = Planner.average(r.rows.map(row => Planner.sum(row.trips.slice(0, state.trips).map(t => t.gain))));
  $('hope').textContent = `At 9pm this plan expects to avoid ${num(hoped)} a morning. The replay gives ${num(avoided(r, state.trips))}, because the forecast is often off and fall mornings differ from summer ones. Every total on this page is the replayed one.`;
  $('doubt').innerHTML = [['low', 'Recorded, plus a cautious estimate of missing riders'], ['high', 'Recorded, plus a higher estimate'], ['recorded', 'Recorded trips only']].map(([c, label]) => {
    const r = result(c), b = r.byTrips[state.trips], [lo, hi] = Planner.range(r.rows, state.trips);
    return `<tr><td>${label}</td><td>${num(avoided(r, state.trips))}</td><td>${num(r.none - r.operator)}</td><td>${signed(r.operator - b.failures)}<br><span class="small">${num(lo)} to ${num(hi)}</span></td></tr>`;
  }).join('');
}
const pick = e => {
  const t = e.target.closest('[data-s]'); if (!t) return;
  state.station = +t.dataset.s; drawMap(); drawCurve();
  if (t.tagName === 'A') { e.preventDefault(); $('s-why').scrollIntoView({block: 'nearest'}); $('station').focus({preventScroll: true}); }
};

async function start() {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error(response.status);
    data = await response.json();
  } catch (error) { $('wait').textContent = 'The station data did not load. Please reload the page.'; return; }
  segment('trips', TRIPS.map(v => [v, v]), 'trips');
  segment('van', VANS.map(v => [v, v]), 'van');
  segment('riders', Object.entries(RIDERS), 'riders');
  $('night').innerHTML = data.nights.map(n => `<option value="${esc(n.day)}">${esc(dayName(n.day))}, 2025</option>`).join('');
  $('night').value = state.night; $('night').onchange = e => set({night: e.target.value});
  $('station').innerHTML = data.stations.map((_, s) => [name(s), s]).sort((a, b) => a[0].localeCompare(b[0])).map(([n, s]) => `<option value="${s}">${esc(n)}</option>`).join('');
  $('station').onchange = e => { state.station = +e.target.value; drawMap(); drawCurve(); };
  $('map').onclick = $('list').onclick = pick;
  $('wait').hidden = true; $('tool').hidden = $('notes').hidden = false;
  draw();
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; drawMap(); drawCurve(); } });
}
start();
}
