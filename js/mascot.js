/* 학습 도우미 캐릭터 "파이" — 금테 안경과 나비넥타이를 한 부엉이 (자체 제작 SVG)
 * Mascot.svg(mood, size)   mood: idle | happy | think | cheer | oops
 * Mascot.coach(mood, html, opts)  말풍선 + 캐릭터 HTML
 */
(function () {
  let uid = 0;
  function svg(mood = "idle", size = 96) {
    const id = "m" + (++uid);
    const eyesOpen = (cx) => `<circle cx="${cx}" cy="52" r="6.2" fill="#0b1220"/><circle cx="${cx + 2.2}" cy="49.6" r="2" fill="#fff"/>`;
    const eyeArc = (cx) => `<path d="M${cx - 6} 54 Q${cx} 46 ${cx + 6} 54" fill="none" stroke="#0b1220" stroke-width="3" stroke-linecap="round"/>`;
    const eyeFlat = (cx) => `<path d="M${cx - 5.5} 52.5 L${cx + 5.5} 52.5" stroke="#0b1220" stroke-width="3" stroke-linecap="round"/>`;
    let eyes;
    if (mood === "happy" || mood === "cheer") eyes = eyeArc(45) + eyeArc(75);
    else if (mood === "think") eyes = eyesOpen(45) + eyeFlat(75);
    else if (mood === "oops") eyes = `<circle cx="45" cy="52.5" r="4.6" fill="#0b1220"/><circle cx="75" cy="52.5" r="4.6" fill="#0b1220"/>`;
    else eyes = eyesOpen(45) + eyesOpen(75);
    const brows = mood === "think" ? `<path d="M66 33 L84 30" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>`
      : mood === "oops" ? `<path d="M36 33 L52 36 M84 33 L68 36" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>` : "";
    const wingL = mood === "cheer"
      ? `<path d="M22 70 C8 58 6 40 14 30 C22 42 28 54 30 68 Z" fill="url(#${id}w)"/>`
      : `<path d="M24 64 C14 76 14 96 26 106 C30 92 32 78 30 64 Z" fill="url(#${id}w)"/>`;
    const wingR = mood === "cheer"
      ? `<path d="M98 70 C112 58 114 40 106 30 C98 42 92 54 90 68 Z" fill="url(#${id}w)"/>`
      : mood === "think"
        ? `<path d="M96 66 C104 74 100 84 84 78 C88 72 90 68 92 64 Z" fill="url(#${id}w)"/>`
        : `<path d="M96 64 C106 76 106 96 94 106 C90 92 88 78 90 64 Z" fill="url(#${id}w)"/>`;
    const extra = mood === "cheer"
      ? `<g fill="#ffd43b"><path d="M10 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path d="M108 12 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"/></g>`
      : mood === "think" ? `<g fill="#94a3b8"><circle cx="104" cy="22" r="2.4"/><circle cx="110" cy="14" r="3.2"/></g>`
      : mood === "oops" ? `<path d="M100 26 q4 6 0 9 q-4 -3 0 -9z" fill="#7cc4ff"/>` : "";
    const mouth = mood === "happy" || mood === "cheer" ? `<path d="M56 67 L60 72 L64 67 Z" fill="#f59e0b"/>` : "";
    return `<svg class="mascot mascot-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="학습 도우미 파이">
  <defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#334a6e"/><stop offset="1" stop-color="#16213a"/></linearGradient>
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3d5e"/><stop offset="1" stop-color="#121b30"/></linearGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe17a"/><stop offset="1" stop-color="#d4a017"/></linearGradient>
  </defs>
  <ellipse cx="60" cy="114" rx="30" ry="4" fill="#0f172a" opacity=".12"/>
  ${extra}
  <path d="M30 36 L33 12 L50 28 Z" fill="#16213a"/><path d="M90 36 L87 12 L70 28 Z" fill="#16213a"/>
  ${wingL}${wingR}
  <ellipse cx="60" cy="68" rx="37" ry="43" fill="url(#${id}b)"/>
  <ellipse cx="60" cy="90" rx="22" ry="19" fill="#eef2f7"/>
  <g fill="none" stroke="#3776ab" stroke-width="2" stroke-linecap="round" opacity=".85">
    <path d="M50 84 q4 4 8 0"/><path d="M62 84 q4 4 8 0"/><path d="M56 92 q4 4 8 0"/><path d="M50 99 q4 4 8 0"/><path d="M62 99 q4 4 8 0"/>
  </g>
  <path d="M27 52 C27 36 40 30 60 40 C80 30 93 36 93 52 C93 66 78 70 60 64 C42 70 27 66 27 52 Z" fill="#f8fafc"/>
  ${brows}
  ${eyes}
  <g fill="none" stroke="url(#${id}g)" stroke-width="3"><circle cx="45" cy="52" r="12.5"/><circle cx="75" cy="52" r="12.5"/><path d="M57.5 50 Q60 47.5 62.5 50"/></g>
  <path d="M60 58 L65 63 L60 69 L55 63 Z" fill="#ffc21a"/>
  ${mouth}
  <g transform="translate(60 76)"><path d="M0 0 L-10 -5 L-10 5 Z M0 0 L10 -5 L10 5 Z" fill="#2563eb"/><circle r="2.6" fill="#ffd43b"/></g>
  <g fill="#ffc21a"><ellipse cx="50" cy="110" rx="6" ry="3"/><ellipse cx="70" cy="110" rx="6" ry="3"/></g>
</svg>`;
  }

  function coach(mood, html, opts = {}) {
    const size = opts.size || 72;
    return `<div class="coach ${opts.cls || ""}">${svg(mood, size)}<div class="bubble">${opts.name === false ? "" : `<b class="coach-name">파이</b>`}<div>${html}</div></div></div>`;
  }

  const TIPS = [
    "예제는 눈으로만 보지 말고 꼭 ▶ 실행해 보세요. 숫자 하나만 바꿔 다시 실행해 보면 이해가 두 배가 됩니다.",
    "오류 메시지는 적이 아니라 힌트예요. 마지막 줄의 오류 이름과 줄 번호부터 확인해 보세요.",
    "코딩 문제는 바로 정답을 보기보다 힌트 → 다시 시도 → 모범 답안 순서로 보면 실력이 쌓여요.",
    "출력 예측 문제는 종이에 변수 값을 한 줄씩 적어 가며 따라가면 정확도가 확 올라가요.",
    "매일 20분이 주말 3시간보다 효과적이에요. 오늘의 학습을 조금이라도 이어가 볼까요?",
    "틀린 문제는 오답 노트에 모여요. 시험 전에는 문제은행의 '틀렸던 문제만' 모의고사가 최고예요.",
    "들여쓰기는 파이썬의 문법이에요. if, for, while, def 다음 줄은 스페이스 4칸!",
    "input()은 항상 문자열을 돌려줘요. 숫자로 계산하려면 int()나 float()로 바꿔야 해요.",
    "막히면 print()로 중간 값을 찍어 보세요. 프로그래머들이 가장 많이 쓰는 디버깅 방법이에요.",
    "같은 코드를 세 번 이상 복사하고 있다면, 반복문이나 함수로 바꿀 때라는 신호예요."
  ];
  const tip = () => TIPS[Math.floor(Math.random() * TIPS.length)];

  window.Mascot = { svg, coach, tip, TIPS };
})();
