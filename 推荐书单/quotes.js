/* ============================================================
   推荐书单 · 摘录 数据文件
   ------------------------------------------------------------
   这是书单页「摘录」栏目唯一的数据源。
   新增一条摘录 = 在下面的 QUOTES 数组里加一个对象，
   页面会自动多出一条摘录，无需改动 index.html。

   字段说明：
   - text    必填，摘录正文。按语言写成对象：
               'zh-Hans' 简体 / 'zh-Hant' 繁体 / en / ko / ja
               某语言没写时，自动回退显示简体中文原文。
   - author  必填，出处或作者，同样按语言写成对象。
   ============================================================ */

window.RECOMMEND_QUOTES = [
  {
    text: {
      'zh-Hans': '人类的脑子里，有99%是由别人的语言与观点构成的。属于自己的原创部分只有剩下的那一丁点。所以一个人读过的书，也表明了其脑内想法的历史轨迹。',
      'zh-Hant': '人類的腦子裡，有99%是由別人的語言與觀點構成的。屬於自己的原創部分只有剩下的那一丁點。所以一個人讀過的書，也表明了其腦內想法的歷史軌跡。',
      en: 'Ninety-nine percent of what is in a person\'s head is made up of other people\'s words and ideas. What is truly your own is only that tiny remainder. So the books a person has read trace the history of the thoughts in their mind.',
      ko: '사람의 머릿속 99%는 다른 사람의 언어와 관점으로 이루어져 있다. 자신만의 독창적인 부분은 나머지 아주 작은 부분뿐이다. 그래서 한 사람이 읽은 책은 그 사람 머릿속 생각의 역사를 보여준다.',
      ja: '人間の頭の中の99%は、他人の言葉と観点でできている。自分だけのオリジナルな部分は、残りのほんの少しだけだ。だから、その人が読んだ本は、その人の頭の中の考えの歴史を示している。'
    },
    author: {
      'zh-Hans': '上野千鹤子',
      'zh-Hant': '上野千鶴子',
      en: 'Chizuko Ueno',
      ko: '우에노 치즈코',
      ja: '上野千鶴子'
    }
  },
  {
    text: {
      'zh-Hans': '依照一种同时从属于历史无意识以及自我意识与意愿的社会逻辑，每个阶级或阶层都倾向于自我延续。对那些感受到恐惧的人来说，恐惧甚至成了他们存在于世的结构。',
      'zh-Hant': '依照一種同時從屬於歷史無意識以及自我意識與意願的社會邏輯，每個階級或階層都傾向於自我延續。對那些感受到恐懼的人來說，恐懼甚至成了他們存在於世的結構。',
      en: 'According to a social logic that belongs as much to the historical unconscious as to conscious awareness and will, every class or social stratum tends to reproduce itself. For those who feel fear, fear even becomes the very structure of their being in the world.',
      ko: '역사적 무의식과 자각 및 의지에 동시에 속하는 사회적 논리에 따라, 모든 계급이나 계층은 스스로를 지속하려는 경향이 있다. 두려움을 느끼는 사람들에게 두려움은 오히려 그들이 세상에 존재하는 방식의 구조가 되기도 한다.',
      ja: '歴史的無意識と、自意識や意志の両方に属する社会的論理に従って、あらゆる階級・階層は自らを再生産しようとする。恐れを感じる人々にとって、恐れはそのまま世界に存在する仕組みにさえなる。'
    },
    author: {
      'zh-Hans': '迪迪埃·埃里蓬',
      'zh-Hant': '迪迪埃·埃里蓬',
      en: 'Didier Eribon',
      ko: '디디에 에리봉',
      ja: 'ディディエ・エリボン'
    }
  },
  {
    text: {
      'zh-Hans': '一旦你走出第一步，就会发生有趣的事情。你的面前出现一个又一个始料未及的难题。你将邂逅激动人心的机会。你可能发现原先的计划早就落伍了，必须走上一条全新的道路。',
      'zh-Hant': '一旦你走出第一步，就會發生有趣的事情。你的面前出現一個又一個始料未及的難題。你將邂逅激動人心的機會。你可能發現原先的計畫早就落伍了，必須走上一條全新的道路。',
      en: 'Once you take the first step, interesting things begin to happen. One unexpected challenge after another appears before you. You will encounter thrilling opportunities. You may discover that your original plan is long out of date and that you must set off on an entirely new path.',
      ko: '일단 첫걸음을 내디디면 재미있는 일이 벌어진다. 예상치 못한 난제가 하나 또 하나 눈앞에 나타난다. 흥분되는 기회를 만나게 된다. 그리고 원래의 계획이 이미 낡아 버렸다는 것을 발견하고, 전혀 새로운 길을 걸어가야 할지도 모른다.',
      ja: '一歩を踏み出せば、面白いことが起きる。想定外の難題が次々と目の前に現れる。心が躍るような機会に出会うだろう。最初の計画がもう時代遅れだと気づき、まったく新しい道を歩むことになるかもしれない。'
    },
    author: {
      'zh-Hans': '《街头生意经》',
      'zh-Hant': '《街頭生意經》',
      en: 'The Knack',
      ko: 'The Knack',
      ja: 'The Knack'
    }
  },
  {
    text: {
      'zh-Hans': '企业本身不是目的，而是用来创造的工具，一种法律意义上的组织，仅此而已。',
      'zh-Hant': '企業本身不是目的，而是用來創造的工具，一種法律意義上的組織，僅此而已。',
      en: 'A business is not an end in itself, but a tool for creating — a legal entity, and nothing more.',
      ko: '기업 자체는 목적이 아니라 창조를 위한 도구이자, 법률적 의미의 조직일 뿐이다.',
      ja: '企業そのものは目的ではなく、創造のための道具であり、法的な意味での組織にすぎない。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '我们被训练成答案的寻找者，却丧失了问题的定义者的身份。',
      'zh-Hant': '我們被訓練成答案的尋找者，卻喪失了問題的定義者的身份。',
      en: 'We have been trained as seekers of answers, yet we have lost our identity as the definers of questions.',
      ko: '우리는 답을 찾는 사람으로 훈련받았지만, 정작 질문을 정의하는 사람이라는 정체성을 잃어버렸다.',
      ja: '私たちは答えを探す者として訓練される一方で、問いを定義する者という立場を失ってしまった。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '一个人越是习惯于多任务并行（比如一边看剧一边刷手机），当他需要专注于单一任务（比如阅读）时，他感知到的认知成本就越高。换句话说，越是刷屏，就越觉得读书痛苦和费劲。',
      'zh-Hant': '一個人越是習慣於多任務並行（比如一邊看劇一邊刷手機），當他需要專注於單一任務（比如閱讀）時，他感知到的認知成本就越高。換句話說，越是刷屏，就越覺得讀書痛苦和費勁。',
      en: 'The more accustomed a person is to multitasking (say, watching a show while scrolling on their phone), the higher the cognitive cost they perceive when they need to focus on a single task (such as reading). In other words, the more one scrolls, the more painful and laborious reading feels.',
      ko: '한 사람이 멀티태스킹(예: 드라마를 보면서 휴대폰을 스크롤하는 것)에 익숙해질수록, 단일 과제(예: 독서)에 집중해야 할 때 인지하는 인지 비용이 더 높아진다. 다시 말해, 화면을 많이 스크롤할수록 독서가 더 고통스럽고 힘들게 느껴진다.',
      ja: '多任務並行（たとえばドラマを見ながらスマホをスクロールする）に慣れている人ほど、単一の課題（たとえば読書）に集中しなければならないとき、感じる認知コストは高くなる。言い換えれば、スクロールすればするほど、読書は苦しくて疲れるものに感じられる。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '一个需要解药的人，恰恰没有力气去拿解药。',
      'zh-Hant': '一個需要解藥的人，恰恰沒有力氣去拿解藥。',
      en: 'The person who needs the antidote is precisely the one who lacks the strength to reach for it.',
      ko: '해독제가 필요한 사람이 바로 그 해독제를 집어 들 힘이 없는 사람이다.',
      ja: '解毒剤を必要とする人こそ、その解毒剤を手に取る力を持たない。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '设置绝对控制的边界。这是你的地盘，你说了算。不要让市场反馈或流行趋势再次污染你的热情。你在这里的唯一任务，就是保护那个坚持梦想的自己，让他自由、混乱、脆弱地生长。',
      'zh-Hant': '設置絕對控制的邊界。這是你的地盤，你說了算。不要讓市場回饋或流行趨勢再次污染你的熱情。你在這裡的唯一任務，就是保護那個堅持夢想的自己，讓他自由、混亂、脆弱地生長。',
      en: 'Draw the boundary of absolute control. This is your territory, and you call the shots. Do not let market feedback or passing trends contaminate your passion again. Your only task here is to protect the part of you that holds fast to the dream, and let it grow free, messy, and vulnerable.',
      ko: '절대적 통제의 경계를 설정하라. 여기는 네 영역이고, 네가 결정한다. 시장의 반응이나 유행이 다시 네 열정을 오염시키지 마라. 여기서 네 유일한 임무는 꿈을 고수하는 자신을 보호하고, 그가 자유롭고 엉망이며 취약하게 자라도록 하는 것이다.',
      ja: '絶対的なコントロールの境界を引け。ここはお前の領地だ、お前が決める。市場の反応や流行に、再びお前の熱意を汚させるな。ここでのただ一つの任務は、夢を持ち続ける自分を守り、自由で、混沌として、脆弱なまま育つことを許すことだ。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '第一性原理养育的第一个要求，就是停止购买组合包，转而专注于原材料。这意味着父母角色的转变。你不再是教育的采购者，你必须成为教育的工程师。当你发现孩子数学跟不上时，你的第一反应不应该是打听附近的辅导班，而应该是组件拆解：问题出在哪儿？是知识没听懂？还是练习不够？还是反馈不及时？还是他根本就没兴趣？',
      'zh-Hant': '第一性原理養育的第一個要求，就是停止購買組合包，轉而專注於原材料。這意味著父母角色的轉變。你不再是教育的採購者，你必須成為教育的工程師。當你發現孩子數學跟不上時，你的第一反應不應該是打聽附近的輔導班，而應該是組件拆解：問題出在哪兒？是知識沒聽懂？還是練習不夠？還是回饋不及時？還是他根本就沒興趣？',
      en: 'The first requirement of first-principles parenting is to stop buying bundled packages and focus on the raw materials instead. This means a shift in the parent\'s role. You are no longer a purchaser of education—you must become its engineer. When you notice your child falling behind in math, your first reaction should not be to ask around for a nearby tutoring center, but to break the problem into components: Where exactly is the breakdown? Did they fail to grasp the concept? Not enough practice? Feedback that arrived too late? Or no interest at all?',
      ko: '제일원리 육아의 첫 번째 요구는 패키지 상품 구매를 멈추고 원재료에 집중하는 것이다. 이는 부모의 역할 변화를 뜻한다. 더 이상 교육의 구매자가 아니라 교육의 엔지니어가 되어야 한다. 아이의 수학이 뒤처지는 것을 발견했을 때, 첫 반응은 주변 학원을 알아보는 것이 아니라 부품 분해여야 한다. 문제는 어디에서 생겼는가? 개념을 이해하지 못한 것인가? 연습이 부족한 것인가? 피드백이 너무 늦은 것인가? 아니면 아예 흥미가 없는 것인가?',
      ja: '第一原理による育児の最初の要件は、セット商品を買うのをやめ、原材料に集中することだ。これは親の役割の転換を意味する。あなたはもう教育の調達者ではない。教育のエンジニアにならなければならない。子どもの数学がつまずいていると気づいたとき、最初の反応は近くの塾を探すことではなく、部品への分解でなければならない。問題はどこにあるのか？理解できていないのか？練習が足りないのか？フィードバックが遅すぎたのか？あるいは最初から興味がないのか？'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '做自己工作的总工程师\n对于每个任务，问自己三个问题：\n（第一性原理）这个任务真正要解决的问题是什么？\n（垂直整合）这个任务的上游和下游是谁？我如何整合它们？\n（敏捷迭代）我如何用最小成本获得最快反馈？',
      'zh-Hant': '做自己工作的總工程師\n對於每個任務，問自己三個問題：\n（第一性原理）這個任務真正要解決的問題是什麼？\n（垂直整合）這個任務的上游和下游是誰？我如何整合它們？\n（敏捷迭代）我如何用最小成本獲得最快回饋？',
      en: 'Be the chief engineer of your own work.\nFor every task, ask three questions:\n(First principles) What problem is this task really trying to solve?\n(Vertical integration) Who are upstream and downstream of this task? How do I integrate them?\n(Agile iteration) How do I get the fastest feedback at the lowest cost?',
      ko: '자기 일의 총엔지니어가 되라.\n모든 과제에 세 가지 질문을 던져라:\n(제일원리) 이 과제가 정말 해결하려는 문제는 무엇인가?\n(수직 통합) 이 과제의 상류와 하류는 누구인가? 어떻게 통합할 것인가?\n(애자일 반복) 최소 비용으로 가장 빠른 피드백을 어떻게 얻을 것인가?',
      ja: '自分の仕事の総エンジニアになれ。\nすべての任務に三つの問いを投げかけろ：\n（第一原理）この任務が本当に解決すべき問題は何か？\n（垂直統合）この任務の上流と下流は誰か？どう統合するか？\n（アジャイル反復）最小のコストで最も速いフィードバックをどう得るか？'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '一个伟大的计划之所以死在起点，不是因为它太大，而是因为它太真。它过早地、赤裸地暴露了它与当下现实的巨大鸿沟，从而激起了现实世界最本能的防御反应。',
      'zh-Hant': '一個偉大的計畫之所以死在起點，不是因為它太大，而是因為它太真。它過早地、赤裸地暴露了它與當下現實的巨大鴻溝，從而激起了現實世界最本能的防禦反應。',
      en: 'A great plan dies at the starting line not because it is too big, but because it is too true. It exposes—too early and too nakedly—the enormous gulf between itself and present reality, and so provokes the real world\u2019s most instinctive defensive reaction.',
      ko: '위대한 계획이 출발점에서 죽는 것은 너무 크기 때문이 아니라, 너무 진실하기 때문이다. 그것은 현재 현실과의 거대한 간극을 너무 이르고 너무 적나라하게 드러내어, 현실 세계의 가장 본능적인 방어 반응을 불러일으킨다.',
      ja: '偉大な計画が出発点で死ぬのは、大きすぎるからではない。真実すぎるからだ。それは現在の現実との巨大な隔たりを、あまりに早く、あまりにむき出しにさらし、現実世界の最も本能的な防衛反応を引き起こす。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '夺回掌控力，建立自己的深度工作架构\n数据：建立主权信息流（取代被动投喂）\n算力：建造认知超级工厂（取代零散算力）\n算法：执行价值优先算法（取代响应式算法）\n部署：交付有形的价值包（取代蒸发的精力）',
      'zh-Hant': '奪回掌控力，建立自己的深度工作架構\n數據：建立主權資訊流（取代被動餵養）\n算力：建造認知超級工廠（取代零散算力）\n演算法：執行價值優先演算法（取代響應式演算法）\n部署：交付有形的價值包（取代蒸發的精力）',
      en: 'Reclaim control and build your own deep-work architecture.\nData: Build a sovereign information stream (replacing passive feeding).\nCompute: Construct a cognitive super-factory (replacing scattered compute).\nAlgorithm: Run a value-first algorithm (replacing a reactive one).\nDeployment: Deliver tangible value packages (replacing evaporating energy).',
      ko: '통제력을 되찾고, 자신의 깊은 작업 아키텍처를 구축하라.\n데이터: 주권 있는 정보 흐름 구축 (수동적 공급 대체).\n연산력: 인지 슈퍼 팩토리 건설 (흩어진 연산력 대체).\n알고리즘: 가치 우선 알고리즘 실행 (반응형 알고리즘 대체).\n배포: 유형의 가치 패키지 전달 (증발하는 에너지 대체).',
      ja: 'コントロールを取り戻し、自分のディープワーク・アーキテクチャを築け。\nデータ：主権ある情報フローを築く（受け身の供給に代えて）。\n算力：認知スーパーファクトリーを造る（散発的な算力に代えて）。\nアルゴリズム：価値優先アルゴリズムを動かす（リアクティブなアルゴリズムに代えて）。\nデプロイ：有形の価値パッケージを届ける（蒸発する精力に代えて）。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '杀死巨龙的，往往不是更强的勇士，而是一种它无法适应的新气候。',
      'zh-Hant': '殺死巨龍的，往往不是更強的勇士，而是一種它無法適應的新氣候。',
      en: 'What kills the dragon is rarely a stronger warrior, but a new climate it cannot adapt to.',
      ko: '용을 죽이는 것은 더 강한 전사가 아니라, 적응할 수 없는 새로운 기후인 경우가 많다.',
      ja: 'ドラゴンを殺すのは、より強い勇士ではなく、適応できない新しい気候であることが多い。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '马斯克5步法：可拆卸的思维工具箱\n质疑：用质疑去审视默认选项，无论是在工作中，还是在生活中\n删减：用删减去管理精力，删除高频的痛苦，删除无效的麻木\n简化：用简化去封装重复劳动，无论是excel模板，还是沟通话术\n加速：用加速去迭代反馈，无论是方案草稿，还是人生试错\n自动化：用自动化去锁定收益，无论是储蓄，还是习惯',
      'zh-Hant': '馬斯克5步法：可拆卸的思維工具箱\n質疑：用質疑去審視默認選項，無論是在工作中，還是在生活中\n刪減：用刪减去管理精力，刪除高頻的痛苦，刪除無效的麻木\n簡化：用簡化去封裝重複勞動，無論是excel模板，還是溝通話術\n加速：用加速去疊代回饋，無論是方案草稿，還是人生試錯\n自動化：用自動化去鎖定收益，無論是儲蓄，還是習慣',
      en: 'Musk\u2019s 5-step method: a detachable thinking toolkit\nQuestion: Use questioning to examine default options, whether at work or in life\nSubtract: Use subtraction to manage energy — remove high-frequency pain, remove ineffective numbness\nSimplify: Use simplification to package repetitive work, whether Excel templates or communication scripts\nAccelerate: Use acceleration to iterate feedback, whether draft proposals or trial and error in life\nAutomate: Use automation to lock in gains, whether savings or habits',
      ko: '머스크의 5단계 방법: 분해 가능한 사고 도구 상자\n의문: 의문으로 기본 선택지를 점검하라. 일에서든 삶에서든\n삭제: 삭제로 에너지를 관리하라. 잦은 고통을 없애고, 무의미한 마비를 없애라\n단순화: 단순화로 반복 노동을 패키지화하라. 엑셀 템플릿이든 소통 스크립트든\n가속: 가속으로 피드백을 반복하라. 제안 초안이든 인생의 시행착오든\n자동화: 자동화로 이득을 고정하라. 저축이든 습관이든',
      ja: 'マスクの5ステップ法：分解可能な思考のツールボックス\n疑う：疑いによって既定の選択肢を見直す。仕事でも生活でも\n削る：削ることで精力を管理する。高頻度の痛みを消し、無効な麻痺を消す\n単純化：単純化で繰り返し作業をパッケージにする。Excelテンプレートでもコミュニケーションの型でも\n加速：加速でフィードバックを反復する。企画の草稿でも人生の試行錯誤でも\n自動化：自動化でリターンを確定させる。貯金でも習慣でも'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '在场，是主动要求进入充满摩擦力、混乱和真实细节的物理世界。',
      'zh-Hant': '在場，是主動要求進入充滿摩擦力、混亂和真實細節的物理世界。',
      en: 'Presence is actively asking to enter the physical world, with all its friction, chaos, and real detail.',
      ko: '현전(在場)이란 마찰과 혼란과 실제 세부 사항으로 가득한 물리적 세계에 들어가기를 스스로 요구하는 것이다.',
      ja: '在場とは、摩擦と混沌と生々しい細部に満ちた物理的な世界へ、自ら進んで入っていくことを求めることだ。'
    },
    author: {
      'zh-Hans': '《第一性原理思考法》',
      'zh-Hant': '《第一性原理思考法》',
      en: 'First Principles Thinking',
      ko: '제일원리 사고법',
      ja: '第一原理思考法'
    }
  },
  {
    text: {
      'zh-Hans': '在互联网上，1%的人创作，9%的人贡献，90%的人消费。',
      'zh-Hant': '在網際網路上，1%的人創作，9%的人貢獻，90%的人消費。',
      en: 'On the internet, 1% of people create, 9% contribute, and 90% consume.',
      ko: '인터넷에서 1%는 창작하고, 9%는 기여하며, 90%는 소비한다.',
      ja: 'インターネットでは、1%が創作し、9%が貢献し、90%が消費する。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '人们已经有足够多的问题，而极简主义创业者的作用就是帮助他们解决一个。',
      'zh-Hant': '人們已經有足夠多的問題，而極簡主義創業者的作用就是幫助他們解決一個。',
      en: 'People already have more than enough problems, and the role of the minimalist entrepreneur is to help them solve one.',
      ko: '사람들은 이미 충분히 많은 문제를 안고 있고, 극소주의 창업자의 역할은 그중 하나를 해결하도록 돕는 것이다.',
      ja: '人々はもう十分すぎるほどの問題を抱えている。ミニマリスト起業家の役割は、その中の一つを解決する手助けをすることだ。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '社区引向问题，问题引向产品，产品带来生意。',
      'zh-Hant': '社區引向問題，問題引向產品，產品帶來生意。',
      en: 'Community leads to problems, problems lead to products, and products lead to business.',
      ko: '커뮤니티는 문제로 이어지고, 문제는 제품으로 이어지며, 제품은 사업으로 이어진다.',
      ja: 'コミュニティは問題へと導き、問題は製品へと導き、製品はビジネスをもたらす。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '不要问：你愿意花钱买我这个产品吗？\n而要问：为什么你一直没能解决这个问题？',
      'zh-Hant': '不要問：你願意花錢買我這個產品嗎？\n而要問：為什麼你一直沒能解決這個問題？',
      en: 'Don\'t ask: Will you pay for my product?\nAsk instead: Why have you been unable to solve this problem all along?',
      ko: '묻지 마라: 내 제품에 돈을 지불하겠는가?\n대신 물어라: 왜 지금까지 이 문제를 해결하지 못했는가?',
      ja: '聞くな：この製品にお金を払ってくれるか？\nそうではなく聞け：なぜ今までこの問題を解決できなかったのか？'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '陌生人购买产品，主要是因为客户在传播生意和产品的口碑，而不是因为他们看到了广告。',
      'zh-Hant': '陌生人購買產品，主要是因為客戶在傳播生意和產品的口碑，而不是因為他們看到了廣告。',
      en: 'Strangers buy a product mainly because customers are spreading word of mouth about the business and its product, not because they saw an ad.',
      ko: '낯선 사람이 제품을 구매하는 것은 주로 광고를 보았기 때문이 아니라, 고객이 그 사업과 제품의 입소문을 퍼뜨리고 있기 때문이다.',
      ja: '見知らぬ人が製品を買うのは、広告を見たからではなく、顧客がその事業と製品の評判を伝えているからだ。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '人们不会回你消息，人们会说“不”，但是不时就会有人感兴趣，说“好”。但如果你前面没有经历那么多的“不”，就不会有这样的机会。',
      'zh-Hant': '人們不會回你訊息，人們會說「不」，但是不時就會有人感興趣，說「好」。但如果你前面沒有經歷那麼多的「不」，就不會有這樣的機會。',
      en: 'People won\'t reply to you, people will say no—but every now and then someone gets interested and says yes. Yet without all those noes before it, that opportunity would never come.',
      ko: '사람들은 답하지 않고, "아니오"라고 말한다. 하지만 때때로 관심을 보이며 "좋다"고 말하는 사람이 나타난다. 다만 그 전에 수많은 "아니오"를 겪지 않았다면, 그런 기회는 오지 않는다.',
      ja: '人々は返信せず、「いや」と言う。でも時々、興味を持って「いいよ」と言う人が現れる。ただ、その前にあれだけ多くの「いや」を経験していなければ、そんな機会は訪れない。'
    },
    author: {
      'zh-Hans': '《小而美：持续盈利的经营法则》',
      'zh-Hant': '《小而美：持續獲利的經營法則》',
      en: 'Company of One',
      ko: 'Company of One',
      ja: 'Company of One'
    }
  },
  {
    text: {
      'zh-Hans': '今天的数字化运营已经通过核心产品的研发以及用户体验等工作获得更快速的业务成长。特别在用户的留存上，需要提高各个环节的转化效率，同时在各种渠道上进行优化，迅速用数据找到优化的方式，不断进化和迭代。因此，未来的数字化运营，将不再单纯以市场营销为核心，而是贯穿整个客户生命周期，通过各个部门间的协作为客户提供一个整体的、持续的最佳体验。',
      'zh-Hant': '今天的數位化營運已經透過核心產品的研發以及使用者體驗等工作獲得更快速的業務成長。特別在使用者的留存上，需要提高各個環節的轉化效率，同時在各種通路上進行優化，迅速用數據找到優化的方式，不斷進化和迭代。因此，未來的數位化營運，將不再單純以市場行銷為核心，而是貫穿整個客戶生命週期，透過各個部門間的協作為客戶提供一個整體的、持續的最佳體驗。',
      en: 'Today\'s digital operations already drive faster business growth through core product development and user experience work. User retention in particular calls for higher conversion efficiency at every stage, optimization across channels, and rapid, data-driven discovery of how to improve — with continuous evolution and iteration. The digital operations of the future, therefore, will no longer center solely on marketing; they will span the entire customer lifecycle, with departments collaborating to deliver an integrated, consistently excellent experience.',
      ko: '오늘날의 디지털 운영은 핵심 제품 개발과 사용자 경험 개선 등을 통해 더 빠른 비즈니스 성장을 거두고 있다. 특히 사용자 유지 측면에서는 각 단계의 전환 효율을 높이고, 다양한 채널을 최적화하며, 데이터를 활용해 개선 방식을 신속히 찾아내 지속적으로 진화하고 반복해야 한다. 따라서 미래의 디지털 운영은 더 이상 마케팅만을 핵심으로 삼지 않고, 고객 생애 주기 전체에 걸쳐 부서 간 협력을 통해 고객에게 통합적이고 지속적인 최적의 경험을 제공할 것이다.',
      ja: '今日のデジタル運用は、中核製品の開発やユーザー体験の改善などによって、より速い事業成長を実現している。特にユーザーの定着については、各段階の転換効率を高めるとともに、あらゆるチャネルで最適化を行い、データをもとに改善策を迅速に見つけ、進化と反復を続ける必要がある。したがって、今後のデジタル運用はもはやマーケティングだけを中心とするのではなく、顧客のライフサイクル全体にわたり、部門間の連携によって顧客に一貫した、継続的な最良の体験を提供するものとなる。'
    },
    author: {
      'zh-Hans': '《增长黑客》',
      'zh-Hant': '《增長黑客》',
      en: 'Growth Hacker',
      ko: '그로스 해커',
      ja: 'グロースハッカー'
    }
  },
  {
    text: {
      'zh-Hans': '倒金字塔结构：最重要的信息位于最顶端（常用于新闻行业）',
      'zh-Hant': '倒金字塔結構：最重要的資訊位於最頂端（常用於新聞行業）',
      en: 'The inverted pyramid structure: the most important information goes at the very top (a common structure in journalism).',
      ko: '거꾸로 된 피라미드 구조: 가장 중요한 정보를 맨 위에 둔다(언론계에서 흔히 쓰는 방식).',
      ja: '逆ピラミッド構造：最も重要な情報をいちばん上に置く（新聞業界でよく使われる）'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '一篇稿子写得越久，就越容易迷失方向，会变得像盲人摸象一样，只见树木不见森林，最后连文章主旨都给忘了。',
      'zh-Hant': '一篇稿子寫得越久，就越容易迷失方向，會變得像盲人摸象一樣，只見樹木不見森林，最後連文章主旨都給忘了。',
      en: 'The longer you work on a piece of writing, the easier it is to lose your way — like the blind men and the elephant, seeing only the trees and not the forest, until at last you forget the main point of the article altogether.',
      ko: '원고를 오래 쓸수록 방향을 잃기 쉽다. 장님이 코끼리를 만지는 것처럼 나무만 보고 숲은 보지 못하게 되고, 결국에는 글의 주제조차 잊어버린다.',
      ja: '原稿を書き続けるほど、方向を見失いやすくなる。盲人が象を触るように木々ばかり見て森を見ず、最後には記事の主旨そのものを忘れてしまう。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '不确定性（即使是毫不相干的不确定性）会让人决策瘫痪',
      'zh-Hant': '不確定性（即使是毫不相干的不確定性）會讓人決策癱瘓',
      en: 'Uncertainty — even uncertainty that is completely irrelevant — can paralyze decision-making.',
      ko: '불확실성은 (아무리 무관한 불확실성이라도) 사람의 의사결정을 마비시킨다.',
      ja: '不確実性は（たとえまったく関係のない不確実性でも）人の意思決定を麻痺させる。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '要想有效运用统计数字，请务必把握这个关键道理。统计数据本身多半没有意义，统计数据应该用来阐明某种关联。重要的是要让人记住这种关联，而不是数字本身。',
      'zh-Hant': '要想有效運用統計數字，請務必把握這個關鍵道理。統計數據本身多半沒有意義，統計數據應該用來闡明某種關聯。重要的是要讓人記住這種關聯，而不是數字本身。',
      en: 'To use statistics effectively, you must grasp this key principle: statistics are mostly meaningless in themselves; they should be used to illuminate a connection. What matters is that people remember the connection, not the numbers.',
      ko: '통계를 효과적으로 활용하려면 이 핵심 원칙을 반드시 기억해야 한다. 통계 그 자체는 대부분 아무 의미가 없으며, 통계는 어떤 연관성을 밝히는 데 쓰여야 한다. 중요한 것은 숫자 자체가 아니라 사람들이 그 연관성을 기억하도록 만드는 것이다.',
      ja: '統計数字を効果的に使うには、この重要な原則をしっかり押さえなければならない。統計そのものはたいてい意味を持たない。統計は何らかの関連を明らかにするために使うべきだ。大切なのは数字そのものではなく、その関連を人に覚えてもらうことである。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '如果我们想要传达的信息无法从纷乱无序中突出重围，吸引他人的注意，那就无法获得成功。',
      'zh-Hant': '如果我們想要傳達的訊息無法從紛亂無序中突出重圍，吸引他人的注意，那就無法獲得成功。',
      en: 'If the message we want to convey cannot break through the clutter and chaos to capture the attention of others, then we cannot succeed.',
      ko: '우리가 전달하려는 메시지가 혼란과 무질서 속에서 두각을 나타내 다른 사람의 주의를 끌지 못한다면, 우리는 성공할 수 없다.',
      ja: '伝えたいメッセージが混沌とした中から抜け出して人々の注意を引くことができなければ、私たちは成功できない。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '要让学生投入某个新主题，你就得先点出一些他们已知的事情。',
      'zh-Hant': '要讓學生投入某個新主題，你就得先點出一些他們已知的事情。',
      en: 'To get students engaged with a new topic, you have to point out something they already know first.',
      ko: '학생들이 새로운 주제에 몰입하게 하려면, 먼저 그들이 이미 알고 있는 것을 짚어 주어야 한다.',
      ja: '学生を新しいテーマに引き込むには、まず彼らがすでに知っていることを指摘する必要がある。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '让顾客自己去验证某个说法，这项挑战就是一种“可检验性认证”。可检验性认证是威力极强的可信增强剂，因为它本质上是让你的听众“先试再买”。',
      'zh-Hant': '讓顧客自己去驗證某個說法，這項挑戰就是一種「可檢驗性認證」。可檢驗性認證是威力極強的可信增強劑，因為它本質上是讓你的聽眾「先試再買」。',
      en: 'Challenging customers to verify a claim for themselves is a form of "testability credential." A testability credential is a powerful credibility booster, because it essentially lets your audience "try before they buy."',
      ko: '고객이 직접 어떤 주장을 검증해 보도록 하는 도전은 일종의 "검증 가능성 인증"이다. 검증 가능성 인증은 청중에게 "먼저 써 보고 나서 사게" 하기 때문에 매우 강력한 신뢰도 강화제다.',
      ja: '顧客自身に主張を検証させるような挑戦は、いわば「検証可能性の証明」である。検証可能性の証明は、聞き手に「試してから買う」ことを実質的に促すため、極めて強力な信頼性の強化剤である。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '有些事我们记得比较清楚，可能是因为它们唤起我们比较多的情感，而不是因为它们常发生；也可能是因为媒体报道得比较多（或许是它们有比较生动的画面），而不是因为它们比较普遍。“可获得性偏差”常会误导我们的直觉，让我们把不寻常的事当作寻常，把不可能的事当作可能。',
      'zh-Hant': '有些事我們記得比較清楚，可能是因為它們喚起我們比較多的情感，而不是因為它們常發生；也可能是因為媒體報道得比較多（或許是它們有比較生動的畫面），而不是因為它們比較普遍。「可獲得性偏差」常會誤導我們的直覺，讓我們把不尋常的事當作尋常，把不可能的事當作可能。',
      en: 'Some things we remember more clearly may be because they evoke more emotion in us, not because they happen often; or because the media covers them more (perhaps because they have more vivid images), not because they are more common. "Availability bias" often misleads our intuition, causing us to treat the unusual as usual and the impossible as possible.',
      ko: '어떤 일을 더 또렷이 기억하는 것은 그 일이 자주 일어나서가 아니라 우리의 감정을 더 많이 자극하기 때문일 수 있고, 또 더 흔해서가 아니라 언론이 더 많이 보도해서(아마도 더 생생한 화면이 있어서)일 수 있다. "가용성 편향"은 우리의 직관을 자주 오도하여, 드문 일을 흔한 일로, 불가능한 일을 가능한 일로 착각하게 만든다.',
      ja: 'あることをより鮮明に覚えているのは、それが頻繁に起こるからではなく、私たちの感情を強く呼び起こすからかもしれない。あるいは、より一般的だからではなく、メディアがより多く報道するから(おそらくより生動した映像があるから)かもしれない。「利用可能性バイアス」はしばしば直感を誤らせ、珍しいことを当たり前と、不可能なことを可能だと捉えさせる。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '要让他人关心，我们不一定要捏造情感。事实上，很多创意都是用一种所谓借景生情的手法，将创意与已有的情感产生联结。',
      'zh-Hant': '要讓他人關心，我們不一定要捏造情感。事實上，很多創意都是用一種所謂借景生情的手法，將創意與已有的情感產生連結。',
      en: 'To make others care, we don\'t necessarily have to fabricate emotion. In fact, many ideas use a technique of "borrowing the scene to stir the feeling," linking the idea to emotions that already exist.',
      ko: '다른 사람이 관심을 갖게 하려고 반드시 감정을 만들어 낼 필요는 없다. 실제로 많은 아이디어는 이른바 "경치를 빌려 감정을 불러일으키는" 기법을 통해, 아이디어를 이미 존재하는 감정과 연결한다.',
      ja: '他人に関心を持ってもらうために、情感和造る必要は必ずしもない。実際、多くのアイデアはいわゆる「景を借りて情を生む」という手法で、アイデアをすでに存在する感情と結びつけている。'
    },
    author: {
      'zh-Hans': '《行为设计学：让创意更有黏性》',
      'zh-Hant': '《行為設計學：讓創意更有黏性》',
      en: 'Made to Stick',
      ko: 'Made to Stick',
      ja: 'Made to Stick'
    }
  },
  {
    text: {
      'zh-Hans': '要想学会一件事，就不能什么都学。',
      'zh-Hant': '要想學會一件事，就不能什麼都學。',
      en: 'To learn one thing, you must give up trying to learn everything.',
      ko: '하나를 배우려면 모든 것을 배우려 하지 말아야 한다.',
      ja: '一つのことを学ぶには、何でもかんでも学ぼうとしてはいけない。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '你要是不知道自己想要什么，那就不太可能得到它。',
      'zh-Hant': '你要是不知道自己想要什麼，那就不太可能得到它。',
      en: 'If you don\'t know what you want, you are unlikely to get it.',
      ko: '자신이 무엇을 원하는지 모른다면, 그것을 얻을 가능성은 거의 없다.',
      ja: '自分が何を欲しているか分からなければ、それを手に入れることはまずできない。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '圣诞节收到一把锤子的孩子会发现所有东西都需要敲打。',
      'zh-Hant': '聖誕節收到一把錘子的孩子會發現所有東西都需要敲打。',
      en: 'A child who gets a hammer for Christmas will discover that everything needs hammering.',
      ko: '크리스마스에 망치를 선물받은 아이는 모든 것이 망치로 두드려져야 한다고 발견한다.',
      ja: 'クリスマスにハンマーをもらった子どもは、何にでも叩く必要があると気づく。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '从对方问你的问题中获得你需要的信息。',
      'zh-Hant': '從對方問你的問題中獲得你需要的資訊。',
      en: 'Get the information you need from the questions the other person asks you.',
      ko: '상대가 당신에게 던지는 질문에서 필요한 정보를 얻어라.',
      ja: '相手があなたに投げかける質問から、必要な情報を得よ。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '要是你不是特别善于思考，就别想太多了。',
      'zh-Hant': '要是你不是特別善於思考，就別想太多了。',
      en: 'If you\'re not especially good at thinking, don\'t think too much.',
      ko: '생각하는 데 특히 능하지 않다면, 너무 많이 생각하지 마라.',
      ja: '思索が得意でないのなら、考えすぎないことだ。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '面对客户的第一个邀约不要说“是”，但也绝不要说“不”。',
      'zh-Hant': '面對客戶的第一個邀約不要說「是」，但也絕不要說「不」。',
      en: 'Don\'t say "yes" to a client\'s first offer — but never say "no" either.',
      ko: '고객의 첫 제안에 "예"라고 말하지 마라. 그러나 결코 "아니오"라고도 말하지 마라.',
      ja: '顧客の最初の申し出に「はい」と言うな。だが「いいえ」とも決して言うな。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '如果有人让你拼死帮助他，那还是别帮他了。',
      'zh-Hant': '如果有人讓你拼死幫助他，那還是別幫他了。',
      en: 'If someone asks you to risk everything to help them, don\'t help them.',
      ko: '누군가 목숨을 걸고 도와 달라고 한다면, 차라리 돕지 마라.',
      ja: '誰かが命がけで助けてくれと頼むなら、助けないほうがいい。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '合同谈判是双方审视自我的绝佳时机。',
      'zh-Hant': '合同談判是雙方審視自我的絕佳時機。',
      en: 'Contract negotiation is an excellent opportunity for both sides to examine themselves.',
      ko: '계약 협상은 양쪽 모두가 자신을 돌아보는 절호의 기회다.',
      ja: '契約交渉は、双方が自分自身を見つめ直す絶好の機会である。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '在人际交往中，悲剧不是源于误解了话语，而是源于未能理解沉默。',
      'zh-Hant': '在人際交往中，悲劇不是源於誤解了話語，而是源於未能理解沉默。',
      en: 'In human relationships, tragedy comes not from misunderstanding words, but from failing to understand silence.',
      ko: '인간관계에서 비극은 말을 오해해서가 아니라, 침묵을 이해하지 못해서 생긴다.',
      ja: '人間関係における悲劇は、言葉を誤解することからではなく、沈黙を理解できないことから生じる。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  },
  {
    text: {
      'zh-Hans': '不管客户在做什么，告诉他们做点别的。',
      'zh-Hant': '不管客戶在做什麼，告訴他們做點別的。',
      en: 'Whatever the client is doing, tell them to do something else.',
      ko: '고객이 무엇을 하고 있든, 다른 일을 하라고 말하라.',
      ja: '顧客が何をしていても、別のことをするよう伝えよ。'
    },
    author: {
      'zh-Hans': '《咨询的奥秘2：咨询师的百宝箱（珍藏版）》',
      'zh-Hant': '《諮詢的奧秘2：諮詢師的百寶箱（珍藏版）》'
    }
  }
];
