/* 노트: 어쩌다, 용사(단일 HTML 방치형 RPG). 이 파일만 고치면 됩니다. 계약은 notes/README.md 참고.
   수치 근거(2026-12-12 확인): ball_idle/index.html 3,908,764바이트, ZONES 9개, 지역마다 5단계, BOSS 10, 동료 13(PALS 12 + 궁수), PARTY_MAX 3, git 커밋 222회.
   대표 이미지는 Codex 가 생성한 가로 썸네일(art/marketing/thumbnail-wide-v1-card.jpg), 캡처 2장은 저장을 막은 사본을 1280×720 으로 띄워 찍은 실제 화면입니다. */
(function () {

  /* 4MB 비교 그림. 같은 삽화의 세 단계: 생성 원본(2048×768, 2,313,528B), 크기만 줄인 것(512×192, 188,314B), 게임에 들어간 32색(512×192, 42,911B).
     가운데 단계는 원본을 LANCZOS 로 줄여 PNG 로 저장한 값입니다(2026-12-12 측정). 확대 칸은 시간의 문 안쪽 96×72 영역입니다. */
  var STEPS = [
    { name: '생성 원본', dim: '2048×768, 전체 색', kb: 2259, label: '2.2MB', img: 'media/game/gate_source.jpg', zoom: 'media/game/gate_zoom_source.jpg', px: false },
    { name: '크기만 줄임', dim: '512×192, 전체 색', kb: 184, label: '184KB', img: 'media/game/gate_small.png', zoom: 'media/game/gate_zoom_small.png', px: true },
    { name: '32색으로 줄임', dim: '512×192, 32색', kb: 42, label: '42KB', img: 'media/game/gate_q32.png', zoom: 'media/game/gate_zoom_q32.png', px: true }
  ];
  function sizeCompare() {
    var W = 760, H = 560, pw = 228, gap = 20, x0 = 18, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="같은 삽화의 세 단계 비교. 생성 원본 2.2MB, 크기만 줄인 것 184KB, 32색으로 줄인 것 42KB. 아래는 문 안쪽을 확대한 모습과 용량 막대." xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="font-family:inherit"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    s += '<text x="18" y="30" font-size="18" font-weight="700" fill="#252c39">시간의 문 삽화 용량 비교</text><text x="18" y="50" font-size="13" fill="#687487">아래쪽은 같은 위치를 확대한 모습입니다. 문 안의 풍차와 집을 비교해 보세요.</text>';
    STEPS.forEach(function (t, i) {
      var x = x0 + i * (pw + gap), last = i === 2, px = t.px ? ' style="image-rendering:pixelated"' : '';
      s += '<text x="' + x + '" y="84" font-size="14" font-weight="700" fill="' + (last ? '#3055c5' : '#252c39') + '">' + t.name + '</text><text x="' + (x + pw) + '" y="84" font-size="12" text-anchor="end" fill="#687487">' + t.dim + '</text>';
      s += '<image href="' + t.img + '" x="' + x + '" y="94" width="' + pw + '" height="85.5" preserveAspectRatio="none"' + px + '/>';
      s += '<image href="' + t.zoom + '" x="' + x + '" y="188" width="' + pw + '" height="171" preserveAspectRatio="none"' + px + '/>';
      s += '<rect x="' + x + '" y="94" width="' + pw + '" height="265" fill="none" stroke="' + (last ? '#3055c5' : '#e4e9f0') + '" stroke-width="' + (last ? 2 : 1) + '"/>';
    });
    s += '<text x="18" y="398" font-size="14" font-weight="700" fill="#252c39">파일 크기</text>';
    STEPS.forEach(function (t, i) {
      var y = 414 + i * 44, bw = Math.max(4, 560 * t.kb / 2259), last = i === 2;
      s += '<text x="18" y="' + (y + 19) + '" font-size="13" fill="#252c39">' + t.name + '</text>';
      s += '<rect x="130" y="' + y + '" width="' + bw.toFixed(1) + '" height="28" rx="4" fill="' + (last ? '#3055c5' : '#8b96a8') + '"/>';
      s += '<text x="' + (130 + bw + 8).toFixed(1) + '" y="' + (y + 19) + '" font-size="13" font-weight="700" fill="#252c39">' + t.label + '</text>';
    });
    return s + '</svg>';
  }

  var PLAY = 'https://game.saaskr.com/games/%EC%96%B4%EC%A9%8C%EB%8B%A4-%EC%9A%A9%EC%82%AC';

  window.NOTES.push({
    id: 'game',
    order: 70,
    title: '4MB 안에 담은 방치형 RPG',
    summary: '사라진 훈련 장비를 찾아 나선 견습 전사의 이야기입니다. 제가 플레이하고 싶은 방치형 게임을 만들어 2026 saaskr 게임 어워드에 출품했습니다.',
    topic: '게임',
    category: '창작물',
    date: '2026.11.30–12.02',
    tools: ['HTML Canvas', 'JavaScript', 'Claude Code', 'Codex'],
    tag: '어쩌다, 용사',
    badge: '2026 saaskr 게임 어워드 출품',
    hero: { src: 'media/game/cover_gen.jpg', alt: '어쩌다, 용사 제목과 용사, 동료들, 시간의 문을 그린 그림(생성 이미지)', caption: 'Codex로 만든 출품용 썸네일입니다. 다음 두 장은 실제 플레이 화면입니다.' },
    shots: [
      { src: 'media/game/play_goblin.jpg', alt: '고블린 숲 7-3 전투 화면. 왼쪽에 전투, 오른쪽에 강화 목록', caption: '고블린 숲 7-3. 왼쪽에서 용사와 동료가 싸우는 동안 오른쪽에서 능력치를 강화할 수 있습니다.' },
      { src: 'media/game/play_coast.jpg', alt: '밀물 해안 5-2 전투 화면', caption: '밀물 해안 5-2. 지역이 바뀌면 배경과 적뿐 아니라 전투 음악도 달라집니다.' }
    ],
    links: [
      { label: '게임 플레이하기', href: PLAY, kind: 'live' }
    ],
    meta: { period: '2026.11.30–12.02', role: '게임 기획, 줄거리 작성, 플레이 테스트', members: '1인 (Claude Code와 Codex로 구현)', env: 'HTML 파일 1개, 3.9MB' },
    points: {
      shows: '시간을 되감을 때마다 만날 수 있는 동료가 달라집니다.',
      why: '두 AI가 같은 파일을 수정해도 서로의 작업이 지워지지 않게 했습니다.',
      matters: '사흘 만에 엔딩까지 구현하고 3.9MB로 출품했습니다.'
    },
    summary60: [
      '대회 제한 <b class="num">4MB</b>, 제출한 HTML 파일 <b class="num">1</b>개 <b class="num">3.9MB</b>',
      '삽화 한 장 <b class="num">2.2MB → 42KB</b>, 별도 음악 파일 <b class="num">0</b>개',
      '지역 <b class="num">9</b>곳, 스테이지 <b class="num">45</b>개, 보스 <b class="num">10</b>종',
      '동료 <b class="num">13</b>명 중 최대 <b class="num">3</b>명과 함께 전투',
      '커밋 <b class="num">222</b>회, 대부분 첫 사흘에 진행'
    ],
    sections: [
      { id: 'what', title: '같은 길을 다시 걷는 이유', html: `<p>용사는 가만히 둬도 싸웁니다. 모은 골드로 공격력과 체력을 올리고, 함께 싸울 동료를 고르면 됩니다. 직접 스킬을 쓰거나 자동으로 사용하도록 설정할 수도 있습니다.</p>
<p>초보마을에서 출발해 아홉 지역을 지나 버려진 던전 끝에 닿으면 시간의 문이 나타납니다. 문을 지나면 처음으로 돌아갑니다. 용사는 전보다 강해지지만, 지난번에 만났던 동료가 이번에도 같은 자리에서 기다리고 있을지는 모릅니다. 마지막 여정에는 이때만 볼 수 있는 장치와 특별한 결말을 넣었습니다.</p>` },
      { id: 'size', title: '삽화 한 장이 2.2MB였습니다', html: `<p>대회에 제출할 수 있는 건 4MB 이하의 HTML 파일 하나였습니다. 게임에 들어갈 그림은 180개였는데, ‘시간의 문’ 삽화 한 장만 해도 2.2MB였습니다. 이 정도 용량이면 삽화 두 장만으로도 제한을 넘깁니다.</p>
${fig(sizeCompare(), '시간의 문 삽화를 2.2MB에서 42KB로 줄였습니다. 원본의 약 54분의 1입니다.')}
<p>가로와 세로를 각각 4분의 1로 줄이니 184KB가 됐고, 색을 32가지로 제한하니 42KB까지 줄었습니다. 확대해서 보니 돌벽과 인물의 윤곽은 잘 남았지만 문 안쪽의 풍차와 집은 색이 뭉개졌습니다. 실제 게임 화면 크기에서는 크게 눈에 띄지 않아 이 버전을 썼습니다.</p><table><thead><tr><th>항목</th><th>용량을 줄인 방법</th></tr></thead><tbody><tr><td>색상</td><td>모든 그림을 처음 32색으로 줄였을 때 HTML 용량이 2.7MB에서 0.57MB로 줄었습니다.</td></tr><tr><td>해상도</td><td>삽화는 512×192픽셀, 인물 초상화는 128×128픽셀로 맞췄습니다. 전투 화면은 160×160 좌표를 씁니다.</td></tr><tr><td>파일 형식</td><td>같은 그림을 PNG와 무손실 WebP로 각각 저장해 더 작은 파일을 골랐습니다.</td></tr><tr><td>음악</td><td>지역별 배경 음악과 보스전 음악은 브라우저에서 코드로 소리를 합성해 연주합니다.</td></tr><tr><td>글자</td><td>스테이지와 보스 이름은 화면에 따로 표시합니다. 이름을 바꿔도 그림을 다시 만들 필요가 없습니다.</td></tr><tr><td>동작</td><td>새로운 연출에도 기존 걷기와 공격 동작을 활용해 같은 그림이 파일에 두 번 들어가지 않게 했습니다.</td></tr></tbody></table><p>그림을 추가할 때마다 같은 도구로 용량을 줄이고 빌드할 때 파일 크기를 확인했습니다. 최종 제출본은 3.9MB로, 이 중 82%가 그림입니다.</p>` },
      { id: 'how', title: '두 AI가 한 파일을 수정할 때', html: `<p>저는 게임의 규칙과 줄거리를 정하고 직접 플레이하면서 수정할 부분을 짚었습니다. Claude Code는 전투와 성장, 저장 기능, 이야기 연출을 구현했고 Codex는 그림과 음악, 대화 화면을 맡았습니다.</p>
<p>역할을 나눠도 결국 두 AI가 같은 HTML 파일을 수정합니다. 한쪽이 작업하는 사이에 다른 쪽이 바꾼 내용을 덮어쓸 수 있어 다음 네 가지를 정했습니다.</p>
<ul><li>각자 맡은 범위를 문서 한 곳에 적고 작업 전에 함께 확인합니다.</li><li>수정 직전에 변경 내역을 확인합니다. 먼저 바뀐 부분이 있으면 그 내용을 커밋한 뒤 작업합니다.</li><li>파일에서 필요한 부분만 수정합니다.</li><li>작업 하나가 끝날 때마다 동작을 확인하고 커밋합니다. 문제가 생기면 해당 작업만 되돌릴 수 있습니다.</li></ul>` },
      { id: 'verify', title: '새로고침하면 보스가 사라졌습니다', html: `<p>첫 여정은 30분에서 40분대까지 걸렸고, 이후에는 한 번에 10분 남짓 걸렸습니다. 수정할 때마다 엔딩까지 직접 플레이하기는 어려워서 봇으로 네 번의 여정을 연달아 진행해 봤습니다.</p>
<p>그 과정에서 저장과 관련된 문제를 두 가지 찾았습니다.</p>
<ul><li><strong>새로고침하면 보스를 건너뛸 수 있었습니다.</strong> 적을 몇 마리 처치했는지는 저장했는데, 몇 마리가 등장했는지는 저장하지 않았습니다.</li><li><strong>시간을 되감자 스킬 칸이 비고 게임이 멈췄습니다.</strong> 다음 여정의 저장 데이터를 만들 때 장착한 스킬 정보가 빠져 있었습니다.</li></ul>
<p>그 뒤로는 저장한 게임을 다시 열었을 때 처치 수와 등장 수처럼 함께 쓰는 값이 모두 남아 있는지 먼저 확인합니다.</p>
<p>여러 에이전트에 줄거리 검토와 진행 속도 점검, 버그 확인을 나눠 맡겼습니다. 같은 버전의 사본을 읽게 하고, 발견한 문제는 한곳에 모아 수정했습니다.</p>` },
      { id: 'play', title: '게임 플레이하기', html: `<p>설치 없이 출품 페이지에서 바로 플레이할 수 있습니다. 진행 상황은 브라우저에 저장됩니다.</p><p><a href="${PLAY}" target="_blank" rel="noopener">어쩌다, 용사 플레이하기</a></p>` }
    ],
    evidence: [{ label: '출품 페이지', href: PLAY }]
  });
})();
