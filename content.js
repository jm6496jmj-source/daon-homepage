/* =====================================================================
   🏡 우리 어린이집 홈페이지 — 내용 파일

   ✏️ 홈페이지의 글자와 사진은 모두 이 파일 하나에서 바꿉니다.
      따옴표("  ") 안의 글자만 고치세요. 따옴표·쉼표·괄호는 지우지 마세요.

   📷 사진 바꾸는 법
      images 폴더에 내 사진을 넣고, 아래 photo: "images/파일이름.jpg" 의
      파일 이름을 내 사진 이름으로 바꾸면 됩니다.
      (같은 이름으로 덮어써도 됩니다. 예: images/hero.jpg 를 내 사진으로 교체)

   🙈 칸 숨기기
      필요 없는 칸은 show: true 를 show: false 로 바꾸면 홈페이지에서 사라집니다.
   ===================================================================== */

const SITE = {
  /* ---------- 기본 정보 ---------- */
  name: "더헤리티지다온어린이집",                 // 어린이집 이름 (맨 위 왼쪽, 브라우저 탭 제목)
  subName: "광명시립",                    // 이름 위 작은 글자 (없으면 "" 로 비워두기)
  fullName: "광명시립더헤리티지다온어린이집",   // 브라우저 탭 제목, 카톡·검색에 보이는 이름
  logo: "images/logo-full.png",         // 로고 그림, 없으면 "" → 🌱 표시
  /* 맨 위 메뉴 (왼쪽부터 순서대로). go 는 아래 칸의 이름이에요. 없는 칸은 자동으로 빠집니다 */
  nav: [
    { label: "어린이집 소개", go: "about" },
    { label: "보육철학", go: "philosophy" },
    { label: "보육과정", go: "curriculum" },
    { label: "반 소개", go: "classes" },
    { label: "교육 이야기", go: "edu" },
    { label: "행사앨범", go: "story" },
    { label: "공지사항", go: "notice" },   // 공지사항 칸을 만들면 자동으로 나타나요
    { label: "입소안내", go: "enroll" },
    { label: "오시는 길", go: "location" },
  ],
  cursorBuddy: "",   // 마우스를 따라다니는 그림 (컴퓨터에서만). 켜려면 "images/cursor-logo.png"
  phone: "02-6294-7070",
  address: "경기도 광명시 시청로 70 (철산동)",
  description: "만 0세부터 5세까지, 아이의 하루가 행복한 추억이 되는 곳. 광명시립더헤리티지다온어린이집입니다.", // 카톡·검색에 보이는 소개

  /* ---------- 맨 위 첫 화면 ---------- */
  hero: {
    photo: "images/hero-main.jpg",   // 오른쪽 큰 사진 (가로로 긴 사진이 잘 어울려요). 지금은 임시 사진이에요
    small: "아이의 오늘이\n더 행복해지는 곳",   // 이름 위 작은 글 (\n 은 줄바꿈)
    title: "시립더헤리티지다온\n어린이집",          // 큰 이름
    titleColor: "더헤리티지다온",                     // 큰 이름에서 초록색으로 칠할 글자
    // 동그라미 세 개 — icon 종류: sprout(새싹) heart(하트) leaf(잎) sun(해) star(별) people(사람)
    values: [
      { icon: "sprout", text: "존중하는 아이" },
      { icon: "heart", text: "함께하는 아이" },
      { icon: "leaf", text: "스스로\n성장하는 아이" },
    ],
  },

  /* ---------- 첫 화면 아래 바로가기 단추 ---------- */
  // go 는 아래 칸의 이름이에요. icon 종류: calendar sprout clock book people doc pin camera heart phone
  quick: [
    { icon: "camera", text: "행사앨범", go: "story", color: "#e8836f" },
    { icon: "sprout", text: "보육과정", go: "curriculum", color: "#6f9b4f" },
    { icon: "clock", text: "하루 일과", go: "routine", color: "#e0a043" },
    { icon: "book", text: "교육 이야기", go: "edu", color: "#a77fcf" },
    { icon: "people", text: "반 소개", go: "classes", color: "#5b8fcf" },
    { icon: "doc", text: "입소안내", go: "enroll", color: "#c99a3c" },
    { icon: "pin", text: "오시는 길", go: "location", color: "#e8a23a" },
  ],

  /* ---------- 우리의 하루 (사진 2장) ---------- */
  day: {
    show: true,
    title: "우리의 하루",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    text: "작은 손으로 흙을 만지고, 친구와 함께 웃으며,\n자연 속에서 배우는 하루.",
    photos: ["images/day1.jpg", "images/day2.jpg"],
    badges: [
      { icon: "🌳", text: "자연을 느껴요" },
      { icon: "💚", text: "마음을 나눠요" },
      { icon: "🙌", text: "스스로 해봐요" },
    ],
  },

  /* ---------- 어린이집 소개 · 원장 인사말 ---------- */
  about: {
    show: true,
    title: "어린이집 소개",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    photo: "images/about.jpg",
    headline: "행복한 아이들이 있는 곳,\n여기는 더헤리티지다온어린이집입니다.",
    headlineColor: "더헤리티지다온어린이집",   // 제목에서 색을 칠할 글자
    greeting:
      "안녕하세요. 시립 더헤리티지다온어린이집 원장 김은경입니다.\n\n" +
      "저희 어린이집은 모아맘보육재단의 '아동중심 보육' 철학을 바탕으로, 아이 한 명 한 명이 지닌 잠재력과 흥미를 소중히 여깁니다. " +
      "아이들은 놀이 속에서 즐겁게 배우며 스스로 생각하고 선택하는 힘, 창의적으로 표현하는 힘을 키워 갑니다.\n\n" +
      "몸과 마음이 건강하고, 친구와 나누고 배려할 줄 아는 바른 인성의 아이로 자라도록 정성을 다하겠습니다. " +
      "부모님과 늘 소통하고 공감하는 열린 어린이집으로, 아이와 부모님, 선생님 모두가 행복한 곳이 되겠습니다.\n\n" +
      "아이들의 소중한 하루를 믿고 맡겨 주셔서 감사합니다.",
    sign: "원장 김은경 드림",
    // 자랑거리 (개원, 평가, 선정 등) — 줄을 더하거나 지워도 됩니다
    highlights: [
      { icon: "🎉", color: "#f7a1bd", soft: "#fff0f5", big: "2025. 9", small: "광명시립 개원" },
      { icon: "🏅", color: "#ffbf8a", soft: "#fff5ec", big: "평가제 통과", small: "2026년 9월" },
      { icon: "👶", color: "#8fd8b4", soft: "#edfbf4", big: "만 0 ~ 5세", small: "보육실 12개 · 정원 176명" },
      { icon: "🌙", color: "#a9b8f5", soft: "#f1f3ff", big: "야간연장보육", small: "저녁 21:30까지 운영" },
    ],
  },

  /* ---------- 보육철학 (모아맘보육재단 핵심 프로그램) ---------- */
  philosophy: {
    show: true,
    title: "보육철학",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    headline: "인성교육을 기반으로 한\n모아맘보육재단 핵심 Program",
    headlineColor: "핵심 Program",   // 제목에서 초록색으로 칠할 글자
    quote: "단순한 지식을 넘어 스스로 생각하고 질문하여 세상을 알아가는 아이들",
    center: "작은 철학자",
    centerImage: "",   // '작은 철학자' 위 그림, 없으면 "" → 새싹 그림
    kids: [],   // 제목 양옆 캐릭터(왼쪽, 오른쪽). 예: ["images/char-yeppeun-girl-cut.png", "images/char-bareun-boy-cut.png"]
    // 네 칸 순서: 왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래
    // icon 제목 앞 그림(sprout leaf bulb people heart) · color 그림·강조 색 · bg 카드 바탕 · deco 카드 구석 그림
    items: [
      { name: "모아배움다리", icon: "sprout", color: "#7aa35a", bg: "#fbece6", keywords: ["자기조절", "사회정서", "도덕성"], deco: "🌱", aim: "세상을 잇는 아이들", sub: "이음교육" },
      { name: "모아돋움다리", icon: "leaf", color: "#6f9b4f", bg: "#eef3e1", keywords: ["신뢰감"], deco: "🏠", aim: "작은 세상을 경험하는 아이", sub: "기질(적응)" },
      { name: "STEAM", icon: "bulb", color: "#e0a43a", bg: "#fbf2dc", keywords: ["창의", "배려", "소통", "협업"], deco: "🔍", aim: "질문하는 아이들", sub: "팅커링(탐색) · 메이킹(문제 해결)" },
      { name: "모아한울", icon: "people", color: "#5b8fcf", bg: "#e8f0f7", keywords: ["자기존중", "타자존중", "공동체 의식"], deco: "💚", aim: "가치를 아는 아이들", sub: "한울향 · 한울숲 · 한울타리" },
    ],
  },

  /* ---------- 보육과정 ---------- */
  curriculum: {
    show: true,
    title: "보육과정",
    headline: "국가수준의 표준보육과정과 누리과정에 근거해\n영유아의 전인적 발달과 행복을 추구해요",
    text: "시립 더헤리티지다온어린이집은 모아맘보육재단과 함께, 영유아의 발달에 알맞은 질 높은 모아맘 중점 프로그램으로 더 행복한 어린이집 생활을 만들어 갑니다.",
    groups: [
      { name: "표준보육과정", sub: "만 0 ~ 2세", icon: "🍼", color: "#f06595",
        items: [
          { age: "만 0~1세", color: "#f06595", soft: "#ffe3ec", chars: ["images/char-dajeong-girl.jpg", "images/char-yeppeun-boy.jpg"],
            text: "안정적 애착 형성 및 감각 운동 증진을 위한 자발적 탐색놀이" },
          { age: "만 2세", color: "#e09f00", soft: "#fff8d6", chars: ["images/char-seulgi-boy.jpg"],
            text: "애착 발달 및 자율성 증진을 위한 주도적 놀이" },
        ] },
      { name: "2019 개정 누리과정", sub: "만 3 ~ 5세", icon: "🎒", color: "#4c8ee8",
        items: [
          { age: "만 3세", color: "#40c057", soft: "#e6f8e9", chars: ["images/char-changui-girl.jpg"],
            text: "정서적 안정감 및 기초적 사고력 증진 놀이" },
          { age: "만 4세", color: "#339af0", soft: "#e3f0ff", chars: ["images/char-bareun-boy.jpg"],
            text: "사회적 친밀감 및 창의적 표현력 증진 놀이" },
          { age: "만 5세", color: "#9775fa", soft: "#f0ebff", chars: ["images/char-jihye-girl.jpg"],
            text: "논리적 사고력 증진을 위한 놀이 및 초등연계를 위한 통합" },
        ] },
    ],
  },

  /* ---------- 반 소개 ---------- */
  classes: {
    show: true,
    title: "반 소개",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    text: "만 0세부터 5세까지, 연령별 2개 반씩 모두 12개 반이 함께해요.",
    // 캐릭터 그림: characters: ["images/그림1.jpg", "images/그림2.jpg"], characterName: "이름", 을 넣으면 아이콘 대신 캐릭터가 나옵니다
    // 연령마다 한 묶음입니다. 반을 더하려면 { name: "...", teachers: "...", kids: "..." }, 한 줄을 복사해 붙이세요
    groups: [
      { age: "만 0세", icon: "🍼", text: "따뜻한 품에서 안정감을 느껴요",
        characters: ["images/char-dajeong-boy.jpg", "images/char-dajeong-girl.jpg"], characterName: "다정반",
        list: [ { name: "다정1반", teachers: "3명", kids: "9명" }, { name: "다정2반", teachers: "3명", kids: "9명" } ] },
      { age: "만 1세", icon: "🐣", text: "걸음마처럼 한 걸음씩 세상을 만나요",
        characters: ["images/char-yeppeun-boy.jpg", "images/char-yeppeun-girl.jpg"], characterName: "예쁜반",
        list: [ { name: "예쁜1반", teachers: "2명", kids: "10명" }, { name: "예쁜2반", teachers: "2명", kids: "10명" } ] },
      { age: "만 2세", icon: "🌱", text: "궁금한 것이 많아지고 스스로 해봐요",
        characters: ["images/char-seulgi-boy.jpg", "images/char-seulgi-girl.jpg"], characterName: "슬기반",
        list: [ { name: "슬기1반", teachers: "2명", kids: "14명" }, { name: "슬기2반", teachers: "2명", kids: "14명" } ] },
      { age: "만 3세", icon: "🌼", text: "상상하고 표현하며 친구와 어울려요",
        characters: ["images/char-changui-boy.jpg", "images/char-changui-girl.jpg"], characterName: "창의반",
        list: [ { name: "창의1반", teachers: "1명", kids: "15명" }, { name: "창의2반", teachers: "1명", kids: "15명" } ] },
      { age: "만 4세", icon: "🌳", text: "약속을 지키고 서로 배려해요",
        characters: ["images/char-bareun-boy.jpg", "images/char-bareun-girl.jpg"], characterName: "바른반",
        list: [ { name: "바른1반", teachers: "1명", kids: "20명" }, { name: "바른2반", teachers: "1명", kids: "20명" } ] },
      { age: "만 5세", icon: "⭐", text: "생각을 나누고 초등학교를 준비해요",
        characters: ["images/char-jihye-boy.jpg", "images/char-jihye-girl.jpg"], characterName: "지혜반",
        list: [ { name: "지혜1반", teachers: "1명", kids: "20명" }, { name: "지혜2반", teachers: "1명", kids: "20명" } ] },
    ],
  },

  /* ---------- 배경 음악 (홈페이지를 열면 잔잔하게) ---------- */
  // 인터넷 창은 소리가 저절로 나는 것을 막기 때문에, 방문자가 화면을 한 번 누르면 시작됩니다.
  // 왼쪽 아래 🎵 단추로 켜고 끌 수 있어요. 끄려면 show: false
  bgm: {
    show: true,
    file: "music/bgm.mp3",   // 브람스 자장가 + 모차르트 작은 별 (오르골)
    volume: 0.3,             // 소리 크기 0 ~ 1
  },

  /* ---------- 우리 아이들의 노래 (음악) ---------- */
  music: {
    show: false,   // 노래 파일(mp3)을 images 옆 music 폴더에 넣고 아래를 채운 뒤 true 로 바꾸세요
    title: "우리 아이들의 노래",
    text: "우리 친구들이 목소리를 모아 부른 노래예요.\n눌러서 들어 보세요 🎵",
    // 노래를 더하려면 { title, singer, file, color } 한 묶음을 복사해 붙이세요
    tracks: [
      { title: "노래 제목", singer: "지혜반 친구들", file: "music/song1.mp3", color: "#f06595" },
    ],
  },

  /* ---------- 교육 이야기 (특색 프로그램) ---------- */
  edu: {
    show: true,
    title: "교육 이야기",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    quote: "놀이는 아이의 본능이고, 아이들은 놀이하며 배우고 자랍니다.",
    text: "영유아·놀이중심의 표준보육과정을 바탕으로, 아이의 흥미와 관심에서 출발한 놀이 속에서 자연스럽게 배움이 일어나도록 하루를 꾸립니다.",
    // photo 를 "" 로 비우면 그림 없이 아이콘만 크게 나옵니다
    programs: [
      { icon: "🖐️", name: "오감놀이", text: "오감 발달과 정서적 안정, 사회성을 키우는 감각놀이", photo: "images/edu1.jpg" },
      { icon: "🌲", name: "숲놀이", text: "자연을 관찰하고 자연물로 놀이하며 생태 감수성을 깨워요", photo: "images/edu2.jpg" },
      { icon: "📖", name: "그림책놀이", text: "생각 근육과 마음 근육을 키워 주는 독서 활동", photo: "images/edu3.jpg" },
      { icon: "💚", name: "마음놀이", text: "내 마음을 알고 친구 마음을 살피는 정서 놀이", photo: "images/edu4.jpg" },
    ],
  },

  /* ---------- 하루 일과 ---------- */
  routine: {
    show: true,
    title: "우리의 하루 일과",
    text: "놀이와 일상 속에서 배우고 성장하는\n시립더헤리티지다온어린이집의 하루입니다.",   // 제목 아래 작은 글
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    // icon 왼쪽 위 작은 선 그림: sun apple sprout meal bed home moon heart book
    // pic 가운데 큰 그림(이모지) · text 설명 (\n 은 줄바꿈)
    // 시간 칸 색은 초록·주황이 번갈아 칠해집니다
    items: [
      { time: "07:30 ~ 09:00", icon: "sun", pic: "🧩", name: "오전 통합보육", text: "편안한 분위기에서\n놀이하며 하루를 시작해요." },
      { time: "09:00 ~ 09:30", icon: "apple", pic: "🍌", name: "오전 간식", text: "맛있는 간식으로\n에너지를 채워요." },
      { time: "09:30 ~ 12:00", icon: "sprout", pic: "🍂", name: "자유놀이 · 실외놀이", text: "자유롭게 놀이하고,\n실외에서 몸을 움직여요." },
      { time: "12:00 ~ 13:00", icon: "meal", pic: "🍚", name: "점심식사", text: "골고루 먹고,\n건강한 식습관을 길러요." },
      { time: "13:00 ~ 15:00", icon: "bed", pic: "🧸", name: "휴식 및 낮잠", text: "편안하게 쉬거나\n조용한 활동 및 자유놀이를 해요." },
      { time: "15:00 ~ 15:20", icon: "apple", pic: "🍪", name: "오후 간식", text: "간식을 먹으며\n다시 에너지를 채워요." },
      { time: "15:20 ~ 16:30", icon: "sprout", pic: "🎨", name: "자유놀이", text: "좋아하는 놀이를 하며\n즐겁게 지내요." },
      { time: "16:30 ~ 19:30", icon: "home", pic: "🏡", name: "연장보육", text: "가정으로 돌아가기 전까지\n편안하게 놀이해요." },
      { time: "19:30 ~ 21:30", icon: "moon", pic: "⭐", name: "야간연장보육", text: "늦게 오시는 가정을 위해\n따뜻하게 돌봐요." },
    ],
  },

  /* ---------- 오늘의 풍경 (활동 사진) ---------- */
  story: {
    show: true,
    title: "오늘의 풍경",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    // 사진을 더 넣고 싶으면 { photo: "...", text: "..." }, 한 줄을 복사해 붙이세요
    items: [
      { photo: "images/story1.jpg", text: "알록달록 구슬 꿰기 놀이" },
      { photo: "images/story2.jpg", text: "우리가 만든 작은 마을" },
      { photo: "images/story3.jpg", text: "크레파스로 그린 우리 마음" },
    ],
    moreText: "더 많은 이야기 보기",
    moreLink: "",   // 블로그·인스타 주소 (예: "https://blog.naver.com/..."), 없으면 "" → 단추 숨김
  },

  /* ---------- 입학 안내 ---------- */
  enroll: {
    show: true,
    title: "입학 안내",
    banner: "",   // 제목 위 그림 (없으면 "" → 나뭇잎 장식). 예: "images/daon-banner.png"
    hours: [
      { name: "어린이집 운영", time: "평일 07:30 ~ 21:30" },
      { name: "기본보육", time: "09:00 ~ 16:30" },
      { name: "연장보육", time: "16:30 ~ 19:30" },
      { name: "야간연장보육", time: "19:30 ~ 21:30" },
    ],
    steps: ["입소 대기 신청", "입소 상담", "구비서류 준비", "입소"],
    note: "정부지원 보육료가 적용되며, 입소 순위와 자세한 절차는 전화로 친절히 안내해 드립니다.",
  },

  /* ---------- 오시는 길 ---------- */
  location: {
    show: true,
    title: "오시는 길",
    showMap: true,   // 주소로 지도를 자동으로 보여 줍니다 (지도가 이상하면 false)
  },

  /* ---------- 챗봇 (자주 묻는 질문 · 버튼형) ---------- */
  chatbot: {
    show: true,
    title: "무엇이든 물어보세요",
    hello: "안녕하세요! 😊\n시립 더헤리티지다온어린이집이에요.\n궁금한 것을 눌러 주세요.",
    fallback: "정확한 안내를 위해 전화로 친절히 알려 드릴게요.",
    // 질문을 더하려면 { q: "질문", a: "답", links: [...] } 한 묶음을 복사해 붙이세요
    // links 의 종류: { text, go: "#칸이름" } 홈페이지 칸으로 이동 / { text, href: "주소" } 바깥 주소 / { text, tel: true } 전화 걸기
    questions: [
      { q: "🕐 운영시간이 어떻게 되나요?",
        a: "평일 07:30 ~ 21:30까지 운영해요.\n\n• 기본보육  09:00 ~ 16:30\n• 연장보육  16:30 ~ 19:30\n• 야간연장보육  19:30 ~ 21:30",
        links: [{ text: "입학 안내 보기", go: "#enroll" }] },
      { q: "🌙 야간연장보육도 있나요?",
        a: "네, 있어요! 야간연장보육은 19:30부터 21:30까지 늦게 오시는 가정을 위해 따뜻하게 돌봐 드려요.",
        links: [{ text: "하루 일과 보기", go: "#routine" }] },
      { q: "📝 입소는 어떻게 하나요?",
        a: "입소는 이런 순서로 진행돼요.\n\n① 입소 대기 신청\n② 입소 상담\n③ 구비서류 준비\n④ 입소\n\n입소 대기는 임신육아종합포털 아이사랑에서 신청해요.",
        links: [{ text: "입소대기 신청하러 가기", href: "https://www.childcare.go.kr" }, { text: "입학 안내 보기", go: "#enroll" }] },
      { q: "👶 몇 살부터 다닐 수 있나요?",
        a: "만 0세부터 만 5세까지 다닐 수 있어요.\n연령마다 2개 반씩, 모두 12개 반이 있어요.\n\n다정반(0세) · 예쁜반(1세) · 슬기반(2세) · 창의반(3세) · 바른반(4세) · 지혜반(5세)",
        links: [{ text: "반 소개 보기", go: "#classes" }] },
      { q: "📚 어떤 것을 배우나요?",
        a: "국가수준의 표준보육과정(만 0~2세)과 누리과정(만 3~5세)을 바탕으로, 모아맘보육재단의 '아동중심 보육' 철학에 따라 놀이 속에서 즐겁게 배우고 자라요.",
        links: [{ text: "보육과정 보기", go: "#curriculum" }, { text: "보육철학 보기", go: "#philosophy" }] },
      { q: "💰 보육료는 얼마인가요?",
        a: "정부지원 보육료가 적용돼요.\n정확한 금액과 개별 안내는 상황에 따라 달라서 전화로 알려 드릴게요.",
        links: [{ text: "전화로 문의하기", tel: true }] },
      { q: "📍 어떻게 찾아가나요?",
        a: "경기도 광명시 시청로 70 (철산동)에 있어요.\n지도 앱으로 바로 길을 찾아보세요.",
        links: [{ text: "오시는 길 보기", go: "#location" }] },
      { q: "📞 전화번호가 어떻게 되나요?",
        a: "전화번호는 02-6294-7070이에요.\n평일 운영시간 안에 전화해 주세요.",
        links: [{ text: "전화 걸기", tel: true }] },
    ],
  },

  /* ---------- 맨 아래 링크 (없으면 "" 로) ---------- */
  links: {
    blog: "",        // 네이버 블로그
    instagram: "",   // 인스타그램
    cafe: "",        // 네이버 카페 / 밴드
    waitlist: "https://www.childcare.go.kr",   // 임신육아종합포털 아이사랑 (입소대기)
  },
};
