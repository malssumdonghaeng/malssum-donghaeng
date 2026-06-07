const bibleBooksMeta = [
  ["genesis", "old", 50, { ko: "창세기", en: "Genesis", ja: "創世記", zh: "创世记", es: "Génesis" }],
  ["exodus", "old", 40, { ko: "출애굽기", en: "Exodus", ja: "出エジプト記", zh: "出埃及记", es: "Éxodo" }],
  ["leviticus", "old", 27, { ko: "레위기", en: "Leviticus", ja: "レビ記", zh: "利未记", es: "Levítico" }],
  ["numbers", "old", 36, { ko: "민수기", en: "Numbers", ja: "民数記", zh: "民数记", es: "Números" }],
  ["deuteronomy", "old", 34, { ko: "신명기", en: "Deuteronomy", ja: "申命記", zh: "申命记", es: "Deuteronomio" }],
  ["joshua", "old", 24, { ko: "여호수아", en: "Joshua", ja: "ヨシュア記", zh: "约书亚记", es: "Josué" }],
  ["judges", "old", 21, { ko: "사사기", en: "Judges", ja: "士師記", zh: "士师记", es: "Jueces" }],
  ["ruth", "old", 4, { ko: "룻기", en: "Ruth", ja: "ルツ記", zh: "路得记", es: "Rut" }],
  ["1samuel", "old", 31, { ko: "사무엘상", en: "1 Samuel", ja: "サムエル記第一", zh: "撒母耳记上", es: "1 Samuel" }],
  ["2samuel", "old", 24, { ko: "사무엘하", en: "2 Samuel", ja: "サムエル記第二", zh: "撒母耳记下", es: "2 Samuel" }],
  ["1kings", "old", 22, { ko: "열왕기상", en: "1 Kings", ja: "列王記第一", zh: "列王纪上", es: "1 Reyes" }],
  ["2kings", "old", 25, { ko: "열왕기하", en: "2 Kings", ja: "列王記第二", zh: "列王纪下", es: "2 Reyes" }],
  ["1chronicles", "old", 29, { ko: "역대상", en: "1 Chronicles", ja: "歴代誌第一", zh: "历代志上", es: "1 Crónicas" }],
  ["2chronicles", "old", 36, { ko: "역대하", en: "2 Chronicles", ja: "歴代誌第二", zh: "历代志下", es: "2 Crónicas" }],
  ["ezra", "old", 10, { ko: "에스라", en: "Ezra", ja: "エズラ記", zh: "以斯拉记", es: "Esdras" }],
  ["nehemiah", "old", 13, { ko: "느헤미야", en: "Nehemiah", ja: "ネヘミヤ記", zh: "尼希米记", es: "Nehemías" }],
  ["esther", "old", 10, { ko: "에스더", en: "Esther", ja: "エステル記", zh: "以斯帖记", es: "Ester" }],
  ["job", "old", 42, { ko: "욥기", en: "Job", ja: "ヨブ記", zh: "约伯记", es: "Job" }],
  ["psalms", "old", 150, { ko: "시편", en: "Psalms", ja: "詩篇", zh: "诗篇", es: "Salmos" }],
  ["proverbs", "old", 31, { ko: "잠언", en: "Proverbs", ja: "箴言", zh: "箴言", es: "Proverbios" }],
  ["ecclesiastes", "old", 12, { ko: "전도서", en: "Ecclesiastes", ja: "伝道者の書", zh: "传道书", es: "Eclesiastés" }],
  ["songofsongs", "old", 8, { ko: "아가", en: "Song of Songs", ja: "雅歌", zh: "雅歌", es: "Cantares" }],
  ["isaiah", "old", 66, { ko: "이사야", en: "Isaiah", ja: "イザヤ書", zh: "以赛亚书", es: "Isaías" }],
  ["jeremiah", "old", 52, { ko: "예레미야", en: "Jeremiah", ja: "エレミヤ書", zh: "耶利米书", es: "Jeremías" }],
  ["lamentations", "old", 5, { ko: "예레미야애가", en: "Lamentations", ja: "哀歌", zh: "耶利米哀歌", es: "Lamentaciones" }],
  ["ezekiel", "old", 48, { ko: "에스겔", en: "Ezekiel", ja: "エゼキエル書", zh: "以西结书", es: "Ezequiel" }],
  ["daniel", "old", 12, { ko: "다니엘", en: "Daniel", ja: "ダニエル書", zh: "但以理书", es: "Daniel" }],
  ["hosea", "old", 14, { ko: "호세아", en: "Hosea", ja: "ホセア書", zh: "何西阿书", es: "Oseas" }],
  ["joel", "old", 3, { ko: "요엘", en: "Joel", ja: "ヨエル書", zh: "约珥书", es: "Joel" }],
  ["amos", "old", 9, { ko: "아모스", en: "Amos", ja: "アモス書", zh: "阿摩司书", es: "Amós" }],
  ["obadiah", "old", 1, { ko: "오바댜", en: "Obadiah", ja: "オバデヤ書", zh: "俄巴底亚书", es: "Abdías" }],
  ["jonah", "old", 4, { ko: "요나", en: "Jonah", ja: "ヨナ書", zh: "约拿书", es: "Jonás" }],
  ["micah", "old", 7, { ko: "미가", en: "Micah", ja: "ミカ書", zh: "弥迦书", es: "Miqueas" }],
  ["nahum", "old", 3, { ko: "나훔", en: "Nahum", ja: "ナホム書", zh: "那鸿书", es: "Nahúm" }],
  ["habakkuk", "old", 3, { ko: "하박국", en: "Habakkuk", ja: "ハバクク書", zh: "哈巴谷书", es: "Habacuc" }],
  ["zephaniah", "old", 3, { ko: "스바냐", en: "Zephaniah", ja: "ゼパニヤ書", zh: "西番雅书", es: "Sofonías" }],
  ["haggai", "old", 2, { ko: "학개", en: "Haggai", ja: "ハガイ書", zh: "哈该书", es: "Hageo" }],
  ["zechariah", "old", 14, { ko: "스가랴", en: "Zechariah", ja: "ゼカリヤ書", zh: "撒迦利亚书", es: "Zacarías" }],
  ["malachi", "old", 4, { ko: "말라기", en: "Malachi", ja: "マラキ書", zh: "玛拉基书", es: "Malaquías" }],
  ["matthew", "new", 28, { ko: "마태복음", en: "Matthew", ja: "マタイによる福音書", zh: "马太福音", es: "Mateo" }],
  ["mark", "new", 16, { ko: "마가복음", en: "Mark", ja: "マルコによる福音書", zh: "马可福音", es: "Marcos" }],
  ["luke", "new", 24, { ko: "누가복음", en: "Luke", ja: "ルカによる福音書", zh: "路加福音", es: "Lucas" }],
  ["john", "new", 21, { ko: "요한복음", en: "John", ja: "ヨハネによる福音書", zh: "约翰福音", es: "Juan" }],
  ["acts", "new", 28, { ko: "사도행전", en: "Acts", ja: "使徒の働き", zh: "使徒行传", es: "Hechos" }],
  ["romans", "new", 16, { ko: "로마서", en: "Romans", ja: "ローマ人への手紙", zh: "罗马书", es: "Romanos" }],
  ["1corinthians", "new", 16, { ko: "고린도전서", en: "1 Corinthians", ja: "コリント人への手紙第一", zh: "哥林多前书", es: "1 Corintios" }],
  ["2corinthians", "new", 13, { ko: "고린도후서", en: "2 Corinthians", ja: "コリント人への手紙第二", zh: "哥林多后书", es: "2 Corintios" }],
  ["galatians", "new", 6, { ko: "갈라디아서", en: "Galatians", ja: "ガラテヤ人への手紙", zh: "加拉太书", es: "Gálatas" }],
  ["ephesians", "new", 6, { ko: "에베소서", en: "Ephesians", ja: "エペソ人への手紙", zh: "以弗所书", es: "Efesios" }],
  ["philippians", "new", 4, { ko: "빌립보서", en: "Philippians", ja: "ピリピ人への手紙", zh: "腓立比书", es: "Filipenses" }],
  ["colossians", "new", 4, { ko: "골로새서", en: "Colossians", ja: "コロサイ人への手紙", zh: "歌罗西书", es: "Colosenses" }],
  ["1thessalonians", "new", 5, { ko: "데살로니가전서", en: "1 Thessalonians", ja: "テサロニケ人への手紙第一", zh: "帖撒罗尼迦前书", es: "1 Tesalonicenses" }],
  ["2thessalonians", "new", 3, { ko: "데살로니가후서", en: "2 Thessalonians", ja: "テサロニケ人への手紙第二", zh: "帖撒罗尼迦后书", es: "2 Tesalonicenses" }],
  ["1timothy", "new", 6, { ko: "디모데전서", en: "1 Timothy", ja: "テモテへの手紙第一", zh: "提摩太前书", es: "1 Timoteo" }],
  ["2timothy", "new", 4, { ko: "디모데후서", en: "2 Timothy", ja: "テモテへの手紙第二", zh: "提摩太后书", es: "2 Timoteo" }],
  ["titus", "new", 3, { ko: "디도서", en: "Titus", ja: "テトスへの手紙", zh: "提多书", es: "Tito" }],
  ["philemon", "new", 1, { ko: "빌레몬서", en: "Philemon", ja: "ピレモンへの手紙", zh: "腓利门书", es: "Filemón" }],
  ["hebrews", "new", 13, { ko: "히브리서", en: "Hebrews", ja: "ヘブル人への手紙", zh: "希伯来书", es: "Hebreos" }],
  ["james", "new", 5, { ko: "야고보서", en: "James", ja: "ヤコブの手紙", zh: "雅各书", es: "Santiago" }],
  ["1peter", "new", 5, { ko: "베드로전서", en: "1 Peter", ja: "ペテロの手紙第一", zh: "彼得前书", es: "1 Pedro" }],
  ["2peter", "new", 3, { ko: "베드로후서", en: "2 Peter", ja: "ペテロの手紙第二", zh: "彼得后书", es: "2 Pedro" }],
  ["1john", "new", 5, { ko: "요한일서", en: "1 John", ja: "ヨハネの手紙第一", zh: "约翰一书", es: "1 Juan" }],
  ["2john", "new", 1, { ko: "요한이서", en: "2 John", ja: "ヨハネの手紙第二", zh: "约翰二书", es: "2 Juan" }],
  ["3john", "new", 1, { ko: "요한삼서", en: "3 John", ja: "ヨハネの手紙第三", zh: "约翰三书", es: "3 Juan" }],
  ["jude", "new", 1, { ko: "유다서", en: "Jude", ja: "ユダの手紙", zh: "犹大书", es: "Judas" }],
  ["revelation", "new", 22, { ko: "요한계시록", en: "Revelation", ja: "ヨハネの黙示録", zh: "启示录", es: "Apocalipsis" }]
];

const bibleApiConfig = {
  enabled: true,
  providerName: "The Bible API",
  baseUrl: "https://thebibleapi.netlify.app/.netlify/functions",
  translations: {
    ko: { code: "korean", name: "Korean Bible 1910" },
    en: { code: "web", name: "World English Bible" },
    ja: { code: "kougo", name: "Japanese Kougo-yaku" },
    zh: { code: "cuv-simp", name: "Chinese Union Version Simplified" },
    es: { code: "rv1909", name: "Reina-Valera 1909" }
  },
  apiKey: "",
  timeoutMs: 7000
};

const bibleApiCache = new Map();
const bibleChapterCache = new Map();

const sampleChapters = {
  genesis: [
    {
      number: 1,
      verses: Array.from({ length: 31 }, (_, index) => {
        const number = index + 1;
        return verse(number, number <= 5 ? "creation" : "creationOrder", {
          ko: `창세기 1장 ${number}절 샘플 말씀입니다. 하나님께서 창조의 질서를 세우시는 장면을 묵상합니다.`,
          en: `Genesis 1:${number} sample verse. Reflect on God bringing order and life into creation.`,
          ja: `創世記 1:${number} サンプルのみことば。神が創造に秩序といのちを与える場面を黙想します。`,
          zh: `创世记 1:${number} 示例经文。默想神在创造中带来秩序和生命。`,
          es: `Génesis 1:${number} versículo de muestra. Medita en Dios trayendo orden y vida a la creación.`
        });
      })
    }
  ],
  psalms: [
    {
      number: 23,
      verses: [
        verse(1, "shepherd", {
          ko: "여호와는 나의 목자시니 내게 부족함이 없으리로다.",
          en: "The Lord is my shepherd, I lack nothing.",
          ja: "主は私の羊飼い。私は乏しいことがありません。",
          zh: "耶和华是我的牧者，我必不至缺乏。",
          es: "El Señor es mi pastor, nada me falta."
        })
      ]
    },
    {
      number: 119,
      verses: [
        verse(105, "word", {
          ko: "주의 말씀은 내 발에 등이요 내 길에 빛입니다.",
          en: "Your word is a lamp for my feet, a light on my path.",
          ja: "あなたのみことばは私の足のともしび、私の道の光です。",
          zh: "你的话是我脚前的灯，是我路上的光。",
          es: "Tu palabra es una lámpara a mis pies; es una luz en mi sendero."
        })
      ]
    },
    {
      number: 46,
      verses: [
        verse(1, "shepherd", {
          ko: "하나님은 환난 중에 만날 큰 도움이십니다.",
          en: "God is our refuge and strength, a very present help in trouble."
        })
      ]
    },
    {
      number: 121,
      verses: [
        verse(1, "shepherd", {
          ko: "내가 산을 향하여 눈을 들리라. 나의 도움이 어디서 올까.",
          en: "I will lift up my eyes to the hills. Where does my help come from?"
        })
      ]
    }
  ],
  proverbs: [
    {
      number: 3,
      verses: [
        verse(5, "way", {
          ko: "마음을 다하여 하나님을 신뢰하고 내 생각만 의지하지 말라는 말씀입니다.",
          en: "Trust in the Lord with all your heart, and do not lean on your own understanding."
        }),
        verse(6, "way", {
          ko: "모든 길에서 하나님을 인정하면 하나님께서 길을 인도하신다는 말씀입니다.",
          en: "In all your ways acknowledge him, and he will make your paths straight."
        })
      ]
    }
  ],
  isaiah: [
    {
      number: 41,
      verses: [
        verse(10, "shepherd", {
          ko: "두려워하지 말라. 하나님이 함께하시고 붙들어 주신다는 약속입니다.",
          en: "Do not be afraid, for I am with you. I will strengthen you and help you."
        })
      ]
    }
  ],
  matthew: [
    {
      number: 5,
      verses: [
        verse(16, "light", {
          ko: "너희 빛이 사람 앞에 비치게 하여 그들이 너희 착한 행실을 보고 하나님께 영광을 돌리게 하라.",
          en: "Let your light shine before others, so they may see your good deeds and glorify your Father in heaven.",
          ja: "あなたがたの光を人々の前で輝かせ、良い行いを見て天の父をあがめるようにしなさい。",
          zh: "你们的光也当照在人前，使他们看见你们的好行为，将荣耀归给天上的父。",
          es: "Hagan brillar su luz delante de todos, para que vean sus buenas obras y glorifiquen al Padre."
        })
      ]
    },
    {
      number: 11,
      verses: [
        verse(28, "peace", {
          ko: "수고하고 무거운 짐 진 사람들을 예수님께서 쉬게 하시겠다는 초대입니다.",
          en: "Come to me, all you who labor and are heavily burdened, and I will give you rest."
        })
      ]
    },
    {
      number: 28,
      verses: [
        verse(20, "way", {
          ko: "예수님은 제자들에게 세상 끝날까지 함께하시겠다고 약속하셨습니다.",
          en: "Behold, I am with you always, even to the end of the age."
        })
      ]
    }
  ],
  john: [
    {
      number: 3,
      verses: [
        verse(16, "love", {
          ko: "하나님이 세상을 이처럼 사랑하셔서 독생자를 주셨으니, 그를 믿는 사람은 생명을 얻게 하려 하심입니다.",
          en: "God so loved the world that he gave his one and only Son, so whoever believes in him may have life.",
          ja: "神は世を愛され、御子を与えられました。信じる者がいのちを得るためです。",
          zh: "神爱世人，甚至赐下他的独生子，使信他的人得着生命。",
          es: "Dios amó tanto al mundo que dio a su Hijo, para que todo el que cree en él tenga vida."
        })
      ]
    },
    {
      number: 11,
      verses: [
        verse(17, "love", {
          ko: "예수님께서 나사로의 죽음 앞에 찾아오신 장면입니다.",
          en: "So when Jesus came, he found that Lazarus had been in the tomb four days already."
        }),
        verse(25, "way", {
          ko: "예수님은 부활이요 생명이시며, 그를 믿는 사람에게 생명을 주신다고 말씀하셨습니다.",
          en: "Jesus said to her, I am the resurrection and the life."
        })
      ]
    },
    {
      number: 14,
      verses: [
        verse(6, "way", {
          ko: "예수께서 이르시되 내가 곧 길이요 진리요 생명이니라.",
          en: "Jesus answered, I am the way and the truth and the life.",
          ja: "イエスは言われました。わたしが道であり、真理であり、いのちです。",
          zh: "耶稣说：我就是道路、真理、生命。",
          es: "Jesús dijo: Yo soy el camino, la verdad y la vida."
        })
      ]
    }
  ],
  romans: [
    {
      number: 8,
      verses: [
        verse(28, "love", {
          ko: "하나님을 사랑하는 사람에게 하나님이 모든 일을 선으로 이끌어 가신다는 믿음의 고백입니다.",
          en: "We know that all things work together for good for those who love God."
        })
      ]
    },
    {
      number: 12,
      verses: [
        verse(2, "word", {
          ko: "세상의 방식에 휩쓸리지 말고 마음을 새롭게 하라는 말씀입니다.",
          en: "Do not be conformed to this world, but be transformed by the renewing of your mind."
        })
      ]
    }
  ],
  "2corinthians": [
    {
      number: 6,
      verses: [
        verse(1, "love", {
          ko: "하나님의 은혜를 헛되이 받지 말라는 권면입니다.",
          en: "We entreat also that you do not receive the grace of God in vain."
        })
      ]
    }
  ],
  philippians: [
    {
      number: 4,
      verses: [
        verse(6, "peace", {
          ko: "아무 것도 염려하지 말고 모든 일에 기도와 간구로 하나님께 아뢰라.",
          en: "Do not be anxious about anything, but in every situation present your requests to God.",
          ja: "何も思い煩わないで、あらゆる場合に祈りによって願いを神に知っていただきなさい。",
          zh: "应当一无挂虑，只要凡事借着祷告将所要的告诉神。",
          es: "No se inquieten por nada; presenten sus peticiones a Dios en oración."
        }),
        verse(7, "peace", {
          ko: "하나님의 평강이 마음과 생각을 지켜 주신다는 약속입니다.",
          en: "The peace of God, which surpasses all understanding, will guard your hearts and thoughts."
        })
      ]
    }
  ],
  hebrews: [
    {
      number: 4,
      verses: [
        verse(16, "peace", {
          ko: "은혜의 보좌 앞에 담대히 나아가 도움을 얻으라는 초대입니다.",
          en: "Let us therefore draw near with boldness to the throne of grace."
        })
      ]
    }
  ],
  "1peter": [
    {
      number: 5,
      verses: [
        verse(7, "peace", {
          ko: "우리의 염려를 하나님께 맡길 수 있는 이유는 하나님이 우리를 돌보시기 때문입니다.",
          en: "Cast all your worries on him, because he cares for you."
        })
      ]
    }
  ],
  joshua: [
    {
      number: 1,
      verses: [
        verse(9, "shepherd", {
          ko: "강하고 담대하라. 하나님이 어디로 가든지 함께하신다는 말씀입니다.",
          en: "Be strong and courageous, for the Lord your God is with you wherever you go."
        })
      ]
    }
  ],
  jeremiah: [
    {
      number: 29,
      verses: [
        verse(11, "peace", {
          ko: "하나님은 자기 백성을 향한 선한 뜻과 미래의 소망을 말씀하십니다.",
          en: "I know the thoughts that I think toward you, thoughts of peace and not of evil."
        })
      ]
    }
  ]
};

const bibleData = bibleBooksMeta.map(([id, testament, chapterCount, names]) => ({
  id,
  testament,
  chapterCount,
  names,
  chapters: sampleChapters[id] || []
}));

function verse(number, theme, text) {
  return { number, theme, text };
}


const languages = [
  { code: "ko", label: "한국어", locale: "ko-KR" },
  { code: "en", label: "English", locale: "en-US" },
  { code: "ja", label: "日本語", locale: "ja-JP" },
  { code: "zh", label: "中文", locale: "zh-CN" },
  { code: "es", label: "Español", locale: "es-ES" }
];

const languageNames = {
  ko: { ko: "한국어", en: "영어", ja: "일본어", zh: "중국어", es: "스페인어" },
  en: { ko: "Korean", en: "English", ja: "Japanese", zh: "Chinese", es: "Spanish" },
  ja: { ko: "韓国語", en: "英語", ja: "日本語", zh: "中国語", es: "スペイン語" },
  zh: { ko: "韩语", en: "英语", ja: "日语", zh: "中文", es: "西班牙语" },
  es: { ko: "Coreano", en: "Inglés", ja: "Japonés", zh: "Chino", es: "Español" }
};

const ui = {
  ko: {
    appTitle: "오늘의 말씀", appIntro: "말씀, 묵상, 기도와 찬송을 한 화면에서 나눕니다.", todayMenu: "오늘의 말씀", readerMenu: "성경 읽기",
    verseLabel: "성경 말씀", selectedVerseLabel: "선택 구절", easy: "쉬운 해석", background: "시대 배경", message: "핵심 메시지", prayer: "기도문", hymn: "찬송가 추천", questions: "묵상 질문", actions: "오늘의 실천",
    note: "묵상노트", todayNoteTitle: "오늘 마음에 남은 말씀을 적어보세요", readerNoteTitle: "선택한 구절로 묵상해 보세요", saveReady: "자동 저장됩니다.", saved: "저장되었습니다.",
    copy: "말씀 복사", copied: "복사 완료", share: "말씀 공유", channel: "카카오톡 공유", change: "🎲 다른 말씀 보기", readerLabel: "말씀 찾기", readerTitle: "마음에 닿는 말씀을 찾아보세요",
    book: "성경 권", chapter: "장", verse: "절", chapterList: "절 목록", oldTestament: "구약", newTestament: "신약", search: "검색", searchPlaceholder: "예: 요한복음 3:16 또는 빛", noResult: "검색 결과가 없습니다.", sampleMissing: "현재 이 구절은 샘플 데이터에 없습니다.\n전체 성경 데이터 또는 Bible API 연결 후 표시됩니다.", changeSelection: "선택 변경하기", apiNotice: "현재 테스트 본문은 공개 도메인 Korean Bible 1910입니다.\n나중에 대한성서공회 라이선스 본문으로 교체할 수 있도록 API 구조를 분리해 두었습니다.", apiLoading: "공개 Bible API에서 성경 본문을 불러오는 중입니다.", apiFail: "Bible API 본문을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.", preparing: "묵상 콘텐츠 준비 중", preparationMessage: "이 구절의 묵상 콘텐츠는 준비 중입니다.\n성경 본문을 먼저 읽고, 묵상노트에 마음에 남은 내용을 적어보세요.", bodyPending: "한국어 성경 본문을 불러오는 중입니다.", referenceEnglish: "참고용 영어 본문",
    copiedAlert: "말씀이 복사되었습니다.", copyFail: "복사 실패"
  },
  en: {
    appTitle: "Today's Verse", appIntro: "Verse, reflection, prayer, and hymn in one gentle daily screen.", todayMenu: "Today's Verse", readerMenu: "Bible Reading",
    verseLabel: "Bible Verse", selectedVerseLabel: "Selected Verse", easy: "Simple Meaning", background: "Historical Background", message: "Core Message", prayer: "Prayer", hymn: "Hymn Recommendation", questions: "Reflection Questions", actions: "Practice Today",
    note: "Reflection Note", todayNoteTitle: "Write what remains in your heart today", readerNoteTitle: "Reflect on the selected verse", saveReady: "Saved automatically.", saved: "Saved.",
    copy: "Copy Verse", copied: "Copied", share: "Share", channel: "WhatsApp Share", change: "🎲 Another Verse", readerLabel: "Find a Verse", readerTitle: "Find a verse that touches your heart",
    book: "Book", chapter: "Chapter", verse: "Verse", chapterList: "Verse List", oldTestament: "Old Testament", newTestament: "New Testament", search: "Search", searchPlaceholder: "Try: John 3:16 or light", noResult: "No results found.", sampleMissing: "This verse is not in the sample data yet.\nIt will appear after full Bible data or a Bible API is connected.", changeSelection: "Change Selection", apiNotice: "The current test Bible text is the public-domain WEB English text.\nLicensed Korean text can be connected later.", apiLoading: "Loading this chapter from the public Bible API.", apiFail: "Could not load Bible API text. Please try again later.", preparing: "Study content is being prepared", preparationMessage: "Reflection content for this verse is being prepared.\nRead the Bible text first, then write what remains in your heart in the reflection note.", bodyPending: "The English WEB text is being loaded.", referenceEnglish: "Reference English Text",
    copiedAlert: "The verse has been copied.", copyFail: "Copy failed"
  },
  ja: {
    appTitle: "今日のみことば", appIntro: "聖書、黙想、祈り、賛美を一つの画面で分かち合います。", todayMenu: "今日のみことば", readerMenu: "聖書を読む",
    verseLabel: "聖書のみことば", selectedVerseLabel: "選択した箇所", easy: "やさしい解説", background: "時代背景", message: "中心メッセージ", prayer: "祈り", hymn: "賛美歌のおすすめ", questions: "黙想の質問", actions: "今日の実践",
    note: "黙想ノート", todayNoteTitle: "今日心に残ったことを書いてみましょう", readerNoteTitle: "選んだ箇所で黙想しましょう", saveReady: "自動保存されます。", saved: "保存されました。",
    copy: "コピー", copied: "コピーしました", share: "共有", channel: "ラインで共有", change: "🎲 別のみことばを見る", readerLabel: "みことばを探す", readerTitle: "心に響くみことばを探しましょう",
    book: "書", chapter: "章", verse: "節", chapterList: "節一覧", oldTestament: "旧約", newTestament: "新約", search: "検索", searchPlaceholder: "例: ヨハネ 3:16 または 光", noResult: "検索結果がありません。", sampleMissing: "この箇所は現在サンプルデータにありません。\n全聖書データまたはBible APIを接続すると表示されます。", changeSelection: "選択を変更", apiNotice: "現在のテスト聖書本文は公開ドメインのWEB英語本文です。\n正式な各言語本文はライセンス確認後に接続予定です。", apiLoading: "公開Bible APIから章全体を読み込んでいます。", apiFail: "Bible API本文を読み込めませんでした。後でもう一度お試しください。", preparing: "黙想コンテンツ準備中", preparationMessage: "この節の黙想コンテンツは準備中です。\nまず聖書本文を読み、心に残ったことを黙想ノートに書いてみましょう。", bodyPending: "正式な日本語本文はライセンス確認後に接続予定です。", referenceEnglish: "参考用英語本文",
    copiedAlert: "みことばをコピーしました。", copyFail: "コピーに失敗しました"
  },
  zh: {
    appTitle: "今日经文", appIntro: "在一个温暖的页面中阅读经文、默想、祷告与诗歌。", todayMenu: "今日经文", readerMenu: "读圣经",
    verseLabel: "圣经经文", selectedVerseLabel: "已选经文", easy: "简明解释", background: "时代背景", message: "核心信息", prayer: "祷告", hymn: "诗歌推荐", questions: "默想问题", actions: "今日实践",
    note: "默想笔记", todayNoteTitle: "写下今天留在心里的话", readerNoteTitle: "用所选经文默想", saveReady: "自动保存。", saved: "已保存。",
    copy: "复制经文", copied: "已复制", share: "分享", channel: "微信分享说明", change: "🎲 看另一段经文", readerLabel: "查找经文", readerTitle: "寻找触动你心的经文",
    book: "书卷", chapter: "章", verse: "节", chapterList: "节列表", oldTestament: "旧约", newTestament: "新约", search: "搜索", searchPlaceholder: "例如：约翰福音 3:16 或 光", noResult: "没有找到结果。", sampleMissing: "当前这节经文不在示例数据中。\n连接完整圣经数据或 Bible API 后即可显示。", changeSelection: "更改选择", apiNotice: "当前测试圣经正文为公共领域 WEB 英文正文。\n正式中文或其他语言正文将在取得授权后连接。", apiLoading: "正在从公开 Bible API 加载整章正文。", apiFail: "无法加载 Bible API 正文，请稍后再试。", preparing: "默想内容准备中", preparationMessage: "这节经文的默想内容正在准备中。\n请先阅读圣经正文，并在默想笔记中写下留在心里的内容。", bodyPending: "正式中文正文将在取得授权后连接。", referenceEnglish: "参考英文正文",
    copiedAlert: "经文已复制。", copyFail: "复制失败"
  },
  es: {
    appTitle: "Versículo de Hoy", appIntro: "Biblia, reflexión, oración e himno en una pantalla cálida.", todayMenu: "Versículo de Hoy", readerMenu: "Leer Biblia",
    verseLabel: "Versículo Bíblico", selectedVerseLabel: "Versículo Seleccionado", easy: "Significado sencillo", background: "Contexto Histórico", message: "Mensaje Central", prayer: "Oración", hymn: "Himno Recomendado", questions: "Preguntas de Reflexión", actions: "Practicar Hoy",
    note: "Nota de Reflexión", todayNoteTitle: "Escribe lo que queda en tu corazón hoy", readerNoteTitle: "Medita en el versículo elegido", saveReady: "Se guarda automáticamente.", saved: "Guardado.",
    copy: "Copiar", copied: "Copiado", share: "Compartir", channel: "Compartir WhatsApp", change: "🎲 Otro Versículo", readerLabel: "Buscar Palabra", readerTitle: "Encuentra una palabra que toque tu corazón",
    book: "Libro", chapter: "Capítulo", verse: "Versículo", chapterList: "Lista de Versículos", oldTestament: "Antiguo Testamento", newTestament: "Nuevo Testamento", search: "Buscar", searchPlaceholder: "Ej: Juan 3:16 o luz", noResult: "No hay resultados.", sampleMissing: "Este versículo aún no está en los datos de muestra.\nAparecerá cuando se conecte la Biblia completa o una Bible API.", changeSelection: "Cambiar Selección", apiNotice: "El texto bíblico de prueba actual es WEB en inglés, de dominio público.\nEl texto oficial en otros idiomas podrá conectarse después de obtener licencia.", apiLoading: "Cargando el capítulo desde la Bible API pública.", apiFail: "No se pudo cargar el texto de la Bible API. Inténtalo más tarde.", preparing: "Contenido de meditación en preparación", preparationMessage: "El contenido de meditación para este versículo está en preparación.\nLee primero el texto bíblico y escribe en la nota lo que permanece en tu corazón.", bodyPending: "El texto oficial en español podrá conectarse después de obtener licencia.", referenceEnglish: "Texto en inglés de referencia",
    copiedAlert: "El versículo se ha copiado.", copyFail: "Error al copiar"
  }
};

const reflection = {
  creation: {
    ko: [
      "이 말씀은 하나님이 아무것도 정돈되지 않은 자리에서 새 시작을 여시는 분임을 보여 줍니다. 초신자에게도 중요한 점은 믿음이 거창한 지식보다 하나님께 시작을 맡기는 마음에서 출발한다는 것입니다. 내 하루가 어수선하고 마음이 복잡해도 하나님은 그 안에 빛과 질서를 주실 수 있습니다. 오늘은 작은 일정 하나, 말 한마디 하나부터 하나님께 맡겨 보세요.",
      "창세기는 성경의 첫 책이며, 하나님이 세상과 생명의 근원이심을 고백합니다. 이 말씀은 이스라엘 백성이 하나님을 창조주로 믿고 예배하던 신앙의 기초 위에서 전해졌습니다. 당시 사람들은 여러 신이 세상을 다스린다고 생각했지만, 성경은 한 분 하나님이 모든 것을 선하게 시작하셨다고 말합니다. 그래서 창세기의 시작은 단순한 옛 이야기가 아니라 하나님을 바라보는 믿음의 출발점입니다.",
      "핵심은 하나님이 혼돈보다 크시고, 어둠보다 강하시다는 것입니다. 오늘 붙잡을 메시지는 '내 삶의 시작과 회복도 하나님께 있다'는 한 가지입니다. 실천 방향은 문제를 혼자 정리하려고만 하지 말고, 먼저 하나님께 내 마음의 혼돈을 솔직히 드리는 것입니다.",
      "창조주 하나님, 제 안에 정돈되지 않은 마음과 걱정이 있습니다. 주님께서 어둠에 빛을 비추신 것처럼 제 삶에도 빛을 비춰 주세요. 오늘 제가 작은 일부터 주님의 질서 안에서 시작하게 해 주세요. 제 하루가 하나님을 기억하는 마음으로 열리게 해 주세요. 아멘.",
      "찬송가 79장 \"주 하나님 지으신 모든 세계\"를 추천합니다. 이 찬송은 하나님이 만드신 세계의 크고 아름다움을 노래합니다. 창조주 하나님을 바라보는 이 말씀과 잘 연결됩니다.",
      "내 삶에서 지금 가장 어수선하게 느껴지는 부분은 무엇인가요?\n나는 하루의 시작을 하나님께 맡기고 있나요?\n오늘 하나님이 비춰 주시길 바라는 어두운 자리는 어디인가요?",
      "오늘 해야 할 일 하나를 시작하기 전에 짧게 기도해 보세요.\n정리되지 않은 공간이나 마음의 짐 하나를 하나님께 맡기며 천천히 정돈해 보세요."
    ],
    en: [
      "This passage shows that God brings new beginnings where nothing feels settled. For a new believer, the first step of faith is not knowing everything, but trusting God with the beginning. Even when your day feels confused or heavy, God can bring light and order. Today, entrust one small task, one conversation, or one worry to Him.",
      "Genesis is the first book of the Bible and confesses that God is the source of life and creation. This passage comes from Israel's faith that the world is not random or ruled by many gods, but created by one good God. It was spoken to people who needed to remember who they belonged to. So the beginning of Genesis is also the beginning of worship and trust.",
      "The central message is that God is greater than chaos and stronger than darkness. Hold this one truth today: your beginning and restoration belong to God. Practice it by bringing your confusion to God before trying to control everything by yourself.",
      "Creator God, there are places in me that feel unsettled and anxious. Shine Your light into my life as You brought light into darkness. Help me begin today within Your order. Let my first thoughts turn toward You. Amen.",
      "Recommended hymn: \"How Great Thou Art.\" This hymn praises the greatness of God revealed in creation. It fits this passage because it helps us look beyond ourselves and worship the Creator.",
      "What part of my life feels most unsettled right now?\nDo I begin my day by entrusting it to God?\nWhere do I need God's light today?",
      "Before one task today, pause and pray briefly.\nChoose one messy place, in your room or in your heart, and begin to put it in order with God."
    ],
    ja: [
      "この箇所は、神が整っていない場所にも新しい始まりを与えられる方であることを示しています。信仰を始めたばかりの人にとって大切なのは、すべてを知ることではなく、始まりを神に委ねることです。心が混乱していても、神はそこに光と秩序を与えてくださいます。今日、小さな予定や一つの心配を神に委ねてみましょう。",
      "創世記は聖書の最初の書で、神が世界と命の源であることを語ります。この言葉は、世界が偶然ではなく、ひとりの善い神によって造られたというイスラエルの信仰から出ています。多くの神々を恐れた時代に、聖書は創造主なる神を示しました。創世記の始まりは、礼拝と信頼の始まりでもあります。",
      "中心のメッセージは、神が混沌より大きく、闇より強い方だということです。今日握るべき一つの言葉は「私の始まりと回復は神にある」です。すべてを自分で整えようとする前に、心の混乱を神に差し出してみましょう。",
      "創造主なる神よ、私の中には整っていない思いや不安があります。あなたが闇に光を与えられたように、私の生活にも光を与えてください。今日の小さな始まりを、あなたの秩序の中で歩ませてください。私の心があなたに向かいますように。アーメン。",
      "おすすめ賛美歌: 「輝く日を仰ぐとき」。この賛美は創造の中に現れる神の大きさを歌います。創造主を見上げるこの箇所とよくつながります。",
      "今、私の生活で一番混乱している部分はどこですか？\n私は一日の始まりを神に委ねていますか？\n今日、神の光を必要としている場所はどこですか？",
      "一つの用事を始める前に短く祈ってみましょう。\n部屋や心の中の一つの乱れを、神に委ねながら整えてみましょう。"
    ],
    zh: [
      "这段经文告诉我们，神能在混乱中开启新的开始。对刚认识信仰的人来说，重要的不是马上明白一切，而是愿意把开始交托给神。即使今天的心情很乱，神也能带来光和秩序。今天可以从一件小事、一次谈话或一个担忧开始交托给祂。",
      "创世记是圣经的第一卷，宣告神是世界和生命的源头。这段经文来自以色列人对创造主的信仰，他们相信世界不是偶然，也不是由许多神明支配，而是由独一良善的神创造。当时许多人惧怕各种力量，圣经却引导人仰望创造天地的神。因此，创世记的开始也是敬拜和信靠的开始。",
      "核心信息是：神大过混乱，也胜过黑暗。今天要抓住的一句话是：我的开始和恢复都在神手中。实际方向是先把心里的混乱告诉神，而不是急着独自控制一切。",
      "创造主神啊，我里面有许多没有整理好的想法和担忧。求你像照亮黑暗一样，也照亮我的生命。帮助我今天从小事开始活在你的秩序中。愿我的心先转向你。阿们。",
      "诗歌推荐：《祢真伟大》。这首诗歌赞美神在创造中的伟大。它帮助我们从自己的问题中抬头，仰望创造主。",
      "我生命中现在最混乱的部分是什么？\n我是否愿意把一天的开始交给神？\n今天我最需要神光照的地方在哪里？",
      "今天开始一件事前，先做一个简短祷告。\n选择一个混乱的空间或心中的担忧，带着祷告慢慢整理。"
    ],
    es: [
      "Este pasaje muestra que Dios abre comienzos nuevos aun donde todo parece desordenado. Para una persona que recién comienza en la fe, lo importante no es saberlo todo, sino confiar a Dios el comienzo. Aunque el día esté confuso o pesado, Dios puede traer luz y orden. Hoy entrega a Dios una tarea pequeña, una conversación o una preocupación.",
      "Génesis es el primer libro de la Biblia y confiesa que Dios es la fuente de la vida y de la creación. Este pasaje nace de la fe de Israel en un solo Dios bueno, no en un mundo sin sentido ni dominado por muchos dioses. Fue una palabra para recordar a quién pertenecía el pueblo. Por eso el inicio de Génesis también es un inicio de adoración y confianza.",
      "El mensaje central es que Dios es mayor que el caos y más fuerte que la oscuridad. Aférrate hoy a esta verdad: mi comienzo y mi restauración están en Dios. Practícalo llevando tu confusión a Dios antes de intentar controlarlo todo.",
      "Dios creador, hay lugares en mí que se sienten desordenados y ansiosos. Así como trajiste luz a la oscuridad, ilumina también mi vida. Ayúdame a comenzar este día dentro de tu orden. Que mi corazón mire primero hacia ti. Amén.",
      "Himno recomendado: \"Cuán Grande Es Él\". Este himno alaba la grandeza de Dios revelada en la creación. Se conecta con este pasaje porque nos ayuda a mirar al Creador.",
      "¿Qué parte de mi vida se siente más desordenada ahora?\n¿Estoy comenzando mi día confiándolo a Dios?\n¿Dónde necesito la luz de Dios hoy?",
      "Antes de iniciar una tarea, haz una oración breve.\nElige un lugar desordenado, en tu habitación o en tu corazón, y comienza a ordenarlo con Dios."
    ]
  },
  creationOrder: {
    ko: [
      "창조의 과정은 하나님이 한 번에 모든 것을 무리하게 밀어붙이지 않으시고, 때에 맞게 질서를 세우시는 모습을 보여 줍니다. 믿음 생활도 하루아침에 완성되지 않습니다. 하나님은 오늘 내가 감당할 수 있는 만큼 인도하시고, 작은 순종을 통해 삶을 세워 가십니다. 조급함보다 하나님이 일하시는 순서를 신뢰해 보세요.",
      "창세기 1장은 세상이 선하게 지어졌다는 믿음의 고백입니다. 이 말씀은 혼란과 두려움 속에서도 하나님이 질서 있게 일하신다는 사실을 가르칩니다. 누가 기록했는지에 대한 학문적 논의는 다양하지만, 성경은 하나님의 백성이 창조주를 기억하도록 이 말씀을 전해 줍니다. 당시 이스라엘은 주변 문화 속에서 자신들의 하나님이 누구신지 분명히 붙잡아야 했습니다.",
      "핵심은 하나님이 순서 있게 일하시는 분이라는 것입니다. 오늘 붙잡을 메시지는 '내 성장도 하나님의 시간 안에서 이루어진다'입니다. 실천은 작은 순종 하나를 정하고, 그것을 꾸준히 해 보는 것입니다.",
      "주님, 저는 빨리 변하고 싶어 조급할 때가 많습니다. 그러나 주님은 질서 있게 일하시는 분임을 믿습니다. 오늘 제가 감당할 작은 순종을 보여 주세요. 그 작은 걸음 안에서 주님의 선하심을 배우게 해 주세요. 아멘.",
      "찬송가 79장 \"주 하나님 지으신 모든 세계\"를 추천합니다. 이 찬송은 하나님이 세상을 아름답고 질서 있게 지으셨음을 노래합니다. 창조의 질서를 묵상할 때 마음을 하나님께로 넓혀 줍니다.",
      "나는 지금 어떤 변화가 너무 빨리 이루어지길 바라고 있나요?\n하나님이 내 삶에서 천천히 세우시는 질서는 무엇일까요?\n오늘 내가 할 수 있는 작은 순종은 무엇인가요?",
      "오늘 해야 할 일을 세 가지 이하로 정리해 보세요.\n작은 순종 하나를 정하고 끝까지 해 보세요."
    ],
    en: [
      "The creation story shows God forming order step by step, not in a hurried or careless way. Faith also grows over time. God leads us according to what we can carry today and builds our lives through small obedience. Instead of rushing, trust the order of God's work.",
      "Genesis 1 is a confession that the world God made is good. It teaches that God works with purpose even when people feel surrounded by fear or confusion. While scholars discuss the details of its formation, Scripture gives this passage so God's people can remember their Creator. Israel needed to hold clearly to who their God was among surrounding cultures.",
      "The central message is that God works in order and faithfulness. Hold this today: my growth also happens within God's timing. Practice it by choosing one small act of obedience and doing it steadily.",
      "Lord, I often become impatient because I want to change quickly. But I believe You work with order and care. Show me one small obedience I can practice today. Teach me Your goodness through that small step. Amen.",
      "Recommended hymn: \"How Great Thou Art.\" It sings of God's beautiful and ordered creation. It helps the heart expand in worship while reflecting on God's creative order.",
      "What change am I trying to rush right now?\nWhat order might God be slowly building in my life?\nWhat small obedience can I practice today?",
      "Write down no more than three things to do today.\nChoose one small act of obedience and complete it."
    ],
    ja: [
      "創造の過程は、神が急がず、時にかなって秩序を造られる方であることを示しています。信仰生活も一日で完成するものではありません。神は今日私が担える分だけ導き、小さな従順を通して生活を形づくられます。焦りよりも、神が働かれる順序を信頼してみましょう。",
      "創世記1章は、神が造られた世界が良いものであるという信仰の告白です。この言葉は、混乱や恐れの中でも神が秩序をもって働かれることを教えます。成立についてはさまざまな研究がありますが、聖書は神の民が創造主を覚えるためにこの言葉を伝えています。イスラエルは周囲の文化の中で、自分たちの神をはっきり見つめる必要がありました。",
      "中心のメッセージは、神が順序をもって真実に働かれる方だということです。今日握る言葉は「私の成長も神の時の中で進む」です。小さな従順を一つ決めて、続けてみましょう。",
      "主よ、私は早く変わりたいと思って焦ることがあります。しかしあなたは秩序をもって丁寧に働かれる方です。今日できる小さな従順を示してください。その一歩を通して、あなたの良さを学ばせてください。アーメン。",
      "おすすめ賛美歌: 「輝く日を仰ぐとき」。神が美しく秩序ある世界を造られたことを歌います。創造の秩序を黙想する心を礼拝へ導きます。",
      "私は今、どんな変化を急ぎすぎていますか？\n神が私の生活にゆっくり造っておられる秩序は何ですか？\n今日できる小さな従順は何ですか？",
      "今日することを三つ以内に整理してみましょう。\n小さな従順を一つ決めて、最後まで行ってみましょう。"
    ],
    zh: [
      "创造的过程显示神不是急促随意地做事，而是按着合适的时间建立秩序。信仰生活也不是一天就完成的。神按着我们今天能承受的程度引导我们，并借着小小的顺服建立生命。与其焦急，不如信靠神工作的次序。",
      "创世记第一章宣告神所造的世界是美好的。它告诉我们，即使人在混乱和惧怕中，神仍然有目的、有秩序地工作。关于成书过程有不同研究，但圣经把这段话赐给神的百姓，使他们记得创造主。以色列人在周围文化中需要清楚抓住自己的神是谁。",
      "核心信息是：神按着秩序和信实工作。今天要抓住的是：我的成长也在神的时间里发生。实际方向是选择一个小小的顺服，并坚持去做。",
      "主啊，我常常因为想快点改变而焦急。但我相信你是有秩序、有慈爱的神。求你让我看见今天可以实践的小小顺服。让我在这一步里学习你的良善。阿们。",
      "诗歌推荐：《祢真伟大》。这首诗歌歌唱神所创造世界的美丽和秩序。它帮助我们在默想创造时转向敬拜。",
      "我现在最想急着改变的是什么？\n神正在我生命中慢慢建立什么秩序？\n今天我可以实践哪一个小小顺服？",
      "把今天要做的事整理成不超过三件。\n选择一个小小的顺服，并认真完成。"
    ],
    es: [
      "La historia de la creación muestra que Dios forma orden paso a paso, no de manera apresurada. La fe también crece con el tiempo. Dios nos guía según lo que podemos llevar hoy y edifica nuestra vida mediante pequeñas obediencias. En lugar de correr, confía en el orden del trabajo de Dios.",
      "Génesis 1 confiesa que el mundo que Dios hizo es bueno. Enseña que Dios trabaja con propósito aun cuando las personas se sienten rodeadas de temor o confusión. Aunque hay distintas discusiones sobre su formación, la Escritura entrega este pasaje para que el pueblo recuerde a su Creador. Israel necesitaba afirmar quién era su Dios en medio de otras culturas.",
      "El mensaje central es que Dios trabaja con orden y fidelidad. Aférrate hoy a esto: mi crecimiento también sucede en el tiempo de Dios. Practícalo eligiendo una pequeña obediencia y sosteniéndola.",
      "Señor, muchas veces me impaciento porque quiero cambiar rápido. Pero creo que Tú trabajas con orden y cuidado. Muéstrame una pequeña obediencia para practicar hoy. Enséñame tu bondad en ese paso pequeño. Amén.",
      "Himno recomendado: \"Cuán Grande Es Él\". Canta la belleza y el orden de la creación de Dios. Ayuda al corazón a adorar mientras medita en el orden del Creador.",
      "¿Qué cambio estoy intentando apresurar?\n¿Qué orden podría estar formando Dios lentamente en mi vida?\n¿Qué pequeña obediencia puedo practicar hoy?",
      "Escribe no más de tres tareas para hoy.\nElige una pequeña obediencia y complétala."
    ]
  },
  light: {
    ko: [
      "예수님은 믿음이 마음속에만 머무는 것이 아니라 삶으로 드러난다고 말씀하십니다. 빛이 숨어 있지 않고 주변을 밝히듯, 그리스도인의 말과 행동도 누군가에게 따뜻한 방향을 보여 줄 수 있습니다. 초신자라면 거창한 일을 하려고 부담 갖지 않아도 됩니다. 오늘 한 사람에게 친절하게 말하고, 작은 도움을 주는 것만으로도 빛이 될 수 있습니다.",
      "이 말씀은 예수님이 산 위에서 제자들과 무리에게 가르치신 산상수훈 가운데 나옵니다. 당시 제자들은 힘 있는 사람들이 아니었지만, 예수님은 그들을 세상의 소금과 빛이라고 부르셨습니다. 예수님은 하나님 나라 백성이 세상 속에서 어떻게 살아야 하는지 알려 주셨습니다. 배경은 단순한 도덕 수업이 아니라 하나님을 드러내는 삶에 대한 부르심입니다.",
      "핵심은 선한 행실이 나를 자랑하기 위한 것이 아니라 하나님께 영광을 돌리기 위한 것이라는 점입니다. 오늘 붙잡을 메시지는 '나는 작은 빛으로 부름받았다'입니다. 실천 방향은 내 주변 한 사람에게 하나님 사랑을 느낄 수 있는 따뜻한 행동을 하는 것입니다.",
      "하나님, 제 믿음이 말로만 머물지 않게 해 주세요. 오늘 제 말과 행동이 누군가에게 작은 빛이 되게 해 주세요. 저를 드러내려는 마음보다 하나님께 영광 돌리는 마음을 주십시오. 가까운 사람에게 먼저 친절을 실천하게 해 주세요. 아멘.",
      "찬송가 502장 \"빛의 사자들이여\"를 추천합니다. 이 찬송은 하나님의 빛을 세상에 전하는 사명을 노래합니다. 마태복음 5장 16절의 '빛을 비추라'는 말씀과 직접 연결됩니다.",
      "오늘 나는 누구에게 작은 빛이 될 수 있을까요?\n내 말과 행동은 하나님께 영광을 돌리고 있을까요?\n내가 숨기지 말고 드러내야 할 선한 행동은 무엇인가요?",
      "오늘 한 사람에게 격려의 말을 전해 보세요.\n눈에 띄지 않아도 필요한 작은 도움 하나를 실천해 보세요."
    ],
    en: [
      "Jesus teaches that faith is not meant to stay hidden inside the heart. Like light brightens a room, a believer's words and actions can help someone see warmth and hope. A new believer does not need to do something impressive. Today, one kind word or one small act of help can become light.",
      "This verse comes from the Sermon on the Mount, where Jesus taught His disciples and the crowd. The disciples were not powerful people, yet Jesus called them the salt and light of the world. He was teaching how people of God's kingdom should live in ordinary places. The background is not a lesson in self-praise, but a calling to reveal God through daily life.",
      "The main point is that good works are not for showing off ourselves, but for glorifying God. Hold this today: I am called to be a small light. Practice it by showing God's love to one person near you in a concrete and gentle way.",
      "God, let my faith become more than words. May my words and actions become a small light to someone today. Give me a heart that seeks Your glory rather than my own. Help me practice kindness first with those closest to me. Amen.",
      "Recommended hymn: \"Brightly Beams Our Father's Mercy.\" This hymn sings about carrying God's light into the world. It connects directly with Matthew 5:16 and the call to let our light shine.",
      "Who can I be a small light to today?\nDo my words and actions point people toward God?\nWhat good action should I stop hiding and practice?",
      "Send one encouraging message today.\nOffer one small help even if no one notices."
    ],
    ja: [
      "イエスは、信仰が心の中だけに隠れて終わるものではないと教えられます。光が周りを照らすように、信じる人の言葉と行いは誰かに温かさと希望を示すことができます。信仰を始めたばかりでも、大きなことをしようと焦る必要はありません。今日、一つの優しい言葉や小さな助けが光になります。",
      "この言葉は、イエスが弟子たちと群衆に語られた山上の説教の中にあります。弟子たちは力ある人々ではありませんでしたが、イエスは彼らを地の塩、世の光と呼ばれました。神の国の民が日常の中でどう生きるかを教えられたのです。背景は自己主張ではなく、生活を通して神を示す招きです。",
      "中心は、善い行いが自分を誇るためではなく、神に栄光を帰すためにあるということです。今日握る言葉は「私は小さな光として召されている」です。身近な一人に神の愛が伝わるような具体的で優しい行動をしてみましょう。",
      "神さま、私の信仰が言葉だけで終わらないようにしてください。今日、私の言葉と行いが誰かの小さな光となりますように。自分を目立たせる心ではなく、あなたに栄光を帰す心をください。近くの人にまず親切を実践できますように。アーメン。",
      "おすすめ賛美歌: 「主の光を輝かせよう」。この賛美は神の光を世に運ぶ使命を歌います。マタイ5章16節の光を輝かせる招きとよくつながります。",
      "今日、私は誰に小さな光となれますか？\n私の言葉と行いは神に栄光を帰していますか？\n隠さず実践すべき善い行いは何ですか？",
      "今日、一人に励ましの言葉を伝えてみましょう。\n誰にも気づかれなくても、必要な小さな助けをしてみましょう。"
    ],
    zh: [
      "耶稣教导我们，信仰不只是藏在心里的想法。光会照亮周围，信徒的言语和行动也能让别人看见温暖和盼望。刚开始信仰的人不必急着做很大的事。今天一句温柔的话、一个小小的帮助，也可以成为光。",
      "这节经文出自耶稣在山上教导门徒和众人的话，也就是登山宝训。门徒并不是有权势的人，但耶稣称他们是世上的光和地上的盐。祂教导神国子民如何在日常生活中活出来。背景不是要人自我表现，而是邀请人用生活显明神。",
      "核心是：善行不是为了夸耀自己，而是为了让神得荣耀。今天要抓住的是：我被呼召成为一束小小的光。实际方向是对身边一个人做出具体而温柔的行动，让他感受到神的爱。",
      "神啊，求你不要让我的信仰只停留在言语里。愿我今天的言语和行动成为某个人的小光。求你给我荣耀你的心，而不是表现自己的心。帮助我先向身边的人实践温柔。阿们。",
      "诗歌推荐：《让主的光照耀》。这首诗歌唱出把神的光带到世界的使命。它与马太福音5章16节让光照耀的呼召直接相连。",
      "今天我可以成为谁的小光？\n我的言语和行动是否使神得荣耀？\n有什么善行是我不该隐藏、应该实践的？",
      "今天给一个人一句鼓励的话。\n做一件小小的帮助，即使没有人注意。"
    ],
    es: [
      "Jesús enseña que la fe no debe quedarse escondida en el corazón. Así como la luz ilumina un lugar, las palabras y acciones de un creyente pueden mostrar calidez y esperanza. Una persona nueva en la fe no necesita hacer algo impresionante. Hoy, una palabra amable o una pequeña ayuda pueden ser luz.",
      "Este versículo viene del Sermón del Monte, donde Jesús enseñó a sus discípulos y a la multitud. Los discípulos no eran personas poderosas, pero Jesús los llamó sal y luz del mundo. Les enseñó cómo vive el pueblo del reino de Dios en lugares cotidianos. El trasfondo no es presumir, sino revelar a Dios mediante la vida diaria.",
      "El punto central es que las buenas obras no son para mostrarnos a nosotros mismos, sino para glorificar a Dios. Aférrate hoy a esto: soy llamado a ser una pequeña luz. Practícalo mostrando el amor de Dios a una persona cercana de manera concreta y amable.",
      "Dios, que mi fe sea más que palabras. Que mis palabras y acciones sean una pequeña luz para alguien hoy. Dame un corazón que busque tu gloria y no la mía. Ayúdame a practicar primero la bondad con quienes están cerca. Amén.",
      "Himno recomendado: \"Brilla donde estés\". Este himno habla de llevar la luz de Dios al mundo. Se conecta directamente con Mateo 5:16 y el llamado a dejar brillar la luz.",
      "¿Para quién puedo ser una pequeña luz hoy?\n¿Mis palabras y acciones dirigen a otros hacia Dios?\n¿Qué buena acción debo dejar de esconder y practicar?",
      "Envía hoy una palabra de ánimo a una persona.\nOfrece una pequeña ayuda aunque nadie la note."
    ]
  },
  love: {
    ko: [
      "이 말씀은 하나님 사랑의 중심을 가장 분명하게 보여 줍니다. 하나님은 우리가 완벽해진 뒤에 사랑하신 것이 아니라, 먼저 사랑으로 다가오셨습니다. 예수님을 보내셨다는 것은 하나님이 우리를 포기하지 않으셨다는 뜻입니다. 오늘 내가 사랑받을 자격이 없다고 느껴져도, 이 말씀은 하나님의 사랑이 먼저였다고 붙들게 합니다.",
      "요한복음은 예수님이 누구신지 깊이 설명하는 복음서입니다. 요한복음 3장은 예수님이 밤에 찾아온 니고데모에게 거듭남과 하나님의 사랑을 설명하시는 장면과 연결됩니다. 니고데모는 종교 지도자였지만 여전히 참 생명의 의미를 배우고 있어야 했습니다. 그 배경 속에서 예수님은 하나님의 구원이 세상을 향한 사랑에서 시작된다고 말씀하십니다.",
      "핵심은 구원이 인간의 성취가 아니라 하나님의 사랑에서 시작된다는 것입니다. 오늘 붙잡을 메시지는 '나는 하나님께 사랑받는 사람이다'입니다. 실천 방향은 그 사랑을 믿고, 나도 한 사람을 판단보다 사랑으로 대하는 것입니다.",
      "하나님, 제가 자주 제 부족함만 바라봅니다. 그러나 주님은 먼저 저를 사랑하셨고 예수님을 보내 주셨습니다. 오늘 그 사랑을 의심하지 않고 믿게 해 주세요. 받은 사랑으로 한 사람을 따뜻하게 대하게 해 주세요. 아멘.",
      "찬송가 304장 \"그 크신 하나님의 사랑\"을 추천합니다. 이 찬송은 말로 다 표현할 수 없는 하나님의 사랑을 노래합니다. 요한복음 3장 16절의 복음과 가장 자연스럽게 이어집니다.",
      "나는 하나님의 사랑을 조건 없이 받아들이고 있나요?\n내가 판단보다 사랑으로 대해야 할 사람은 누구인가요?\n오늘 하나님의 사랑을 기억하게 하는 순간은 언제였나요?",
      "오늘 스스로를 정죄하는 말을 멈추고 하나님의 사랑을 한 번 고백해 보세요.\n가까운 사람 한 명에게 조건 없는 친절을 표현해 보세요."
    ],
    en: [
      "This passage shows the heart of God's love with great clarity. God did not wait until we became perfect; He came toward us first in love. Sending Jesus means God has not given up on the world or on us. Even when you feel unworthy of love, this verse invites you to hold onto the love that came first.",
      "John's Gospel deeply explains who Jesus is. John 3 is connected to Jesus' conversation with Nicodemus, a religious leader who came to Him at night. Nicodemus knew religion, but he still needed to learn the meaning of new life. In that setting, Jesus says God's salvation begins with love for the world.",
      "The central message is that salvation begins not with human achievement, but with God's love. Hold this today: I am loved by God. Practice it by trusting that love and treating one person with love instead of judgment.",
      "God, I often look only at my weakness. Yet You loved me first and gave Jesus for me. Help me trust that love without fear today. Let me treat one person warmly with the love I have received. Amen.",
      "Recommended hymn: \"The Love of God.\" This hymn sings of God's love that is beyond full description. It naturally connects with the gospel message of John 3:16.",
      "Am I receiving God's love without adding conditions?\nWho do I need to treat with love rather than judgment?\nWhen did I notice God's love today?",
      "Stop one self-condemning thought and confess God's love once today.\nShow unconditional kindness to one person close to you."
    ],
    ja: [
      "この箇所は、神の愛の中心を最もはっきり示しています。神は私たちが完全になってから愛されたのではなく、先に愛をもって近づいてくださいました。イエスを遣わされたことは、神が私たちをあきらめておられないという意味です。自分には愛される資格がないと感じる日にも、この言葉は神の先立つ愛を握らせてくれます。",
      "ヨハネの福音書は、イエスがどのような方であるかを深く語ります。ヨハネ3章は、夜にイエスを訪ねた宗教指導者ニコデモとの会話とつながっています。ニコデモは宗教を知っていましたが、なお新しい命の意味を学ぶ必要がありました。その背景で、イエスは神の救いが世への愛から始まると語られました。",
      "中心のメッセージは、救いは人間の達成ではなく、神の愛から始まるということです。今日握る言葉は「私は神に愛されている」です。その愛を信じ、判断よりも愛をもって一人に接してみましょう。",
      "神さま、私は自分の足りなさばかり見てしまいます。それでもあなたは先に私を愛し、イエスを与えてくださいました。今日、その愛を恐れず信じさせてください。受けた愛で一人に温かく接することができますように。アーメン。",
      "おすすめ賛美歌: 「神の愛は限りなく」。この賛美は言葉に尽くせない神の愛を歌います。ヨハネ3章16節の福音と自然につながります。",
      "私は神の愛を条件なしに受け取っていますか？\n判断より愛をもって接するべき人は誰ですか？\n今日、神の愛を思い出した瞬間はいつですか？",
      "自分を責める言葉を一つ止め、神の愛を告白してみましょう。\n身近な一人に条件のない親切を表してみましょう。"
    ],
    zh: [
      "这节经文非常清楚地显明神爱的中心。神不是等我们变得完美以后才爱我们，而是先主动以爱临到我们。祂差遣耶稣，表示祂没有放弃世界，也没有放弃我们。即使你觉得自己不配被爱，这节经文也邀请你抓住那先来的爱。",
      "约翰福音深入说明耶稣是谁。约翰福音第三章与尼哥底母夜里来见耶稣的对话有关。尼哥底母是宗教领袖，却仍需要明白新生命的意义。在这样的背景中，耶稣说神的拯救从祂爱世人开始。",
      "核心信息是：救恩不是从人的成就开始，而是从神的爱开始。今天要抓住的是：我是被神所爱的人。实际方向是相信这份爱，并用爱而不是论断去对待一个人。",
      "神啊，我常常只看见自己的不足。但你先爱了我，并为我赐下耶稣。求你帮助我今天不再害怕，而是相信这份爱。让我用所领受的爱温柔对待一个人。阿们。",
      "诗歌推荐：《神的爱何等伟大》。这首诗歌唱出神无法完全言说的爱。它与约翰福音3章16节的福音信息自然相连。",
      "我是否无条件地接受神的爱？\n我应该用爱而不是论断对待谁？\n今天什么时候让我想起神的爱？",
      "今天停止一个自我定罪的想法，并宣告神爱我。\n向身边一个人表达无条件的善意。"
    ],
    es: [
      "Este pasaje muestra con mucha claridad el corazón del amor de Dios. Dios no esperó a que fuéramos perfectos; se acercó primero con amor. Enviar a Jesús significa que Dios no se ha rendido con el mundo ni con nosotros. Aun cuando sientas que no mereces ser amado, este versículo te invita a sostenerte en el amor que llegó primero.",
      "El Evangelio de Juan explica profundamente quién es Jesús. Juan 3 se relaciona con la conversación de Jesús con Nicodemo, un líder religioso que vino de noche. Nicodemo conocía la religión, pero aún necesitaba aprender el significado de la vida nueva. En ese contexto, Jesús dice que la salvación de Dios comienza con amor por el mundo.",
      "El mensaje central es que la salvación no empieza con el logro humano, sino con el amor de Dios. Aférrate hoy a esto: soy amado por Dios. Practícalo confiando en ese amor y tratando a una persona con amor en lugar de juicio.",
      "Dios, muchas veces miro solo mis debilidades. Pero Tú me amaste primero y diste a Jesús por mí. Ayúdame hoy a confiar en ese amor sin miedo. Permíteme tratar con calidez a una persona con el amor que he recibido. Amén.",
      "Himno recomendado: \"El Amor de Dios\". Este himno canta el amor de Dios que supera toda descripción. Se conecta naturalmente con el mensaje del evangelio en Juan 3:16.",
      "¿Estoy recibiendo el amor de Dios sin poner condiciones?\n¿A quién necesito tratar con amor en lugar de juicio?\n¿Cuándo noté hoy el amor de Dios?",
      "Detén un pensamiento de condena propia y confiesa una vez el amor de Dios.\nMuestra bondad sin condiciones a una persona cercana."
    ]
  },
  shepherd: {}, word: {}, way: {}, peace: {}
};
reflection.shepherd = {
  ko: [
    "하나님은 목자처럼 나를 돌보시고 인도하시는 분입니다. 목자는 양이 길을 잃지 않도록 이끌고 필요한 것을 공급합니다. 이 말씀은 내가 모든 것을 혼자 책임져야 한다는 부담에서 벗어나 하나님을 신뢰하도록 초대합니다. 오늘 부족함보다 하나님이 함께하신다는 사실을 먼저 바라보세요.",
    "시편 23편은 다윗의 고백으로 알려져 있으며, 목자였던 다윗의 경험이 신앙 언어로 담겨 있습니다. 고대 이스라엘에서 목자는 양을 먹이고 지키며 안전한 길로 이끄는 사람이었습니다. 다윗은 자신의 삶을 돌아보며 하나님이 바로 그런 목자라고 고백합니다. 이 배경을 알면 '부족함이 없다'는 말이 단순한 풍요가 아니라 하나님의 돌보심에 대한 신뢰임을 알 수 있습니다.",
    "핵심은 하나님이 나를 버려두지 않고 인도하신다는 것입니다. 오늘 붙잡을 메시지는 '나는 하나님의 돌보심 안에 있다'입니다. 실천 방향은 부족함만 바라보기보다 오늘 이미 받은 은혜 한 가지를 기억하는 것입니다.",
    "하나님, 제 삶의 목자가 되어 주셔서 감사합니다. 제가 부족함만 바라보며 불안해할 때 주님의 돌보심을 기억하게 해 주세요. 오늘 제 걸음을 선한 길로 인도해 주세요. 필요한 것을 주시는 주님을 신뢰하게 해 주세요. 아멘.",
    "찬송가 570장 \"주는 나를 기르시는 목자\"를 추천합니다. 이 찬송은 하나님이 목자처럼 인도하고 돌보신다는 고백을 담고 있습니다. 시편 23편 1절과 가장 직접적으로 연결됩니다.",
    "나는 지금 어떤 부족함에 마음이 묶여 있나요?\n하나님이 이미 돌보신 은혜는 무엇인가요?\n오늘 주님의 인도를 구해야 할 결정은 무엇인가요?",
    "오늘 감사한 것 세 가지를 적어 보세요.\n불안한 일을 하나 정해 하나님께 맡기는 기도를 드려 보세요."
  ],
  en: [
    "God cares for and guides me like a shepherd. A shepherd leads the sheep, protects them, and provides what they need. This verse invites me to stop carrying everything alone and to trust God's care. Today, look first at God's presence rather than only at what feels lacking.",
    "Psalm 23 is traditionally connected with David, who knew the life of a shepherd. In ancient Israel, a shepherd fed, guarded, and led the flock to safe places. David uses that familiar image to confess who God is to him. 'I lack nothing' means trust in God's care, not a promise that life will feel easy.",
    "The central message is that God does not abandon me but leads me. Hold this today: I am under God's care. Practice it by remembering one grace you have already received instead of focusing only on what is missing.",
    "God, thank You for being my shepherd. When I become anxious about what I lack, help me remember Your care. Guide my steps today in a good path. Teach me to trust You for what I need. Amen.",
    "Recommended hymn: \"The Lord's My Shepherd.\" This hymn closely follows the shepherd image of Psalm 23 and helps us confess God's care and guidance.",
    "What lack is holding my attention right now?\nWhere have I already seen God's care?\nWhat decision needs God's guidance today?",
    "Write down three things you are grateful for today.\nName one anxiety and entrust it to God in prayer."
  ],
  ja: [
    "神は羊飼いのように私を守り、導かれる方です。羊飼いは羊が道に迷わないように導き、必要なものを備えます。この言葉は、すべてを一人で背負わず神を信頼するよう招いています。今日、不足だけでなく神が共におられることを先に見つめましょう。",
    "詩篇23篇は、羊飼いであったダビデの経験が信仰の言葉となった詩として知られています。古代イスラエルで羊飼いは羊を養い、守り、安全な道へ導く人でした。ダビデは神をそのような羊飼いとして告白します。『乏しいことがない』とは、楽な生活ではなく神の守りへの信頼です。",
    "中心のメッセージは、神が私を置き去りにせず導かれるということです。今日握る言葉は「私は神の守りの中にいる」です。不足だけを見るのではなく、すでに受けた恵みを一つ思い出しましょう。",
    "神さま、私の羊飼いとなってくださり感謝します。不足ばかりを見て不安になる時、あなたの守りを思い出させてください。今日の歩みを良い道へ導いてください。必要を備えてくださるあなたを信頼できますように。アーメン。",
    "おすすめ賛美歌: 「主はわが牧者」。この賛美は、神が羊飼いとして導き守られることを歌います。詩篇23篇1節とよくつながります。",
    "今、どんな不足に心がとらわれていますか？\n神がすでに守ってくださった恵みは何ですか？\n今日、神の導きを求める決断は何ですか？",
    "今日感謝できることを三つ書いてみましょう。\n不安なことを一つ神に委ねて祈りましょう。"
  ],
  zh: [
    "神像牧者一样看顾并引导我。牧者带领羊群，保护它们，也供应它们所需要的。这节经文邀请我不要独自承担一切，而是信靠神的照顾。今天先看见神同在，而不是只看见自己的缺乏。",
    "诗篇23篇传统上与大卫有关，他曾经是牧羊人。在古代以色列，牧者负责喂养、保护并带领羊群到安全之处。大卫用这个熟悉的图像来告白神是谁。『不至缺乏』不是说人生没有困难，而是表达对神照顾的信靠。",
    "核心信息是：神不会丢下我，而是亲自引导我。今天要抓住的是：我在神的看顾中。实际方向是不要只看缺少什么，也记得已经领受的一份恩典。",
    "神啊，感谢你成为我的牧者。当我只看见缺乏而不安时，求你让我记得你的看顾。今天引导我的脚步走在良善的路上。帮助我信靠你会供应我所需要的。阿们。",
    "诗歌推荐：《主是我的牧者》。这首诗歌直接回应诗篇23篇的牧者图像，帮助我们宣告神的看顾和引导。",
    "现在有什么缺乏抓住了我的心？\n我已经在哪些事上经历神的看顾？\n今天有什么决定需要神引导？",
    "今天写下三件可以感恩的事。\n把一个让你不安的事交托给神祷告。"
  ],
  es: [
    "Dios me cuida y me guía como un pastor. Un pastor conduce a las ovejas, las protege y provee lo que necesitan. Este versículo me invita a dejar de cargar todo solo y a confiar en el cuidado de Dios. Hoy mira primero la presencia de Dios y no solo lo que parece faltar.",
    "El Salmo 23 se asocia tradicionalmente con David, quien conocía la vida de pastor. En el antiguo Israel, el pastor alimentaba, cuidaba y guiaba al rebaño a lugares seguros. David usa esa imagen para confesar quién es Dios para él. 'Nada me falta' expresa confianza en el cuidado de Dios, no una vida sin dificultades.",
    "El mensaje central es que Dios no me abandona, sino que me guía. Aférrate hoy a esto: estoy bajo el cuidado de Dios. Practícalo recordando una gracia que ya has recibido en lugar de mirar solo lo que falta.",
    "Dios, gracias por ser mi pastor. Cuando me inquiete por lo que me falta, ayúdame a recordar tu cuidado. Guía mis pasos hoy por un buen camino. Enséñame a confiar en que Tú provees lo necesario. Amén.",
    "Himno recomendado: \"El Señor es mi pastor\". Este himno sigue de cerca la imagen del pastor en el Salmo 23 y ayuda a confesar el cuidado de Dios.",
    "¿Qué falta ocupa mi atención ahora?\n¿Dónde he visto ya el cuidado de Dios?\n¿Qué decisión necesita hoy la guía de Dios?",
    "Escribe tres cosas por las que puedes dar gracias hoy.\nEntrega a Dios en oración una preocupación concreta."
  ]
};

reflection.word = {
  ko: [
    "하나님의 말씀은 길을 한꺼번에 다 보여 주는 큰 조명이 아니라, 오늘 걸어갈 한 걸음을 비추는 등불과 같습니다. 말씀을 읽는다는 것은 단순히 지식을 얻는 것이 아니라 삶의 방향을 받는 일입니다. 선택 앞에서 흔들릴 때 말씀은 마음을 정돈하고 바른 길을 보게 합니다. 오늘 한 구절을 붙잡고 그 말씀대로 한 가지를 실천해 보세요.",
    "시편 119편은 하나님의 말씀을 사랑하고 묵상하는 긴 시입니다. 이 시는 하나님의 율법과 계명과 말씀을 삶의 길로 받아들이는 신앙을 보여 줍니다. 고대 길은 밤에 어둡고 위험했기 때문에 등불은 실제적인 보호와 방향을 뜻했습니다. 그래서 이 말씀은 성경이 삶의 길을 비추는 실제적인 안내임을 말합니다.",
    "핵심은 하나님의 말씀이 오늘의 선택과 걸음을 인도한다는 것입니다. 오늘 붙잡을 메시지는 '말씀은 내 길을 비추는 빛이다'입니다. 실천 방향은 읽은 말씀을 마음에만 두지 않고 한 가지 행동으로 옮기는 것입니다.",
    "하나님, 제 길이 어둡고 막막할 때 주님의 말씀으로 비춰 주세요. 제 생각보다 말씀을 더 신뢰하게 해 주세요. 오늘 제가 해야 할 한 걸음을 분별하게 하시고, 그 말씀에 순종할 힘을 주세요. 아멘.",
    "찬송가 200장 \"달고 오묘한 그 말씀\"을 추천합니다. 이 찬송은 하나님의 말씀이 마음과 삶에 주는 은혜를 노래합니다. 시편 119편 105절의 말씀의 등불 이미지와 잘 어울립니다.",
    "오늘 내게 방향이 필요한 문제는 무엇인가요?\n최근 읽은 말씀 중 붙잡아야 할 한 구절은 무엇인가요?\n나는 말씀을 듣기만 하고 실천하지 않는 부분이 있나요?",
    "오늘 한 구절을 적어 눈에 보이는 곳에 두세요.\n그 말씀에 맞는 작은 행동 하나를 실천해 보세요."
  ],
  en: [
    "God's word is like a lamp that lights the next step, not a floodlight that reveals the whole road at once. Reading Scripture is not only gaining knowledge; it is receiving direction for life. When choices feel unclear, God's word steadies the heart and shows the right path. Hold one verse today and practice one action from it.",
    "Psalm 119 is a long poem that loves and meditates on God's word. It shows faith that receives God's law, commands, and promises as the path of life. In the ancient world, roads at night were dark and dangerous, so a lamp meant real guidance and protection. This verse presents Scripture as practical light for daily steps.",
    "The central message is that God's word guides today's choices and steps. Hold this today: God's word is light for my path. Practice it by turning one verse into one concrete action.",
    "God, when my path feels dark or unclear, shine through Your word. Help me trust Your word more than my own assumptions. Show me the next step I should take today, and give me strength to obey. Amen.",
    "Recommended hymn: \"Wonderful Words of Life.\" This hymn celebrates the grace and life God gives through His word. It fits Psalm 119:105 and the image of Scripture as light.",
    "Where do I need direction today?\nWhat verse should I hold onto right now?\nIs there a place where I hear the word but do not practice it?",
    "Write one verse where you can see it today.\nChoose one small action that matches that verse."
  ],
  ja: [
    "神の言葉は道全体を一度に照らす大きな光ではなく、今日歩く一歩を照らす灯のようです。聖書を読むことは知識を得るだけでなく、生活の方向を受けることです。選択に迷う時、御言葉は心を整え、正しい道を示します。今日一つの御言葉を握り、それに従う小さな行動をしてみましょう。",
    "詩篇119篇は、神の言葉を愛し黙想する長い詩です。神の律法、戒め、約束を人生の道として受け取る信仰が表れています。古代の道は夜になると暗く危険だったため、灯は実際の導きと守りを意味しました。この言葉は、聖書が日々の歩みを照らす実際的な光であることを語ります。",
    "中心のメッセージは、神の言葉が今日の選択と歩みを導くということです。今日握る言葉は「御言葉は私の道を照らす光」です。読んだ言葉を心にとどめるだけでなく、一つの行動に移してみましょう。",
    "神さま、道が暗く見える時、あなたの言葉で照らしてください。自分の考えより御言葉を信頼できますように。今日歩むべき一歩を示し、それに従う力をください。アーメン。",
    "おすすめ賛美歌: 「いのちの御言葉」。この賛美は神の言葉が心と生活にもたらす恵みを歌います。詩篇119篇105節の灯のイメージとよく合います。",
    "今日、方向が必要な問題は何ですか？\n今握るべき御言葉は何ですか？\n聞くだけで実践していない部分はありますか？",
    "今日一つの御言葉を書いて見える所に置きましょう。\nその言葉に合う小さな行動を一つ実践しましょう。"
  ],
  zh: [
    "神的话像灯一样照亮下一步，而不是一次照亮整条路的大光。读圣经不只是得到知识，也是领受生活的方向。当选择变得模糊时，神的话能稳定我们的心，并让我们看见正路。今天抓住一节经文，并把它化成一个具体行动。",
    "诗篇119篇是一首深爱并默想神话语的长诗。它显示人把神的律法、命令和应许当作生命道路来接受。在古代，夜路黑暗又危险，灯意味着真实的保护和方向。因此这节经文说明，圣经是照亮日常脚步的实际引导。",
    "核心信息是：神的话引导今天的选择和脚步。今天要抓住的是：神的话是我路上的光。实际方向是把读到的一节经文化成一个行动。",
    "神啊，当我的道路黑暗不清时，求你用你的话照亮我。帮助我比自己的想法更信靠你的话。让我分辨今天该走的一步，并赐我顺服的力量。阿们。",
    "诗歌推荐：《生命之道》。这首诗歌歌唱神的话带来的恩典和生命。它与诗篇119篇105节中话语如灯的图像相合。",
    "今天我在哪件事上需要方向？\n现在我应该抓住哪一节经文？\n我是否有听见却没有实践的地方？",
    "今天写下一节经文，放在看得见的地方。\n做一个符合这节经文的小行动。"
  ],
  es: [
    "La palabra de Dios es como una lámpara que ilumina el próximo paso, no un reflector que muestra todo el camino de una vez. Leer la Biblia no es solo recibir conocimiento, sino dirección para la vida. Cuando las decisiones no son claras, la palabra de Dios afirma el corazón y muestra el camino correcto. Toma hoy un versículo y conviértelo en una acción.",
    "El Salmo 119 es un largo poema que ama y medita en la palabra de Dios. Muestra una fe que recibe la ley, los mandamientos y las promesas de Dios como camino de vida. En el mundo antiguo, los caminos de noche eran oscuros y peligrosos, así que una lámpara significaba guía y protección reales. Este versículo presenta la Escritura como luz práctica para los pasos diarios.",
    "El mensaje central es que la palabra de Dios guía las decisiones y pasos de hoy. Aférrate a esto: la palabra de Dios es luz para mi camino. Practícalo convirtiendo un versículo en una acción concreta.",
    "Dios, cuando mi camino se vea oscuro o confuso, ilumíname con tu palabra. Ayúdame a confiar en tu palabra más que en mis propias suposiciones. Muéstrame el próximo paso de hoy y dame fuerza para obedecer. Amén.",
    "Himno recomendado: \"Dulces palabras de vida\". Este himno celebra la gracia y la vida que Dios da por medio de su palabra. Se conecta bien con el Salmo 119:105.",
    "¿Dónde necesito dirección hoy?\n¿Qué versículo debo guardar en este momento?\n¿Hay algo que escucho de la palabra pero no practico?",
    "Escribe un versículo y ponlo donde puedas verlo hoy.\nElige una pequeña acción que corresponda a ese versículo."
  ]
};

reflection.way = {
  ko: [
    "예수님은 하나님께 나아가는 길이시며, 진리를 보여 주시고, 참 생명을 주시는 분입니다. 길을 잃은 사람에게 길이 필요하듯, 하나님을 알고 싶은 사람에게는 예수님이 필요합니다. 이 말씀은 예수님이 단순한 스승이 아니라 우리를 하나님께 이끄시는 구원자임을 보여 줍니다. 오늘 내 삶의 방향을 예수님께 다시 묻는 마음으로 시작해 보세요.",
    "요한복음 14장은 예수님이 십자가를 앞두고 제자들을 위로하시는 자리에서 나온 말씀입니다. 제자들은 예수님이 떠나신다는 말에 불안해했습니다. 그때 예수님은 자신이 아버지께로 가는 길이며, 제자들이 의지할 진리와 생명이라고 말씀하셨습니다. 이 배경은 이 말씀이 논쟁보다 위로와 믿음의 초대임을 보여 줍니다.",
    "핵심은 하나님께 나아가는 길이 예수님 안에 있다는 것입니다. 오늘 붙잡을 메시지는 '예수님이 내 길이시다'입니다. 실천 방향은 중요한 선택 앞에서 내 생각만 따르지 않고 예수님의 말씀과 성품을 기준으로 삼는 것입니다.",
    "예수님, 주님이 길이요 진리요 생명이심을 믿습니다. 제가 방향을 잃을 때 주님께 다시 돌아오게 해 주세요. 제 선택이 주님의 진리 안에서 이루어지게 하시고, 참 생명으로 이끄시는 주님을 신뢰하게 해 주세요. 아멘.",
    "찬송가 94장 \"주 예수보다 더 귀한 것은 없네\"를 추천합니다. 이 찬송은 예수님이 무엇보다 귀한 분임을 고백합니다. 요한복음 14장 6절의 예수님 중심 메시지와 잘 맞습니다.",
    "지금 내 삶에서 길을 잃었다고 느끼는 부분은 무엇인가요?\n나는 중요한 선택 앞에서 예수님의 말씀을 기준으로 삼고 있나요?\n예수님이 내게 보여 주시는 진리는 무엇인가요?",
    "오늘 선택 하나를 하기 전에 예수님의 말씀을 떠올려 보세요.\n예수님이 기뻐하실 방향인지 조용히 점검해 보세요."
  ],
  en: [
    "Jesus is the way to the Father, the one who shows truth, and the one who gives true life. A lost person needs a path; a person who wants to know God needs Jesus. This verse shows that Jesus is not merely a teacher but the Savior who brings us to God. Begin today by asking Jesus again for the direction of your life.",
    "John 14 takes place as Jesus comforts His disciples before the cross. The disciples were troubled because Jesus spoke of leaving them. In that moment, Jesus said He Himself is the way to the Father, the truth they can trust, and the life they need. The background shows that this verse is an invitation to trust, not only a statement for debate.",
    "The central message is that the way to God is found in Jesus. Hold this today: Jesus is my way. Practice it by making decisions according to Jesus' words and character, not only according to your own thoughts.",
    "Jesus, I believe You are the way, the truth, and the life. When I lose direction, bring me back to You. Let my choices be shaped by Your truth. Help me trust You as the one who leads me into true life. Amen.",
    "Recommended hymn: \"I'd Rather Have Jesus.\" This hymn confesses that Jesus is more precious than anything else. It fits the Christ-centered message of John 14:6.",
    "Where do I feel lost right now?\nDo I let Jesus' words guide my important choices?\nWhat truth is Jesus showing me today?",
    "Before one decision today, remember a word of Jesus.\nQuietly ask whether your direction honors Him."
  ],
  ja: [
    "イエスは父なる神へ向かう道であり、真理を示し、まことの命を与える方です。道に迷った人に道が必要なように、神を知りたい人にはイエスが必要です。この言葉は、イエスが単なる教師ではなく、私たちを神へ導く救い主であることを示します。今日、自分の歩む方向をもう一度イエスに尋ねる心で始めましょう。",
    "ヨハネ14章は、十字架を前にしてイエスが弟子たちを慰められた場面です。弟子たちはイエスが去ると言われて不安になりました。その時イエスは、ご自身が父へ至る道であり、信頼できる真理であり、必要な命であると語られました。この背景は、この言葉が論争だけでなく慰めと信頼への招きであることを示します。",
    "中心のメッセージは、神へ向かう道がイエスの内にあるということです。今日握る言葉は「イエスが私の道である」です。大切な選択の前で、自分の考えだけでなくイエスの言葉と姿を基準にしましょう。",
    "イエスさま、あなたが道であり真理であり命であることを信じます。私が方向を失う時、あなたへ立ち返らせてください。私の選択があなたの真理の中でなされますように。まことの命へ導くあなたを信頼できますように。アーメン。",
    "おすすめ賛美歌: 「主イエスこそ宝」。この賛美は、イエスが何よりも尊い方であることを告白します。ヨハネ14章6節のイエス中心のメッセージに合います。",
    "今、私が道に迷っていると感じる部分は何ですか？\n大切な選択でイエスの言葉を基準にしていますか？\nイエスが今日示してくださる真理は何ですか？",
    "今日一つの選択の前に、イエスの言葉を思い出しましょう。\nその方向が主に喜ばれるか静かに確認しましょう。"
  ],
  zh: [
    "耶稣是通向父神的道路，显明真理，也赐下真正的生命。迷路的人需要道路，想认识神的人需要耶稣。这节经文说明，耶稣不只是老师，而是把我们带到神面前的救主。今天用再次向耶稣询问人生方向的心开始吧。",
    "约翰福音14章是在耶稣走向十字架前安慰门徒的场景。门徒听见耶稣要离开，就感到忧愁不安。那时耶稣说，祂自己就是到父那里去的道路，是可信靠的真理，也是他们所需要的生命。这个背景显示，这节经文不只是辩论性的宣告，也是安慰和信靠的邀请。",
    "核心信息是：通向神的道路在耶稣里面。今天要抓住的是：耶稣是我的道路。实际方向是在重要选择前，不只跟随自己的想法，也以耶稣的话语和性情为标准。",
    "耶稣，我相信你是道路、真理、生命。当我失去方向时，求你带我回到你面前。愿我的选择在你的真理中被塑造。帮助我信靠你带我进入真正的生命。阿们。",
    "诗歌推荐：《我宁愿有耶稣》。这首诗歌宣告耶稣比一切更宝贵。它与约翰福音14章6节以耶稣为中心的信息相合。",
    "现在我在哪方面觉得迷失方向？\n我是否让耶稣的话引导重要选择？\n今天耶稣向我显明的真理是什么？",
    "今天做一个选择前，先想起耶稣的一句话。\n安静问自己：这个方向是否尊荣主？"
  ],
  es: [
    "Jesús es el camino al Padre, quien muestra la verdad y quien da la vida verdadera. Una persona perdida necesita un camino; una persona que desea conocer a Dios necesita a Jesús. Este versículo muestra que Jesús no es solo un maestro, sino el Salvador que nos lleva a Dios. Comienza hoy preguntando de nuevo a Jesús por la dirección de tu vida.",
    "Juan 14 ocurre cuando Jesús consuela a sus discípulos antes de la cruz. Ellos estaban turbados porque Jesús habló de irse. En ese momento, Jesús dijo que Él mismo es el camino al Padre, la verdad en la que pueden confiar y la vida que necesitan. El contexto muestra que este versículo es una invitación a confiar, no solo una frase para debatir.",
    "El mensaje central es que el camino hacia Dios se encuentra en Jesús. Aférrate hoy a esto: Jesús es mi camino. Practícalo tomando decisiones según las palabras y el carácter de Jesús, no solo según tus propias ideas.",
    "Jesús, creo que Tú eres el camino, la verdad y la vida. Cuando pierda dirección, llévame de vuelta a Ti. Que mis decisiones sean formadas por tu verdad. Ayúdame a confiar en Ti, que me conduces a la vida verdadera. Amén.",
    "Himno recomendado: \"Prefiero a Cristo\". Este himno confiesa que Jesús es más precioso que cualquier otra cosa. Se conecta bien con el mensaje centrado en Cristo de Juan 14:6.",
    "¿En qué área me siento perdido ahora?\n¿Permito que las palabras de Jesús guíen mis decisiones importantes?\n¿Qué verdad me está mostrando Jesús hoy?",
    "Antes de una decisión hoy, recuerda una palabra de Jesús.\nPregunta en silencio si tu dirección honra al Señor."
  ]
};

reflection.peace = {
  ko: [
    "이 말씀은 염려가 생기지 않는 척하라는 뜻이 아닙니다. 염려가 생길 때 그것을 혼자 붙들고 있지 말고 하나님께 기도로 가져가라는 초대입니다. 바울은 감옥과 어려움 속에서도 성도들에게 기도와 감사를 가르쳤습니다. 오늘 걱정 하나를 정직하게 하나님께 말하고, 함께 감사할 제목 하나를 찾아보세요.",
    "빌립보서는 바울이 감옥에 있는 상황에서 빌립보 교회에 보낸 편지입니다. 바울은 편한 자리에서 염려하지 말라고 말한 것이 아니라, 어려움 속에서도 하나님께 아뢰는 길을 가르쳤습니다. 빌립보 교회도 여러 압박과 갈등을 겪고 있었지만, 바울은 기도와 감사가 마음을 지키는 길임을 알려 줍니다. 이 배경 때문에 이 말씀은 현실을 외면하는 말이 아니라 믿음으로 걱정을 다루는 방법입니다.",
    "핵심은 염려를 숨기지 말고 하나님께 가져가라는 것입니다. 오늘 붙잡을 메시지는 '걱정은 기도로 옮길 수 있다'입니다. 실천 방향은 불안을 반복해서 생각하기보다 그 내용을 구체적으로 하나님께 아뢰는 것입니다.",
    "하나님, 제 마음에 염려가 많습니다. 그 걱정을 혼자 붙들지 않고 주님께 가져갑니다. 제 상황을 아시는 주님께 필요한 것을 아뢰게 해 주세요. 감사할 제목도 함께 보게 하시고, 제 마음을 주님의 평안으로 지켜 주세요. 아멘.",
    "찬송가 364장 \"내 기도하는 그 시간\"을 추천합니다. 이 찬송은 기도로 하나님께 나아가는 시간을 소중히 노래합니다. 빌립보서 4장 6절의 기도와 간구의 초대와 잘 맞습니다.",
    "지금 내 마음을 가장 많이 차지하는 염려는 무엇인가요?\n그 걱정을 구체적인 기도 제목으로 바꾸면 어떻게 표현할 수 있나요?\n오늘 함께 감사할 수 있는 제목은 무엇인가요?",
    "걱정 하나를 문장으로 적고 바로 기도해 보세요.\n감사 제목 하나를 함께 적어 마음의 방향을 바꿔 보세요."
  ],
  en: [
    "This verse does not tell us to pretend anxiety does not exist. It invites us to bring our worries to God instead of holding them alone. Paul taught prayer and thanksgiving even while facing hardship and imprisonment. Today, name one worry honestly before God and also look for one reason to give thanks.",
    "Philippians was written by Paul while he was in prison. He did not tell believers not to worry from a comfortable place; he taught them how to bring anxiety to God in hardship. The Philippian church also faced pressures and conflicts, and Paul pointed them toward prayer and thanksgiving. This background shows that the verse is not denial of reality but a faithful way to handle worry.",
    "The central message is to bring anxiety to God rather than hiding it. Hold this today: worry can be moved into prayer. Practice it by telling God specifically what troubles you instead of repeating anxious thoughts alone.",
    "God, my heart carries many worries. I bring them to You instead of holding them alone. Help me present my needs to You, knowing that You see my situation. Show me something to thank You for, and guard my heart with Your peace. Amen.",
    "Recommended hymn: \"Sweet Hour of Prayer.\" This hymn treasures the time of coming to God in prayer. It fits Philippians 4:6 and its invitation to prayer and petition.",
    "What worry is taking up the most space in my heart?\nHow can I turn that worry into a specific prayer?\nWhat can I also give thanks for today?",
    "Write one worry as a sentence and pray it to God.\nWrite one thanksgiving beside it to redirect your heart."
  ],
  ja: [
    "この言葉は、不安がないふりをしなさいという意味ではありません。不安が生まれた時、それを一人で抱え続けず、祈りとして神に持って行くよう招いています。パウロは牢の中や困難の中でも、祈りと感謝を教えました。今日、一つの心配を正直に神に話し、同時に感謝できることを一つ探してみましょう。",
    "ピリピ人への手紙は、パウロが牢にいる状況でピリピ教会へ書いた手紙です。彼は楽な場所から心配するなと言ったのではなく、困難の中で不安を神に持って行く道を教えました。ピリピ教会も圧迫や葛藤を経験していましたが、パウロは祈りと感謝が心を守る道であると示します。この背景から、この言葉は現実逃避ではなく信仰をもって不安を扱う方法です。",
    "中心のメッセージは、不安を隠さず神に持って行くことです。今日握る言葉は「心配は祈りへ移すことができる」です。不安を繰り返し考える代わりに、その内容を具体的に神に申し上げましょう。",
    "神さま、私の心には多くの心配があります。それを一人で抱えず、あなたに持って行きます。私の状況をご存じのあなたに必要を申し上げることができますように。感謝できることも見せてくださり、あなたの平安で心を守ってください。アーメン。",
    "おすすめ賛美歌: 「祈りの時」。この賛美は、祈りによって神に近づく時間を大切に歌います。ピリピ4章6節の祈りと願いの招きに合います。",
    "今、心を一番占めている不安は何ですか？\nその心配を具体的な祈りにすると、どう言えますか？\n今日、共に感謝できることは何ですか？",
    "心配を一つ文章にして、そのまま祈ってみましょう。\n感謝できることを一つ書き、心の向きを変えてみましょう。"
  ],
  zh: [
    "这节经文不是叫我们假装没有忧虑。它邀请我们在忧虑出现时，不要独自抓住它，而是借着祷告带到神面前。保罗即使在监牢和困难中，也教导信徒祷告和感谢。今天诚实地把一个担忧告诉神，同时找出一个可以感谢的事。",
    "腓立比书是保罗在监牢中写给腓立比教会的信。他不是在舒适的环境里叫人不要忧虑，而是在困难中教导人把忧虑带到神面前。腓立比教会也面对压力和冲突，保罗指出祷告和感谢是守护内心的路。这个背景说明，这节经文不是逃避现实，而是用信心处理忧虑的方法。",
    "核心信息是：不要隐藏忧虑，而要把它带到神面前。今天要抓住的是：忧虑可以转化为祷告。实际方向是不要反复独自思想焦虑，而是具体向神陈明。",
    "神啊，我心里有许多忧虑。我不再独自抓住它们，而是带到你面前。你知道我的处境，求你帮助我把需要告诉你。也让我看见可以感谢的事，并用你的平安保守我的心。阿们。",
    "诗歌推荐：《祷告良辰》。这首诗歌珍惜借着祷告来到神面前的时间。它与腓立比书4章6节关于祷告和祈求的邀请相合。",
    "现在最占据我心的忧虑是什么？\n如果把这个担忧变成具体祷告，可以怎样说？\n今天我还能为哪件事感谢神？",
    "把一个担忧写成一句话，并立刻为它祷告。\n同时写下一个感谢事项，改变心的方向。"
  ],
  es: [
    "Este versículo no nos dice que finjamos que la ansiedad no existe. Nos invita a llevar nuestras preocupaciones a Dios en lugar de sostenerlas solos. Pablo enseñó oración y gratitud aun en medio de dificultades y prisión. Hoy nombra una preocupación honestamente delante de Dios y busca también una razón para agradecer.",
    "Filipenses fue escrita por Pablo mientras estaba en prisión. No dijo 'no se inquieten' desde un lugar cómodo; enseñó cómo llevar la ansiedad a Dios en medio de la dificultad. La iglesia de Filipos también enfrentaba presiones y conflictos, y Pablo los dirigió hacia la oración y la gratitud. Este contexto muestra que el versículo no niega la realidad, sino que ofrece una forma fiel de tratar la preocupación.",
    "El mensaje central es llevar la ansiedad a Dios en lugar de esconderla. Aférrate hoy a esto: la preocupación puede convertirse en oración. Practícalo diciendo a Dios concretamente lo que te preocupa, en vez de repetirlo a solas en tu mente.",
    "Dios, mi corazón lleva muchas preocupaciones. Las traigo a Ti en lugar de sostenerlas solo. Ayúdame a presentarte mis necesidades, sabiendo que Tú ves mi situación. Muéstrame también algo por lo que agradecer y guarda mi corazón con tu paz. Amén.",
    "Himno recomendado: \"Dulce hora de oración\". Este himno valora el tiempo de acercarse a Dios en oración. Se conecta bien con Filipenses 4:6 y su invitación a orar y pedir.",
    "¿Qué preocupación ocupa más espacio en mi corazón?\n¿Cómo puedo convertir esa preocupación en una oración concreta?\n¿Por qué puedo dar gracias hoy?",
    "Escribe una preocupación en una frase y preséntala a Dios en oración.\nEscribe una gratitud junto a ella para redirigir tu corazón."
  ]
};

let lang = localStorage.getItem("bible-app-language") || "ko";
let screen = "today";
let todayRef = { bookId: "matthew", chapter: 5, verse: 16 };
let readerRef = loadReaderRef();
let fontSizeMode = localStorage.getItem("bible-font-size") || "normal";
let selectedTestament = book(readerRef)?.testament || "old";
let readerPickerOpen = true;
let readerChapterOnly = false;

function t(key) { return ui[lang][key]; }
function book(ref) { return bibleData.find((item) => item.id === ref.bookId); }
function chapter(ref) { return book(ref)?.chapters.find((item) => item.number === ref.chapter); }
function verseObj(ref) { return chapter(ref)?.verses.find((item) => item.number === ref.verse); }
function title(ref) { return lang === "ko" ? `${book(ref).names.ko} ${ref.chapter}장 ${ref.verse}절` : `${book(ref).names[lang]} ${ref.chapter}:${ref.verse}`; }
function selectedTitle(ref) { return lang === "ko" ? `${book(ref).names.ko} ${ref.chapter}:${ref.verse}` : title(ref); }
function chapterTitle(ref) { return lang === "ko" ? `${book(ref).names.ko} ${ref.chapter}장` : `${book(ref).names[lang]} ${ref.chapter}`; }
function sampleRefs() { return bibleData.flatMap((b) => b.chapters.flatMap((c) => c.verses.map((v) => ({ bookId: b.id, chapter: c.number, verse: v.number })))); }
function firstSampleRef(item) {
  const firstChapter = item.chapters[0];
  const firstVerse = firstChapter?.verses[0];
  return { bookId: item.id, chapter: firstChapter?.number || 1, verse: firstVerse?.number || 1 };
}

function render() {
  document.documentElement.lang = lang;
  document.title = t("appTitle");
  const locale = languages.find((item) => item.code === lang).locale;
  set("todayDate", new Date().toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", weekday: "long" }));
  ["appTitle", "appIntro", "todayMenuButton", "readerMenuButton", "readerLabel", "readerTitle", "readerSummaryLabel", "bookLabel", "chapterLabel", "verseSelectLabel", "chapterListLabel", "readerSearchButton", "changeButton", "changeSelectionButton"].forEach((id) => {
    const map = { todayMenuButton: "todayMenu", readerMenuButton: "readerMenu", readerSummaryLabel: "readerLabel", bookLabel: "book", chapterLabel: "chapter", verseSelectLabel: "verse", chapterListLabel: "chapterList", readerSearchButton: "search", changeButton: "change", changeSelectionButton: "changeSelection" };
    set(id, t(map[id] || id));
  });
  document.querySelector("#readerSearchInput").placeholder = t("searchPlaceholder");
  renderLanguageButtons();
  applyFontSize();
  renderMenu();
  renderReader();
  renderCard("today", todayRef);
  renderCard("reader", readerRef);
}

function renderLanguageButtons() {
  const wrap = document.querySelector("#languageSwitch");
  wrap.innerHTML = "";
  languages.forEach((item) => {
    const button = document.createElement("button");
    button.className = "small-button";
    button.classList.toggle("active", item.code === lang);
    button.type = "button";
    button.dataset.lang = item.code;
    button.textContent = languageNames[lang][item.code];
    button.addEventListener("click", () => { lang = item.code; localStorage.setItem("bible-app-language", lang); render(); });
    wrap.appendChild(button);
  });
}

function renderMenu() {
  document.querySelector("#todayMenuButton").classList.toggle("active", screen === "today");
  document.querySelector("#readerMenuButton").classList.toggle("active", screen === "reader");
  document.querySelector("#todayScreen").classList.toggle("active", screen === "today");
  document.querySelector("#readerScreen").classList.toggle("active", screen === "reader");
}

function renderReader() {
  selectedTestament = book(readerRef)?.testament || selectedTestament;
  document.querySelector("#readerScreen").classList.toggle("selection-made", !readerPickerOpen);
  document.querySelector("#readerScreen").classList.toggle("chapter-reading", readerChapterOnly);
  document.querySelector("#readerPickerPanel").classList.toggle("collapsed", !readerPickerOpen && !readerChapterOnly);
  document.querySelector("#readerSelectedSummary").classList.toggle("active", !readerPickerOpen);
  set("readerSummaryTitle", readerChapterOnly ? chapterTitle(readerRef) : title(readerRef));
  renderTestamentTabs();
  renderBookGrid();
  renderChapterGrid();
  renderVerseGrid();
  set("chapterTitle", chapterTitle(readerRef));
  set("sampleNotice", t("apiNotice"));
  renderChapterVerses(readerRef);
  loadApiChapter(readerRef);
}

function renderTestamentTabs() {
  const wrap = document.querySelector("#testamentTabs");
  wrap.innerHTML = "";
  [["old", t("oldTestament")], ["new", t("newTestament")]].forEach(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "testament-button";
    button.classList.toggle("active", selectedTestament === value);
    button.textContent = label;
    button.addEventListener("click", () => {
      selectedTestament = value;
      const nextBook = bibleData.find((item) => item.testament === selectedTestament);
      readerRef = firstSampleRef(nextBook);
      saveReaderRef();
      render();
    });
    wrap.appendChild(button);
  });
}

function renderBookGrid() {
  const wrap = document.querySelector("#bookGrid");
  wrap.innerHTML = "";
  bibleData.filter((item) => item.testament === selectedTestament).forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cube-button book-cube";
    button.classList.toggle("active", item.id === readerRef.bookId);
    button.textContent = item.names[lang];
    button.addEventListener("click", () => {
      readerRef = firstSampleRef(item);
      saveReaderRef();
      render();
    });
    wrap.appendChild(button);
  });
}

function renderChapterGrid() {
  const wrap = document.querySelector("#chapterGrid");
  const selectedBook = book(readerRef);
  wrap.innerHTML = "";
  Array.from({ length: selectedBook.chapterCount }, (_, index) => index + 1).forEach((number) => {
    const sample = selectedBook.chapters.find((item) => item.number === number);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cube-button number-cube";
    button.classList.toggle("active", number === readerRef.chapter);
    button.classList.toggle("sampled", Boolean(sample));
    button.textContent = number;
    button.addEventListener("click", () => {
      readerRef = { bookId: selectedBook.id, chapter: number, verse: sample?.verses[0]?.number || 1 };
      saveReaderRef();
      render();
      loadApiChapter(readerRef);
    });
    wrap.appendChild(button);
  });
}

function renderVerseGrid() {
  const wrap = document.querySelector("#verseGrid");
  const numbers = chapterVerseNumbers(readerRef);
  wrap.innerHTML = "";
  numbers.forEach((number) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cube-button number-cube";
    button.classList.toggle("active", number === readerRef.verse);
    button.classList.toggle("sampled", Boolean(cachedChapterVerse(readerRef, number) || verseObj({ ...readerRef, verse: number })));
    button.textContent = number;
    button.addEventListener("click", () => {
      readerRef = { ...readerRef, verse: number };
      selectReaderVerse(readerRef);
    });
    wrap.appendChild(button);
  });
}

function chapterVerseNumbers(ref) {
  const apiVerses = cachedApiChapterVerses(ref);
  const sampleVerses = chapter(ref)?.verses || [];
  const numbers = apiVerses.length ? apiVerses.map((item) => item.verse) : sampleVerses.map((item) => item.number);
  return numbers.length ? numbers : [ref.verse || 1];
}

function renderChapterVerses(ref) {
  const list = document.querySelector("#verseList");
  const apiVerses = cachedApiChapterVerses(ref);
  const sampleVerses = chapter(ref)?.verses || [];
  const rows = apiVerses.length
    ? apiVerses.map((item) => ({ number: item.verse, text: item.text, isApi: true }))
    : sampleVerses.map((item) => ({ number: item.number, text: item.text[lang] || t("bodyPending"), isApi: false }));

  list.innerHTML = "";
  if (!rows.length) {
    list.innerHTML = `<p class="empty-result">${t("apiLoading")}</p>`;
    return;
  }

  rows.forEach((row) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reader-verse";
    button.classList.toggle("active", row.number === readerRef.verse);
    button.classList.toggle("api-text", row.isApi);
    button.innerHTML = `<span class="verse-number">${row.number}</span><span>${renderReaderVerseBody(row.text, row.isApi)}</span>`;
    button.addEventListener("click", () => selectReaderVerse({ ...ref, verse: row.number }));
    list.appendChild(button);
  });
}

function renderReaderVerseBody(apiText, isApi) {
  if (!isApi) return escapeHtml(apiText);
  return escapeHtml(apiText);
}

function renderCard(prefix, ref) {
  const selected = verseObj(ref);
  const info = selected ? (reflection[selected.theme] || reflection.love)[lang] : unavailableReflection();
  set(`${prefix}VerseLabel`, prefix === "today" ? t("verseLabel") : t("selectedVerseLabel"));
  set(`${prefix}VerseTitle`, prefix === "reader" ? selectedTitle(ref) : title(ref));
  set(`${prefix}VerseText`, localVerseText(ref, prefix));
  if (prefix === "reader") updateReaderApiNotice(ref);
  set(`${prefix}CopyButton`, t("copy"));
  set(`${prefix}ShareButton`, t("share"));
  set(`${prefix}ChannelButton`, t("channel"));
  set(`${prefix}NoteLabel`, t("note"));
  set(`${prefix}NoteTitle`, prefix === "today" ? t("todayNoteTitle") : t("readerNoteTitle"));
  set(`${prefix}SaveStatus`, t("saveReady"));
  document.querySelector(`#${prefix}NoteInput`).placeholder = prefix === "today" ? t("todayNoteTitle") : t("readerNoteTitle");
  document.querySelector(`#${prefix}NoteInput`).value = localStorage.getItem(noteKey(ref)) || "";
  selected ? renderDetails(`${prefix}DetailGrid`, info) : renderUnavailableDetails(`${prefix}DetailGrid`);
  loadApiVerseText(prefix, ref);
}

function localVerseText(ref, prefix = "reader") {
  const selected = verseObj(ref);
  if (prefix !== "reader") return selected?.text[lang] || t("bodyPending");
  return cachedApiVerseText(ref) || selected?.text[lang] || t("bodyPending");
}

function updateReaderApiNotice(ref) {
  set("readerApiNotice", `${t("apiNotice")}\n${currentBibleTranslation().name}`);
}

function apiReference(ref) {
  return `${book(ref).names.en} ${ref.chapter}:${ref.verse}`;
}

function apiChapterReference(ref) {
  return `${book(ref).names.en} ${ref.chapter}`;
}

function currentBibleTranslation() {
  return bibleApiConfig.translations[lang] || bibleApiConfig.translations.en;
}

function apiParams(ref, extra = {}) {
  return new URLSearchParams({
    book: book(ref).names.en,
    chapter: String(ref.chapter),
    translation: currentBibleTranslation().code,
    ...extra
  }).toString();
}

function apiCacheKey(ref) {
  return `${currentBibleTranslation().code}:${ref.bookId}:${ref.chapter}:${ref.verse}`;
}

function apiChapterCacheKey(ref) {
  return `${currentBibleTranslation().code}:${ref.bookId}:${ref.chapter}`;
}

function cachedApiVerseText(ref) {
  return cachedChapterVerse(ref, ref.verse)?.text || bibleApiCache.get(apiCacheKey(ref))?.text || "";
}

function cachedChapterVerse(ref, verseNumber) {
  return cachedApiChapterVerses(ref).find((item) => item.verse === Number(verseNumber));
}

function cachedApiChapterVerses(ref) {
  return bibleChapterCache.get(apiChapterCacheKey(ref))?.verses || [];
}

async function loadApiVerseText(prefix, ref) {
  if (!bibleApiConfig.enabled) return;
  const result = cachedChapterVerse(ref, ref.verse) || await fetchBibleApiText(ref);
  const activeRef = prefix === "today" ? todayRef : readerRef;
  if (!result || !sameRef(activeRef, ref)) return;
  set(`${prefix}VerseText`, localVerseText(ref, prefix));
  if (prefix === "reader") updateReaderApiNotice(ref);
}

async function loadApiChapter(ref) {
  if (!bibleApiConfig.enabled) return;
  const result = await fetchBibleApiChapter(ref);
  if (!sameChapter(readerRef, ref)) return;
  if (!result) {
    set("sampleNotice", `${t("apiNotice")}\n${t("apiFail")}`);
    return;
  }
  set("sampleNotice", t("apiNotice"));
  if (!result.verses.some((item) => item.verse === readerRef.verse)) {
    readerRef = { ...readerRef, verse: result.verses[0]?.verse || 1 };
    saveReaderRef();
  }
  renderVerseGrid();
  renderChapterVerses(readerRef);
  renderCard("reader", readerRef);
}

async function fetchBibleApiChapter(ref) {
  const cached = bibleChapterCache.get(apiChapterCacheKey(ref));
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), bibleApiConfig.timeoutMs);
  try {
    const url = `${bibleApiConfig.baseUrl}/getChapter?${apiParams(ref)}`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`${bibleApiConfig.providerName} ${response.status}`);
    const data = await response.json();
    const verses = (data.verses || [])
      .map((item, index) => typeof item === "string"
        ? { verse: index + 1, text: normalizeApiText(item) }
        : { verse: Number(item.verse), text: normalizeApiText(item.text) })
      .filter((item) => item.verse > 0 && item.text);
    if (!verses.length) throw new Error("Empty Bible API chapter response");
    const result = {
      verses,
      source: data.translation || currentBibleTranslation().name
    };
    bibleChapterCache.set(apiChapterCacheKey(ref), result);
    verses.forEach((item) => bibleApiCache.set(apiCacheKey({ ...ref, verse: item.verse }), { text: item.text, source: result.source }));
    return result;
  } catch (error) {
    console.warn("Bible API chapter fallback:", error.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchBibleApiText(ref) {
  const cached = bibleApiCache.get(apiCacheKey(ref));
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), bibleApiConfig.timeoutMs);
  try {
    const url = `${bibleApiConfig.baseUrl}/getVerse?${apiParams(ref, { verse: String(ref.verse) })}`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`${bibleApiConfig.providerName} ${response.status}`);
    const data = await response.json();
    const text = normalizeApiText(data.text);
    if (!text) throw new Error("Empty Bible API response");
    const result = {
      text,
      source: data.translation || currentBibleTranslation().name
    };
    bibleApiCache.set(apiCacheKey(ref), result);
    return result;
  } catch (error) {
    console.warn("Bible API fallback:", error.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeApiText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

function sameRef(a, b) {
  return Boolean(a && b && a.bookId === b.bookId && Number(a.chapter) === Number(b.chapter) && Number(a.verse) === Number(b.verse));
}

function sameChapter(a, b) {
  return Boolean(a && b && a.bookId === b.bookId && Number(a.chapter) === Number(b.chapter));
}

function unavailableReflection() {
  return null;
}

function renderDetails(id, info) {
  const labels = [t("easy"), t("background"), t("message"), t("prayer"), t("hymn"), t("questions"), t("actions")];
  document.querySelector(`#${id}`).innerHTML = labels.map((label, index) => {
    const cls = index === 3 ? "info-box accent" : index === 4 ? "info-box hymn" : index > 4 ? "info-box practice" : "info-box";
    return `<article class="${cls}"><h3>${label}</h3>${renderDetailText(info[index])}</article>`;
  }).join("");
}

function renderUnavailableDetails(id) {
  const labels = [t("easy"), t("background"), t("message"), t("prayer"), t("hymn"), t("questions"), t("actions")];
  document.querySelector(`#${id}`).innerHTML = labels.map((label, index) => {
    const cls = index === 3 ? "info-box accent" : index === 4 ? "info-box hymn" : index > 4 ? "info-box practice" : "info-box";
    return `<article class="${cls}"><h3>${escapeHtml(label)}</h3>${renderDetailText(t("preparationMessage"))}</article>`;
  }).join("");
}

function renderDetailText(text) {
  return String(text || "")
    .split("\n")
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");
}

function fillSelect(selector, rows, value) {
  const select = document.querySelector(selector);
  select.innerHTML = rows.map(([v, label]) => `<option value="${v}">${label}</option>`).join("");
  select.value = value;
}

function searchBible() {
  const rawQuery = document.querySelector("#readerSearchInput").value.trim();
  const parsed = parseReference(rawQuery);
  const box = document.querySelector("#readerSearchResults");
  if (parsed) {
    if (parsed.hasVerse) {
      selectReaderVerse(parsed.ref, false);
      renderReader();
      renderCard("reader", readerRef);
    } else {
      selectReaderChapter(parsed.ref, false);
      renderReader();
    }
    box.innerHTML = "";
    return;
  }

  const query = normalize(rawQuery);
  const results = !query ? [] : sampleRefs().filter((ref) => normalize(`${title(ref)} ${verseObj(ref).text[lang]} ${book(ref).names[lang]}`).includes(query));
  const bookResults = !query ? [] : bibleData.filter((item) => allBookNames(item).some((name) => normalize(name).includes(query)));
  if (bookResults.length > 0 && results.length === 0) {
    box.innerHTML = "";
    bookResults.slice(0, 10).forEach((item) => box.appendChild(searchResultButton(firstSampleRef(item), `${item.names[lang]} ${item.chapterCount}${t("chapter")}`)));
    return;
  }
  if (results.length === 0) { box.innerHTML = `<p class="empty-result">${t("noResult")}</p>`; return; }
  box.innerHTML = "";
  results.slice(0, 20).forEach((ref) => box.appendChild(searchResultButton(ref, `${title(ref)} - ${localVerseText(ref)}`)));
}

function searchResultButton(ref, text) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "result-button";
  button.textContent = text;
  button.addEventListener("click", () => {
    selectReaderVerse(ref, false);
    document.querySelector("#readerSearchResults").innerHTML = "";
    renderReader();
    renderCard("reader", readerRef);
  });
  return button;
}

function selectReaderChapter(ref, shouldRender = true) {
  readerRef = ref;
  selectedTestament = book(readerRef).testament;
  readerPickerOpen = false;
  readerChapterOnly = true;
  saveReaderRef();
  if (shouldRender) renderReader();
  focusReaderCard();
}

function selectReaderVerse(ref, shouldRender = true) {
  readerRef = ref;
  selectedTestament = book(readerRef).testament;
  readerPickerOpen = false;
  readerChapterOnly = false;
  saveReaderRef();
  if (shouldRender) {
    renderReader();
    renderCard("reader", readerRef);
  }
  focusReaderCard();
}

function openReaderPicker() {
  readerPickerOpen = true;
  readerChapterOnly = false;
  document.querySelector("#readerSearchResults").innerHTML = "";
  renderReader();
  setTimeout(() => document.querySelector("#readerPickerPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
}

function focusReaderCard() {
  setTimeout(() => document.querySelector("#readerSelectedSummary")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
}

function parseReference(query) {
  const compact = normalize(query);
  if (!compact) return null;
  const selectedBook = bibleData
    .slice()
    .sort((a, b) => Math.max(...allBookNames(b).map((name) => normalize(name).length)) - Math.max(...allBookNames(a).map((name) => normalize(name).length)))
    .find((item) => allBookNames(item).some((name) => compact.startsWith(normalize(name))));
  if (!selectedBook) return null;
  const matchedName = allBookNames(selectedBook).find((name) => compact.startsWith(normalize(name)));
  const rest = compact.slice(normalize(matchedName).length);
  const numbers = rest.match(/\d+/g)?.map(Number) || [];
  const chapterNumber = numbers[0] || firstSampleRef(selectedBook).chapter;
  if (chapterNumber < 1 || chapterNumber > selectedBook.chapterCount) return null;
  const verseNumber = numbers[1] || selectedBook.chapters.find((item) => item.number === chapterNumber)?.verses[0]?.number || 1;
  return { ref: { bookId: selectedBook.id, chapter: chapterNumber, verse: verseNumber }, hasVerse: numbers.length >= 2 };
}

function allBookNames(item) {
  return Object.values(item.names);
}

function randomToday() {
  todayRef = sampleRefs()[Math.floor(Math.random() * sampleRefs().length)];
  renderCard("today", todayRef);
  setTimeout(() => document.querySelector("#todayScreen .verse-card")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
}
function shareText(ref, prefix = "reader") {
  const english = prefix === "reader" && lang !== "en" && cachedApiVerseText(ref)
    ? `\n\n${t("referenceEnglish")}\n${cachedApiVerseText(ref)}`
    : "";
  return `${t("appTitle")} - ${title(ref)}\n${localVerseText(ref, prefix)}${english}`;
}

async function copy(ref, prefix) {
  try { await copyToClipboard(shareText(ref, prefix)); set(`${prefix}CopyButton`, t("copied")); alert(t("copiedAlert")); setTimeout(() => set(`${prefix}CopyButton`, t("copy")), 1200); }
  catch (error) { alert(`${t("copyFail")}: ${error.message}`); }
}

async function share(ref, prefix = "reader") {
  const data = { title: title(ref), text: shareText(ref, prefix), url: location.href };
  if (navigator.share) return navigator.share(data);
  await copyToClipboard(data.text);
  alert(t("copiedAlert"));
}

async function channelShare(ref, prefix = "reader") {
  const text = shareText(ref, prefix);
  try { await copyToClipboard(text); } catch (error) { alert(`${t("copyFail")}: ${error.message}`); return; }
  const encoded = encodeURIComponent(text);
  if (lang === "ko") location.href = `kakaotalk://msg/text/${encoded}`;
  else if (lang === "ja") location.href = `https://line.me/R/msg/text/?${encoded}`;
  else if (lang === "en" || lang === "es") location.href = `https://wa.me/?text=${encoded}`;
  else if (navigator.share) return navigator.share({ title: title(ref), text, url: location.href });
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return; } catch {}
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("Clipboard permission denied");
}

function save(ref, prefix) { localStorage.setItem(noteKey(ref), document.querySelector(`#${prefix}NoteInput`).value); set(`${prefix}SaveStatus`, t("saved")); }
function noteKey(ref) { return `bible-note-${ref.bookId}-${ref.chapter}-${ref.verse}`; }
function saveReaderRef() { localStorage.setItem("bible-reader-ref", JSON.stringify(readerRef)); }
function defaultRef() { return { bookId: "genesis", chapter: 1, verse: 1 }; }
function isValidRef(ref) {
  if (!ref || !ref.bookId) return false;
  const selectedBook = bibleData.find((item) => item.id === ref.bookId);
  const chapterNumber = Number(ref.chapter);
  const verseNumber = Number(ref.verse);
  return Boolean(selectedBook && chapterNumber >= 1 && chapterNumber <= selectedBook.chapterCount && verseNumber >= 1);
}
function loadReaderRef() {
  try {
    const saved = JSON.parse(localStorage.getItem("bible-reader-ref"));
    return isValidRef(saved) ? saved : defaultRef();
  } catch {
    return defaultRef();
  }
}
function normalize(value) { return value.toLowerCase().replace(/\s/g, ""); }
function set(id, value) { document.querySelector(`#${id}`).textContent = value; }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function setFontSize(mode) { fontSizeMode = mode; localStorage.setItem("bible-font-size", mode); applyFontSize(); }
function applyFontSize() {
  const scale = { small: 0.9, normal: 1, large: 1.16 }[fontSizeMode] || 1;
  document.documentElement.style.setProperty("--reader-font-scale", scale);
  document.querySelector("#fontSmallButton").classList.toggle("active", fontSizeMode === "small");
  document.querySelector("#fontNormalButton").classList.toggle("active", fontSizeMode === "normal");
  document.querySelector("#fontLargeButton").classList.toggle("active", fontSizeMode === "large");
}

document.querySelector("#todayMenuButton").addEventListener("click", () => { screen = "today"; renderMenu(); });
document.querySelector("#readerMenuButton").addEventListener("click", () => { screen = "reader"; renderMenu(); });
document.querySelector("#readerSearchButton").addEventListener("click", searchBible);
document.querySelector("#readerSearchInput").addEventListener("keydown", (event) => { if (event.key === "Enter") searchBible(); });
document.querySelector("#changeSelectionButton").addEventListener("click", openReaderPicker);
document.querySelector("#changeButton").addEventListener("click", randomToday);
document.querySelector("#todayCopyButton").addEventListener("click", () => copy(todayRef, "today"));
document.querySelector("#readerCopyButton").addEventListener("click", () => copy(readerRef, "reader"));
document.querySelector("#todayShareButton").addEventListener("click", () => share(todayRef, "today"));
document.querySelector("#readerShareButton").addEventListener("click", () => share(readerRef, "reader"));
document.querySelector("#todayChannelButton").addEventListener("click", () => channelShare(todayRef, "today"));
document.querySelector("#readerChannelButton").addEventListener("click", () => channelShare(readerRef, "reader"));
document.querySelector("#todayNoteInput").addEventListener("input", () => save(todayRef, "today"));
document.querySelector("#readerNoteInput").addEventListener("input", () => save(readerRef, "reader"));
document.querySelector("#fontSmallButton").addEventListener("click", () => setFontSize("small"));
document.querySelector("#fontNormalButton").addEventListener("click", () => setFontSize("normal"));
document.querySelector("#fontLargeButton").addEventListener("click", () => setFontSize("large"));

if (!languages.some((item) => item.code === lang)) lang = "ko";
render();

