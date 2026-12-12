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
    s += '<text x="18" y="30" font-size="18" font-weight="700" fill="#252c39">삽화 한 장의 용량과 모습</text><text x="18" y="50" font-size="13" fill="#687487">같은 그림을 줄여 가며 비교했습니다. 아래 칸은 문 안쪽을 확대한 것입니다.</text>';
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
    title: '파일 하나로 만든 방치형 RPG',
    summary: 'HTML 파일 하나에 전투와 그림, 음악, 이야기를 모두 넣은 게임입니다.',
    topic: '게임',
    category: '프로젝트',
    date: '2026.11.30–12.02',
    tools: ['HTML Canvas', 'JavaScript', 'Claude Code', 'Codex'],
    tag: '어쩌다, 용사',
    badge: '2026 saaskr 게임 어워드 출품',
    hero: { src: 'media/game/cover_gen.jpg', alt: '어쩌다, 용사 제목과 용사, 동료들, 시간의 문을 그린 그림(생성 이미지)', caption: '출품 페이지에 쓴 썸네일입니다. Codex로 생성한 이미지이고, 실제 화면은 아래 캡처에 있습니다.' },
    shots: [
      { src: 'media/game/play_goblin.jpg', alt: '고블린 숲 7-3 전투 화면. 왼쪽에 전투, 오른쪽에 강화 목록', caption: '7-3 고블린 숲의 전투 화면입니다. 용사와 동료가 알아서 싸우고, 오른쪽에서 강화합니다.' },
      { src: 'media/game/play_coast.jpg', alt: '밀물 해안 5-2 전투 화면', caption: '5-2 밀물 해안입니다. 지역마다 배경과 적, 음악이 다릅니다.' }
    ],
    links: [
      { label: '게임 해보기', href: PLAY, kind: 'live' }
    ],
    meta: { period: '2026.11.30–12.02', role: '기획과 방향 결정, 줄거리, 플레이 검수', members: '1인(Claude Code, Codex와 함께 구현)', env: 'HTML 파일 1개, 3.9MB' },
    points: {
      shows: '전투와 성장, 그림, 음악, 이야기를 HTML 파일 하나에 담은 방치형 RPG입니다.',
      why: '두 에이전트가 같은 파일을 고칠 때 작업을 나누고 검증하는 방법을 확인했습니다.',
      matters: '사흘 동안 220번 넘게 커밋해 엔딩까지 완성했고, 게임 어워드에 출품했습니다.'
    },
    summary60: [
      '파일 <b class="num">1</b>개, <b class="num">3.9MB</b>(대회 제한 <b class="num">4MB</b>)',
      '삽화 한 장 <b class="num">2.2MB → 42KB</b>, 음악 파일 <b class="num">0</b>개',
      '지역 <b class="num">9</b>곳, 단계 <b class="num">45</b>개, 보스 <b class="num">10</b>',
      '동료 <b class="num">13</b>명 중 <b class="num">3</b>명을 골라 함께 싸움',
      '커밋 <b class="num">222</b>회, 대부분 사흘 안에 작업'
    ],
    sections: [
      { id: 'what', title: '어떤 게임인가', html: `<p>용사가 알아서 싸우고, 플레이어는 강화하고 스킬을 누르고 동료를 모으는 방치형 RPG입니다. 초보마을에서 버려진 던전까지 아홉 지역을 지나면 시간의 문에 닿고, 문을 지나면 처음으로 돌아갑니다.</p><p>시간을 되돌아갈 때마다 세계가 조금씩 바뀌어가며 마지막 여정에서는 몇몇의 기믹과 특수 엔딩이 있습니다.</p><p>2026 saaskr 게임 어워드의 조건이 HTML 파일 하나, 4MB 이하였습니다. 그림 파일 180개와 음악을 모두 파일 안에 넣어야 했습니다.</p>` },
      { id: 'size', title: '4MB 안에 담은 방법', html: `<p>완성된 파일은 3.9MB이고, 그중 82%가 그림입니다. 그림을 그대로 넣었다면 삽화 한 장이 2MB를 넘어서 두 장도 넣을 수 없었습니다.</p>${fig(sizeCompare(), '시간의 문 삽화입니다. 생성한 원본은 2.2MB, 게임에 들어간 것은 42KB로 약 54분의 1입니다.')}<p>크기를 4분의 1로 줄이는 것만으로 184KB가 되고, 색을 32가지로 줄이면 42KB가 됩니다. 대신 잃는 것이 있습니다. 인물과 돌벽처럼 색 경계가 뚜렷한 곳은 거의 그대로이지만, 색이 부드럽게 번지는 문 안쪽 풍경은 색이 뭉쳐서 풍차와 집의 모양이 흐려졌습니다. 게임에서는 이 그림이 작게 나오기 때문에 이 정도 손실은 받아들였습니다.</p><table><thead><tr><th>방법</th><th>내용</th></tr></thead><tbody><tr><td>색 수 줄이기</td><td>모든 그림을 32색으로 줄였습니다. 이 방법을 처음 적용했을 때 파일이 2.7MB에서 0.57MB로 줄었습니다.</td></tr><tr><td>해상도 낮추기</td><td>삽화는 512×192, 얼굴 그림은 128×128로 정했습니다. 전투 화면은 160×160 좌표로 그립니다.</td></tr><tr><td>더 작은 형식 고르기</td><td>그림마다 PNG와 무손실 WebP로 저장해 보고 작은 쪽을 넣었습니다.</td></tr><tr><td>음악은 코드로 연주</td><td>음악 파일은 하나도 넣지 않았습니다. 지역 음악과 보스 음악을 브라우저에서 소리를 합성해 연주합니다.</td></tr><tr><td>글자는 그림에 넣지 않기</td><td>단계 이름과 보스 이름은 그림 위에 글자로 올립니다. 이름이 바뀌어도 그림을 다시 만들지 않습니다.</td></tr><tr><td>같은 그림 다시 쓰기</td><td>같은 그림을 두 번 넣지 않고, 새 연출에는 기존 걷기와 공격 그림을 다시 썼습니다.</td></tr></tbody></table><p>그림을 새로 넣을 때마다 줄이는 도구를 다시 돌리고, 빌드할 때 파일 크기를 확인했습니다. 마지막에는 여유가 거의 남지 않았습니다.</p>` },
      { id: 'how', title: '어떻게 만들었나', html: `<p>제가 기획과 방향을 정하고, 구현은 Claude Code와 Codex가 나눠 맡았습니다. Claude Code는 전투와 성장, 저장, 이야기 연출을, Codex는 그림과 음악, 대화 화면을 맡았습니다.</p><p>두 에이전트가 같은 파일 하나를 동시에 고치기 때문에 규칙을 먼저 정했습니다.</p><table><thead><tr><th>규칙</th><th>이유</th></tr></thead><tbody><tr><td>파일 전체를 다시 쓰지 않고 필요한 곳만 고친다</td><td>상대가 방금 고친 내용이 지워지지 않게 하기 위해서입니다</td></tr><tr><td>고치기 직전에 변경 내역을 확인한다</td><td>바뀐 것이 있으면 먼저 커밋하고 그 위에서 작업합니다</td></tr><tr><td>작업 단위마다 확인을 마치고 커밋한다</td><td>문제가 생기면 그 단위만 되돌릴 수 있습니다</td></tr><tr><td>역할과 맡은 범위를 문서 하나에 적어 둔다</td><td>두 에이전트가 같은 문서를 읽고 시작합니다</td></tr></tbody></table>` },
      { id: 'verify', title: '어떻게 확인했나', html: `<p>방치형 게임은 엔딩까지 가는 데 시간이 걸려서 손으로 매번 확인하기 어렵습니다. 그래서 게임을 자동으로 진행하는 봇을 만들어 네 번의 여정을 이어서 돌렸습니다. 첫 여정은 30분에서 40분대, 그 뒤 여정은 10분 남짓 걸렸습니다.</p><p>이 과정에서 찾은 문제가 두 가지 있습니다.</p><ul><li>새로 고침을 하면 보스를 건너뛰는 문제가 있었습니다. 처치한 수는 저장되는데 등장한 수는 저장되지 않아서 생긴 일이었습니다.</li><li>여정을 되돌린 직후 스킬 칸이 비어 게임이 멈추는 문제가 있었습니다. 새 저장 데이터를 만들 때 장착 정보가 빠져 있었습니다.</li></ul><p>두 문제 모두 저장되는 값과 저장되지 않는 값이 짝을 이루는 곳에서 생겼습니다. 이후에는 그런 곳을 먼저 확인합니다.</p><p>이야기의 앞뒤가 맞는지, 버그가 없는지, 진행 속도가 적당한지는 여러 에이전트에게 따로 맡겨 동시에 검토하게 했습니다. 검토하는 에이전트는 고정된 사본만 읽게 하고, 수정은 한 곳에서 모아서 했습니다.</p>` },
      { id: 'play', title: '해보기', html: `<p>출품 페이지에서 바로 플레이할 수 있습니다. 설치는 필요 없고, 진행 상황은 브라우저에 저장됩니다.</p><p><a href="${PLAY}" target="_blank" rel="noopener">어쩌다, 용사 플레이하기</a></p>` }
    ],
    evidence: [{ label: '출품 페이지', href: PLAY }]
  });
})();
