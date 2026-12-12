/* 노트: GCN, GAT 노드 분류 실험(교내 수업 프로젝트). 이 파일만 고치면 됩니다. 계약은 notes/README.md 참고.
   근거(2026-12-12 확인): github.com/draveos/GAT-GCN-Pubmed README 와 지원서에 쓴 프로젝트 설명. 정확도 수치는 레포에 없어 넣지 않았습니다. */
(function () {
  function flow() {
    var W = 720, H = 220, boxes = [['설정 후보', 'Dropout, head 수,', '후처리 방법'], ['시드 0~10 실행', '같은 설정을', '열한 번 학습'], ['평균으로 비교', '집계 스크립트로', '설정별 평균 계산'], ['최종 설정 선택', '평균이 가장 높은', '설정을 제출']];
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="설정 후보를 정하고, 시드 0부터 10까지 실행한 뒤, 평균으로 비교해 최종 설정을 고르는 흐름" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += '<text x="24" y="32" font-size="18" font-weight="700" fill="#252c39">설정을 고른 방법</text><text x="24" y="52" font-size="13" fill="#687487">한 번의 결과가 아니라 여러 시드의 평균으로 비교했습니다.</text>';
    boxes.forEach(function (b, i) {
      var x = 24 + i * 172, y = 82;
      s += '<rect x="' + x + '" y="' + y + '" width="152" height="104" rx="10" fill="' + (i === 3 ? '#eaf0fc' : '#f6f8fb') + '" stroke="' + (i === 3 ? '#4c62c4' : '#e4e9f0') + '" stroke-width="1.5"/>';
      s += '<text x="' + (x + 76) + '" y="' + (y + 34) + '" font-size="14" font-weight="700" text-anchor="middle" fill="#252c39">' + b[0] + '</text>';
      s += '<text x="' + (x + 76) + '" y="' + (y + 62) + '" font-size="12" text-anchor="middle" fill="#687487">' + b[1] + '</text><text x="' + (x + 76) + '" y="' + (y + 80) + '" font-size="12" text-anchor="middle" fill="#687487">' + b[2] + '</text>';
      if (i < 3) s += '<path d="M' + (x + 156) + ' ' + (y + 52) + ' h12 m-5 -5 l5 5 l-5 5" fill="none" stroke="#8b96a8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    return s + '</svg>';
  }

  window.NOTES.push({
    id: 'gnn',
    order: 90,
    title: '한 번 잘 나온 결과를 믿어도 될까?',
    summary: 'GCN과 GAT 설정을 시드 열한 개의 평균으로 비교했습니다.',
    topic: '교내',
    category: '프로젝트',
    date: '2025.10',
    tools: ['PyTorch Geometric', 'GCN', 'GAT'],
    tag: 'GCN, GAT 실험',
    badge: '강의 내 GAT 부문 1위',
    hero: { svg: flow, alt: '설정 후보, 시드 실행, 평균 비교, 최종 선택으로 이어지는 흐름도', caption: '설정마다 시드 0부터 10까지 실행해 평균으로 비교했습니다.' },
    links: [
      { label: '코드 보기', href: 'https://github.com/draveos/GAT-GCN-Pubmed', kind: 'code' }
    ],
    meta: { period: '2025.10', role: '모델 설정 비교, 다중 시드 검증, 결과 분석', members: '1인', env: 'Cora, PubMed' },
    points: {
      shows: 'Cora와 PubMed에서 GCN과 GAT의 노드 분류 성능을 개선한 실험입니다.',
      why: '시드에 따라 결과가 흔들려서, 평균으로 설정을 고르는 방법을 썼습니다.',
      matters: '강의 내 평가에서 GAT 부문 1위, PubMed 부문 2위를 기록했습니다.'
    },
    summary60: [
      '데이터셋 <b class="num">2</b>개(Cora, PubMed), 모델 <b class="num">2</b>종(GCN, GAT)',
      '설정마다 시드 <b class="num">11</b>개(0~10)의 평균으로 비교',
      '강의 내 GAT 부문 <b class="num">1</b>위, PubMed 부문 <b class="num">2</b>위'
    ],
    sections: [
      { id: 'what', title: '무엇을 했나', html: `<p>전공 수업의 과제로, 논문 인용 그래프인 Cora와 PubMed에서 각 논문의 분야를 맞히는 노드 분류 성능을 높이는 일이었습니다. PyTorch Geometric으로 GCN과 GAT를 구현했습니다.</p><table><thead><tr><th>데이터셋</th><th>적용한 것</th></tr></thead><tbody><tr><td>Cora</td><td>Dropout 비율과 Attention head 수 조정</td></tr><tr><td>PubMed</td><td>Correct &amp; Smooth로 예측을 이웃 라벨에 맞춰 보정, 여러 실행의 Soft Voting 앙상블, Cosine Annealing 학습률</td></tr></tbody></table>` },
      { id: 'how', title: '어떻게 비교했나', html: `${fig(flow(), '여러 시드를 돌리고 결과를 모으는 스크립트를 따로 작성했습니다.')}<p>그래프 데이터는 학습용 노드가 적어서 시드에 따라 정확도가 꽤 달라집니다. 한 번 잘 나온 결과로 설정을 고르면 다음 실행에서 순위가 뒤집히기도 했습니다.</p><p>그래서 설정마다 시드 0부터 10까지 실행하고, 결과를 모으는 스크립트로 평균을 내어 비교했습니다. 검증 정확도가 더 오르지 않으면 학습을 멈추는 조기 종료도 함께 썼습니다.</p>` },
      { id: 'learn', title: '배운 것', html: `<p>모델 구조를 바꾸는 것보다 학습을 안정시키고 예측을 후처리하는 쪽이 결과에 더 크게 작용했습니다. 그리고 비교 방법을 먼저 정해 두지 않으면 어떤 설정이 나은지 판단할 수 없다는 점을 배웠습니다. 이후 실험에서도 여러 시드의 평균으로 비교하는 방식을 씁니다.</p>` }
    ],
    evidence: [{ label: '레포', href: 'https://github.com/draveos/GAT-GCN-Pubmed' }]
  });
})();
