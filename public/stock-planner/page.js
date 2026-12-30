/* Draws the page. The stock rules are in engine.js. */
{
const $ = id => document.getElementById(id), W = 52, state = { prod: 0, notice: 0, lead: 3, fill: .98 };
const KO = {
  h1: '제품 하나에 재고가 얼마나 필요할까?', lede: '아이오와주 주류 창고의 인기 제품을 하나 고르세요. 큰 주문을 얼마나 일찍 알려 주는지 바꾸면 필요한 재고가 어떻게 달라지는지 볼 수 있습니다.', wait: '주문 기록을 불러오는 중입니다…',
  prodL: '제품', noticeL: '큰 주문을 미리 알려 주는 시점', leadL: '발주부터 입고까지 걸리는 주', fillL: '채우려는 수요의 비율', chartH: '주별 주문과 재고', kBig: '큰 주문(2,000달러 이상)', kRest: '나머지 주문', kStock: '그 주를 시작할 때의 재고', barsH: '몇 주 전에 아느냐에 따라 필요한 재고', tblS: '주별 숫자를 표로 보기', cW: '주 시작일', cA: '주문', cB: '그중 큰 주문', cS: '시작 재고', cM: '못 채운 수량', howS: '실제 기록과 가정',
  r1: '실제 기록: 그래프의 모든 주문과 그 주, 수량입니다. 아이오와주가 공개한 2025년 12월부터 2026년 11월까지의 송장 데이터입니다. 재고 금액은 아이오와주의 실제 병당 원가로 계산했습니다.',
  r2: '가정: 발주부터 입고까지 걸리는 시간, 매주 한 번 발주한다는 것, 물건을 못 받은 손님은 다시 오지 않는다는 것입니다. 아이오와주는 실제 재고와 입고 기간을 공개하지 않습니다.',
  r3: '창고는 매주, 입고 기간에 한 주를 더한 만큼을 버틸 양을 발주합니다. 최근 13주 평균에 이미 알고 있는 큰 주문을 더하고, 과거에 틀렸던 만큼을 안전재고로 더합니다.',
  r4: '안전재고는 고른 비율을 딱 채울 만큼만 둡니다. 그래서 어떤 경우든 손님이 받는 서비스는 같습니다.' };
const TX = {
  en: { title: 'Stock and notice planner', none: 'Not at all', wk: n => `${n} wk`, wks: n => n ? `${n} week${n > 1 ? 's' : ''} ahead` : 'No notice', unit: 'bottles on hand, on average', worth: (d, w) => `That is worth ${d} and covers ${w} weeks of sales.`, same: 'Turn on some notice to see what changes.', less: (p, b) => `${p} less than the ${b} it needs with no notice.`, more: 'Notice does not help here.', few: 'This product has almost no big orders, so notice changes little. Its orders are already steady.',
    cliff: (h, a, b) => `An order placed today has to cover ${h} weeks. With ${h - 1} weeks of notice the stock falls ${a}. With ${h} it falls ${b}.`, read: (d, q, b, s, m) => `Week of ${d}: ${q} bottles ordered, ${b} of them in big orders. Stock at the start: ${s}.${m ? ` Not filled: ${m}.` : ''}`, hint: 'Tap or move over the chart, or use the arrow keys, to read a week.', loc: 'en-US', date: { month: 'short', day: 'numeric', year: 'numeric' } },
  ko: { title: '재고와 사전 주문 계산기', none: '안 알려 줌', wk: n => `${n}주 전`, wks: n => n ? `${n}주 전에 앎` : '미리 모름', unit: '병의 재고가 평균적으로 필요합니다', worth: (d, w) => `원가로 ${d}이고, ${w}주 동안 팔 수 있는 양입니다.`, same: '큰 주문을 미리 알려 주는 시점을 바꿔 보세요.', less: (p, b) => `미리 모를 때 필요한 ${b}병보다 ${p} 적습니다.`, more: '여기서는 미리 알아도 도움이 되지 않습니다.', few: '이 제품은 큰 주문이 거의 없어서 미리 알아도 달라지는 것이 적습니다. 주문이 이미 고릅니다.',
    cliff: (h, a, b) => `오늘 하는 발주는 ${h}주를 버텨야 합니다. ${h - 1}주 전에 알면 재고가 ${a} 줄고, ${h}주 전에 알면 ${b} 줄어듭니다.`, read: (d, q, b, s, m) => `${d} 주: 주문 ${q}병, 그중 큰 주문 ${b}병. 시작 재고 ${s}병.${m ? ` 못 채운 수량 ${m}병.` : ''}`, hint: '그래프를 누르거나 그 위를 움직이면, 또는 화살표 키를 쓰면 한 주씩 볼 수 있습니다.', loc: 'ko-KR', date: { year: 'numeric', month: 'long', day: 'numeric' } } };
const EN = {}; document.querySelectorAll('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
let D = null, lang = 'en', T = TX.en, cur = null, at = -1;
const num = v => Math.round(v).toLocaleString('en-US'), round = v => v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 100) * 100, pct = (a, b) => `${Math.round((1 - a / b) * 100)}%`;
const money = v => lang === 'ko' ? (v >= 1e4 ? `${num(v / 1e4)}만 달러` : `${num(Math.round(v / 100) * 100)}달러`) : (v >= 1e6 ? `$${(v / 1e6).toFixed(1)} million` : `$${num(Math.round(v / 1000) * 1000)}`);
const day = i => { const [y, m, d] = D.start.split('-').map(Number); return new Date(y, m - 1, d + 7 * i) };
const memo = new Map(), need = n => { const k = [state.prod, state.lead, n, state.fill].join(); if (!memo.has(k)) memo.set(k, Stock.need(D.products[state.prod], state.lead, n, state.fill, D.first, W)); return memo.get(k) };
function seg(id, opts, key) { $(id).innerHTML = opts.map(([v, l]) => `<button type="button" id="${id}-${String(v).replace('.', '')}" data-v="${v}" aria-pressed="${v === state[key]}">${l}</button>`).join(''); $(id).onclick = e => { const b = e.target.closest('button'); if (b) set({ [key]: +b.dataset.v }) } }
function set(c) { Object.assign(state, c); if (c.lead && state.notice > c.lead + 1) state.notice = c.lead + 1; at = -1; draw() }
function chart() {
  const s = $('plot'), w = s.clientWidth || 600, h = 250, L = 56, R = 4, top = 10, bot = 26, p = D.products[state.prod], q = p.q.slice(D.first, D.first + W), b = p.b.slice(D.first, D.first + W), max = Math.max(...q, ...cur.start) * 1.04 || 1, step = [1, 2, 5].flatMap(m => [0, 1, 2, 3, 4, 5].map(e => m * 10 ** e)).sort((a, c) => a - c).find(x => max / x <= 5) || 1e6;
  const X = i => L + i * (w - L - R) / W, Y = v => h - bot - v / max * (h - top - bot), bw = (w - L - R) / W; let o = '';
  for (let v = 0; v <= max; v += step) o += `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(${v ? '--rule' : '--edge'})"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${num(v)}</text>`;
  for (let i = 0; i < W; i++) { const r = q[i] - b[i], g = b[i] > 0 && r > 0 ? 1.5 : 0, f = i === at ? '' : at < 0 ? '' : ' opacity=".45"'; o += `<g${f}><rect x="${X(i) + .7}" width="${Math.max(bw - 1.4, 1)}" y="${Y(r)}" height="${Y(0) - Y(r)}" fill="var(--rest)"/>`; if (b[i] > 0) o += `<rect x="${X(i) + .7}" width="${Math.max(bw - 1.4, 1)}" y="${Y(q[i])}" height="${Math.max(Y(r) - Y(q[i]) - g, 1)}" fill="var(--big)"/>`; o += '</g>' }
  o += `<path d="${cur.start.map((v, i) => `${i ? 'H' + X(i).toFixed(1) + 'V' : 'M' + X(0).toFixed(1) + ','}${Y(v).toFixed(1)}`).join('')}H${X(W).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>`;
  const every = w < 480 ? 3 : 2; let m = 0; for (let i = 0; i < W; i++) { const d = day(i); if (d.getDate() <= 7) { if (m % every === 0 && X(i) < w - 24) o += `<text x="${X(i) + bw / 2}" y="${h - 8}" text-anchor="middle">${d.toLocaleDateString(T.loc, { month: 'short' })}</text>`; m++ } }
  s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('aria-label', `${p.name}: ${$('n').textContent} ${T.unit}`); s.innerHTML = o;
  $('read').textContent = at < 0 ? T.hint : T.read(day(at).toLocaleDateString(T.loc, T.date), num(q[at]), num(b[at]), num(cur.start[at]), cur.short[at] > .5 ? num(cur.short[at]) : '');
}
function draw() {
  const p = D.products[state.prod], H = state.lead + 1, none = need(0); cur = need(state.notice); const sales = p.q.slice(D.first, D.first + W).reduce((a, c) => a + c, 0) / W, big = p.b.slice(D.first, D.first + W).reduce((a, c) => a + c, 0) / W / sales;
  seg('notice', Array.from({ length: H + 1 }, (_, i) => [i, i ? T.wk(i) : T.none]), 'notice'); seg('lead', [1, 2, 3, 4, 6].map(v => [v, v]), 'lead'); seg('fill', [.95, .98, .99].map(v => [v, `${v * 100}%`]), 'fill');
  $('n').textContent = num(round(cur.stock)); $('n2').textContent = T.unit;
  $('say').textContent = [T.worth(money(cur.stock * p.cost), (cur.stock / sales).toFixed(1)), big < .05 ? T.few : !state.notice ? T.same : cur.stock < none.stock * .995 ? T.less(pct(cur.stock, none.stock), num(round(none.stock))) : T.more].join(' ');
  const all = Array.from({ length: H + 1 }, (_, i) => need(i)), mx = Math.max(...all.map(a => a.stock));
  $('bars').innerHTML = all.map((a, i) => `<button type="button" id="bar-${i}" data-v="${i}" aria-pressed="${i === state.notice}">${T.wks(i)}<span class="b"><i style="width:${(a.stock / mx * 62).toFixed(1)}%"></i><em>${num(round(a.stock))}</em></span></button>`).join('');
  $('bars').onclick = e => { const b = e.target.closest('button'); if (b) { const i = b.id; set({ notice: +b.dataset.v }); $(i).focus() } };
  $('cliff').textContent = big < .05 || all[H].stock >= all[0].stock ? '' : T.cliff(H, pct(Math.min(all[H - 1].stock, all[0].stock), all[0].stock), pct(all[H].stock, all[0].stock));
  $('rows').innerHTML = cur.start.map((v, i) => `<tr><td>${day(i).toLocaleDateString(T.loc, T.date)}</td><td>${num(p.q[D.first + i])}</td><td>${num(p.b[D.first + i])}</td><td>${num(v)}</td><td>${num(cur.short[i])}</td></tr>`).join('');
  chart();
}
function speak(l) { lang = l; T = TX[l]; document.documentElement.lang = l; document.title = T.title; document.querySelectorAll('[data-t]').forEach(e => e.textContent = l === 'ko' ? KO[e.dataset.t] : EN[e.dataset.t]); for (const k of ['en', 'ko']) $('l-' + k).setAttribute('aria-pressed', k === l); if (D) draw() }
$('lang').onclick = e => { const b = e.target.closest('button'); if (b) speak(b.dataset.v) };
$('prod').onchange = e => set({ prod: +e.target.value });
const pick = x => { const r = $('plot').getBoundingClientRect(), i = Math.floor((x - r.left - 56) / (r.width - 60) * W); at = i >= 0 && i < W ? i : -1; chart() };
$('plot').onpointermove = e => pick(e.clientX); $('plot').onpointerdown = e => pick(e.clientX); $('plot').onpointerleave = e => { if (e.pointerType === 'mouse') { at = -1; chart() } };
$('plot').onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); at = Math.min(W - 1, Math.max(0, (at < 0 ? (k > 0 ? -1 : W) : at) + k)); chart() } };
const ask = new URLSearchParams(location.search).get('lang'); speak(ask === 'ko' || (!ask && /^ko/i.test(navigator.language || '')) ? 'ko' : 'en');
fetch('data.json').then(r => r.json()).then(d => { D = d; const s = $('prod'); d.products.forEach((p, i) => s.add(new Option(p.name, i))); state.notice = 4; $('wait').hidden = true; $('tool').hidden = false; draw(); const ro = new ResizeObserver(() => chart()); ro.observe($('plot')) }).catch(() => { $('wait').textContent = lang === 'ko' ? '주문 기록을 불러오지 못했습니다. 새로고침해 주세요.' : 'The orders did not load. Please reload the page.' });
}
