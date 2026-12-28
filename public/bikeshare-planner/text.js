/* Every sentence that changes with the settings, in both languages, and the Korean version of
   the fixed text. The fixed English text is in index.html, on elements with data-t. */
const TEXT = {
  en: {
    title: 'Overnight bike planner',
    trips: n => `${n} trip${n === 1 ? '' : 's'}`,
    bikes: n => `${n} bike${n === 1 ? '' : 's'}`,
    date: d => `${d.toLocaleDateString('en-CA', {weekday: 'short', month: 'short', day: 'numeric'})}, 2025`,
    riders: {low: 'With missing riders', recorded: 'Recorded trips only'},
    rows: ['Failures avoided', 'Bikes dropped', 'Stops', 'Avoided per bike', 'Avoided per stop'],
    moreTrip: v => v ? `One more trip would avoid ${v} more.` : 'One more trip would avoid nothing more.',
    moreVan: v => v ? `A 30-bike van would avoid ${v} more.` : 'A 30-bike van would avoid nothing more.',
    biggest: 'This is the biggest van here.',
    estimated: 'Riders who found nothing left no record, so I estimate them. The gain rests on that estimate. These numbers use the lower of my two estimates.',
    recorded: 'These are the trips that worked under what the operator did, so they lean its way.',
    ahead: v => `Your plan still avoids ${v} more a morning than the operator.`,
    behind: v => `Here the operator avoids ${v} more a morning than your plan.`,
    noise: (v, plan) => `Here ${plan ? 'your plan' : 'the operator'} avoids ${v} more a morning, which is within day-to-day noise.`,
    tripWorth: (n, v, dollars) => {
      const nth = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][n];
      return v ? `The ${nth} trip avoids ${v}${n > 1 ? ' more' : ''}, worth at most $${dollars} a morning in fares.` : `The ${nth} trip avoids nothing more.`;
    },
    dashed: v => `Dashed line: what the operator's moves avoid (${v}).`,
    vanSub: n => `Failures avoided a morning, with ${n === 1 ? 'one trip' : `${n} trips`}.`,
    vanStep: (a, b, v) => v ? `Going from ${a} to ${b} bikes avoids ${v} more.` : `Going from ${a} to ${b} bikes avoids nothing more.`,
    vanWhy: v => `Even a van that can take 30 carries about ${v} on an average trip.`,
    tripSay: (n, add, all) => `${n} trip${n === 1 ? '' : 's'}: the last one avoids ${add}, ${all} in all`,
    vanSay: (n, v) => `${n}-bike van: avoids ${v}`,
    route: (n, a, b) => `Load ${n} at ${a}, drop at ${b}`,
    expects: v => `expects ${v}`,
    night: o => `At 9pm the plan expects to avoid ${o.expected} failures. `
      + (o.moved < o.planned ? `The van finds bikes and docks for ${o.moved} of the ${o.planned}. ` : '')
      + `Replayed on the real morning, it avoids ${o.avoids}, ${o.same ? 'the same as the operator' : `${o.gap} ${o.more ? 'more' : 'fewer'} than the operator`}. `
      + `Over all 43 nights, the most common drop is ${o.often}, on ${o.nights}.`,
    best: (a, b) => `Shaded: the best level, ${a === b ? a : `${a}–${b}`} bikes.`,
    at: (n, v) => `With ${n} bike${n === 1 ? '' : 's'}: ${v} failures expected.`,
    why: o => `The 9pm forecast is ${o.from} bike${o.from === 1 ? '' : 's'} at 6am (open circle), with ${o.before} failures expected. `
      + (o.change ? `The van ${o.change > 0 ? 'brings' : 'takes'} ${Math.abs(o.change)}, which makes it ${o.after}.` : 'The van does not stop here: its trips help more elsewhere.'),
    noCount: 'No count was saved for this station that night. Pick another night.',
    doubtSub: (n, van) => `Failures avoided a morning with ${n === 1 ? 'one trip' : `${n} trips`} and a ${van}-bike van, depending on which riders count:`,
    cases: {low: 'With missing riders, if as many as possible used a station nearby', high: 'With missing riders, if none of them did', recorded: 'Recorded trips only'},
    range: (a, b) => `${a} to ${b}`,
    hope: (a, b) => `At 9pm this plan expects to avoid ${a} a morning. The replay gives ${b}, because the forecast is often off and fall mornings differ from summer ones. Every total on this page is the replayed one.`,
    failed: 'The station data did not load. Please reload the page.'
  },

  ko: {
    title: '야간 자전거 재배치 계획',
    trips: n => `${n}번`,
    bikes: n => `${n}대`,
    date: d => `2025년 ${d.toLocaleDateString('ko-KR', {month: 'long', day: 'numeric', weekday: 'short'})}`,
    riders: {low: '놓친 사람 포함', recorded: '기록된 이용만'},
    rows: ['막은 실패', '내린 자전거', '들르는 곳', '한 대당 막은 실패', '한 곳당 막은 실패'],
    moreTrip: v => v ? `한 번 더 운행하면 ${v}건을 더 막습니다.` : '한 번 더 운행해도 더 막지 못합니다.',
    moreVan: v => v ? `30대 싣는 밴으로 바꾸면 ${v}건을 더 막습니다.` : '30대 싣는 밴으로 바꿔도 더 막지 못합니다.',
    biggest: '여기서 고를 수 있는 가장 큰 밴입니다.',
    estimated: '대여소가 비거나 꽉 차서 그냥 돌아간 사람은 기록에 없어서 추정했습니다. 효과는 이 추정에 달려 있습니다. 위 숫자는 두 가지 추정 중 낮은 쪽입니다.',
    recorded: '이 기록은 운영사가 한 대로 했을 때 성공한 이용이라서 운영사에 유리합니다.',
    ahead: v => `그래도 이 계획이 운영사보다 아침마다 ${v}건 더 막습니다.`,
    behind: v => `여기서는 운영사가 아침마다 ${v}건 더 막습니다.`,
    noise: (v, plan) => `여기서는 ${plan ? '이 계획이' : '운영사가'} 아침마다 ${v}건 더 막지만, 날마다 생기는 차이 안에 있습니다.`,
    tripWorth: (n, v, dollars) => {
      const nth = ['', '첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][n];
      return v ? `${nth} 번째 운행은 ${v}건을 ${n > 1 ? '더 ' : ''}막습니다. 요금으로는 아침마다 많아야 ${dollars}달러입니다.` : `${nth} 번째 운행은 더 막지 못합니다.`;
    },
    dashed: v => `점선은 운영사가 실제로 한 일이 막는 실패입니다 (${v}건).`,
    vanSub: n => `밴이 하룻밤에 ${['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][n]} 번 옮길 때, 아침마다 막는 실패입니다.`,
    vanStep: (a, b, v) => v ? `${a}대에서 ${b}대로 키우면 ${v}건을 더 막습니다.` : `${a}대에서 ${b}대로 키워도 더 막지 못합니다.`,
    vanWhy: v => `30대를 실을 수 있어도 한 번에 옮기는 자전거는 평균 약 ${v}대입니다.`,
    tripSay: (n, add, all) => `${n}번 운행: 마지막 운행이 ${add}건, 모두 ${all}건을 막음`,
    vanSay: (n, v) => `${n}대 싣는 밴: ${v}건을 막음`,
    route: (n, a, b) => `${a}에서 ${n}대를 싣고 ${b}에 내립니다`,
    expects: v => `${v}건 예상`,
    night: o => `밤 9시의 계획은 실패를 ${o.expected}건 막을 것으로 예상합니다. `
      + (o.moved < o.planned ? `그런데 자전거나 빈자리가 모자라서 ${o.planned}대 중 ${o.moved}대만 옮깁니다. ` : '')
      + `그날 아침을 실제 기록으로 다시 돌리면 ${o.avoids}건을 막고, ${o.same ? '운영사와 같습니다' : `운영사보다 ${o.gap}건 ${o.more ? '많습니다' : '적습니다'}`}. `
      + `43일 전체에서 가장 자주 내리는 곳은 ${o.often}이고, ${o.nights}일입니다.`,
    best: (a, b) => `색칠한 구간이 가장 좋은 대수입니다: ${a === b ? a : `${a}–${b}`}대.`,
    at: (n, v) => `${n}대일 때 예상되는 실패는 ${v}건입니다.`,
    why: o => `밤 9시에 예상한 오전 6시 자전거는 ${o.from}대이고(빈 동그라미), 이때 실패는 ${o.before}건으로 예상됩니다. `
      + (o.change ? `밴이 ${Math.abs(o.change)}대를 ${o.change > 0 ? '가져오면' : '빼 가면'} ${o.after}건이 됩니다.` : '밴은 이곳에 들르지 않습니다. 다른 곳을 도는 편이 더 도움이 됩니다.'),
    noCount: '이날 밤에는 이 대여소의 기록이 없습니다. 다른 날을 골라 주세요.',
    doubtSub: (n, van) => `${van}대 싣는 밴이 하룻밤에 ${['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][n]} 번 옮길 때, 어떤 이용자를 세느냐에 따라 아침마다 막는 실패가 달라집니다.`,
    cases: {low: '놓친 사람 포함, 최대한 많은 사람이 근처 대여소를 쓴 경우', high: '놓친 사람 포함, 아무도 다른 대여소를 쓰지 않은 경우', recorded: '기록된 이용만'},
    range: (a, b) => `${a} ~ ${b}`,
    hope: (a, b) => `이 계획은 밤 9시에 아침마다 ${a}건을 막을 것으로 예상하지만, 다시 돌려 보면 ${b}건입니다. 예상 대수가 자주 틀리고, 가을 아침은 여름과 다르기 때문입니다. 이 화면의 합계는 모두 다시 돌린 결과입니다.`,
    failed: '대여소 데이터를 불러오지 못했습니다. 새로고침해 주세요.',

    fixed: {
      h1: '오전 6시에 자전거는 어디에 있어야 할까요?',
      lede: '집 앞 공공자전거 대여소는 제가 타려고 할 때마다 비어 있습니다. 그래서 이 문제를 재고 문제로 풀어 봤습니다. 대여소는 매장이고 자전거는 재고입니다. 자전거가 없어서 돌아간 사람은 놓친 판매입니다.',
      wait: '대여소 데이터를 불러오는 중입니다…',
      planH: '오늘 밤 밴 한 대가 있습니다',
      planP: '밴은 한 번 갈 때 자전거가 남는 곳에서 싣고, 모자란 곳에 내립니다.',
      tripsL: '하룻밤 운행 횟수',
      vanL: '밴이 실을 수 있는 자전거',
      big: '건의 실패를 아침마다 막습니다. 밤에 밴이 아예 없을 때와 비교한 값입니다.',
      define: '실패는 탈 자전거가 없거나, 반납할 빈자리가 없는 경우입니다. 2025년 가을 평일 43일의 오전 6–10시를 도심 대여소 37곳에서 시뮬레이션했습니다.',
      cNight: '하룻밤 평균', cPlan: '이 계획', cOp: '운영사',
      ridersL: '어떤 이용자를 셀까요?',
      tH: '운행을 늘리면',
      tP: '아침마다 막는 실패입니다. 막대의 윗부분이 그 운행으로 더 막는 실패입니다.',
      tAxis: '하룻밤 운행 횟수',
      vH: '밴을 키우면',
      vAxis: '밴이 실을 수 있는 자전거',
      mapH: '하룻밤의 계획',
      load: '싣는 곳', drop: '내리는 곳',
      mapP: '들르지 않는 곳. 숫자는 운행 순서입니다. 대여소를 누르면 이유를 볼 수 있습니다.',
      whyH: '왜 그 대여소일까요?',
      whyP: '자전거가 너무 적으면 탈 자전거가 없고, 너무 많으면 반납할 자리가 없습니다.',
      whyAxis: '오전 6시 자전거 수',
      firstH: '제안',
      first1: '<b>자전거를 더 많이 옮기기보다, 밴이 자전거를 싣는 곳을 바꾸기를 제안합니다.</b> 반납할 자리가 자주 없는 Queens Quay에서 싣고, Bay / Wellesley와 바로 옆 지하철역 대여소에 내립니다. 그러면 자전거 한 대가 두 번 도움이 됩니다. 싣는 곳에는 반납할 자리가 생기고, 내리는 곳에는 탈 자전거가 생깁니다.',
      first2: '밴이 하룻밤에 두 번, 한 번에 최대 20대씩 옮기면 실패를 아침마다 28–34건 막는 것으로 추정됩니다. 운영사가 실제로 한 일은 15–17건을 막습니다. 들르는 곳은 똑같이 4곳이고, 옮기는 자전거도 약 30대로 비슷합니다. <b>기록된 이용만 보면 제 계획은 운영사를 이기지 못합니다.</b>',
      first3: '들르는 곳도 자전거도 늘지 않습니다. 줄어드는 실패 13–17건은 요금으로 따지면 많아야 아침마다 29–38달러입니다. 무작위로 고른 밤에만 해 보고 비교하면 공정한 시험이 됩니다.',
      howH: '계산 방법',
      how1: '밤 9시에 대여소마다 자전거를 셉니다.',
      how2: '최근 평일 20일의 밤사이 평균 변화를 더해 오전 6시 대수를 예상합니다.',
      how3: '5–8월 아침을 다시 돌려서, 오전 6시에 자전거가 몇 대 있으면 실패가 몇 건 생기는지 모든 대수에 대해 계산합니다.',
      how4: '싣는 대수를 하나씩 모두 따져 봅니다. 그만큼 빼도 가장 덜 나빠지는 곳과, 그만큼 받으면 가장 나아지는 곳을 찾습니다. 가장 좋은 운행을 고르고, 다시 되풀이합니다.',
      how5: '계획을 세울 때 쓰지 않은 9–10월 아침을 다시 돌려 실패를 셉니다.',
      how6: '이렇게 고른 계획이 가능한 최대 효과의 99%에 이르는 것을 정수계획으로 확인했습니다.',
      doubtH: '의심해 볼 점',
      dRiders: '이용자', dDiff: '차이, 95% 범위',
      dNote: '범위는 날마다 생기는 차이만 담고 있습니다. 놓친 사람 추정이 틀렸을 때의 오차는 들어 있지 않습니다.',
      outH: '빠진 것',
      out1: '<b>현장.</b> 시뮬레이션입니다. 실제로 자전거를 옮겨 본 결과가 아닙니다.',
      out2: '<b>비용과 운전.</b> 인건비, 밴 운영비, 실제 밴 크기는 공개돼 있지 않고, 경로도 짜지 않았습니다.',
      out3: '<b>운영사의 사정.</b> 운영사가 옮긴 자전거는 대여소 기록으로 추정했습니다. 다른 곳에서 싣거나 호숫가에 자전거를 남겨 두는 사정이 있을 수 있습니다.',
      out4: '<b>다른 대여소.</b> 운영사는 자전거를 대부분 이 37곳 밖에서 가져옵니다. 그 일을 멈췄을 때 그곳에 생기는 손해를 계획에 넣었지만, 자전거 ID로 찾은 것은 그중 69%입니다.',
      out5: '<b>오전 10시 이후.</b> 실패는 오전 6–10시만 셌습니다.',
      out6: '<b>이용이 적은 대여소.</b> 이용이 많은 37곳을 골랐기 때문에, 늘 비어 있는 대여소는 빠져 있을 수 있습니다.',
      foot: '근거는 <a href="https://yoonlee.dev/blog/toronto-bikeshare-rebalancing">전체 글</a>과 <a href="https://github.com/yoonbemail-sketch/toronto-bikeshare-rebalancing">코드</a>에 있습니다. <span class="small">이용 기록과 대여소 데이터: Bike Share Toronto, Open Government Licence – Toronto.</span>'
    }
  }
};
