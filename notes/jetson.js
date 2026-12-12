/* 노트: Jetson Nano 경량화 실험(교내 수업 팀 프로젝트). 이 파일만 고치면 됩니다. 계약은 notes/README.md 참고.
   수치 근거(2026-12-12 확인): github.com/draveos/Jetson-nano-project README 의 두 표(모델 크기, FPS와 지연). 보고서는 같은 레포의 Jetson_Project_Report.pdf.
   원인 설명은 보고서의 분석이며 별도 프로파일링으로 확정한 것은 아닙니다. */
(function () {
  var ROWS = [
    ['기준 (FP32)', 'FP32', '없음', '44.6MB', 12.84, 35.56],
    ['프루닝 30%', 'FP32', '30%', '44.6MB', 10.86, 37.52],
    ['프루닝 50%', 'FP32', '50%', '44.6MB', 9.25, 42.47],
    ['FP16', 'FP16', '없음', '22.3MB', 9.88, 52.64],
    ['프루닝 30% + FP16', 'FP16', '30%', '22.3MB', 9.27, 53.43],
    ['프루닝 50% + FP16', 'FP16', '50%', '22.3MB', 9.34, 51.51]
  ];
  function fpsChart() {
    var W = 720, H = 330, x0 = 190, x1 = 660, top = 62, bh = 26, gap = 14, max = 14;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="여섯 설정의 평균 FPS. 기준 12.84, 프루닝 30% 10.86, 프루닝 50% 9.25, FP16 9.88, 프루닝 30%와 FP16 9.27, 프루닝 50%와 FP16 9.34." xmlns="http://www.w3.org/2000/svg" style="font-family:inherit"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += '<text x="24" y="32" font-size="18" font-weight="700" fill="#252c39">설정별 평균 FPS</text><text x="24" y="52" font-size="13" fill="#687487">경량화한 다섯 설정이 모두 기준보다 느렸습니다.</text>';
    ROWS.forEach(function (r, i) {
      var y = top + 16 + i * (bh + gap), w = (x1 - x0) * r[4] / max, base = i === 0;
      s += '<text x="' + (x0 - 12) + '" y="' + (y + bh / 2 + 5) + '" font-size="13" text-anchor="end" fill="#252c39">' + r[0] + '</text>';
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + bh + '" rx="4" fill="' + (base ? '#8b96a8' : '#4c62c4') + '"/>';
      s += '<text x="' + (x0 + w + 8).toFixed(1) + '" y="' + (y + bh / 2 + 5) + '" font-size="13" font-weight="700" fill="#252c39">' + r[4].toFixed(2) + '</text>';
    });
    return s + '</svg>';
  }
  function table() {
    return '<table><thead><tr><th>설정</th><th>정밀도</th><th>프루닝</th><th>파일 크기</th><th>평균 FPS</th><th>평균 추론 시간</th></tr></thead><tbody>' + ROWS.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4].toFixed(2) + '</td><td>' + r[5].toFixed(2) + 'ms</td></tr>'; }).join('') + '</tbody></table>';
  }

  window.NOTES.push({
    id: 'jetson',
    order: 80,
    title: '줄였는데 왜 느려졌을까?',
    summary: 'Jetson Nano에서 프루닝과 FP16을 적용한 여섯 설정의 속도를 쟀습니다.',
    topic: '교내',
    category: '프로젝트',
    date: '2025.12',
    tools: ['PyTorch', 'Jetson Nano', 'ResNet-18'],
    tag: 'Jetson Nano 경량화',
    badge: '전공 수업 팀 프로젝트',
    hero: { svg: fpsChart, alt: '여섯 설정의 평균 FPS 막대 그래프', caption: '기준 모델이 12.84 FPS로 가장 빨랐고, 경량화한 설정은 9에서 11 FPS였습니다.' },
    links: [
      { label: '코드 보기', href: 'https://github.com/draveos/Jetson-nano-project', kind: 'code' },
      { label: '보고서 보기', href: 'https://github.com/draveos/Jetson-nano-project/blob/main/Jetson_Project_Report.pdf', kind: 'doc' }
    ],
    meta: { period: '2025.12', role: '영상 분류 데모 구현, 설정별 성능 측정과 원인 분석', members: '2인', env: 'Jetson Nano, CSI 카메라' },
    points: {
      shows: 'Jetson Nano에서 경량화 기법 두 가지를 조합해 속도를 비교한 실험입니다.',
      why: '파일 크기를 줄이면 실제 기기에서도 빨라지는지 확인했습니다.',
      matters: '여섯 설정 중 기준 모델이 가장 빨랐고, 그 결과를 그대로 발표했습니다.'
    },
    summary60: [
      '설정 <b class="num">6</b>개 비교, 기준 모델 <b class="num">12.84</b> FPS',
      '프루닝 <b class="num">50%</b>에서 <b class="num">9.25</b> FPS, 약 <b class="num">28%</b> 감소',
      'FP16은 파일 <b class="num">44.6MB → 22.3MB</b>, 추론 시간은 <b class="num">35.56 → 52.64ms</b>'
    ],
    sections: [
      { id: 'what', title: '무엇을 했나', html: `<p>전공 수업의 2인 팀 프로젝트입니다. Jetson Nano에 CSI 카메라를 달고, ResNet-18로 책과 노트북 같은 학습 도구와 휴대폰 같은 방해 요소를 실시간으로 분류했습니다. 방해 요소가 보이면 경고음을 냅니다.</p><p>여기에 L1 비구조적 프루닝(30%, 50%)과 FP16 변환을 조합해 여섯 설정을 만들고, 같은 데모에서 FPS와 추론 시간을 쟀습니다.</p>` },
      { id: 'result', title: '결과', html: `${fig(fpsChart(), '평균 FPS는 데모 전체 처리 기준입니다.')}${table()}<p>FP16 변환으로 파일 크기는 절반이 됐지만 평균 추론 시간은 35.56ms에서 52.64ms로 늘었습니다. 프루닝은 파일 크기도 줄이지 못했고, 50% 설정에서 FPS가 12.84에서 9.25로 떨어졌습니다.</p>` },
      { id: 'why', title: '왜 그랬나', html: `<p>비구조적 프루닝은 가중치를 0으로 만들 뿐 연산 구조는 그대로 둡니다. 그래서 연산량과 파일 크기가 줄지 않았습니다. FP16은 이 기기에서 자료형을 바꾸는 비용이 더 컸던 것으로 분석했습니다. 이 설명은 보고서의 분석이고, 따로 프로파일링해서 확정한 것은 아닙니다.</p><p>결과는 발표 하루 전에 나왔습니다. 유리한 구간만 보여 줄 수도 있었지만, 수치를 그대로 두고 원인 분석과 함께 발표했습니다. 모델 크기를 줄이는 것과 실제 기기에서 빨라지는 것은 따로 재야 한다는 점을 배웠습니다.</p>` }
    ],
    evidence: [{ label: '레포', href: 'https://github.com/draveos/Jetson-nano-project' }]
  });
})();
