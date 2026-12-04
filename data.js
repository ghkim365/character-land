// 캐릭터 데이터 및 트렌드 인사이트 데이터베이스
const CHARACTER_DATA = [
  {
    id: "chiikawa",
    name: "치이카와 (Chiikawa)",
    koreanTitle: "먼가 작고 귀여운 녀석 (먼작귀)",
    company: "스파이럴 큐트 (Spiral Cute)",
    creator: "나가노 (Nagano)",
    category: "sns",
    trendTag: "인기 절정 🔥",
    species: "소동물 (정체불명)",
    color: "#FFF2F2",
    accentColor: "#FF6584",
    avatarBg: "linear-gradient(135deg, #FFE6E6 0%, #FFD1D1 100%)",
    avatarEmoji: "🐹",
    quote: "와아... (눈물 글썽)",
    shortDesc: "겁이 많고 자주 울지만, 친구를 위해서라면 용기를 내는 성실한 노력파!",
    story: `작가의 트위터 한 줄 낙서 "이런 식으로 작고 귀여운 존재가 되어 살아가고 싶다"에서 출발했습니다.
하지만 겉모습과 달리, 생계를 위해 위험한 몬스터를 토벌하고 '제초 자격증' 시험을 치르며 돈을 버는 냉혹하고 현실적인 세계관 속에서 살아갑니다.
제초 5급 시험에서 친구 하치와레만 합격하고 본인은 떨어졌을 때, 슬픔을 억누르고 친구를 진심으로 축하해 주며 다시 공부를 시작하는 장면은 수많은 성인 팬들의 심금을 울렸습니다. 이후 2025년 7월 연재분에서 세 번째 도전 끝에 5급에 합격했습니다.`,
    stats: {
      cuteness: 99,
      courage: 82,
      tears: 98,
      popularity: 99
    },
    costumes: [
      { name: "기본 모습", desc: "분홍 볼터치가 사랑스러운 기본 모습" },
      { name: "초밥 에디션", desc: "김으로 몸을 감싸고 밥 위에 얹힌 모습" },
      { name: "잠옷 파티", desc: "친구들과 함께 맞춘 알록달록 줄무늬 잠옷" },
      { name: "피크닉 마스코트", desc: "도시락과 수통을 메고 나들이 가는 버전" }
    ],
    relationship: "하치와레의 단짝 친구이자 우사기에게 늘 휘둘리면서도 의지함"
  },
  {
    id: "hachiware",
    name: "하치와레 (Hachiware)",
    koreanTitle: "파란 팔자 가르마 고양이",
    company: "스파이럴 큐트 (Spiral Cute)",
    creator: "나가노 (Nagano)",
    category: "sns",
    trendTag: "공감 요정 💙",
    species: "고양이과 소동물",
    color: "#EBF4FF",
    accentColor: "#3B82F6",
    avatarBg: "linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)",
    avatarEmoji: "🐱",
    quote: "어떻게든 될 거야! (なんとかなれッ)",
    shortDesc: "주요 3인방 중 유일하게 또박또박 대사를 하는 낭만파 긍정 대장!",
    story: `문도 없는 동굴에서 혼자 살지만 언제나 긍정적이고 호기심이 넘칩니다.
기타를 치며 직접 만든 노래를 부르고, 곤경에 처할 때마다 "어떻게든 될 거야!"를 외치며 난관을 헤쳐나갑니다.
아끼는 리본을 소중히 간직하는 섬세한 마음씨도 가졌습니다.`,
    stats: {
      cuteness: 95,
      courage: 92,
      positivity: 100,
      popularity: 98
    },
    costumes: [
      { name: "기본 모습", desc: "푸른 앞머리 가르마가 돋보이는 모습" },
      { name: "기타 연주자", desc: "어쿠스틱 통기타를 메고 노래하는 낭만 룩" },
      { name: "할로윈 마법사", desc: "검은 모자와 별빛 망토를 두른 모습" }
    ],
    relationship: "치이카와의 둘도 없는 베스트 프렌드이자 통역사"
  },
  {
    id: "usagi",
    name: "우사기 (Usagi)",
    koreanTitle: "미친 텐션의 토끼",
    company: "스파이럴 큐트 (Spiral Cute)",
    creator: "Nagano",
    category: "sns",
    trendTag: "능력치 만렙 ⚡",
    species: "토끼",
    color: "#FEF9C3",
    accentColor: "#EAB308",
    avatarBg: "linear-gradient(135deg, #FEF08A 0%, #FDE047 100%)",
    avatarEmoji: "🐰",
    quote: "우랴! 야하-! 푸르르르르!",
    shortDesc: "기괴한 괴성과 자유분방한 기행을 일삼지만, 실은 제초 2급 자격증을 가진 최강자!",
    story: `말 대신 "우랴!", "야하-!" 같은 기합만 외치며 뛰어다니는 예측불허 캐릭터입니다.
하지만 위험한 몬스터가 나타나면 무기(막대기)를 휘두르며 친구들을 번개처럼 구해내는 믿음직한 에이스입니다.
스트레스 없이 자기만의 세상에서 신나게 사는 모습 덕분에 현대 직장인들의 워너비 롤모델로 꼽힙니다.`,
    stats: {
      cuteness: 93,
      courage: 100,
      madness: 99,
      popularity: 97
    },
    costumes: [
      { name: "기본 모습", desc: "동그란 꼬리와 노란 털의 토끼" },
      { name: "악마 날개 삼지창", desc: "뉴스 캡처에도 등장한 인기 절정 악마 코스튬" },
      { name: "이쿠라(연어알) 군함초밥", desc: "연어알을 머리에 가득 올린 초밥 룩" }
    ],
    relationship: "치이카와와 하치와레를 이끌고 사건을 일으키거나 해결함"
  },
  {
    id: "kurimanju",
    name: "쿠리만쥬 (Kurimanju)",
    koreanTitle: "어른들의 영혼의 안식처",
    company: "스파이럴 큐트 (Spiral Cute)",
    creator: "Nagano",
    category: "sns",
    trendTag: "직장인 원픽 🍺",
    species: "밤만쥬",
    color: "#FFEDD5",
    accentColor: "#F97316",
    avatarBg: "linear-gradient(135deg, #FED7AA 0%, #FDBA74 100%)",
    avatarEmoji: "🌰",
    quote: "캬아아아-! (시원한 한숨)",
    shortDesc: "맛있는 안주와 시원한 음료(맥주)를 마시고 '캬-' 감탄사를 뱉는 낭만 선배!",
    story: `뉴스 캡처의 SNS 영상에 나온 '피크닉 마스코트'의 주인공입니다.
귀여운 외모지만 작품 속에서 술 면허증을 가진 어른이며, 꼬치구이나 회, 라멘을 먹고 캔맥주를 마신 뒤 짓는 표정이 일품입니다.
후배들에게 무심한 척 안주를 나눠주는 츤데레 매력으로 3040 직장인들의 폭발적인 사랑을 받고 있습니다.`,
    stats: {
      cuteness: 91,
      drinkSkill: 100,
      coolness: 96,
      popularity: 92
    },
    costumes: [
      { name: "피크닉 마스코트", desc: "양손에 야무지게 맛도리 꼬치를 든 모습" },
      { name: "퇴근길 맥주 룩", desc: "시원한 캔음료를 따는 역동적인 포즈" }
    ],
    relationship: "동생들을 묵묵히 챙겨주는 든든한 동네 삼촌 같은 존재"
  },
  {
    id: "cinnamoroll",
    name: "시나모롤 (Cinnamoroll)",
    koreanTitle: "하늘에서 온 산리오 인기 스타",
    company: "산리오 (Sanrio)",
    creator: "奥村心雪 (산리오 디자이너)",
    category: "sanrio",
    trendTag: "명예의 전당 👑",
    species: "하늘을 나는 하얀 강아지",
    color: "#F0F9FF",
    accentColor: "#0284C7",
    avatarBg: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
    avatarEmoji: "☁️",
    quote: "달콤한 시나몬 롤 냄새를 따라왔어!",
    shortDesc: "먼 하늘 구름 위에서 태어난 강아지. 큰 귀를 파닥거리며 하늘을 날아다녀요.",
    story: `2001년에 개발되어 2002년 상품으로 처음 나왔습니다. 산리오 캐릭터 대상에서 꾸준히 최상위권을 지키는 인기 캐릭터입니다(2026년 2위).
외모는 토끼처럼 생겼지만 꼬리가 롤케이크(시나몬롤)처럼 말려 있는 수컷 강아지입니다.
카페 '시나몬'의 간판 강아지로 일하며 손님들을 반겨주는 상냥하고 얌전한 성격입니다.`,
    stats: {
      cuteness: 100,
      gentleness: 98,
      flying: 95,
      popularity: 100
    },
    costumes: [
      { name: "파스텔 리본 룩", desc: "하늘색 리본과 함께하는 클래식" },
      { name: "카페 점원 에이프런", desc: "커피와 디저트를 나르는 서빙 룩" }
    ],
    relationship: "카페 시나몬의 친구들(모카, 카푸치노, 시폰 등)의 리더"
  },
  {
    id: "kuromi",
    name: "쿠로미 (Kuromi)",
    koreanTitle: "당당한 MZ의 아이콘",
    company: "산리오 (Sanrio)",
    creator: "산리오 기획개발팀",
    category: "sanrio",
    trendTag: "MZ 최애 💜",
    species: "토끼",
    color: "#FAF5FF",
    accentColor: "#9333EA",
    avatarBg: "linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 100%)",
    avatarEmoji: "😈",
    quote: "난 나답게 살 거야! 쿠로미 5인조 집합!",
    shortDesc: "검은 두건에 핑크 해골이 포인트! 거칠어 보이지만 연애소설에 빠진 소녀감성.",
    story: `마이멜로디의 라이벌로 등장했으나, 특유의 고스룩 패션과 당당하고 솔직한 걸크러시 매력으로 본편 주인공을 뛰어넘는 인기를 구가하고 있습니다.
남들의 시선에 얽매이지 않고 자신의 개성을 드러내고 싶어 하는 1020 세대의 자아와 맞물려 글로벌 패션 아이콘으로 부상했습니다.`,
    stats: {
      cuteness: 96,
      chicness: 99,
      romance: 90,
      popularity: 99
    },
    costumes: [
      { name: "블랙 고스룩", desc: "검은 두건과 핑크 해골의 시그니처" },
      { name: "퍼플 레이스 드레스", desc: "반항적이면서도 러블리한 드레스" }
    ],
    relationship: "마이멜로디와의 애증 관계, 바쿠(맥)와 의기투합"
  },
  {
    id: "zanmang_loopy",
    name: "잔망루피 (Zanmang Loopy)",
    koreanTitle: "K-캐릭터 역주행 신화",
    company: "아이코닉스 (ICONIX)",
    creator: "아이코닉스 제작팀",
    category: "k-char",
    trendTag: "밈(Meme) 제왕 👑",
    species: "비버",
    color: "#FFF1F2",
    accentColor: "#E11D48",
    avatarBg: "linear-gradient(135deg, #FFE4E6 0%, #FECDD3 100%)",
    avatarEmoji: "🦫",
    quote: "군침이 싹 도노~ (썩소)",
    shortDesc: "착한 꼬마 비버에서 네티즌의 합성을 거쳐 정식 역주행 스핀오프로 탄생!",
    story: `원작 '뽀롱뽀롱 뽀로로'에서는 요리와 배려를 좋아하는 온화한 비버였지만, 2019년경 온라인 커뮤니티에서 합성된 표정들이 직장인의 애환과 찰떡궁합을 이루며 거대한 밈(Meme)으로 변신했습니다.
아이코닉스는 2020년 7월 카카오톡 이모티콘 '잔망루피'를 선보였고, 이후 브랜드 협업과 팝업스토어로 이어졌습니다.`,
    stats: {
      cuteness: 92,
      memePower: 100,
      snarky: 98,
      popularity: 96
    },
    costumes: [
      { name: "야근하는 직장인 룩", desc: "사원증 목걸이와 다크서클 분장" },
      { name: "군침 루피", desc: "세상을 다 가진 듯한 익살스러운 미소" }
    ],
    relationship: "뽀로로 친구들 사이에서 독자적인 성인 팬덤을 구축함"
  },
  {
    id: "opanchu",
    name: "빤쮸토끼 (Opanchu Usagi)",
    koreanTitle: "짠내 폭발 억울한 토끼",
    company: "작가 可哀想に! (한때 CHOCOLATE Inc. 소속)",
    creator: "可哀想に! (카와이소니)",
    category: "sns",
    trendTag: "짠내 폭발 😭",
    species: "토끼",
    color: "#FFF0F5",
    accentColor: "#DB2777",
    avatarBg: "linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)",
    avatarEmoji: "🩲",
    quote: "언제나 울먹이는 눈망울...",
    shortDesc: "남을 위해 언제나 최선을 다하지만 항상 손해보고 억울한 일만 겪는 불쌍한 토끼.",
    story: `파란 리본에 하얀 팬티를 입고 있는 독특한 비주얼. 지하철에서 자리를 양보하려다 뺏기고, 우산을 씌워주려다 자기가 비를 다 맞는 등 현대 사회를 살아가는 '착해서 손해보는 사람들'의 처지를 대변합니다.
울먹이는 눈물방울 표정 굿즈가 컬렉터들 사이에서 힐링과 연민의 상징으로 큰 인기를 얻고 있습니다.`,
    stats: {
      cuteness: 94,
      pity: 100,
      kindness: 100,
      popularity: 94
    },
    costumes: [
      { name: "하얀 빤쮸 룩", desc: "파란 리본과 하얀 팬티의 기본 모습" },
      { name: "비 맞은 생쥐 룩", desc: "우산을 뺏기고 홀딱 젖어 울먹이는 룩" }
    ],
    relationship: "세상의 온갖 부조리함과 맞서 싸우는 고독한 착한 토끼"
  }
];

// 뉴스 분석 리포트 & 브랜드 스토리
const NEWS_INSIGHTS = [
  {
    title: "왜 전 세대가 캐릭터에 열광할까?",
    subtitle: "KBS 뉴스광장 심층 분석 요약",
    summary: "과거 아동용 완구에 머물렀던 캐릭터가 이제는 성인들의 '자아 정체성 표현'과 '위로의 도구'로 진화했습니다.",
    points: [
      {
        tag: "소확행 & 1~2만원의 행복",
        desc: "수백만 원대 고가품 대신, 가방이나 차키에 다는 1~2만 원대 마스코트 키링으로 나만의 취향을 드러냅니다."
      },
      {
        tag: "사람 냄새 나는 서사",
        desc: "단순히 예쁜 그림이 아니라, 제초 시험에 떨어지고, 동굴에서 라멘을 먹고, 직장에서 고군분투하는 현대인의 삶을 투영합니다."
      },
      {
        tag: "누이카츠(인형 놀이) 문화",
        desc: "여행지, 맛집, 영화관에 내 캐릭터 인형을 데려가 사진을 찍고 SNS에 일상을 함께 기록하는 라이프스타일로 정착했습니다."
      },
      {
        tag: "오픈런과 원정 구매",
        desc: "굿즈 수요 폭발에 따른 1인당 구매 제한과 프리미엄 형성으로 한일 양국을 넘나드는 글로벌 팬덤이 형성되었습니다."
      }
    ]
  }
];

const BRAND_STORIES = [
  {
    id: "sanrio",
    name: "산리오 (Sanrio)",
    badge: "50년 전통의 캐릭터 제국",
    country: "일본 (1960년 설립)",
    philosophy: "작은 선물, 큰 웃음 (Small Gift, Big Smile)",
    desc: `1974년 헬로키티를 시작으로 마이멜로디, 시나모롤, 쿠로미, 포차코 등 수백 종의 글로벌 IP를 보유한 세계 최대 캐릭터 기업입니다.
전 세계 팬들이 직접 투표하는 '산리오 캐릭터 대상'을 매년 개최하여 끊임없이 캐릭터의 서열과 신선함을 유지하는 팬덤 경영의 원조입니다.`
  },
  {
    id: "nagano",
    name: "스파이럴 큐트 & 나가노 (Spiral Cute / Nagano)",
    badge: "SNS 시대의 새로운 신화",
    country: "일본 (트위터/X 기반)",
    philosophy: "귀여움 뒤에 숨겨진 현실의 리얼리즘",
    desc: `거대 제작위원회 시스템을 거치지 않고, 일러스트레이터 '나가노'의 개인 SNS 낙서에서 시작되었습니다.
자유로운 연재와 독특한 세계관(몬스터 토벌, 제초 면허)이 SNS에서 자생적 바이럴을 타며 애니메이션화, 단행본 밀리언셀러, 굿즈 대란으로 이어졌습니다.`
  },
  {
    id: "popmart",
    name: "팝마트 (POP MART)",
    badge: "아트토이 & 블라인드 박스 열풍",
    country: "중국 / 글로벌",
    philosophy: "상자를 여는 순간의 설렘과 예술적 소장 가치",
    desc: `라부부(Labubu), 디무(Dimoo), 스컬판다 등 젊은 아티스트들과 손잡고 '랜덤 뽑기(블라인드 박스)' 형식을 성인 키덜트 컬렉팅 문화로 승화시켰습니다.
가방에 거는 인형 키링 유행을 전 세계적으로 확산시킨 대표적인 글로벌 브랜드입니다.`
  }
];

