/* ============================================================
   阅读 · 想读 数据文件
   ------------------------------------------------------------
   这是「想读」栏目唯一的数据源。新增一条即加一张卡，
   页面会自动更新，无需改 HTML。

   数据来源：豆瓣账号 mooon（165057710）「想读」标记，
   通过 Frodo API 抓取（status=mark），同步时间 2026-12-28。
   第一条《问题的力量》为手动添加（来自微信新书首发文章），
   不在豆瓣想读列表内。

   字段说明：
   - title  必填，书名
   - author 必填，作者（卡片上显示为「author · year」）
   - year   选填，出版年份（四位数字）
   - cover  选填，封面图相对路径（图片放在 covers/ 目录）；留空显示文字占位
   - url    必填，豆瓣条目页链接
   - source 选填，来源文章/推荐出处链接（卡片底部第二个链接）
   - added  选填，加入想读的日期（YYYY-MM-DD）
   - note   选填，出版信息 / 评分状态等，多语言对象
   - desc   选填，一句话简介，多语言对象
   - reason 选填，想读理由，多语言对象

   本地化字段（note / desc / reason）用 { 'zh-Hans': ..., en: ... }
   形式；缺某一语言时页面回退简体中文。
   ============================================================ */

window.WANT_TO_READ = [
  {
    title:  "不被替代的人",
    author: "快刀青衣",
    year:   "2026",
    cover:  "covers/39074799.jpg",
    url:    "https://book.douban.com/subject/39074799/",
    added:  "2026-12-22",
    note:   { 'zh-Hans': "人民邮电出版社 · 2026-12 · 豆瓣 8.4" },
    desc:   { 'zh-Hans': "18 个真实职业故事，拆解 AI 时代职场人如何找到不可替代的位置，附 4 张自查清单。" }
  },
  {
    title:  "现代思维工具全书",
    author: "万维钢",
    year:   "2026",
    cover:  "covers/39110497.jpg",
    url:    "https://book.douban.com/subject/39110497/",
    added:  "2026-12-22",
    note:   { 'zh-Hans': "北京联合出版公司 · 2026-12 · 豆瓣 8.4" },
    desc:   { 'zh-Hans': "精选 100 个底层思维工具，在信息不全时做出高胜率决策，系统扩大人生的选择权。" }
  },
  {
    title:  "翻书成课：AI时代打造爆款课程的实战手册",
    author: "路彬",
    year:   "2026",
    cover:  "covers/38213923.jpg",
    url:    "https://book.douban.com/subject/38213923/",
    added:  "2026-12-06",
    note:   { 'zh-Hans': "人民邮电出版社 · 2026-1" },
    desc:   { 'zh-Hans': "从选题到变现，提供 100+ 实操工具，用「翻书成课五步法」零基础搭建知识变现体系。" }
  },
  {
    title:  "问题的力量：25个思维透镜工具破解商业难题",
    author: "[美] 斯蒂芬·夏彼罗",
    year:   "2026",
    cover:  "covers/39062027.jpg",
    url:    "https://book.douban.com/subject/39062027/",
    added:  "2026-12-01",
    note: {
      'zh-Hans': "机械工业出版社 · 2026-11 · 豆瓣暂无评分",
      'zh-Hant': "機械工業出版社 · 2026-11 · 豆瓣尚無評分",
      en: "China Machine Press · Nov 2026 · No Douban rating yet",
      ko: "기계공업출판사 · 2026-11 · 더우반 평점 없음",
      ja: "機械工業出版社 · 2026-11 · 豆瓣評価なし"
    },
    desc: {
      'zh-Hans': "AI 时代答案遍地，稀缺的是会提问的人。25 个思维透镜工具，用重新定义问题破解商业难题。",
      'zh-Hant': "AI 時代答案遍地，稀缺的是會提問的人。25 個思維透鏡工具，用重新定義問題破解商業難題。",
      en: "In the age of AI, answers are everywhere and good questions are scarce. 25 thinking lenses that reframe difficult business problems.",
      ko: "AI 시대에는 답이 넘치지만 좋은 질문은 드물다. 어려운 비즈니스 문제를 다시 정의하는 25가지 사고 렌즈.",
      ja: "AI 時代には答えがあふれ、良き問いは希少になる。難題を組み替える 25 の思考レンズ。"
    },

  },
  {
    title:  "我在电诈园区当卧底",
    author: "没药花园",
    year:   "2026",
    cover:  "covers/39001999.jpg",
    url:    "https://book.douban.com/subject/39001999/",
    added:  "2026-11-30",
    note:   { 'zh-Hans': "民主与建设出版社 · 2026 · 豆瓣 8.8" },
    desc:   { 'zh-Hans': "国内首部柬埔寨电诈园区逃生纪实：从被骗、被困到脱险的一百天。" }
  },
  {
    title:  "行为设计学",
    author: "奇普·希思 / 丹·希思",
    year:   "2018",
    cover:  "covers/30390604.jpg",
    url:    "https://book.douban.com/subject/30390604/",
    added:  "2026-11-30",
    note:   { 'zh-Hans': "中信出版社 · 2018 · 豆瓣 7.9" },
    desc:   { 'zh-Hans': "让创意被记住、被行动：简单、意外、具体、可信、情感与故事六条路径。" }
  },
  {
    title:  "一个人的地球派对",
    author: "徐雯",
    year:   "2026",
    cover:  "covers/38649814.jpg",
    url:    "https://book.douban.com/subject/38649814/",
    added:  "2026-11-29",
    note:   { 'zh-Hans': "文汇出版社 · 2026 · 豆瓣 9.1" },
    desc:   { 'zh-Hans': "两个背包、八年旅途：一个人如何把时间当作唯一拥有之物。" }
  },
  {
    title:  "错位",
    author: "蒙克",
    year:   "2026",
    cover:  "covers/38995421.jpg",
    url:    "https://book.douban.com/subject/38995421/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "中信出版集团 · 2026 · 豆瓣 8.9" },
    desc:   { 'zh-Hans': "从「现代性」大转型出发，解释为何读了很多思想书，仍看不懂自己的生活。" }
  },
  {
    title:  "服务的细节136：提高成交率的50个销售技巧",
    author: "",
    year:   "",
    cover:  "",
    url:    "https://book.douban.com/subject/37123060/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "豆瓣条目暂无作者、封面与评分" },
    desc:   { 'zh-Hans': "用插图对比「令人反感」与「引发好感」的待客方式，拆解 50 个销售现场话术。" }
  },
  {
    title:  "AI做课变现全攻略",
    author: "袁茹锦",
    year:   "2026",
    cover:  "covers/38381490.jpg",
    url:    "https://book.douban.com/subject/38381490/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "人民邮电出版社 · 2026 · 豆瓣 8.7" },
    desc:   { 'zh-Hans': "33 个提示词模板，覆盖从课程定位、教学设计到变现的全流程。" }
  },
  {
    title:  "杠杆思维",
    author: "李尚龙",
    year:   "2026",
    cover:  "covers/38534870.jpg",
    url:    "https://book.douban.com/subject/38534870/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "万卷出版公司 · 2026 · 豆瓣 8.2" },
    desc:   { 'zh-Hans': "人生回报 = 支点 × 杠杆率：六种杠杆撬动财富与自由。" }
  },
  {
    title:  "主街百万富翁",
    author: "[美] 科迪·桑切斯",
    year:   "2026",
    cover:  "covers/38642356.jpg",
    url:    "https://book.douban.com/subject/38642356/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "民主与建设出版社 · 2026 · 豆瓣暂无评分" },
    desc:   { 'zh-Hans': "不追风口，去经营暖通、园林这类「土生意」的逆向创富路径。" }
  },
  {
    title:  "财务自由必修课",
    author: "帅健翔",
    year:   "2026",
    cover:  "covers/38631423.jpg",
    url:    "https://book.douban.com/subject/38631423/",
    added:  "2026-11-25",
    note:   { 'zh-Hans': "湖南文艺出版社 · 2026 · 豆瓣暂无评分" },
    desc:   { 'zh-Hans': "不讲道理，只搭系统：五步修一条自动进钱的路。" }
  },
  {
    title:  "从提问到输出",
    author: "[日] 上野千鹤子",
    year:   "2024",
    cover:  "covers/36955941.jpg",
    url:    "https://book.douban.com/subject/36955941/",
    added:  "2026-11-18",
    note:   { 'zh-Hans': "文汇出版社 · 2024 · 豆瓣 8.2" },
    desc:   { 'zh-Hans': "18 堂写作课，把做研究的思维用在人生课题上。" }
  },
  {
    title:  "反思现代工作",
    author: "王行坤",
    year:   "2026",
    cover:  "covers/38939216.jpg",
    url:    "https://book.douban.com/subject/38939216/",
    added:  "2026-11-17",
    note:   { 'zh-Hans': "中国人民大学出版社 · 2026 · 豆瓣 8.6" },
    desc:   { 'zh-Hans': "追溯现代工作的起源，从个人、企业与政策三层追问工作能否更有意义。" }
  },
  {
    title:  "复盘网飞",
    author: "[美] 马克·伦道夫",
    year:   "2020",
    cover:  "covers/34978664.jpg",
    url:    "https://book.douban.com/subject/34978664/",
    added:  "2026-10-20",
    note:   { 'zh-Hans': "中信出版集团 · 2020 · 豆瓣 8.2" },
    desc:   { 'zh-Hans': "网飞创始成员复盘：订阅制、算法推荐与《纸牌屋》背后的创业故事。" }
  },
  {
    title:  "增长黑客",
    author: "Sean Ellis",
    year:   "2017",
    cover:  "covers/27593848.jpg",
    url:    "https://book.douban.com/subject/27593848/",
    added:  "2026-10-03",
    note:   { 'zh-Hans': "中信出版社 · 2017 · 豆瓣 8.2" },
    desc:   { 'zh-Hans': "以极低成本获取并留存用户的硅谷方法论，增长黑客概念的源头之作。" }
  },
  {
    title:  "“废除文科学部”的冲击",
    author: "[日] 吉见俊哉",
    year:   "2022",
    cover:  "covers/36019350.jpg",
    url:    "https://book.douban.com/subject/36019350/",
    added:  "2026-07-08",
    note:   { 'zh-Hans': "上海译文出版社 · 2022 · 豆瓣 7.4" },
    desc:   { 'zh-Hans': "从日本「废除文科学部」风波，追问重理轻文背后的社会逻辑。" }
  }
];
