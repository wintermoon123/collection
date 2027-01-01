/* ============================================================
   推荐书单 · 数据文件
   ------------------------------------------------------------
   这是书单页面唯一的数据源。想新增/删除/调整书籍，
   只需修改下面的数组，页面会自动更新，无需改 HTML。

   新增书籍时：把豆瓣书籍链接发给我（形如
   https://book.douban.com/subject/数字/），我会自动抓取封面与评分并加入。

   字段说明：
   - title  必填，书名
   - author 必填，作者
   - year   选填，出版年份（中文版年份，四位数字）
   - cat    必填，分类，必须是 RECOMMEND_CATS 里的某一项
   - rating 选填，豆瓣评分
   - desc   选填，一句话推荐语
   - cover  选填，封面图相对路径（图片放在 covers/ 目录）
   - url    必填，豆瓣条目页链接
   ============================================================ */

/* 分类顺序即标签顺序；某一类一本书都没有时，标签照常显示但点开是「整理中」 */
window.RECOMMEND_CATS = [
  "社会科学",
  "自助",
  "历史",
  "商业",
  "纪实",
  "思考工具",
  "小说/散文/随笔"
];

window.RECOMMEND_BOOKS = [
  {
    title:  "置身事内",
    author: "兰小欢",
    year:   "2021",
    cat:    "社会科学",
    rating: "9.1",
    desc: {
      'zh-Hans': "读懂中国政府与经济运行的现实逻辑，理解身边的发展从何而来。",
      'zh-Hant': "讀懂中國政府與經濟運行的現實邏輯，理解身邊的發展從何而來。",
      en: "Understand the real logic behind China's government and economic operation, and where the development around you comes from.",
      ko: "중국 정부와 경제 운영의 현실적 논리를 읽고, 주변의 발전이 어디에서 비롯되는지 이해한다.",
      ja: "中国政府と経済運営の現実の論理を読み解き、身の回りの発展がどこから生まれるのかを理解する。"
    },
    cover:  "covers/35546622.jpg",
    url:    "https://book.douban.com/subject/35546622/",
  },
  {
    title:  "大国大城",
    author: "陆铭",
    year:   "2016",
    cat:    "社会科学",
    rating: "8.7",
    desc: {
      'zh-Hans': "从经济地理视角看中国的统一、发展与平衡，重新理解城市与区域。",
      'zh-Hant': "從經濟地理視角看中國的統一、發展與平衡，重新理解城市與區域。",
      en: "View China's unity, development and balance through the lens of economic geography, and rethink cities and regions.",
      ko: "경제지리학의 관점에서 중국의 통일, 발전, 균형을 보고 도시와 지역을 다시 이해한다.",
      ja: "経済地理の視点から中国の統一・発展・均衡を見つめ、都市と地域を新たに理解する。"
    },
    cover:  "covers/26824237.jpg",
    url:    "https://book.douban.com/subject/26824237/",
  },
  {
    title:  "工作、消费主义和新穷人",
    author: "齐格蒙特·鲍曼",
    year:   "2021",
    cat:    "社会科学",
    rating: "8.3",
    desc: {
      'zh-Hans': "当工作伦理退场，消费主义如何制造出新的穷人。",
      'zh-Hant': "當工作倫理退場，消費主義如何製造出新的窮人。",
      en: "As the work ethic fades, how consumerism creates a new kind of poor.",
      ko: "노동 윤리가 물러나면서 소비주의가 어떻게 새로운 빈곤층을 만들어내는가.",
      ja: "労働倫理が後退する中、消費主義がいかに新たな貧困者を生み出すか。"
    },
    cover:  "covers/35593780.jpg",
    url:    "https://book.douban.com/subject/35593780/",
  },
  {
    title:  "躺不平的千禧一代",
    author: "安妮·海伦·彼得森",
    year:   "2023",
    cat:    "社会科学",
    rating: "8.1",
    desc: {
      'zh-Hans': "美国千禧一代为何「躺不平」——关于债务、工作与理想的社会观察。",
      'zh-Hant': "美國千禧一代為何「躺不平」——關於債務、工作與理想的社會觀察。",
      en: "Why American millennials can't lie flat — a social observation on debt, work and ideals.",
      ko: "미국 밀레니얼 세대가 왜 눕지 못하는가 — 부채, 일, 이상에 관한 사회적 관찰.",
      ja: "アメリカのミレニアム世代がなぜ寝そべれないのか — 債務、仕事、理想に関する社会観察。"
    },
    cover:  "covers/36514708.jpg",
    url:    "https://book.douban.com/subject/36514708/",
  },
  {
    title:  "运气的诱饵",
    author: "娜塔莎·道·舒尔",
    year:   "2021",
    cat:    "社会科学",
    rating: "8.5",
    desc: {
      'zh-Hans': "走进老虎机的设计内幕，看懂运气、成瘾与失控背后的机制。",
      'zh-Hant': "走進老虎機的設計內幕，看懂運氣、成癮與失控背後的機制。",
      en: "Inside the design of slot machines: the mechanics behind luck, addiction and loss of control.",
      ko: "슬롯머신 설계의 내부를 들여다보며 행운, 중독, 통제 상실 뒤의 메커니즘을 이해한다.",
      ja: "スロットマシン設計の内側に入り、運、中毒、制御喪失の背後にある仕組みを読み解く。"
    },
    cover:  "covers/35662675.jpg",
    url:    "https://book.douban.com/subject/35662675/",
  },
  {
    title:  "被讨厌的勇气",
    author: "岸见一郎 / 古贺史健",
    year:   "2015",
    cat:    "自助",
    rating: "8.5",
    desc: {
      'zh-Hans': "以对话体讲阿德勒心理学：一切烦恼都来自人际关系。",
      'zh-Hant': "以對話體講阿德勒心理學：一切煩惱都來自人際關係。",
      en: "Adlerian psychology in dialogue: all troubles come from interpersonal relationships.",
      ko: "대화 형식으로 풀어낸 아들러 심리학: 모든 고민은 대인관계에서 비롯된다.",
      ja: "対話形式で語るアドラー心理学：すべての悩みは人間関係から生まれる。"
    },
    cover:  "covers/26369699.jpg",
    url:    "https://book.douban.com/subject/26369699/",
  },
  {
    title:  "蛤蟆先生去看心理医生",
    author: "罗伯特·戴博德",
    year:   "2020",
    cat:    "自助",
    rating: "8.3",
    desc: {
      'zh-Hans': "跟着蛤蟆先生做十次心理咨询，轻松读懂心理咨询的过程。",
      'zh-Hant': "跟著蛤蟆先生做十次心理諮商，輕鬆讀懂心理諮商的過程。",
      en: "Follow Mr. Toad through ten therapy sessions and easily grasp how counseling works.",
      ko: "두꺼비 씨를 따라 열 번의 상담을 받으며 상담 과정을 쉽게 이해한다.",
      ja: "トゥード氏と十回のカウンセリングを通して、その過程をやさしく理解する。"
    },
    cover:  "covers/35143790.jpg",
    url:    "https://book.douban.com/subject/35143790/",
  },
  {
    title:  "100个远离焦虑的小方法",
    author: "奥利弗·卢克·德洛里",
    year:   "2022",
    cat:    "自助",
    rating: "7.8",
    desc: {
      'zh-Hans': "100 个随手可做的小练习，帮助日常缓解焦虑、安顿情绪。",
      'zh-Hant': "100 個隨手可做的小練習，幫助日常緩解焦慮、安頓情緒。",
      en: "100 small, easy-to-do exercises to ease everyday anxiety and settle your emotions.",
      ko: "일상에서 바로 할 수 있는 100가지 작은 연습으로 불안을 완화하고 감정을 진정시킨다.",
      ja: "日常にすぐ取り入れられる100の小さな練習で、不安を和らげ気持ちを落ち着ける。"
    },
    cover:  "covers/35812499.jpg",
    url:    "https://book.douban.com/subject/35812499/",
  },
  {
    title:  "零售的哲学",
    author: "铃木敏文",
    year:   "2014",
    cat:    "商业",
    rating: "8.1",
    desc: {
      'zh-Hans': "从选址、订货到物流、管理，讲透 7-Eleven 把零售做成常识的底层逻辑。",
      'zh-Hant': "從選址、訂貨到物流、管理，講透 7-Eleven 把零售做成常識的底層邏輯。",
      en: "From site selection and ordering to logistics and management: the underlying logic behind how 7-Eleven turned retail into common sense.",
      ko: "입지 선정, 발주, 물류, 관리까지 7-Eleven이 소매를 상식으로 만든 근본 논리를 설명한다.",
      ja: "出店場所の選定から発注・物流・管理まで、7-Elevenが小売を常識にした根本の論理を解説する。"
    },
    cover:  "covers/26270679.jpg",
    url:    "https://book.douban.com/subject/26270679/",
  },
  {
    title:  "零售心理战",
    author: "铃木敏文",
    year:   "2015",
    cat:    "商业",
    rating: "7.5",
    desc: {
      'zh-Hans': "站在顾客的立场思考，而不是替顾客着想——洞察真实需求的方法。",
      'zh-Hant': "站在顧客的立場思考，而不是替顧客著想——洞察真實需求的方法。",
      en: "Think from the customer's standpoint rather than on their behalf — a way to see real needs.",
      ko: "고객을 대신해 생각하는 것이 아니라 고객의 입장에서 생각하기 — 진짜 욕구를 읽는 방법.",
      ja: "顧客のために考えるのではなく、顧客の立場で考える — 本当のニーズを見抜く方法。"
    },
    cover:  "covers/26382598.jpg",
    url:    "https://book.douban.com/subject/26382598/",
  },
  {
    title:  "从提问到输出",
    author: "上野千鹤子",
    year:   "2024",
    cat:    "思考工具",
    rating: "8.3",
    desc: {
      'zh-Hans': "上野千鹤子的 18 堂写作课：从提一个好问题开始，把读到的、想到的做成能交出去的东西。",
      'zh-Hant': "上野千鶴子的 18 堂寫作課：從提一個好問題開始，把讀到的、想到的做成能交出去的東西。",
      en: "Chizuko Ueno's 18 writing lessons: start with a good question and turn what you read and think into something you can hand in.",
      ko: "우에노 치즈코의 18글쓰기 수업: 좋은 질문에서 시작해 읽고 생각한 것을 내놓을 수 있는 결과물로 만든다.",
      ja: "上野千鶴子の18の文章講義：良い問いから始め、読んだこと・考えたことを提出できる形にする。"
    },
    cover:  "covers/36955941.jpg",
    url:    "https://book.douban.com/subject/36955941/",
  },
  {
    title:  "黑箱",
    author: "伊藤诗织",
    year:   "2019",
    cat:    "纪实",
    rating: "8.9",
    desc: {
      'zh-Hans': "一位日本女性以亲身经历写下性侵之后的抗争，撕开沉默的黑箱。",
      'zh-Hant': "一位日本女性以親身經歷寫下性侵之後的抗爭，撕開沉默的黑箱。",
      en: "A Japanese woman writes from personal experience about the struggle after sexual assault, tearing open the black box of silence.",
      ko: "한 일본 여성이 성폭력 이후의 투쟁을 자신의 경험으로 기록하며 침묵의 검은 상자를 찢는다.",
      ja: "一人の日本女性が性暴力後の闘いを自らの経験で書き、沈黙のブラックボックスを引き裂く。"
    },
    cover:  "covers/30484795.jpg",
    url:    "https://book.douban.com/subject/30484795/",
  },
  {
    title:  "无缘社会",
    author: "日本NHK特别节目录制组",
    year:   "2014",
    cat:    "纪实",
    rating: "8.3",
    desc: {
      'zh-Hans': "当一个人失去地缘、血缘与业缘，NHK 记录下现代社会中悄然增多的「无缘」人生。",
      'zh-Hant': "當一個人失去地緣、血緣與業緣，NHK 記錄下現代社會中悄然增多的「無緣」人生。",
      en: "When a person loses ties of place, blood and work, NHK documents the quietly growing unconnected lives in modern society.",
      ko: "지연·혈연·업연을 잃은 사람들, NHK가 현대 사회에서 조용히 늘어나는 무연의 삶을 기록한다.",
      ja: "地縁・血縁・職縁を失ったとき、NHKが現代社会で静かに増える「無縁」の人生を記録する。"
    },
    cover:  "covers/25822105.jpg",
    url:    "https://book.douban.com/subject/25822105/",
  },
  {
    title:  "万历的紫禁城",
    author: "徐腾",
    year:   "2026",
    cat:    "历史",
    rating: "8.2",
    desc: {
      'zh-Hans': "以紫禁城的空间与器物为线索，重建一座宫殿里的明代权力与生活。",
      'zh-Hant': "以紫禁城的空間與器物為線索，重建一座宮殿裡的明代權力與生活。",
      en: "Using the Forbidden City's spaces and objects as clues, reconstructing Ming power and daily life within a palace.",
      ko: "자금성의 공간과 물건을 단서로 궁궐 안의 명나라 권력과 생활을 재구성한다.",
      ja: "紫禁城の空間と器物を手がかりに、宮殿内の明の権力と生活を再構築する。"
    },
    cover:  "covers/37486918.jpg",
    url:    "https://book.douban.com/subject/37486918/",
  },
  {
    title:  "隳三都",
    author: "周思成",
    year:   "2021",
    cat:    "历史",
    rating: "8.7",
    desc: {
      'zh-Hans': "蒙古铁骑下金国三都的陷落，写尽一个王朝覆亡前的挣扎与悲怆。",
      'zh-Hant': "蒙古鐵騎下金國三都的陷落，寫盡一個王朝覆亡前的掙扎與悲愴。",
      en: "The fall of the Jin dynasty's three capitals under Mongol cavalry: a dynasty's struggle and pathos before its end.",
      ko: "몽골 기마군대 아래 금나라 세 도읍의 함락, 한 왕조가 무너지기 직전의 몸부림과 비장을 그린다.",
      ja: "モンゴル騎馬軍団の下で金の三都が陥落するさまを通し、王朝滅亡前の苦闘と悲愴を描く。"
    },
    cover:  "covers/35336328.jpg",
    url:    "https://book.douban.com/subject/35336328/",
  },
  {
    title:  "午夜北平",
    author: "保罗·法兰奇",
    year:   "2019",
    cat:    "历史",
    rating: "8.3",
    desc: {
      'zh-Hans': "从一桩 1930 年代的北平凶案切入，还原旧城最后的浮华与暗面。",
      'zh-Hant': "從一樁 1930 年代的北平兇案切入，還原舊城最後的浮華與暗面。",
      en: "Starting from a 1930s murder in Beiping, restoring the old city's final glamour and dark side.",
      ko: "1930년대 베이핑의 살인 사건을 실마리로, 옛 도시의 마지막 화려함과 어두운 면을 재현한다.",
      ja: "1930年代の北平の凶殺事件を切り口に、古い街の最後の華やかさと暗部を再現する。"
    },
    cover:  "covers/30398413.jpg",
    url:    "https://book.douban.com/subject/30398413/",
  },
  {
    title:  "天国之秋",
    author: "裴士锋",
    year:   "2014",
    cat:    "历史",
    rating: "8.6",
    desc: {
      'zh-Hans': "以太平天国战争为轴，看中西交汇如何改写一场内战的走向与结局。",
      'zh-Hant': "以太平天國戰爭為軸，看中西交會如何改寫一場內戰的走向與結局。",
      en: "Centered on the Taiping Rebellion, examining how the East-West encounter rewrote a civil war's course and outcome.",
      ko: "태평천국 전쟁을 축으로 동서양의 교류가 내전의 향방과 결말을 어떻게 바꿨는지 살펴본다.",
      ja: "太平天国戦争を軸に、東西の交流が内戦の行方と結末をどう書き換えたかを見る。"
    },
    cover:  "covers/25938605.jpg",
    url:    "https://book.douban.com/subject/25938605/",
  },
  {
    title:  "寻路中国",
    author: "彼得·海斯勒",
    year:   "2011",
    cat:    "纪实",
    rating: "9.0",
    desc: {
      'zh-Hans': "何伟驾车穿越中国，从乡村到工厂记录下一个飞速变化国家的真实切面。",
      'zh-Hant': "何偉駕車穿越中國，從鄉村到工廠記錄下一個飛速變化國家的真實切面。",
      en: "Peter Hessler drives across China, recording real slices of a rapidly changing nation from villages to factories.",
      ko: "피터 헤슬러가 중국을 차로 횡단하며 농촌에서 공장까지 급변하는 나라의 진짜 단면을 기록한다.",
      ja: "ピーター・ヘスラーが車で中国を横断し、農村から工場まで急変する国のリアルな断面を記録する。"
    },
    cover:  "covers/5414391.jpg",
    url:    "https://book.douban.com/subject/5414391/",
  },
  {
    title:  "小实验",
    author: "安妮-洛尔·勒坎夫",
    year:   "2026",
    cat:    "思考工具",
    rating: "8.2",
    desc: {
      'zh-Hans': "把人生从目标清单里松绑：用一个个小实验，重新找回行动的自由与好奇。",
      'zh-Hant': "把人生從目標清單裡鬆綁：用一個個小實驗，重新找回行動的自由與好奇。",
      en: "Untie life from the to-do list: through small experiments, rediscover freedom and curiosity in action.",
      ko: "인생을 목표 목록에서 풀어내기: 작은 실험들을 통해 행동의 자유와 호기심을 되찾는다.",
      ja: "人生を目標リストから解き放つ：小さな実験を通して、行動の自由と好奇を取り戻す。"
    },
    cover:  "covers/38219474.jpg",
    url:    "https://book.douban.com/subject/38219474/",
  },
  {
    title:  "纳瓦尔宝典",
    author: "埃里克·乔根森",
    year:   "2022",
    cat:    "思考工具",
    rating: "8.3",
    desc: {
      'zh-Hans': "汇集纳瓦尔关于财富与幸福的思考：用判断力和杠杆，走一条属于自己的路。",
      'zh-Hant': "彙集納瓦爾關於財富與幸福的思考：用判斷力和槓桿，走一條屬於自己的路。",
      en: "Naval's thoughts on wealth and happiness: use judgment and leverage to walk your own path.",
      ko: "나발의 부와 행복에 대한 생각: 판단력과 레버리지로 자신만의 길을 걷는다.",
      ja: "ナバルの富と幸福に関する思考：判断力とレバレッジで自分だけの道を歩む。"
    },
    cover:  "covers/35876121.jpg",
    url:    "https://book.douban.com/subject/35876121/",
  },
  /* ===== 社会科学 ===== */
  {
    title:  "回归故里",
    author: "迪迪埃·埃里蓬",
    year:   "2020",
    cat:    "社会科学",
    rating: "8.7",
    desc: {
      'zh-Hans': "一位学者回到工人出身的故乡，写下阶层跃迁后的疏离与和解。",
      'zh-Hant': "一位學者回到工人出身的故鄉，寫下階層躍遷後的疏離與和解。",
      en: "A scholar returns to his working-class hometown, writing about estrangement and reconciliation after social mobility.",
      ko: "노동자 출신의 고향으로 돌아간 학자가 계층 이동 이후의 소외와 화해를 기록한다.",
      ja: "労働者出身の故郷に戻った学者が、階層移動後の疎外と和解を綴る。"
    },
    cover:  "covers/34942789.jpg",
    url:    "https://book.douban.com/subject/34942789/",
  },
  {
    title:  "女性主义",
    author: "李银河",
    year:   "2022",
    cat:    "社会科学",
    rating: "9.3",
    desc: {
      'zh-Hans': "理清女性主义的流派与基本观点，一本好读的入门综述。",
      'zh-Hant': "理清女性主義的流派與基本觀點，一本好讀的入門綜述。",
      en: "A readable introductory overview sorting out the schools and basic ideas of feminism.",
      ko: "여성주의의 흐름과 기본 관점을 정리한 읽기 쉬운 입문서.",
      ja: "フェミニズムの諸潮流と基本的な見方を整理した、読みやすい入門書。"
    },
    cover:  "covers/35732399.jpg",
    url:    "https://book.douban.com/subject/35732399/",
  },
  {
    title:  "毫无意义的工作",
    author: "大卫·格雷伯",
    year:   "2022",
    cat:    "社会科学",
    rating: "7.6",
    desc: {
      'zh-Hans': "为什么越来越多的工作让人感到无意义——对现代劳动的犀利诊断。",
      'zh-Hant': "為什麼越來越多的工作讓人感到無意義——對現代勞動的犀利診斷。",
      en: "Why more and more jobs feel meaningless — a sharp diagnosis of modern labor.",
      ko: "왜 점점 더 많은 일이 무의미하게 느껴지는가 — 현대 노동에 대한 날카로운 진단.",
      ja: "なぜますます多くの仕事が無意味に感じられるのか — 現代労働への鋭い診断。"
    },
    cover:  "covers/35929434.jpg",
    url:    "https://book.douban.com/subject/35929434/",
  },
  {
    title:  "优秀的绵羊",
    author: "威廉·德雷谢维奇",
    year:   "2016",
    cat:    "社会科学",
    rating: "8.1",
    desc: {
      'zh-Hans': "借常春藤精英教育之镜，反思何为真正好的生活。",
      'zh-Hant': "借常春藤精英教育之鏡，反思何為真正好的生活。",
      en: "Using Ivy League elite education as a mirror to reflect on what a truly good life is.",
      ko: "아이비리그 엘리트 교육을 거울로 삼아 진정으로 좋은 삶이 무엇인지 성찰한다.",
      ja: "アイビーリーグのエリート教育を鏡に、本当に良い人生とは何かを省察する。"
    },
    cover:  "covers/26747208.jpg",
    url:    "https://book.douban.com/subject/26747208/",
  },
  {
    title:  "将熟悉变为陌生",
    author: "齐格蒙·鲍曼 / 彼得·哈夫纳",
    year:   "2023",
    cat:    "社会科学",
    rating: "8.7",
    desc: {
      'zh-Hans': "与鲍曼对话，把习以为常的世界重新看成问题。",
      'zh-Hant': "與鮑曼對話，把習以為常的世界重新看成問題。",
      en: "In conversation with Bauman, seeing the taken-for-granted world as a problem again.",
      ko: "바우만과의 대화를 통해 당연하게 여겨지는 세계를 다시 문제로 바라본다.",
      ja: "バウマンとの対話を通して、当たり前の世界を再び問題として見つめ直す。"
    },
    cover:  "covers/36409321.jpg",
    url:    "https://book.douban.com/subject/36409321/",
  },
  {
    title:  "厌女",
    author: "上野千鹤子",
    year:   "2015",
    cat:    "社会科学",
    rating: "9.1",
    desc: {
      'zh-Hans': "从日常细节拆解厌女症，理解性别歧视如何运作。",
      'zh-Hant': "從日常細節拆解厭女症，理解性別歧視如何運作。",
      en: "Deconstructing misogyny from everyday details, understanding how sexism works.",
      ko: "일상의 세부 사항에서 여성 혐오를 해체하고 성차별이 어떻게 작동하는지 이해한다.",
      ja: "日常の細部から女性嫌悪を解体し、性差別がどう機能するかを理解する。"
    },
    cover:  "covers/25836270.jpg",
    url:    "https://book.douban.com/subject/25836270/",
  },
  {
    title:  "从零开始的女性主义",
    author: "上野千鹤子 / 田房永子",
    year:   "2021",
    cat:    "社会科学",
    rating: "8.7",
    desc: {
      'zh-Hans': "上野千鹤子与田房永子的对谈，从生活经验聊起女性主义。",
      'zh-Hant': "上野千鶴子與田房永子的對談，從生活經驗聊起女性主義。",
      en: "A dialogue between Chizuko Ueno and Eiko Tamabo, discussing feminism from everyday life experience.",
      ko: "우에노 치즈코와 다마보 에이코의 대담, 생활 경험에서 출발해 여성주의를 이야기한다.",
      ja: "上野千鶴子と田房永子の対談、生活経験からフェミニズムを語る。"
    },
    cover:  "covers/35523099.jpg",
    url:    "https://book.douban.com/subject/35523099/",
  },
  {
    title:  "历史深处的忧虑",
    author: "林达",
    year:   "2013",
    cat:    "社会科学",
    rating: "8.8",
    desc: {
      'zh-Hans': "从辛普森案切入，读懂美国宪法与司法制度的底层逻辑。",
      'zh-Hant': "從辛普森案切入，讀懂美國憲法與司法制度的底層邏輯。",
      en: "Starting from the O.J. Simpson case, understanding the underlying logic of the U.S. Constitution and judicial system.",
      ko: "심프슨 사건을 실마리로 미국 헌법과 사법 제도의 근본 논리를 읽는다.",
      ja: "シンプソン事件を切り口に、アメリカ憲法と司法制度の根本の論理を読み解く。"
    },
    cover:  "covers/25708714.jpg",
    url:    "https://book.douban.com/subject/25708714/",
  },
  {
    title:  "跨文化沟通力",
    author: "艾琳·梅耶",
    year:   "2022",
    cat:    "社会科学",
    rating: "8.2",
    desc: {
      'zh-Hans': "用大量案例讲透文化差异，学会在跨文化场景中有效沟通。",
      'zh-Hant': "用大量案例講透文化差異，學會在跨文化場景中有效溝通。",
      en: "Through numerous cases, explaining cultural differences and learning to communicate effectively across cultures.",
      ko: "다양한 사례로 문화적 차이를 설명하고 문화 간 상황에서 효과적으로 소통하는 법을 배운다.",
      ja: "多数の事例で文化の違いを解き、異文化の場で効果的にコミュニケーションする方法を学ぶ。"
    },
    cover:  "covers/35779257.jpg",
    url:    "https://book.douban.com/subject/35779257/",
  },
  {
    title:  "刘擎西方现代思想讲义",
    author: "刘擎",
    year:   "2021",
    cat:    "社会科学",
    rating: "9.2",
    desc: {
      'zh-Hans': "一张现代思想的地图，读懂我们为何成为今天的自己。",
      'zh-Hant': "一張現代思想的地圖，讀懂我們為何成為今天的自己。",
      en: "A map of modern thought for understanding why we became who we are today.",
      ko: "현대 사상의 지도로 우리가 오늘의 우리가 된 이유를 읽는다.",
      ja: "現代思想の地図として、なぜ私たちが今日の自分になったのかを読み解く。"
    },
    cover:  "covers/35313227.jpg",
    url:    "https://book.douban.com/subject/35313227/",
  },

  /* ===== 自助 ===== */
  {
    title:  "我为什么要听你的",
    author: "伊莎贝尔·娜扎雷-阿加",
    year:   "2022",
    cat:    "自助",
    rating: "7.0",
    desc: {
      'zh-Hans': "见招拆招的说服力指南，读懂影响力背后的心理机制。",
      'zh-Hant': "見招拆招的說服力指南，讀懂影響力背後的心理機制。",
      en: "A practical guide to persuasion, decoding the psychology behind influence.",
      ko: "상황에 맞춰 대응하는 설득 가이드, 영향력 뒤의 심리 메커니즘을 읽는다.",
      ja: "その場その場で効く説得の指南書、影響力の背後にある心理の仕組みを読み解く。"
    },
    cover:  "covers/36006293.jpg",
    url:    "https://book.douban.com/subject/36006293/",
  },
  {
    title:  "高效能法则",
    author: "阿里·阿布达尔（Ali Abdaal）",
    year:   "2024",
    cat:    "自助",
    rating: "7.1",
    desc: {
      'zh-Hans': "以研究为底的生产力科学，把效率变成可以练习的技能。",
      'zh-Hant': "以研究為底的生產力科學，把效率變成可以練習的技能。",
      en: "Research-backed productivity science that turns efficiency into a trainable skill.",
      ko: "연구에 바탕을 둔 생산성 과학으로 효율을 연습 가능한 기술로 만든다.",
      ja: "研究に基づく生産性の科学で、効率を練習できるスキルに変える。"
    },
    cover:  "covers/37162402.jpg",
    url:    "https://book.douban.com/subject/37162402/",
  },
  {
    title:  "掌控习惯",
    author: "詹姆斯·克利尔",
    year:   "2023",
    cat:    "自助",
    rating: "8.6",
    desc: {
      'zh-Hans': "从习惯回路出发，用微小改变积累长期的复利。",
      'zh-Hant': "從習慣迴路出發，用微小改變積累長期的複利。",
      en: "Starting from the habit loop, accumulating long-term compound gains through tiny changes.",
      ko: "습관 회로에서 출발해 작은 변화로 장기적인 복리 효과를 쌓는다.",
      ja: "習慣のループから出発し、小さな変化で長期的な複利を積み上げる。"
    },
    cover:  "covers/36607425.jpg",
    url:    "https://book.douban.com/subject/36607425/",
  },
  {
    title:  "上瘾式学习",
    author: "安川康介",
    year:   "2025",
    cat:    "自助",
    rating: "7.9",
    desc: {
      'zh-Hans': "把让人上瘾的机制用在正向学习上，让坚持变得自然。",
      'zh-Hant': "把讓人上癮的機制用在正向學習上，讓堅持變得自然。",
      en: "Applying addictive mechanics to positive learning so that persistence comes naturally.",
      ko: "중독을 부르는 메커니즘을 긍정적 학습에 활용해 꾸준함을 자연스럽게 만든다.",
      ja: "中毒性の仕組みを健全な学習に活かし、継続を自然なものにする。"
    },
    cover:  "covers/37311083.jpg",
    url:    "https://book.douban.com/subject/37311083/",
  },
  {
    title:  "活出生命的意义",
    author: "维克多·弗兰克",
    year:   "2010",
    cat:    "自助",
    rating: "8.5",
    desc: {
      'zh-Hans': "集中营幸存者的意义治疗，回答人为什么而活。",
      'zh-Hant': "集中營倖存者的意義治療，回答人為什麼而活。",
      en: "A concentration camp survivor's logotherapy, answering why humans live.",
      ko: "강제수용소 생존자의 의미치료, 인간은 왜 사는가에 답한다.",
      ja: "強制収容所生存者の意味治療、人間はなぜ生きるのかに答える。"
    },
    cover:  "covers/5330333.jpg",
    url:    "https://book.douban.com/subject/5330333/",
  },
  {
    title:  "你要如何衡量你的人生",
    author: "克莱顿·克里斯坦森 等",
    year:   "2018",
    cat:    "自助",
    rating: "7.7",
    desc: {
      'zh-Hans': "把管理学的思考框架用在人生选择上。",
      'zh-Hant': "把管理學的思考框架用在人生選擇上。",
      en: "Applying management thinking frameworks to life's choices.",
      ko: "경영학의 사고 틀을 인생 선택에 적용한다.",
      ja: "経営学の思考フレームを人生の選択に活かす。"
    },
    cover:  "covers/30218245.jpg",
    url:    "https://book.douban.com/subject/30218245/",
  },

  /* ===== 历史 ===== */
  {
    title:  "崖山",
    author: "张明扬",
    year:   "2024",
    cat:    "历史",
    rating: "8.4",
    desc: {
      'zh-Hans': "从崖山之战切入南宋末路，看党争如何葬送一个王朝。",
      'zh-Hant': "從崖山之戰切入南宋末路，看黨爭如何葬送一個王朝。",
      en: "From the Battle of Yamen to the end of the Southern Song, how factional strife doomed a dynasty.",
      ko: "애산 전투를 실마리로 남송의 말로를 따라가며 당쟁이 한 왕조를 어떻게 망쳤는지 본다.",
      ja: "崖山の戦いから南宋の末路をたどり、党争が王朝をどう葬ったかを見る。"
    },
    cover:  "covers/36903786.jpg",
    url:    "https://book.douban.com/subject/36903786/",
  },
  {
    title:  "夹缝中的总督",
    author: "鞠海",
    year:   "2024",
    cat:    "历史",
    rating: "8.2",
    desc: {
      'zh-Hans': "以日记材料还原晚清总督的处境，在夹缝中看见历史的复杂。",
      'zh-Hant': "以日記材料還原晚清總督的處境，在夾縫中看見歷史的複雜。",
      en: "Reconstructing the predicament of late-Qing governors through diaries, seeing history's complexity in the cracks.",
      ko: "일기 자료로 늦은 청나라 총독의 처지를 재현하고 틈바구니에서 역사의 복잡성을 본다.",
      ja: "日記の資料から清末総督の置かれた状況を再現し、狭間にある歴史の複雑さを見る。"
    },
    cover:  "covers/36913361.jpg",
    url:    "https://book.douban.com/subject/36913361/",
  },
  {
    title:  "亢奋战",
    author: "诺曼·奥勒",
    year:   "2018",
    cat:    "历史",
    rating: "8.2",
    desc: {
      'zh-Hans': "纳粹德国的毒品史，揭开第三帝国不为人知的一面。",
      'zh-Hant': "納粹德國的毒品史，揭開第三帝國不為人知的一面。",
      en: "A drug history of Nazi Germany, revealing the lesser-known side of the Third Reich.",
      ko: "나치 독일의 마약 역사, 제3제국의 잘 알려지지 않은 면을 드러낸다.",
      ja: "ナチス・ドイツの薬物史、第三帝国の知られざる一面を暴く。"
    },
    cover:  "covers/30230911.jpg",
    url:    "https://book.douban.com/subject/30230911/",
  },

  /* ===== 商业 ===== */
  {
    title:  "精益创业实战（原书第3版）",
    author: "阿什·莫瑞亚（Ash Maurya）",
    year:   "2023",
    cat:    "商业",
    rating: "8.8",
    desc: {
      'zh-Hans': "把精益创业方法落到实操，适合边读边验证自己的商业想法。",
      'zh-Hant': "把精益創業方法落到實操，適合邊讀邊驗證自己的商業想法。",
      en: "Putting lean startup methods into practice, ideal for testing your business ideas as you read.",
      ko: "린 스타트업 방법을 실제 실행에 옮기기 위해, 읽으면서 자신의 사업 아이디어를 검증하기에 적합하다.",
      ja: "リーン・スタートアップの方法を実践に落とし込み、読みながら自分の事業アイデアを検証するのに最適。"
    },
    cover:  "covers/36627663.jpg",
    url:    "https://book.douban.com/subject/36627663/",
  },
  {
    title:  "创新十型",
    author: "拉里·基利 等",
    year:   "2014",
    cat:    "商业",
    rating: "8.0",
    desc: {
      'zh-Hans': "从产品到商业模式，用十种创新类型系统盘点企业的创新机会。",
      'zh-Hant': "從產品到商業模式，用十種創新類型系統盤點企業的創新機會。",
      en: "From product to business model, systematically mapping a company's innovation opportunities through ten types.",
      ko: "제품부터 비즈니스 모델까지 열 가지 혁신 유형으로 기업의 혁신 기회를 체계적으로 살핀다.",
      ja: "製品からビジネスモデルまで、10のイノベーション類型で企業のイノベーション機会を体系的に整理する。"
    },
    cover:  "covers/25963553.jpg",
    url:    "https://book.douban.com/subject/25963553/",
  },
  {
    title:  "营销管理（第16版·精简版）",
    author: "菲利普·科特勒 等",
    year:   "2024",
    cat:    "商业",
    rating: "8.1",
    desc: {
      'zh-Hans': "一册浓缩的营销知识小百科，框架清晰、随查随用。",
      'zh-Hant': "一冊濃縮的行銷知識小百科，框架清晰、隨查隨用。",
      en: "A compact encyclopedia of marketing knowledge, with clear frameworks for quick reference.",
      ko: "마케팅 지식을 압축한 소형 백과사전, 체계가 명확하고 필요할 때 바로 찾아 쓸 수 있다.",
      ja: "マーケティング知識を凝縮した小型百科事典、枠組みが明確で必要なときにすぐ引ける。"
    },
    cover:  "covers/37023125.jpg",
    url:    "https://book.douban.com/subject/37023125/",
  },
  {
    title:  "精益创业（全新修订版）",
    author: "埃里克·莱斯（Eric Ries）",
    year:   "2026",
    cat:    "商业",
    desc: {
      'zh-Hans': "精益创业的原典修订版，用最小可行产品验证真正的需求。",
      'zh-Hant': "精益創業的原典修訂版，用最小可行產品驗證真正的需求。",
      en: "The revised original of lean startup, validating real needs with a minimum viable product.",
      ko: "린 스타트업의 원전 개정판, 최소 기능 제품으로 진짜 수요를 검증한다.",
      ja: "リーン・スタートアップの原典改訂版、最小限の実行可能製品で本当のニーズを検証する。"
    },
    cover:  "covers/38438987.jpg",
    url:    "https://book.douban.com/subject/38438987/",
  },
  {
    title:  "如何快速了解一个行业",
    author: "肖璟",
    year:   "2025",
    cat:    "商业",
    rating: "8.3",
    desc: {
      'zh-Hans': "一套快速摸清陌生行业的方法，从产业链到关键问题。",
      'zh-Hant': "一套快速摸清陌生行業的方法，從產業鏈到關鍵問題。",
      en: "A method for quickly getting up to speed on an unfamiliar industry, from value chain to key questions.",
      ko: "낯선 산업을 빠르게 파악하는 방법, 산업 사슬에서 핵심 질문까지.",
      ja: "見慣れない業界を短期間で把握する方法、産業チェーンから鍵となる問いまで。"
    },
    cover:  "covers/37496051.jpg",
    url:    "https://book.douban.com/subject/37496051/",
  },
  {
    title:  "重塑 品牌设计及IP打造流程全解析",
    author: "何亚龙",
    cat:    "商业",
    desc: {
      'zh-Hans': "品牌设计与IP打造的完整案例拆解，可照着做的方法论。",
      'zh-Hant': "品牌設計與IP打造的完整案例拆解，可照著做的方法論。",
      en: "A full case breakdown of brand design and IP building, with a methodology you can follow.",
      ko: "브랜드 디자인과 IP 구축의 완전한 사례 분석, 따라 할 수 있는 방법론.",
      ja: "ブランドデザインとIPづくりの完全な事例分解、そのまま実践できる方法論。"
    },
    cover:  "covers/36418708.jpg",
    url:    "https://book.douban.com/subject/36418708/",
  },
  {
    title:  "学习变现",
    author: "清水久三子",
    year:   "2021",
    cat:    "商业",
    rating: "7.1",
    desc: {
      'zh-Hans': "把学习拆成概念、具体、体系、本质四阶段，让知识产生价值。",
      'zh-Hant': "把學習拆成概念、具體、體系、本質四階段，讓知識產生價值。",
      en: "Breaking learning into four stages — concept, concrete, system, essence — to make knowledge create value.",
      ko: "학습을 개념·구체·체계·본질의 네 단계로 나누어 지식이 가치를 만들게 한다.",
      ja: "学習を概念・具体・体系・本質の四段階に分け、知識が価値を生むようにする。"
    },
    cover:  "covers/35406707.jpg",
    url:    "https://book.douban.com/subject/35406707/",
  },
  {
    title:  "从0到1",
    author: "彼得·蒂尔 / 布莱克·马斯特斯",
    year:   "2015",
    cat:    "商业",
    rating: "7.5",
    desc: {
      'zh-Hans': "从 0 到 1 的创业心法，竞争的本质是创新而非复制。",
      'zh-Hant': "從 0 到 1 的創業心法，競爭的本質是創新而非複製。",
      en: "The art of creating from 0 to 1: competition's essence is innovation, not copying.",
      ko: "0에서 1로 창조하는 창업의 핵심, 경쟁의 본질은 모방이 아니라 혁신이다.",
      ja: "0から1を生む起業の肝、競争の本質は模倣ではなくイノベーションである。"
    },
    cover:  "covers/26297606.jpg",
    url:    "https://book.douban.com/subject/26297606/",
  },

  /* ===== 纪实 ===== */
  {
    title:  "下沉年代",
    author: "乔治·帕克（George Packer）",
    year:   "2021",
    cat:    "纪实",
    rating: "8.4",
    desc: {
      'zh-Hans': "四个普通美国人的四十年，记录一个国家的撕裂与下沉。",
      'zh-Hant': "四個普通美國人的四十年，記錄一個國家的撕裂與下沉。",
      en: "Forty years of four ordinary Americans, documenting a nation's fracture and decline.",
      ko: "네 명의 평범한 미국인의 40년, 한 나라의 균열과 하강을 기록한다.",
      ja: "四人の普通のアメリカ人の40年、一国の断裂と沈降を記録する。"
    },
    cover:  "covers/35230281.jpg",
    url:    "https://book.douban.com/subject/35230281/",
  },

  /* ===== 思考工具 ===== */
  {
    title:  "用数据讲故事 (修订版)",
    author: "Cole Nussbaumer Knaflic",
    year:   "2022",
    cat:    "思考工具",
    rating: "8.3",
    desc: {
      'zh-Hans': "用叙事的方式讲数据，让图表真正说服人。",
      'zh-Hant': "用敘事的方式講數據，讓圖表真正說服人。",
      en: "Telling stories with data so that charts truly persuade.",
      ko: "서사 방식으로 데이터를 전달해 차트가 사람을 진짜로 설득하게 만든다.",
      ja: "物語の手法でデータを語り、グラフが本当に人を説得するようにする。"
    },
    cover:  "covers/36177036.jpg",
    url:    "https://book.douban.com/subject/36177036/",
  },
  {
    title:  "逆算手账",
    author: "小堀纯子（Junko Kobori）",
    year:   "2021",
    cat:    "思考工具",
    rating: "7.0",
    desc: {
      'zh-Hans': "从目标倒推当下，用一本手账把想法变成行动。",
      'zh-Hant': "從目標倒推當下，用一本手帳把想法變成行動。",
      en: "Working backward from goals to the present, using a planner to turn ideas into action.",
      ko: "목표에서 현재를 거꾸로 계산해, 한 권의 수첩으로 아이디어를 행동으로 바꾼다.",
      ja: "目標から現在を逆算し、一冊の手帳でアイデアを行動に変える。"
    },
    cover:  "covers/35408714.jpg",
    url:    "https://book.douban.com/subject/35408714/",
  },
  {
    title:  "搞定",
    author: "戴维·艾伦 等",
    year:   "2020",
    cat:    "思考工具",
    rating: "8.2",
    desc: {
      'zh-Hans': "图解版 GTD，把脑中的事清空、把该做的事落实。",
      'zh-Hant': "圖解版 GTD，把腦中的事清空、把該做的事落實。",
      en: "GTD in illustrations: clear your mind and get things done.",
      ko: "도해판 GTD, 머릿속 일을 비우고 해야 할 일을 실행에 옮긴다.",
      ja: "図解版GTD、頭の中の用事を空にし、やるべきことを実行に移す。"
    },
    cover:  "covers/34978656.jpg",
    url:    "https://book.douban.com/subject/34978656/",
  },

  /* ===== 小说/散文/随笔 ===== */
  {
    title:  "昨日的世界",
    author: "斯蒂芬·茨威格",
    year:   "2010",
    cat:    "小说/散文/随笔",
    rating: "9.5",
    desc: {
      'zh-Hans': "茨威格回忆录，一位知识分子对逝去欧洲的深情回望。",
      'zh-Hant': "茨威格回憶錄，一位知識分子對逝去歐洲的深情回望。",
      en: "Stefan Zweig's memoir, an intellectual's affectionate look back at a lost Europe.",
      ko: "츠바이크의 회고록, 한 지식인이 사라진 유럽을 그리워하며 되돌아본다.",
      ja: "ツヴァイクの回想録、一人の知識人が失われたヨーロッパを慕って振り返る。"
    },
    cover:  "covers/4238162.jpg",
    url:    "https://book.douban.com/subject/4238162/",
  },
  {
    title:  "漫长的中场休息",
    author: "本·方登",
    year:   "2016",
    cat:    "小说/散文/随笔",
    rating: "8.2",
    desc: {
      'zh-Hans': "战火与球场交错的真实故事，写尽青春、天赋与命运。",
      'zh-Hant': "戰火與球場交錯的真實故事，寫盡青春、天賦與命運。",
      en: "A true story where war and the football pitch intersect, capturing youth, talent and fate.",
      ko: "전화와 구장이 교차하는 실화, 청춘·재능·운명을 온전히 그린다.",
      ja: "戦火とサッカー場が交差する実話、青春・才能・運命を描き尽くす。"
    },
    cover:  "covers/26890281.jpg",
    url:    "https://book.douban.com/subject/26890281/",
  },
  {
    title:  "柏青哥",
    author: "李敏金",
    year:   "2019",
    cat:    "小说/散文/随笔",
    rating: "8.4",
    desc: {
      'zh-Hans': "横跨四代人的移民家族史，写一个群体在异乡的挣扎与归属。",
      'zh-Hant': "橫跨四代人的移民家族史，寫一個群體在異鄉的掙扎與歸屬。",
      en: "A four-generation immigrant family saga, depicting a community's struggle and belonging in a foreign land.",
      ko: "4대에 걸친 이민 가족사, 이방인으로서의 고투와 소속감을 그린다.",
      ja: "四世代にわたる移民家族の物語、異郷での苦闘と帰属を描く。"
    },
    cover:  "covers/30424101.jpg",
    url:    "https://book.douban.com/subject/30424101/",
  },
  {
    title:  "象棋的故事",
    author: "斯特凡·茨威格",
    year:   "2016",
    cat:    "小说/散文/随笔",
    rating: "8.9",
    desc: {
      'zh-Hans': "茨威格名篇，写极致孤独中人与自我的对弈。",
      'zh-Hant': "茨威格名篇，寫極致孤獨中人與自我的對弈。",
      en: "A famous Zweig novella about a man playing chess against himself in extreme solitude.",
      ko: "츠바이크의 대표작, 극도의 고독 속에서 자기 자신과 벌이는 체스 대국을 그린다.",
      ja: "ツヴァイクの名作、極限の孤独の中で自分自身とチェスを指す姿を描く。"
    },
    cover:  "covers/26828752.jpg",
    url:    "https://book.douban.com/subject/26828752/",
  },
  {
    title:  "我的精神家园",
    author: "王小波",
    year:   "2017",
    cat:    "小说/散文/随笔",
    rating: "8.9",
    desc: {
      'zh-Hans': "王小波的杂文，理性、幽默地守护思想的自由。",
      'zh-Hant': "王小波的雜文，理性、幽默地守護思想的自由。",
      en: "Wang Xiaobo's essays, rationally and humorously guarding the freedom of thought.",
      ko: "왕샤오보의 잡문, 이성과 유머로 사상의 자유를 지킨다.",
      ja: "王小波のエッセイ、理性とユーモアで思想の自由を守る。"
    },
    cover:  "covers/27156834.jpg",
    url:    "https://book.douban.com/subject/27156834/",
  },
  {
    title:  "一只特立独行的猪",
    author: "王小波",
    year:   "2017",
    cat:    "小说/散文/随笔",
    rating: "8.6",
    desc: {
      'zh-Hans': "以一只不肯驯服的猪，写下对自由与个性的偏爱。",
      'zh-Hant': "以一隻不肯馴服的豬，寫下對自由與個性的偏愛。",
      en: "Through a pig that refuses to be tamed, a preference for freedom and individuality.",
      ko: "길들여지기를 거부하는 돼지를 통해 자유와 개성에 대한 애정을 쓴다.",
      ja: "馴服されることを拒む豚を通して、自由と個性への愛着を綴る。"
    },
    cover:  "covers/27013708.jpg",
    url:    "https://book.douban.com/subject/27013708/",
  },
  {
    title:  "撒哈拉的故事",
    author: "三毛",
    year:   "2011",
    cat:    "小说/散文/随笔",
    rating: "9.3",
    desc: {
      'zh-Hans': "三毛在撒哈拉的生活散文，把荒凉日子过成浪漫传奇。",
      'zh-Hant': "三毛在撒哈拉的生活散文，把荒涼日子過成浪漫傳奇。",
      en: "Sanmao's essays on life in the Sahara, turning barren days into a romantic legend.",
      ko: "산마오의 사하라 생활 에세이, 황량한 나날을 낭만적인 전설로 만든다.",
      ja: "三毛のサハラでの生活エッセイ、荒涼とした日々をロマンチックな伝説に変える。"
    },
    cover:  "covers/6710437.jpg",
    url:    "https://book.douban.com/subject/6710437/",
  },
  {
    title:  "麦田里的守望者",
    author: "J.D.塞林格",
    year:   "2010",
    cat:    "小说/散文/随笔",
    rating: "7.8",
    desc: {
      'zh-Hans': "霍尔顿的青春独白，写成长中的孤独与真诚。",
      'zh-Hant': "霍爾頓的青春獨白，寫成長中的孤獨與真誠。",
      en: "Holden's youthful monologue, capturing the loneliness and sincerity of growing up.",
      ko: "홀든의 청춘 독백, 성장 과정의 외로움과 진실을 그린다.",
      ja: "ホールデンの青春の独白、成長の過程にある孤独と誠実さを描く。"
    },
    cover:  "covers/4894485.jpg",
    url:    "https://book.douban.com/subject/4894485/",
  },
  {
    title:  "第一性原理思考法",
    author: "王晓辉",
    year:   "2026",
    cat:    "思考工具",
    rating: "7.4",
    desc: {
      'zh-Hans': "用第一性原理拆解问题，练习回到最基本的条件再重新推演。",
      'zh-Hant': "用第一性原理拆解問題，練習回到最基本的條件再重新推演。",
      en: "Break a problem down to its basic conditions with first-principles thinking, then reason up again.",
      ko: "제1원리 사고로 문제를 기본 조건까지 쪼개고 다시 추론하는 법을 연습한다.",
      ja: "第一原理で問題を基本条件まで分解し、そこから組み立て直す練習をする。"
    },
    cover:  "covers/38914933.jpg",
    url:    "https://book.douban.com/subject/38914933/",
  },
  {
    title:  "绿色助推",
    author: "卢乐书",
    year:   "2024",
    cat:    "社会科学",
    rating: "",
    desc: {
      'zh-Hans': "用行为经济学的助推思路，看消费端的低碳选择怎么被政策与设计改变。",
      'zh-Hant': "用行為經濟學的助推思路，看消費端的低碳選擇怎麼被政策與設計改變。",
      en: "How behavioral economics and nudges shape low-carbon choices in everyday consumption.",
      ko: "행동경제학의 넛지로 일상 소비의 저탄소 선택이 어떻게 바뀌는지 살펴본다.",
      ja: "行動経済学のナッジで、日常の消費における低炭素な選択がどう変わるかを読み解く。"
    },
    cover:  "covers/37122544.jpg",
    url:    "https://book.douban.com/subject/37122544/",
  },
];
