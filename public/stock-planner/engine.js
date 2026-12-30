// The same rules as src/sim.py and src/policy.py, for one product.
// q: bottles sold per week, b: the part of q in big orders. notice: weeks of warning on big orders (0 = none).
(function (root) {
  const sum = (a, i, j) => { let s = 0; for (let k = Math.max(i, 0); k < Math.min(j, a.length); k++) s += a[k]; return s };
  function plan(q, b, L, notice) {
    const H = L + 1, N = Math.min(notice, H), n = q.length, rest = q.map((x, i) => x - b[i]), src = N > 0 ? rest : q, M = [];
    for (let t = 0; t < n; t++) {
      if (t < 13) { M.push(NaN); continue }
      let m = H * sum(src, t - 13, t) / 13;
      if (N > 0) m += sum(b, t, t + N) + (H - N) * sum(b, t - 13, t) / 13;   // booked orders + the usual amount for weeks not booked yet
      M.push(m);
    }
    const S = [];
    for (let t = 0; t < n; t++) {
      let e = 0, c = 0;
      for (let k = Math.max(t - H - 51, 13); k <= t - H; k++) { const d = M[k] - sum(q, k, k + H); e += d * d; c++ }
      S.push(c >= 26 ? Math.sqrt(e / c) : NaN);
    }
    return { M, S };
  }
  function run(p, z, L, pack, first, weeks) {
    const { q } = p, s0 = first - 13, lvl = Math.round(sum(q, s0 - 13, s0) / 13 / pack) * pack, due = new Array(first + weeks + L + 2).fill(0);
    const T = t => Math.max(p.M[t] + z * p.S[t], 0);
    for (let k = 1; k <= L; k++) due[s0 + k] = lvl;
    let hand = Math.max(T(s0) - L * lvl, 0); const out = { start: [], end: [], short: [], order: [] };
    for (let t = s0; t < first + weeks; t++) {
      hand += due[t]; due[t] = 0;
      const o = Math.ceil(Math.max(T(t) - hand - sum(due, t + 1, t + L + 1), 0) / pack - 1e-9) * pack; due[t + L] += o;
      const sold = Math.min(hand, q[t]);
      if (t >= first) { out.start.push(hand); out.end.push(hand - sold); out.short.push(q[t] - sold); out.order.push(o) }
      hand -= sold;
    }
    const d = sum(q, first, first + weeks);
    out.stock = (sum(out.start, 0, weeks) + sum(out.end, 0, weeks)) / 2 / weeks; out.fill = 1 - sum(out.short, 0, weeks) / d;
    return out;
  }
  // smallest safety setting that fills the target share, then the stock that goes with it
  function need(prod, L, notice, target, first, weeks) {
    const p = Object.assign({ q: prod.q }, plan(prod.q, prod.b, L, notice)); let lo = -4, hi = 12;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; run(p, m, L, prod.pack, first, weeks).fill >= target ? hi = m : lo = m }
    return Object.assign(run(p, hi, L, prod.pack, first, weeks), { z: hi });
  }
  const api = { plan, run, need }; if (typeof module !== 'undefined') module.exports = api; else root.Stock = api;
})(typeof self !== 'undefined' ? self : this);
