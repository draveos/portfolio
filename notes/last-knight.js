/* 노트: Last Knight(생성한 그림 한 장을 2D 라이브로). 이 파일만 고치면 됩니다. 계약은 notes/README.md 참고.
   출처(2026-12-13 기록): ~/IdeaProjects/pixel_scroll_bench/RESULTS.md 의 Last Knight 절, fallen_knight/DIRECTION.md 와 DIRECTION_2.md(연출 문서 1안과 2안),
   fallen_knight/REVIEW_1.md(1안을 접은 사유), fallen_knight/v2/CONTRACT.md(두 에이전트가 주고받은 기록), v2/scene.json(시각과 숫자).
   작품 파일 demo/pixel/last-knight.html 은 fallen_knight/v2/index.html 을 그대로 복사한 것입니다(3.9MB, 그림과 음악, 효과음이 모두 안에 들어 있음).
   그림: media/pixel/last_knight_original.jpg 는 Codex 로 생성한 원본(1672×941)을 1280×720 jpg 로 줄인 것, last_knight_climax.gif 는 작품의 51.2초부터 8초를 초당 10장, 480×270 으로 찍은 것,
   last_knight_dark/eyes/open/reveal.png 는 6초, 51.25초, 52.75초, 58초 장면입니다.
   음악: alex_besss 의 The Last Knight(Pixabay Music). 늑대 소리: https://pixabay.com/sound-effects/nature-wolf-howling-type-04-293317/ 를 0.8배로 낮추고 메아리를 입힌 것.
   이 글은 점수가 아니라 만든 과정의 생각을 적는 글입니다. 문장은 사실만 적은 초안이고 말투는 작성자가 고칩니다. */
(function () {
  var SRC = 'demo/pixel/last-knight.html', IMG = 'media/pixel/';
  var COVER = { src: IMG + 'last_knight_reveal.png', alt: '비 속에서 등에 화살이 박힌 기사가 거대한 늑대와 마주 서 있다. 화면 위에는 늑대의 체력바가 떠 있다' };
  var compare = '<div class="compare-grid">'
    + '<figure><img src="' + IMG + 'last_knight_original.jpg" alt="생성한 원본 그림. 밝은 구름 아래 기사와 늑대가 또렷하게 보인다" loading="lazy"><figcaption>생성한 원본 그림 한 장</figcaption></figure>'
    + '<figure><img src="' + IMG + 'last_knight_climax.gif" alt="움직이는 결과. 어둠 속에 두 눈만 보이다가 번개와 함께 늑대의 얼굴과 체력바가 드러난다" loading="lazy"><figcaption>움직이게 만든 결과(클라이맥스 8초)</figcaption></figure>'
    + '</div>';

  window.NOTES.push({
    id: 'last-knight',
    order: 78,
    title: '그림 한 장을 살아 움직이게 하기',
    summary: 'AI로 생성한 그림 한 장을 층으로 나누고, 코드로 휘고 밀고 밝혀서 92초짜리 장면으로 만들었습니다.',
    topic: '애니메이션',
    category: '창작물',
    date: '2026.12.13',
    tools: ['WebGL', 'Web Audio', 'Codex', 'Claude Code', '이미지 생성'],
    tag: 'Last Knight',
    hero: { src: COVER.src, alt: COVER.alt, caption: '58초 장면입니다. 그림은 생성한 한 장에서 나왔고, 비와 빛, 움직임은 코드가 얹었습니다.' },
    shots: [
      { src: IMG + 'last_knight_dark.png', alt: '초반 장면. 화면이 어둡고 늑대는 흐린 두 눈만 보인다', caption: '초반입니다. 늑대는 어둠에 묻혀 있고 흐린 눈빛만 보입니다.' },
      { src: IMG + 'last_knight_eyes.png', alt: '검은 화면에 별 모양으로 반짝이는 푸른 두 눈만 있다', caption: '51초입니다. 화면이 검게 가라앉고 눈빛만 남아 한 번 반짝입니다.' },
      { src: IMG + 'last_knight_open.png', alt: '번개와 함께 늑대의 얼굴 둘레부터 화면이 열리는 장면', caption: '52.5초입니다. 번개와 함께 얼굴 둘레부터 열립니다.' }
    ],
    meta: { period: '2026.12.13 새벽', role: '총괄, 그림 방향, 음악 선정, 움직임 검수', members: '1인(그림과 물리는 Codex, 엔진은 Claude Code)', env: 'HTML 파일 1개, 3.9MB' },
    points: {
      shows: '생성한 그림 한 장을 다시 그리지 않고 움직이는 장면으로 만든 기록입니다.',
      why: '코드로 인물을 그려 얹는 방식이 실패한 뒤, 그림을 그대로 쓰는 방식을 시험했습니다.',
      matters: '그림은 한 쪽이, 움직임은 다른 쪽이 맡아 약 한 시간에 완성했습니다.'
    },
    summary60: [
      '그림 <b class="num">1</b>장을 층 <b class="num">9</b>장으로 나눔',
      '곡 <b class="num">92</b>초, 번개 <b class="num">3</b>번, 클라이맥스 <b class="num">52.5</b>초',
      '망토는 점 <b class="num">57</b>개의 천 물리, 초당 <b class="num">120</b>번 계산',
      '파일 <b class="num">1</b>개 <b class="num">3.9MB</b>, 밖에서 읽는 파일 <b class="num">0</b>개',
      '두 번째 방식으로 바꾼 뒤 약 <b class="num">1</b>시간에 완성'
    ],
    sections: [
      {
        id: 'watch', title: '직접 보기',
        html: `${demoBlock({ src: SRC, poster: COVER.src, title: 'Last Knight', label: '', caption: '그림을 누르면 이 화면 안에서 열립니다. 가운데 재생 단추를 누르면 음악과 함께 시작합니다. 마우스를 움직이면 늑대 쪽이 조금 따라옵니다. M은 소리 끄기, 스페이스는 멈춤입니다.' })}<p class="link-row"><a href="${SRC}" target="_blank" rel="noreferrer">Last Knight ↗</a></p><p>아래는 출발점이 된 그림과 결과입니다.</p>${compare}`
      },
      {
        id: 'first', title: '처음 구상과 접은 이유',
        html: `<p>처음에는 이야기가 있는 60초 애니메이션을 구상했습니다. 신전에 앉은 기사 곁에서 안개가 지난 싸움을 차례로 보여 주는 내용이었습니다. 연출 문서를 먼저 쓰고, 배경은 생성한 그림으로 두고, 기사와 안개 속 인물은 코드로 그렸습니다.</p><p>완성된 것을 보고 접었습니다. 이유는 두 가지였습니다.</p><ul><li>코드로 그린 기사가 배경에 붙지 않았습니다. 배경은 붓 자국이 있는 그림인데 기사는 면이 깨끗한 평면 그림이라 오려 붙인 것처럼 보였습니다.</li><li>이야기를 60초 안에 펼치려다 보니 인물이 작아졌습니다. 안개 속 사람이 인형처럼 보였습니다.</li></ul>`
      },
      {
        id: 'turn', title: '방향을 바꾼 생각',
        html: `<p>다음에는 그림 한 장에서 시작했습니다. 등에 화살이 박힌 기사, 찢어진 깃발, 무너진 성, 발밑의 피가 한 장에 들어 있어서 지나온 일을 따로 설명할 필요가 없었습니다. 그래서 사건을 더하지 않고, 마주 선 그 순간이 계속 살아 있게 만드는 것을 목표로 잡았습니다.</p><p>이때 정한 규칙은 하나입니다. <b>그림의 픽셀을 그대로 쓴다.</b> 기사와 늑대를 코드로 다시 그리지 않고, 코드는 그림 조각을 휘고, 밀고, 밝히고, 그 위에 비와 안개를 얹는 일만 합니다.</p>`
      },
      {
        id: 'split', title: '나눠 맡기',
        html: `<p>그림을 만들고 고치는 일과 움직이게 하는 일을 두 에이전트에게 나눠 맡겼습니다.</p><table><thead><tr><th>맡은 쪽</th><th>일</th></tr></thead><tbody><tr><td>Codex</td><td>그림 생성, 그림을 층으로 나누고 뒤를 메우기, 깊이 지도, 망토의 천 물리, 체력바, 글씨</td></tr><tr><td>Claude Code</td><td>엔진(층을 휘고 미는 것), 날씨와 빛, 눈빛, 시간표, 음악 연동, 효과음</td></tr><tr><td>저</td><td>총괄, 그림의 방향, 음악 선정, 움직임 검수, 최종 결정</td></tr></tbody></table><p>두 에이전트가 같은 폴더에서 일하므로 약속을 먼저 문서로 정했습니다.</p><ul><li>그림은 한쪽만, 엔진은 다른 쪽만 고칩니다. 상대 파일을 고칠 일이 생기면 직접 고치지 않고 문서에 부탁을 적습니다.</li><li>모든 층은 화면과 같은 크기(640×360)의 투명 그림으로 주고받습니다. 위치를 따로 맞출 일이 없습니다.</li><li>장면의 숫자(좌표, 시각, 세기)는 설정 파일 하나에 모읍니다. 그림이 바뀌어도 엔진은 고치지 않습니다.</li></ul>`
      },
      {
        id: 'order', title: '만든 순서',
        html: `<p>첫 구상은 한 번에 다 만들어서 문제를 늦게 알았습니다. 이번에는 조금 만들고 보고, 다시 조금 만드는 식으로 진행했습니다.</p><table><thead><tr><th>단계</th><th>한 일</th></tr></thead><tbody><tr><td>1</td><td>그림을 자르지 않고 되는 것부터 했습니다. 화면을 어둡게 덮고, 비와 안개, 번개, 눈빛, 입김, 웅덩이 물결을 얹었습니다. 이것만으로 그림이 살아나는지 먼저 봤습니다.</td></tr><tr><td>2</td><td>그림을 층 9장으로 나눴습니다. 하늘, 구름, 골짜기, 늑대, 깃발, 바위, 검, 기사, 망토입니다. 떼어 낸 자리 뒤는 메웠습니다.</td></tr><tr><td>3</td><td>늑대 층에 깊이 지도를 붙였습니다. 마우스를 움직이면 콧등이 가장 많이, 몸통이 가장 적게 밀려서 머리가 도는 것처럼 보입니다.</td></tr><tr><td>4</td><td>망토를 천 물리로 바꿨습니다. 세 갈래에 점 57개를 두고 초당 120번 계산합니다.</td></tr><tr><td>5</td><td>음악에 맞춰 시간표를 짜고, 체력바와 제목, 효과음을 넣었습니다.</td></tr></tbody></table>`
      },
      {
        id: 'music', title: '음악에 맞추기',
        html: `<p>곡의 크기를 미리 재서 큰 타격이 있는 시각을 찾았습니다. 18.5초, 52.5초, 86.5초였고, 번개를 그 세 곳에 두었습니다. 재생 중에 소리를 재지 않고 미리 잰 값을 파일로 넣어 두었기 때문에 박자가 밀리지 않습니다.</p><p>처음에는 타격마다 늑대의 눈이 번쩍이게 했습니다. 보고 나니 과했습니다. 그래서 효과를 클라이맥스 한 곳에만 남겼습니다.</p><table><thead><tr><th>시각</th><th>화면</th></tr></thead><tbody><tr><td>처음부터 48.5초</td><td>아주 어둡습니다. 늑대는 흐린 눈빛만 보입니다.</td></tr><tr><td>48.5초부터 51초</td><td>화면이 검게 가라앉고 눈빛이 밝아집니다. 곡이 조용해지는 구간입니다.</td></tr><tr><td>50.8초</td><td>늑대의 울음이 시작됩니다.</td></tr><tr><td>51.25초</td><td>눈이 한 번 반짝입니다.</td></tr><tr><td>52.5초</td><td>번개와 함께 얼굴 둘레부터 열리고, 체력바가 나타납니다.</td></tr><tr><td>86초부터 끝</td><td>다시 어두워져 처음 장면으로 이어집니다.</td></tr></tbody></table><p>음악은 alex_besss의 The Last Knight이고 Pixabay에서 받았습니다. 늑대 소리도 Pixabay의 효과음이며 <a href="https://pixabay.com/sound-effects/nature-wolf-howling-type-04-293317/" target="_blank" rel="noreferrer">출처는 여기</a>입니다.</p>`
      },
      {
        id: 'wrong', title: '틀렸던 것과 고친 것',
        html: `<table><thead><tr><th>틀렸던 것</th><th>고친 것</th></tr></thead><tbody><tr><td>18.5초의 첫 번개가 늑대를 다 보여 줘서 클라이맥스의 등장이 약해졌습니다.</td><td>첫 번개의 세기를 크게 줄였습니다.</td></tr><tr><td>눈에서 뻗는 빛줄기가 화면 끝에서 끝까지 그어졌습니다.</td><td>눈에서 멀어질수록 사라지게 줄였습니다.</td></tr><tr><td>번개 시각을 적는 형식을 엔진 쪽에서 바꿨더니, 그 값을 읽던 망토 물리가 깨져 망토가 사라졌습니다.</td><td>형식을 되돌리고 새 값은 따로 적었습니다. 상대가 읽는 값의 형식은 바꾸지 않기로 했습니다.</td></tr><tr><td>코드로 합성한 으르렁 소리가 들리지 않았습니다.</td><td>녹음된 늑대 소리를 0.8배로 낮추고 메아리를 입혀 썼습니다.</td></tr><tr><td>아래의 제목을 작게 픽셀로 바꾸니 필기체가 뭉개졌습니다.</td><td>굵은 획을 없애고 한 칸 굵기로만 그렸습니다.</td></tr></tbody></table>`
      },
      {
        id: 'apply', title: '다른 곳에 쓴다면',
        html: `<p>이번 순서는 다른 그림에도 그대로 쓸 수 있습니다.</p><table><thead><tr><th>순서</th><th>하는 일</th></tr></thead><tbody><tr><td>1. 그림 고르기</td><td>이야기가 한 장에 들어 있는 그림을 고릅니다. 사건을 더할 필요가 없어야 합니다.</td></tr><tr><td>2. 층으로 나누기</td><td>움직일 것만 떼어 냅니다. 떼어 낸 자리 뒤를 메우는 일이 가장 어렵습니다.</td></tr><tr><td>3. 깊이 주기</td><td>층마다 깊이 값을 하나씩 줍니다. 얼굴처럼 한 층 안에 앞뒤가 있는 것은 깊이 지도를 붙입니다.</td></tr><tr><td>4. 격자에 입혀 밀기</td><td>보는 위치에 따라 깊이별로 다르게 밉니다.</td></tr><tr><td>5. 부분 움직임</td><td>천은 물리로, 깃발과 털은 격자를 휘어서, 숨은 조금 늘이고 줄여서 만듭니다.</td></tr><tr><td>6. 빛</td><td>전체를 어둡게 덮고 빛나는 곳만 남깁니다. 번개처럼 방향이 있는 빛은 가장자리 그림을 따로 둡니다.</td></tr><tr><td>7. 날씨와 입자</td><td>비, 안개, 입김은 코드로 그립니다.</td></tr><tr><td>8. 시간표</td><td>음악을 미리 재고, 사건은 한두 곳에만 둡니다.</td></tr></tbody></table><p>대상에 따라 입체로 보이게 하는 방법이 다릅니다.</p><table><thead><tr><th>대상</th><th>방법</th><th>돌릴 수 있는 범위</th></tr></thead><tbody><tr><td>배경과 큰 덩어리</td><td>층을 깊이별로 미는 방법(2.5D)</td><td>몇 도</td></tr><tr><td>얼굴처럼 한 덩어리 안에 앞뒤가 있는 것</td><td>깊이 지도</td><td>몇십 도</td></tr><tr><td>검, 방패, 기둥처럼 단순한 물체</td><td>같은 크기의 단면을 쌓는 방법(sprite stacking)</td><td>한 바퀴</td></tr><tr><td>한 바퀴 돌려야 하는 캐릭터</td><td>그림에서 3D를 복원해 복셀로 바꾸고 단면으로 자르는 방법</td><td>한 바퀴</td></tr></tbody></table><p>위의 세 가지는 이번에 쓰거나 확인한 것이고, 마지막 줄은 아직 해 보지 않았습니다. 그림 한 장에서 단면 묶음까지 자동으로 만드는 도구는 찾지 못했습니다. 다음에 직접 만들어 볼 주제로 남겨 두었습니다.</p><p>이 방식이 맞는 곳은 게임의 제목 화면, 보스가 등장하는 장면, 배경 그림, 음악에 붙이는 영상입니다. 인물이 걸어 다니거나 자세를 크게 바꿔야 하는 장면에는 맞지 않습니다. 그림 한 장의 자세에서 멀어질수록 조각이 찢어져 보입니다.</p>`
      }
    ],
    gaps: '움직임과 소리는 에이전트가 직접 보고 듣지 못해서 제가 검수했습니다. 휴대폰에서는 확인하지 않았습니다. 층 뒤를 메우는 일과 깊이 지도는 이번 그림에 맞춰 손으로 조정한 부분이 있어, 다른 그림에 바로 적용되는지는 해 봐야 압니다.',
    thumb: COVER
  });
})();
