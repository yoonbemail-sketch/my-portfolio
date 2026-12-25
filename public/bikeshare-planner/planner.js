/* The planning rule and the replay behind the page. No drawing here, so it can be
   checked on its own against the model's tables, morning by morning.

   data.json holds, for 37 stations and 43 nights in September-October 2025:
     expected_6am   the 9pm count plus the station's average overnight change
     start_6am      what would really be there at 6am if no van had come
     operator_6am   what was really there at 6am
   and for each way of counting riders:
     plan["7030-33"][y]   failures at station 7030 with 33 docks if it starts with y bikes,
                          summed over the May-August mornings (divide by plan_divisor)
     real[night][s][y]    failures at station s on that night's real morning (divide by
                          real_divisor)
     outside[night]       extra failures at stations outside the 37 if the operator's moves
                          stop, because it takes most of its bikes from there
   A station with no count that night is null. */
const Planner = (() => {
  const sum = list => list.reduce((a, b) => a + b, 0);
  const average = list => sum(list) / list.length;
  const curvesFor = (data, night, riders) => data.stations.map((s, i) =>
    riders.plan[`${s.id}-${night.docks_9pm[i]}`] || null);

  /* The rule. A trip is one load and one drop of up to `vanSize` bikes. For every load
     size, find the station that suffers least from losing that many bikes and the one that
     gains most from getting them. Take the size with the biggest gain. Repeat. */
  function planTrips(data, night, riders, vanSize, count) {
    const curves = curvesFor(data, night, riders), bikes = [...night.expected_6am], trips = [];
    const cheapest = change => {                       // where does this change hurt least?
      let best = null;
      curves.forEach((curve, s) => {
        const after = curve && curve[bikes[s] + change];
        if (after == null) return;                     // not enough bikes, or not enough docks
        const cost = after - curve[bikes[s]];
        if (!best || cost < best.cost) best = {station: s, cost};
      });
      return best;
    };
    while (trips.length < count) {
      let best = null;
      for (let size = 1; size <= vanSize; size++) {
        const load = cheapest(-size), drop = cheapest(+size);
        if (!load || !drop) break;
        const cost = load.cost + drop.cost;            // below zero means fewer failures
        if (cost < (best ? best.cost : 0)) best = {from: load.station, to: drop.station, bikes: size, cost};
      }
      if (!best) break;                                // no trip helps any more
      bikes[best.from] -= best.bikes;
      bikes[best.to] += best.bikes;
      trips.push({from: best.from, to: best.to, bikes: best.bikes, gain: -best.cost / riders.plan_divisor});
    }
    return trips;
  }

  /* What the van finds. The plan was made at 9pm, so by morning some bikes or docks are not
     there. Loads and drops are cut to what is possible, then to each other. */
  function carryOut(night, trips) {
    const n = night.start_6am.length, change = Array(n).fill(0);
    for (const t of trips) { change[t.from] -= t.bikes; change[t.to] += t.bikes; }
    const have = night.start_6am, docks = night.docks_6am;
    const load = change.map((c, s) => have[s] == null ? 0 : Math.min(Math.max(-c, 0), have[s]));
    const drop = change.map((c, s) => have[s] == null ? 0 : Math.min(Math.max(c, 0), docks[s] - have[s]));
    while (sum(load) !== sum(drop)) {
      const larger = sum(load) > sum(drop) ? load : drop;
      larger[larger.indexOf(Math.max(...larger))]--;
    }
    return {bikes: have.map((b, s) => b == null ? null : b - load[s] + drop[s]), load, drop, moved: sum(drop)};
  }

  /* Failures on the real morning, at all stations, from a set of 6am counts. */
  const failures = (riders, k, bikes) =>
    sum(bikes.map((b, s) => b == null ? 0 : riders.real[k][s][b])) / riders.real_divisor;

  /* One setting on all 43 mornings: average failures with no van, with the operator's moves
     and after 1, 2, ... `most` trips. The trips replace the operator's moves, so a plan also
     pays for what happens outside the 37 stations when those moves stop: `fewer`. */
  function evaluate(data, riders, vanSize, most) {
    const rows = data.nights.map((night, k) => {
      const trips = planTrips(data, night, riders, vanSize, most), after = [];
      const operator = failures(riders, k, night.operator_6am);
      for (let n = 0; n <= most; n++) {
        const done = carryOut(night, trips.slice(0, n));
        const failed = failures(riders, k, done.bikes);
        after.push({failures: failed, moved: done.moved, stops: 2 * Math.min(n, trips.length),
          fewer: operator - failed - riders.outside[k]});
      }
      return {trips, after, operator, outside: riders.outside[k]};
    });
    const over = pick => average(rows.map(pick)), none = over(r => r.after[0].failures);
    return {
      rows, none,
      operatorAvoids: none + over(r => r.outside) - over(r => r.operator),
      byTrips: rows[0].after.map((_, n) => ({
        avoids: none - over(r => r.after[n].failures),
        fewer: over(r => r.after[n].fewer),             // than the operator
        moved: over(r => r.after[n].moved),
        stops: over(r => r.after[n].stops),
        better: rows.filter(r => r.after[n].fewer > 0).length
      }))
    };
  }

  /* 95% range for the average difference from the operator: draw 43 mornings again and
     again, with repeats, and see how much the average moves. */
  function range(rows, n, draws = 10000) {
    const diff = rows.map(r => r.after[n].fewer), means = [];
    let seed = 2025;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < draws; i++) means.push(average(diff.map(() => diff[Math.floor(random() * diff.length)])));
    means.sort((a, b) => a - b);
    return [means[Math.floor(draws * .025)], means[Math.floor(draws * .975)]];
  }

  return {planTrips, carryOut, failures, evaluate, range, curvesFor, average, sum};
})();
if (typeof module !== 'undefined') module.exports = Planner;
