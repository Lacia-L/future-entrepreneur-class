/* 企业经营仿真 复习包自动生成，勿手改。源：site/data/courses.js */
window.STUDY_PACKS = window.STUDY_PACKS || {};
window.STUDY_PACKS["ERPxitongyuanli"] = {
 "meta": {
  "slug": "ERPxitongyuanli",
  "name": "企业经营仿真",
  "emoji": "🏭",
  "teacher": "刘正刚",
  "classname": "",
  "updated": "2026-11-27",
  "source": "学习通课程 + 站内课程资料",
  "desc": "6 章37 个知识点60 道公开练习40 道大题/简答39 项课程资料（加密）",
  "hasVault": true,
  "vaultStats": {
   "mcq": 0,
   "short": 0,
   "materials": 39
  }
 },
 "guide": {
  "oneLiner": "信息管理与信息系统专业核心课：系统讲授企业资源计划（ERP）的发展历程、MRP/MRPⅡ/ERP计划原理、BOM与主数据、销售生产采购财务各模块（SD/PP…",
  "overview": "信息管理与信息系统专业核心课：系统讲授企业资源计划（ERP）的发展历程、MRP/MRPⅡ/ERP计划原理、BOM与主数据、销售生产采购财务各模块（SD/PP/MM/FI-CO）以及ERP选型与实施方法论——是信管学生理解企业管理信息系统集成的主干课。 站内复习包按 6 章整理：37 个知识点、24 个术语、4 张公式卡、60 道公开练习。 老师在学习通发布的原始测验与资料已加密收进资料库。",
  "chapterRows": [
   {
    "chapter": 1,
    "title": "ERP概念与发展历程",
    "level": "核心",
    "why": "本章知识清单：ERP定义与三流合一、订货点法、基本MRP、闭环MRP、MRPⅡ、ERP集成范围演进。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10、填空 6、简答 3、论述 1、综合 1"
   },
   {
    "chapter": 2,
    "title": "业务流程重组、主数据与BOM",
    "level": "核心",
    "why": "本章知识清单：BPR、主数据、物料编码、BOM结构、独立需求与相关需求。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10、填空 6、简答 3、计算 1、论述 1"
   },
   {
    "chapter": 3,
    "title": "生产计划体系：MPS、MRP与能力计划",
    "level": "核心",
    "why": "本章知识清单：MPS主生产计划、时界、MRP输入输出、净需求计算、提前期倒排、CRP能力需求计划。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10、填空 6、简答 3、计算 1、综合 1"
   },
   {
    "chapter": 4,
    "title": "销售分销(SD)与采购库存(MM)",
    "level": "核心",
    "why": "本章知识清单：销售订单流程、可承诺量ATP、采购流程三单匹配、安全库存、再订货点、出入库盘点。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10、填空 6、简答 1"
   },
   {
    "chapter": 5,
    "title": "财务与成本（FI/CO）",
    "level": "核心",
    "why": "本章知识清单：业财一体化、FI财务会计、CO管理会计、成本中心、产品成本核算、应收应付。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10"
   },
   {
    "chapter": 6,
    "title": "ERP选型与实施方法论",
    "level": "核心",
    "why": "本章知识清单：ERP选型因素、总拥有成本TCO、常见ERP产品、实施阶段、业务蓝图、数据准备、关键用户与风险。10选择+6填空+5大题覆盖全部知识点。",
    "exam": "选择 10"
   }
  ],
  "templates": [
   {
    "name": "MRP净需求",
    "when": "遇到「MRP净需求」相关的计算/判断题",
    "steps": [
     "\\text{净需求} = \\text{毛需求} - \\text{现有库存} - \\text{在途(已分配)} + \\text{安全库存}",
     "按时间段逐期计算，再按提前期倒排下单/开工时间。",
     "先写公式再代入数据，最后检查单位与数量级。"
    ],
    "example": ""
   },
   {
    "name": "再订货点",
    "when": "遇到「再订货点」相关的计算/判断题",
    "steps": [
     "ROP = \\text{日均需求} \\times \\text{采购提前期} + \\text{安全库存}",
     "库存降到该点即触发补货。",
     "先写公式再代入数据，最后检查单位与数量级。"
    ],
    "example": ""
   },
   {
    "name": "产品单位成本",
    "when": "遇到「产品单位成本」相关的计算/判断题",
    "steps": [
     "C = \\sum(\\text{BOM物料用量} \\times \\text{单价}) + \\text{直接人工} + \\text{制造费用分摊}",
     "CO产品成本核算的基本式。",
     "先写公式再代入数据，最后检查单位与数量级。"
    ],
    "example": ""
   },
   {
    "name": "可承诺量 ATP",
    "when": "遇到「可承诺量 ATP」相关的计算/判断题",
    "steps": [
     "\\text{ATP} = \\text{现有库存} + \\text{计划入库} - \\text{已承诺订单量}",
     "用于销售接单时判断还能承诺交多少。",
     "先写公式再代入数据，最后检查单位与数量级。"
    ],
    "example": ""
   },
   {
    "name": "大题作答流程",
    "when": "计算 / 分录 / 简答 / 综合题",
    "steps": [
     "先写清用到的公式、准则或定义",
     "按题目顺序分步列式 / 列点，标好①②③",
     "算出结果后代回检验，写清单位与结论",
     "最后用一句话回答题目问的“是什么/为什么/怎么做”"
    ],
    "example": ""
   }
  ],
  "pitfalls": [
   {
    "title": "独立需求易错提醒",
    "body": "识别相关需求后，零件需求由成品计划乘BOM得出，避免重复预测、减少库存。"
   },
   {
    "title": "只背结论不看条件",
    "body": "每个公式/结论先问一句“前提是什么”。条件不满足时，结论可能反转或不成立。"
   },
   {
    "title": "混淆相近概念",
    "body": "把本章术语表两两对比：定义、对象、适用场景各有什么不同，选择题最爱在这里挖坑。"
   },
   {
    "title": "题干没读完就选",
    "body": "先圈出“最 / 不属于 / 首要 / 直接”等限定词，再回选项逐个排除。"
   }
  ],
  "plan": [
   {
    "phase": "第 1-2 天建框架",
    "tasks": [
     "过第 1-3 章知识地图，重点看术语和公式卡",
     "每章用 3 句话复述：讲什么、核心结论/公式、怎么考"
    ],
    "goal": "合上书能说出每章 3 个关键词"
   },
   {
    "phase": "第 3-5 天刷题找漏",
    "tasks": [
     "按章刷完全部 60 道公开练习，错题自动进错题本",
     "错题当天二刷，回知识点页补对应段落"
    ],
    "goal": "正确率稳定在 80% 以上"
   },
   {
    "phase": "考前 1-2 天收口",
    "tasks": [
     "简答专项过 40 题，只看步骤顺序与关键词",
     "默写每章公式卡 / 核心结论",
     "资料库原题自测（已解锁的话）"
    ],
    "goal": "错题清零，公式能默写"
   }
  ],
  "lastWords": "考前只看三样：错题本、公式卡、每章末尾的“考法”。把会做的做对，比多做十道新题更值。"
 },
 "chapters": [
  {
   "index": 1,
   "title": "ERP概念与发展历程",
   "summary": "本章知识清单：ERP定义与三流合一、订货点法、基本MRP、闭环MRP、MRPⅡ、ERP集成范围演进。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "1.1",
     "title": "ERP定义",
     "body": "把企业所有资源（人、财、物、产、供、销）放进一套系统统一计划和管理，数据一次录入、全局共享。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.2",
     "title": "三流合一",
     "body": "ERP=企业资源计划：把企业的产、供、销、人、财、物信息集成在一套系统里，实现物流、资金流、信息流“三流合一”。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.3",
     "title": "订货点法",
     "body": "库存订货点法(ROP)→基本MRP(物料需求计划)→闭环MRP→制造资源计划(MRPⅡ)→企业资源计划(ERP)，集成范围从物料扩大到全厂、全企业、供应链。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.4",
     "title": "基本MRP",
     "body": "根据主生产计划+BOM物料清单+库存反推：什么时候要什么物料、要多少、提前多久下单，解决“相关需求”问题。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.5",
     "title": "闭环MRP",
     "body": "在MRP基础上把生产能力、财务、成本也集成进来，形成“物料+能力+资金”闭环，可模拟“如果这样安排能赚多少钱”。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.6",
     "title": "MRPⅡ",
     "body": "MRPⅡ把物料、能力、资金集成，可模拟“这样排产赚不赚钱”。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "1.7",
     "title": "ERP演进",
     "body": "ERP在MRPⅡ基础上扩展到供应链上下游、多工厂、多业态。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "ERP（企业资源计划）",
     "def": "把企业所有资源（人、财、物、产、供、销）放进一套系统统一计划和管理，数据一次录入、全局共享。",
     "example": "销售部开一张订单，系统自动扣库存、算物料缺口、通知采购和生产——不用各部门传Excel。"
    },
    {
     "name": "库存订货点法（ROP）",
     "def": "最老的补货办法：库存降到某个订货点就补固定量，假设需求均匀、提前期固定，没考虑产品结构和时间。",
     "example": "仓库螺丝剩到100个就订500个——不管下个月要不要装新产品，容易多订积压。"
    },
    {
     "name": "MRP（物料需求计划）",
     "def": "根据主生产计划+BOM物料清单+库存反推：什么时候要什么物料、要多少、提前多久下单，解决“相关需求”问题。",
     "example": "自行车100辆，每辆2个轮子→轮子净需求200个，扣掉库存80个→要订120个。"
    },
    {
     "name": "MRPⅡ（制造资源计划）",
     "def": "在MRP基础上把生产能力、财务、成本也集成进来，形成“物料+能力+资金”闭环，可模拟“如果这样安排能赚多少钱”。",
     "example": "排完生产计划，MRPⅡ自动算出需要多少工时、多少料、成本多少、利润多少。"
    }
   ],
   "formulas": [],
   "src": {
    "index": "一",
    "title": "ERP概念与发展历程",
    "sub": "从“库存订货点法”到ERP：四代管理思想为什么会一步步演进。",
    "sections": [
     {
      "h4": "1. ERP基本概念",
      "body": "ERP=企业资源计划：把企业的产、供、销、人、财、物信息集成在一套系统里，实现物流、资金流、信息流“三流合一”。"
     },
     {
      "h4": "2. 发展历程五代",
      "body": "库存订货点法(ROP)→基本MRP(物料需求计划)→闭环MRP→制造资源计划(MRPⅡ)→企业资源计划(ERP)，集成范围从物料扩大到全厂、全企业、供应链。"
     }
    ],
    "terms": [
     {
      "name": "ERP（企业资源计划）",
      "plain": "把企业<b>所有资源</b>（人、财、物、产、供、销）放进一套系统统一计划和管理，数据一次录入、全局共享。",
      "example": "销售部开一张订单，系统自动扣库存、算物料缺口、通知采购和生产——不用各部门传Excel。"
     },
     {
      "name": "库存订货点法（ROP）",
      "plain": "最老的补货办法：库存降到某个<b>订货点</b>就补固定量，假设需求均匀、提前期固定，没考虑产品结构和时间。",
      "example": "仓库螺丝剩到100个就订500个——不管下个月要不要装新产品，容易多订积压。"
     },
     {
      "name": "MRP（物料需求计划）",
      "plain": "根据<b>主生产计划+BOM物料清单+库存</b>反推：什么时候要什么物料、要多少、提前多久下单，解决“相关需求”问题。",
      "example": "自行车100辆，每辆2个轮子→轮子净需求200个，扣掉库存80个→要订120个。"
     },
     {
      "name": "MRPⅡ（制造资源计划）",
      "plain": "在MRP基础上把<b>生产能力、财务、成本</b>也集成进来，形成“物料+能力+资金”闭环，可模拟“如果这样安排能赚多少钱”。",
      "example": "排完生产计划，MRPⅡ自动算出需要多少工时、多少料、成本多少、利润多少。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "ERP定义"
     ],
     "stem": "<span class=\"q-stem\">ERP的中文全称是（　）。</span>",
     "options": [
      "A. 企业资源计划",
      "B. 物料需求计划",
      "C. 制造资源计划",
      "D. 企业信息系统"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>ERP=Enterprise Resource Planning企业资源计划。</p>",
     "kp": "📎 知识点：ERP定义",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "三流合一"
     ],
     "stem": "<span class=\"q-stem\">ERP强调的“三流合一”是指（　）。</span>",
     "options": [
      "A. 人流、物流、车流",
      "B. 物流、资金流、信息流",
      "C. 商流、物流、客流",
      "D. 计划、执行、控制"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>业务单据同时驱动物流、资金流、信息流，数据一次录入全局共享。</p>",
     "kp": "📎 知识点：三流合一",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "订货点法"
     ],
     "stem": "<span class=\"q-stem\">库存降到预先设定的订货点就补货，这种方法叫（　）。</span>",
     "options": [
      "A. MRP",
      "B. 订货点法(ROP)",
      "C. JIT",
      "D. 看板"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>ROP库存订货点法假设需求均匀、提前期固定，是最早的补货思想。</p>",
     "kp": "📎 知识点：订货点法",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "基本MRP"
     ],
     "stem": "<span class=\"q-stem\">基本MRP的直接输入不包括（　）。</span>",
     "options": [
      "A. 主生产计划MPS",
      "B. 物料清单BOM",
      "C. 库存数据",
      "D. 财务报表"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>MRP三大输入=MPS+BOM+库存；财务报表是MRPⅡ阶段才集成的。</p>",
     "kp": "📎 知识点：基本MRP",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "MRPⅡ"
     ],
     "stem": "<span class=\"q-stem\">MRPⅡ与基本MRP最大的区别是（　）。</span>",
     "options": [
      "A. 只算物料",
      "B. 集成了生产能力与财务成本，形成闭环模拟",
      "C. 不需要BOM",
      "D. 只用于服务业"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>MRPⅡ把物料、能力、资金集成，可模拟“这样排产赚不赚钱”。</p>",
     "kp": "📎 知识点：MRPⅡ",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "ERP演进"
     ],
     "stem": "<span class=\"q-stem\">ERP与MRPⅡ相比，集成范围进一步扩大到（　）。</span>",
     "options": [
      "A. 只车间内部",
      "B. 全企业及供应链（分销、财务、人力、跨组织）",
      "C. 只库存",
      "D. 只财务"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>ERP在MRPⅡ基础上扩展到供应链上下游、多工厂、多业态。</p>",
     "kp": "📎 知识点：ERP演进",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "闭环MRP"
     ],
     "stem": "<span class=\"q-stem\">闭环MRP相比基本MRP增加了（　）。</span>",
     "options": [
      "A. 财务核算",
      "B. 能力需求计划与反馈调整",
      "C. BOM",
      "D. 销售订单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>闭环MRP=物料计划+能力计划+执行反馈，形成计划-实施-反馈闭环。</p>",
     "kp": "📎 知识点：闭环MRP",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "订货点法"
     ],
     "stem": "<span class=\"q-stem\">订货点法不适用于相关需求物料，主要因为（　）。</span>",
     "options": [
      "A. 它太复杂",
      "B. 它按独立需求均匀假设补货，没考虑产品结构和时间，会造成积压或缺料",
      "C. 它不需要库存记录",
      "D. 它只适用于服务业"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>相关需求由成品计划派生，订货点法看不到BOM和时间，必然不准——这才催生了MRP。</p>",
     "kp": "📎 知识点：订货点法",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "基本MRP"
     ],
     "stem": "<span class=\"q-stem\">MRP要解决的核心问题是（　）。</span>",
     "options": [
      "A. 企业要生产什么、用什么料、缺多少、何时下单",
      "B. 企业股票怎么定价",
      "C. 员工绩效考核",
      "D. 广告投放"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>MRP回答：要生产什么(MPS)、需要什么(BOM)、已有多少(库存)、还缺多少、何时订。</p>",
     "kp": "📎 知识点：基本MRP",
     "_chapter": 1
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "MRPⅡ"
     ],
     "stem": "<span class=\"q-stem\">MRPⅡ的核心标志是实现了（　）。</span>",
     "options": [
      "A. 物料信息与物流信息的集成",
      "B. 物料流与资金流、能力流的集成，可进行“如果…怎样”模拟",
      "C. 全自动无人生产",
      "D. 取代销售部门"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>MRPⅡ把生产活动与财务、成本打通，能用货币度量经营结果并模拟。</p>",
     "kp": "📎 知识点：MRPⅡ",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "ERP定义"
     ],
     "stem": "<span class=\"q-stem\">ERP的英文是Enterprise <span class=\"blank\"><b>Resource</b></span> Planning。</span>",
     "options": [],
     "answer": "<b>Resource</b>",
     "explain": "<p>企业资源计划：Resource资源。</p>",
     "kp": "📎 知识点：ERP定义",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "三流合一"
     ],
     "stem": "<span class=\"q-stem\">ERP实现物流、资金流和<span class=\"blank\"><b>信息流</b></span>的统一。</span>",
     "options": [],
     "answer": "<b>信息流</b>",
     "explain": "<p>三流合一，数据一次录入全局共享。</p>",
     "kp": "📎 知识点：三流合一",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "基本MRP"
     ],
     "stem": "<span class=\"q-stem\">MRP的三大输入是MPS、BOM和<span class=\"blank\"><b>库存</b></span>数据。</span>",
     "options": [],
     "answer": "<b>库存</b>",
     "explain": "<p>MPS主生产计划、BOM物料清单、库存信息。</p>",
     "kp": "📎 知识点：基本MRP",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "订货点法"
     ],
     "stem": "<span class=\"q-stem\">库存降到预先设定的<span class=\"blank\"><b>订货点</b></span>就触发补货。</span>",
     "options": [],
     "answer": "<b>订货点</b>",
     "explain": "<p>ROP=日均需求×提前期+安全库存。</p>",
     "kp": "📎 知识点：订货点法",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "MRPⅡ"
     ],
     "stem": "<span class=\"q-stem\">MRPⅡ的中文全称是<span class=\"blank\"><b>制造</b></span>资源计划。</span>",
     "options": [],
     "answer": "<b>制造</b>",
     "explain": "<p>Manufacturing Resource Planning，制造资源计划。</p>",
     "kp": "📎 知识点：MRPⅡ",
     "_chapter": 1
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "闭环MRP"
     ],
     "stem": "<span class=\"q-stem\">闭环MRP在物料计划之外，增加了<span class=\"blank\"><b>能力（CRP）</b></span>需求计划来校验生产能力。</span>",
     "options": [],
     "answer": "<b>能力（CRP）</b>",
     "explain": "<p>能力需求计划CRP校验工作中心工时是否够。</p>",
     "kp": "📎 知识点：闭环MRP",
     "_chapter": 1
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "ERP演进"
     ],
     "stem": "<span class=\"q-stem\">简述ERP发展的五个阶段及其集成范围的扩大。</span>",
     "options": [],
     "answer": "<p>① 库存订货点法ROP：按库存经验补货；② 基本MRP：按MPS+BOM+库存算物料；③ 闭环MRP：加入能力计划与反馈；④ MRPⅡ：集成财务成本，物料与资金流合一；⑤ ERP：扩展到全企业供应链、多工厂、分销与人力。趋势=集成范围从物料→全厂→供应链。</p>",
     "explain": "<p>① 库存订货点法ROP：按库存经验补货；② 基本MRP：按MPS+BOM+库存算物料；③ 闭环MRP：加入能力计划与反馈；④ MRPⅡ：集成财务成本，物料与资金流合一；⑤ ERP：扩展到全企业供应链、多工厂、分销与人力。趋势=集成范围从物料→全厂→供应链。</p>",
     "kp": "📎 知识点：ERP演进",
     "_chapter": 1
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "订货点法"
     ],
     "stem": "<span class=\"q-stem\">为什么订货点法在装配企业会失效？</span>",
     "options": [],
     "answer": "<p>它假设需求独立且均匀，但零件需求是由成品计划派生的相关需求；它不看产品结构BOM和时间进度，导致要么料不到位停线、要么多订积压。这正是MRP产生的动因。</p>",
     "explain": "<p>它假设需求独立且均匀，但零件需求是由成品计划派生的相关需求；它不看产品结构BOM和时间进度，导致要么料不到位停线、要么多订积压。这正是MRP产生的动因。</p>",
     "kp": "📎 知识点：订货点法",
     "_chapter": 1
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "MRPⅡ"
     ],
     "stem": "<span class=\"q-stem\">什么是MRPⅡ？它相比基本MRP有什么进步？</span>",
     "options": [],
     "answer": "<p>MRPⅡ制造资源计划，在MRP物料计划基础上集成能力计划、财务与成本，把生产作业用货币量纲反映，实现“如果这样排产成本多少、利润多少”的模拟，物料流与资金流同步。</p>",
     "explain": "<p>MRPⅡ制造资源计划，在MRP物料计划基础上集成能力计划、财务与成本，把生产作业用货币量纲反映，实现“如果这样排产成本多少、利润多少”的模拟，物料流与资金流同步。</p>",
     "kp": "📎 知识点：MRPⅡ",
     "_chapter": 1
    },
    {
     "type": "论述题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "三流合一",
      "ERP定义"
     ],
     "stem": "<span class=\"q-stem\">论述ERP“三流合一”对企业管理的意义，并举一例说明。</span>",
     "options": [],
     "answer": "<p>传统企业物流（仓库单据）、资金流（财务手工账）、信息流（各部门Excel）彼此割裂、账实不符。ERP让业务单据成为唯一数据源：销售发货同时生成出库记录和会计凭证，库存、成本、利润实时一致。意义：消除信息孤岛、减少重复录入、提高决策实时性。例：仓库发货一键完成库存扣减与成本结转，财务无需再录凭证。</p>",
     "explain": "<p>传统企业物流（仓库单据）、资金流（财务手工账）、信息流（各部门Excel）彼此割裂、账实不符。ERP让业务单据成为唯一数据源：销售发货同时生成出库记录和会计凭证，库存、成本、利润实时一致。意义：消除信息孤岛、减少重复录入、提高决策实时性。例：仓库发货一键完成库存扣减与成本结转，财务无需再录凭证。</p>",
     "kp": "📎 知识点：三流合一ERP定义",
     "_chapter": 1
    },
    {
     "type": "综合题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "基本MRP"
     ],
     "stem": "<span class=\"q-stem\">某自行车厂：MPS第2周出产100辆自行车。每辆自行车需2个轮子。期初轮子库存80个、在途本周到货30个、安全库存10个。求第2周轮子的净需求。</span>",
     "options": [],
     "answer": "<p>毛需求=100×2=200个；现有库存80、在途30可动用；净需求=毛需求−库存−在途+安全库存=200−80−30+10=<b>100个</b>。即第2周前轮子还缺100个需安排采购/生产。</p>",
     "explain": "<p>毛需求=100×2=200个；现有库存80、在途30可动用；净需求=毛需求−库存−在途+安全库存=200−80−30+10=<b>100个</b>。即第2周前轮子还缺100个需安排采购/生产。</p>",
     "kp": "📎 知识点：基本MRP",
     "_chapter": 1
    }
   ]
  },
  {
   "index": 2,
   "title": "业务流程重组、主数据与BOM",
   "summary": "本章知识清单：BPR、主数据、物料编码、BOM结构、独立需求与相关需求。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "2.1",
     "title": "BPR业务流程重组",
     "body": "彻底重新设计业务流程，而不是把旧流程搬到电脑上；目标是效率、成本、质量大幅改善。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "2.2",
     "title": "主数据",
     "body": "主数据：物料、供应商、客户、会计科目等全企业共享的基础数据。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "2.3",
     "title": "物料编码",
     "body": "BOM=物料清单，描述产品结构（成品→部件→零件→原材料），是MRP展开的依据。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "2.4",
     "title": "BOM物料清单",
     "body": "产品结构树：成品由哪些部件组成、每个部件又由哪些零件组成、用量多少。MRP靠它一层层展开。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "2.5",
     "title": "独立需求",
     "body": "独立需求由订单/预测决定（如成品自行车）；相关需求由独立需求推导出来（如轮子，要多少辆决定多少轮）。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "2.6",
     "title": "相关需求",
     "body": "相关需求由上层物料需求乘BOM用量得出。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "BPR（业务流程重组）",
     "def": "彻底重新设计业务流程，而不是把旧流程搬到电脑上；目标是效率、成本、质量大幅改善。",
     "example": "原来报销要填单→科长→财务→出纳跑4个部门；BPR后线上一单流，自动审批打款。"
    },
    {
     "name": "主数据",
     "def": "全企业共享、长期不变的基础档案：物料主数据、供应商、客户、会计科目、工作中心。主数据错，后面全错。",
     "example": "同一个螺丝在采购部叫M6、仓库叫A001、生产叫小螺钉——主数据不统一，MRP根本算不准。"
    },
    {
     "name": "BOM（物料清单）",
     "def": "产品结构树：成品由哪些部件组成、每个部件又由哪些零件组成、用量多少。MRP靠它一层层展开。",
     "example": "自行车BOM：1辆=车架1+车轮2+脚踏2；车轮BOM：1轮=轮圈1+轮胎1+辐条40。"
    },
    {
     "name": "独立需求与相关需求",
     "def": "独立需求由订单/预测决定（如成品自行车）；相关需求由独立需求推导出来（如轮子，要多少辆决定多少轮）。",
     "example": "客户订100辆自行车→自行车是独立需求；需要200个轮子是由它派生的相关需求。"
    }
   ],
   "formulas": [],
   "src": {
    "index": "二",
    "title": "业务流程重组、主数据与BOM",
    "sub": "上ERP不是买软件，而是先理流程；主数据和BOM是系统的“地基数据”。",
    "sections": [
     {
      "h4": "1. BPR业务流程重组",
      "body": "ERP上线常伴随流程再造：打破部门墙，按端到端流程重新设计，而不是把旧手工流程简单电子化。"
     },
     {
      "h4": "2. 主数据与BOM",
      "body": "主数据：物料、供应商、客户、会计科目等全企业共享的基础数据。BOM=物料清单，描述产品结构（成品→部件→零件→原材料），是MRP展开的依据。"
     }
    ],
    "terms": [
     {
      "name": "BPR（业务流程重组）",
      "plain": "<b>彻底重新设计</b>业务流程，而不是把旧流程搬到电脑上；目标是效率、成本、质量大幅改善。",
      "example": "原来报销要填单→科长→财务→出纳跑4个部门；BPR后线上一单流，自动审批打款。"
     },
     {
      "name": "主数据",
      "plain": "全企业<b>共享、长期不变</b>的基础档案：物料主数据、供应商、客户、会计科目、工作中心。主数据错，后面全错。",
      "example": "同一个螺丝在采购部叫M6、仓库叫A001、生产叫小螺钉——主数据不统一，MRP根本算不准。"
     },
     {
      "name": "BOM（物料清单）",
      "plain": "<b>产品结构树</b>：成品由哪些部件组成、每个部件又由哪些零件组成、用量多少。MRP靠它一层层展开。",
      "example": "自行车BOM：1辆=车架1+车轮2+脚踏2；车轮BOM：1轮=轮圈1+轮胎1+辐条40。"
     },
     {
      "name": "独立需求与相关需求",
      "plain": "<b>独立需求</b>由订单/预测决定（如成品自行车）；<b>相关需求</b>由独立需求推导出来（如轮子，要多少辆决定多少轮）。",
      "example": "客户订100辆自行车→自行车是独立需求；需要200个轮子是由它派生的相关需求。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "BPR业务流程重组"
     ],
     "stem": "<span class=\"q-stem\">BPR的中文含义是（　）。</span>",
     "options": [
      "A. 企业资源计划",
      "B. 业务流程重组",
      "C. 物料需求计划",
      "D. 客户关系管理"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>Business Process Reengineering业务流程重组。</p>",
     "kp": "📎 知识点：BPR业务流程重组",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "BOM物料清单"
     ],
     "stem": "<span class=\"q-stem\">描述产品组成结构、供MRP展开的文件是（　）。</span>",
     "options": [
      "A. 会计科目表",
      "B. 物料清单BOM",
      "C. 工资表",
      "D. 资产负债表"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>BOM物料清单=产品结构树，MRP逐层展开的依据。</p>",
     "kp": "📎 知识点：BOM物料清单",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "主数据"
     ],
     "stem": "<span class=\"q-stem\">下列属于主数据的是（　）。</span>",
     "options": [
      "A. 一张销售订单",
      "B. 物料、供应商、客户档案",
      "C. 本月工资表",
      "D. 一次出库单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>主数据是长期共享的基础档案；订单/出库单是业务交易数据。</p>",
     "kp": "📎 知识点：主数据",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "独立需求"
     ],
     "stem": "<span class=\"q-stem\">下列属于独立需求的是（　）。</span>",
     "options": [
      "A. 自行车需要的车轮",
      "B. 客户订单要求的成品自行车",
      "C. 车轮需要的轮圈",
      "D. 轮圈需要的铝材"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>成品自行车由订单/预测决定=独立需求；零件由其派生=相关需求。</p>",
     "kp": "📎 知识点：独立需求",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "相关需求"
     ],
     "stem": "<span class=\"q-stem\">由独立需求物料的数量按BOM展开推导出来的需求叫（　）。</span>",
     "options": [
      "A. 独立需求",
      "B. 相关需求",
      "C. 随机需求",
      "D. 安全需求"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>相关需求由上层物料需求乘BOM用量得出。</p>",
     "kp": "📎 知识点：相关需求",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "物料编码"
     ],
     "stem": "<span class=\"q-stem\">ERP中物料编码的设计原则不包括（　）。</span>",
     "options": [
      "A. 唯一性",
      "B. 标准化",
      "C. 有含义、便于识别",
      "D. 同一物料多编码并存"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>一物一码、唯一标准；多编码并存会让MRP算不准。</p>",
     "kp": "📎 知识点：物料编码",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "BPR业务流程重组"
     ],
     "stem": "<span class=\"q-stem\">关于BPR与ERP的关系，正确的是（　）。</span>",
     "options": [
      "A. 上ERP无需改流程",
      "B. ERP上线常伴随BPR，把流程优化后再固化到系统",
      "C. BPR就是买软件",
      "D. BPR只改报表"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>不能把旧手工流程简单电子化，应先按端到端流程优化再配置系统。</p>",
     "kp": "📎 知识点：BPR业务流程重组",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "主数据"
     ],
     "stem": "<span class=\"q-stem\">同一物料在不同部门编码不一致，会直接导致（　）。</span>",
     "options": [
      "A. 报表更好看",
      "B. MRP无法正确汇总库存与需求、系统数据混乱",
      "C. 提高效率",
      "D. 没有影响"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>主数据是系统地基，编码不统一=地基错，后续计划全错。</p>",
     "kp": "📎 知识点：主数据",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "BOM物料清单"
     ],
     "stem": "<span class=\"q-stem\">一辆自行车=1车架+2车轮+2脚踏；1车轮=1轮圈+1轮胎。生产50辆自行车需要轮胎（　）。</span>",
     "options": [
      "A. 50个",
      "B. 100个",
      "C. 200个",
      "D. 25个"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>50辆×2轮/辆×1轮胎/轮=100个轮胎。</p>",
     "kp": "📎 知识点：BOM物料清单",
     "_chapter": 2
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "独立需求"
     ],
     "stem": "<span class=\"q-stem\">区分独立需求与相关需求的意义在于（　）。</span>",
     "options": [
      "A. 决定要不要发工资",
      "B. 相关需求可由上层计划经BOM自动推导，不必独立预测",
      "C. 独立需求不需要预测",
      "D. 没有实际意义"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>识别相关需求后，零件需求由成品计划乘BOM得出，避免重复预测、减少库存。</p>",
     "kp": "📎 知识点：独立需求",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "BOM物料清单"
     ],
     "stem": "<span class=\"q-stem\">BOM的中文是<span class=\"blank\"><b>物料清单</b></span>。</span>",
     "options": [],
     "answer": "<b>物料清单</b>",
     "explain": "<p>Bill of Materials，产品结构清单。</p>",
     "kp": "📎 知识点：BOM物料清单",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "主数据"
     ],
     "stem": "<span class=\"q-stem\">全企业共享、长期不变的物料、客户、供应商档案称为<span class=\"blank\"><b>主数据</b></span>。</span>",
     "options": [],
     "answer": "<b>主数据</b>",
     "explain": "<p>区别于交易数据（订单、出入库单）。</p>",
     "kp": "📎 知识点：主数据",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "相关需求"
     ],
     "stem": "<span class=\"q-stem\">由成品订单派生、按BOM展开得到的物料需求称为<span class=\"blank\"><b>相关</b></span>需求。</span>",
     "options": [],
     "answer": "<b>相关</b>",
     "explain": "<p>如轮子由自行车订单派生。</p>",
     "kp": "📎 知识点：相关需求",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "物料编码"
     ],
     "stem": "<span class=\"q-stem\">ERP要求物料编码遵循“一物<span class=\"blank\"><b>一码</b></span>”原则。</span>",
     "options": [],
     "answer": "<b>一码</b>",
     "explain": "<p>唯一性是物料编码第一原则。</p>",
     "kp": "📎 知识点：物料编码",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "BPR业务流程重组"
     ],
     "stem": "<span class=\"q-stem\">BPR强调对业务流程进行<span class=\"blank\"><b>彻底（根本）</b></span>性再设计，而非渐进改良。</span>",
     "options": [],
     "answer": "<b>彻底（根本）</b>",
     "explain": "<p>根本性、彻底性、戏剧性改善。</p>",
     "kp": "📎 知识点：BPR业务流程重组",
     "_chapter": 2
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "BOM物料清单"
     ],
     "stem": "<span class=\"q-stem\">BOM是MRP进行<span class=\"blank\"><b>逐层（层次）</b></span>展开的依据。</span>",
     "options": [],
     "answer": "<b>逐层（层次）</b>",
     "explain": "<p>从成品→部件→零件→原材料逐层展开毛需求。</p>",
     "kp": "📎 知识点：BOM物料清单",
     "_chapter": 2
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "主数据"
     ],
     "stem": "<span class=\"q-stem\">什么是主数据？为什么说“主数据质量决定ERP成败”？</span>",
     "options": [],
     "answer": "<p>主数据是物料、供应商、客户、会计科目等全企业共享的基础档案。MRP、成本、库存都以主数据计算：物料编码错、BOM错、单位错，后续计划和报表全错。故上线前必须清洗统一主数据。</p>",
     "explain": "<p>主数据是物料、供应商、客户、会计科目等全企业共享的基础档案。MRP、成本、库存都以主数据计算：物料编码错、BOM错、单位错，后续计划和报表全错。故上线前必须清洗统一主数据。</p>",
     "kp": "📎 知识点：主数据",
     "_chapter": 2
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "独立需求"
     ],
     "stem": "<span class=\"q-stem\">举例说明什么是独立需求、什么是相关需求。</span>",
     "options": [],
     "answer": "<p>独立需求：客户订单要的成品自行车，由订单/预测决定。相关需求：由自行车数量乘BOM得到的轮子、车架需求。识别后零件不必单独预测，由成品计划自动推导。</p>",
     "explain": "<p>独立需求：客户订单要的成品自行车，由订单/预测决定。相关需求：由自行车数量乘BOM得到的轮子、车架需求。识别后零件不必单独预测，由成品计划自动推导。</p>",
     "kp": "📎 知识点：独立需求",
     "_chapter": 2
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "BPR业务流程重组"
     ],
     "stem": "<span class=\"q-stem\">为什么上ERP要先做流程梳理（BPR）？</span>",
     "options": [],
     "answer": "<p>若把低效的旧手工流程直接电子化，只会“把混乱自动化”。应先按端到端、面向流程优化（打破部门墙），再把优化后的流程配置进ERP，系统才真正提效。</p>",
     "explain": "<p>若把低效的旧手工流程直接电子化，只会“把混乱自动化”。应先按端到端、面向流程优化（打破部门墙），再把优化后的流程配置进ERP，系统才真正提效。</p>",
     "kp": "📎 知识点：BPR业务流程重组",
     "_chapter": 2
    },
    {
     "type": "计算题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "BOM物料清单"
     ],
     "stem": "<span class=\"q-stem\">产品A：1件A=2个B+1个C；1个B=3个D。客户要20件A，期初D库存15个、安全库存0。求D的净需求。</span>",
     "options": [],
     "answer": "<p>A毛需求20件→B毛需求=20×2=40个→D毛需求=40×3=120个；净需求=120−库存15=<b>105个</b>。</p>",
     "explain": "<p>A毛需求20件→B毛需求=20×2=40个→D毛需求=40×3=120个；净需求=120−库存15=<b>105个</b>。</p>",
     "kp": "📎 知识点：BOM物料清单",
     "_chapter": 2
    },
    {
     "type": "论述题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "BPR业务流程重组",
      "主数据"
     ],
     "stem": "<span class=\"q-stem\">某企业各部门物料编码混乱、报销流程跨4个部门。论述上ERP前应如何做流程与数据治理。</span>",
     "options": [],
     "answer": "<p>① 数据治理：统一物料主数据，制定编码规则（一物一码），清洗历史物料、BOM、供应商客户档案；② 流程再造：按端到端设计销售到收款、采购到付款流程，打破部门墙（如线上报销自动审批）；③ 成立主数据管理小组负责维护；④ 关键用户参与。避免把混乱旧流程和脏数据搬进系统。</p>",
     "explain": "<p>① 数据治理：统一物料主数据，制定编码规则（一物一码），清洗历史物料、BOM、供应商客户档案；② 流程再造：按端到端设计销售到收款、采购到付款流程，打破部门墙（如线上报销自动审批）；③ 成立主数据管理小组负责维护；④ 关键用户参与。避免把混乱旧流程和脏数据搬进系统。</p>",
     "kp": "📎 知识点：BPR业务流程重组主数据",
     "_chapter": 2
    }
   ]
  },
  {
   "index": 3,
   "title": "生产计划体系：MPS、MRP与能力计划",
   "summary": "本章知识清单：MPS主生产计划、时界、MRP输入输出、净需求计算、提前期倒排、CRP能力需求计划。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "3.1",
     "title": "MPS主生产计划",
     "body": "确定最终产品在每个时间段出产多少台/件，是连接销售与生产的“总调度令”。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "3.2",
     "title": "MRP输入输出",
     "body": "公式：净需求=毛需求−现有库存−已分配+安全库存；再按提前期倒排开工/下单时间。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "3.3",
     "title": "净需求计算",
     "body": "物料计划排出来后，再校验各工作中心工时够不够；不够就调整计划或加班/外协。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "3.4",
     "title": "提前期",
     "body": "从下单/开工到货物入库需要的时间；MRP用它倒排：要第2周到货，提前期1周就得第1周下单。",
     "formula": "\\text{净需求} = \\text{毛需求} - \\text{现有库存} - \\text{在途(已分配)} + \\text{安全库存}",
     "exam": ""
    },
    {
     "code": "3.5",
     "title": "CRP能力计划",
     "body": "CRP能力需求计划校验工作中心是否够能力。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "3.6",
     "title": "计划时界",
     "body": "时界与计划期、粗能力计划RCCP用于校验。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "MPS（主生产计划）",
     "def": "确定最终产品在每个时间段出产多少台/件，是连接销售与生产的“总调度令”。",
     "example": "MPS：第1周自行车50辆、第2周80辆——MRP再据此算零件。"
    },
    {
     "name": "MRP净需求计算",
     "def": "公式：净需求=毛需求−现有库存−已分配+安全库存；再按提前期倒排开工/下单时间。",
     "example": "轮子毛需求200、库存80、安全库存10→净需求=200−80+10=130个。"
    },
    {
     "name": "提前期",
     "def": "从下单/开工到货物入库需要的时间；MRP用它倒排：要第2周到货，提前期1周就得第1周下单。",
     "example": "采购提前期2周，要第4周到货→最迟第2周下单。"
    },
    {
     "name": "CRP（能力需求计划）",
     "def": "物料计划排出来后，再校验各工作中心工时够不够；不够就调整计划或加班/外协。",
     "example": "装配工位周需200工时，产能只有160工时→CRP报警，要加班或拆分到下周。"
    }
   ],
   "formulas": [
    {
     "title": "MRP净需求",
     "math": "\\text{净需求} = \\text{毛需求} - \\text{现有库存} - \\text{在途(已分配)} + \\text{安全库存}",
     "note": "按时间段逐期计算，再按提前期倒排下单/开工时间。"
    }
   ],
   "src": {
    "index": "三",
    "title": "生产计划体系：MPS、MRP与能力计划",
    "sub": "ERP的“大脑”：从出厂计划到物料、能力的层层展开。",
    "sections": [
     {
      "h4": "1. MPS主生产计划",
      "body": "MPS确定每一个最终产品在每一时段生产多少；是MRP的直接输入。时界与计划期、粗能力计划RCCP用于校验。"
     },
     {
      "h4": "2. MRP与CRP",
      "body": "MRP三层输入：MPS、BOM、库存/在途；输出：采购建议与生产建议。CRP能力需求计划校验工作中心是否够能力。"
     }
    ],
    "terms": [
     {
      "name": "MPS（主生产计划）",
      "plain": "确定<b>最终产品</b>在每个时间段出产多少台/件，是连接销售与生产的“总调度令”。",
      "example": "MPS：第1周自行车50辆、第2周80辆——MRP再据此算零件。"
     },
     {
      "name": "MRP净需求计算",
      "plain": "公式：<b>净需求=毛需求−现有库存−已分配+安全库存</b>；再按提前期倒排开工/下单时间。",
      "example": "轮子毛需求200、库存80、安全库存10→净需求=200−80+10=130个。"
     },
     {
      "name": "提前期",
      "plain": "从下单/开工到货物入库<b>需要的时间</b>；MRP用它倒排：要第2周到货，提前期1周就得第1周下单。",
      "example": "采购提前期2周，要第4周到货→最迟第2周下单。"
     },
     {
      "name": "CRP（能力需求计划）",
      "plain": "物料计划排出来后，再校验<b>各工作中心工时够不够</b>；不够就调整计划或加班/外协。",
      "example": "装配工位周需200工时，产能只有160工时→CRP报警，要加班或拆分到下周。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "MPS主生产计划"
     ],
     "stem": "<span class=\"q-stem\">MPS的中文含义是（　）。</span>",
     "options": [
      "A. 物料需求计划",
      "B. 主生产计划",
      "C. 能力需求计划",
      "D. 经营计划"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>Master Production Schedule主生产计划，确定最终产品出产计划。</p>",
     "kp": "📎 知识点：MPS主生产计划",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "MRP输入输出"
     ],
     "stem": "<span class=\"q-stem\">MRP的输出是（　）。</span>",
     "options": [
      "A. 财务报表",
      "B. 采购建议和生产建议（计划订单）",
      "C. 客户名单",
      "D. 工资单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>MRP输出采购计划单与生产/加工计划单。</p>",
     "kp": "📎 知识点：MRP输入输出",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "净需求计算"
     ],
     "stem": "<span class=\"q-stem\">净需求=毛需求−现有库存−在途+（　）。</span>",
     "options": [
      "A. 销售额",
      "B. 安全库存",
      "C. 利润",
      "D. 工时"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>净需求公式：补回安全库存缓冲。</p>",
     "kp": "📎 知识点：净需求计算",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "提前期"
     ],
     "stem": "<span class=\"q-stem\">要第4周到货、采购提前期2周，最迟应何时下单（　）。</span>",
     "options": [
      "A. 第4周",
      "B. 第2周",
      "C. 第1周",
      "D. 第6周"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>倒排：第4周到货−提前期2周=第2周下单。</p>",
     "kp": "📎 知识点：提前期",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "CRP能力计划"
     ],
     "stem": "<span class=\"q-stem\">校验各工作中心工时是否满足计划的是（　）。</span>",
     "options": [
      "A. MPS",
      "B. MRP",
      "C. CRP能力需求计划",
      "D. BOM"
     ],
     "answer": "<b>C</b>",
     "explain": "<p>CRP把物料计划换算成工作中心负荷，与产能对比。</p>",
     "kp": "📎 知识点：CRP能力计划",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "MPS主生产计划"
     ],
     "stem": "<span class=\"q-stem\">MPS计划的对象是（　）。</span>",
     "options": [
      "A. 原材料",
      "B. 最终产品（成品）",
      "C. 车间工人",
      "D. 运输车辆"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>MPS面向最终产品；MRP面向零部件。</p>",
     "kp": "📎 知识点：MPS主生产计划",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "MRP输入输出"
     ],
     "stem": "<span class=\"q-stem\">下列不属于MRP输入的是（　）。</span>",
     "options": [
      "A. MPS",
      "B. BOM",
      "C. 库存记录",
      "D. 销售发票"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>三输入=MPS、BOM、库存/在途；发票属财务。</p>",
     "kp": "📎 知识点：MRP输入输出",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "计划时界"
     ],
     "stem": "<span class=\"q-stem\">计划时界（需求时界/计划时界）的作用是（　）。</span>",
     "options": [
      "A. 限制随意改动近期MPS，保证计划稳定",
      "B. 决定发工资日期",
      "C. 控制仓库温度",
      "D. 没有实际作用"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>时界内计划冻结，防止频繁变动打乱采购生产。</p>",
     "kp": "📎 知识点：计划时界",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "净需求计算"
     ],
     "stem": "<span class=\"q-stem\">某零件毛需求500、现有库存200、已分配100、安全库存50，净需求为（　）。</span>",
     "options": [
      "A. 200",
      "B. 250",
      "C. 450",
      "D. 150"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>净需求=500−200−100+50=<b>250</b>。</p>",
     "kp": "📎 知识点：净需求计算",
     "_chapter": 3
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "CRP能力计划"
     ],
     "stem": "<span class=\"q-stem\">CRP显示装配中心周需180工时、产能150工时，应（　）。</span>",
     "options": [
      "A. 无视",
      "B. 调整计划/加班/外协，使负荷与能力平衡",
      "C. 立即停产",
      "D. 增加产品售价"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>能力不平衡时通过调整计划、加班、外协平衡负荷。</p>",
     "kp": "📎 知识点：CRP能力计划",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "MPS主生产计划"
     ],
     "stem": "<span class=\"q-stem\">MPS确定的是最终产品在各<span class=\"blank\"><b>时段（时间段）</b></span>的出产数量。</span>",
     "options": [],
     "answer": "<b>时段（时间段）</b>",
     "explain": "<p>分时段计划：第1周多少、第2周多少。</p>",
     "kp": "📎 知识点：MPS主生产计划",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "净需求计算"
     ],
     "stem": "<span class=\"q-stem\">净需求为正时才需要下达<span class=\"blank\"><b>计划（采购/生产）</b></span>订单。</span>",
     "options": [],
     "answer": "<b>计划（采购/生产）</b>",
     "explain": "<p>库存够则不补货，净需求>0才生成计划订单。</p>",
     "kp": "📎 知识点：净需求计算",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "提前期"
     ],
     "stem": "<span class=\"q-stem\">MRP按提前期把下单/开工时间向<span class=\"blank\"><b>前（提前）</b></span>倒排。</span>",
     "options": [],
     "answer": "<b>前（提前）</b>",
     "explain": "<p>要货时间往前推提前期=开工/下单时间。</p>",
     "kp": "📎 知识点：提前期",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "CRP能力计划"
     ],
     "stem": "<span class=\"q-stem\">CRP的英文是Capacity <span class=\"blank\"><b>Requirement</b></span> Planning。</span>",
     "options": [],
     "answer": "<b>Requirement</b>",
     "explain": "<p>能力需求计划。</p>",
     "kp": "📎 知识点：CRP能力计划",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "MRP输入输出"
     ],
     "stem": "<span class=\"q-stem\">粗能力计划RCCP是对<span class=\"blank\"><b>关键（瓶颈）</b></span>关键工作中心做校验。</span>",
     "options": [],
     "answer": "<b>关键（瓶颈）</b>",
     "explain": "<p>RCCP粗校验关键资源；CRP细算全部工作中心。</p>",
     "kp": "📎 知识点：MRP输入输出",
     "_chapter": 3
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "计划时界"
     ],
     "stem": "<span class=\"q-stem\">为保持计划稳定，时界内的MPS一般不允许随意<span class=\"blank\"><b>变动（修改）</b></span>。</span>",
     "options": [],
     "answer": "<b>变动（修改）</b>",
     "explain": "<p>时界内冻结/严控变更。</p>",
     "kp": "📎 知识点：计划时界",
     "_chapter": 3
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "MRP输入输出"
     ],
     "stem": "<span class=\"q-stem\">画出MRP的输入-输出逻辑，说明它如何运转。</span>",
     "options": [],
     "answer": "<p>输入：MPS（生产什么）、BOM（用什么料）、库存/在途（已有多少）；运算：逐时段逐层展开毛需求、扣库存、加安全库存得净需求、按提前期倒排；输出：采购计划单、生产加工计划单。</p>",
     "explain": "<p>输入：MPS（生产什么）、BOM（用什么料）、库存/在途（已有多少）；运算：逐时段逐层展开毛需求、扣库存、加安全库存得净需求、按提前期倒排；输出：采购计划单、生产加工计划单。</p>",
     "kp": "📎 知识点：MRP输入输出",
     "_chapter": 3
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "MPS主生产计划"
     ],
     "stem": "<span class=\"q-stem\">MPS与MRP是什么关系？</span>",
     "options": [],
     "answer": "<p>MPS是最终产品的出产计划，是MRP的直接输入；MRP在MPS基础上经BOM展开算出零部件和原材料的需求。MPS定“成品出多少”，MRP定“零件料要多少、何时要”。</p>",
     "explain": "<p>MPS是最终产品的出产计划，是MRP的直接输入；MRP在MPS基础上经BOM展开算出零部件和原材料的需求。MPS定“成品出多少”，MRP定“零件料要多少、何时要”。</p>",
     "kp": "📎 知识点：MPS主生产计划",
     "_chapter": 3
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "CRP能力计划"
     ],
     "stem": "<span class=\"q-stem\">什么是CRP？它和粗能力计划RCCP有何区别？</span>",
     "options": [],
     "answer": "<p>CRP能力需求计划把MRP物料计划换算成各工作中心工时负荷，与可用产能对比找缺口。RCCP粗能力计划只校验少数关键/瓶颈工作中心，用于MPS阶段快速校验；CRP是细能力计划，覆盖全部工作中心。</p>",
     "explain": "<p>CRP能力需求计划把MRP物料计划换算成各工作中心工时负荷，与可用产能对比找缺口。RCCP粗能力计划只校验少数关键/瓶颈工作中心，用于MPS阶段快速校验；CRP是细能力计划，覆盖全部工作中心。</p>",
     "kp": "📎 知识点：CRP能力计划",
     "_chapter": 3
    },
    {
     "type": "计算题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "净需求计算",
      "提前期"
     ],
     "stem": "<span class=\"q-stem\">某零件第3周毛需求300，期初库存120，安全库存30，无在途；采购提前期1周。求净需求及最迟下单周。</span>",
     "options": [],
     "answer": "<p>净需求=300−120+30=<b>210</b>个；要第3周到货，提前期1周→最迟第<b>2周</b>下单210个。</p>",
     "explain": "<p>净需求=300−120+30=<b>210</b>个；要第3周到货，提前期1周→最迟第<b>2周</b>下单210个。</p>",
     "kp": "📎 知识点：净需求计算提前期",
     "_chapter": 3
    },
    {
     "type": "综合题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "MPS主生产计划",
      "CRP能力计划"
     ],
     "stem": "<span class=\"q-stem\">MPS安排某产品第2周出产80件。装配每件需2工时，装配中心周产能200工时。① 装配中心负荷多少？② 是否需要调整？如何调整？</span>",
     "options": [],
     "answer": "<p>① 负荷=80×2=160工时；② 160&lt;200，产能富余40工时，无需加班；可考虑多排或接急单。若MPS为120件则负荷240&gt;200，超40工时，需拆分到下周、加班或外协。</p>",
     "explain": "<p>① 负荷=80×2=160工时；② 160&lt;200，产能富余40工时，无需加班；可考虑多排或接急单。若MPS为120件则负荷240&gt;200，超40工时，需拆分到下周、加班或外协。</p>",
     "kp": "📎 知识点：MPS主生产计划CRP能力计划",
     "_chapter": 3
    }
   ]
  },
  {
   "index": 4,
   "title": "销售分销(SD)与采购库存(MM)",
   "summary": "本章知识清单：销售订单流程、可承诺量ATP、采购流程三单匹配、安全库存、再订货点、出入库盘点。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "4.1",
     "title": "销售订单流程",
     "body": "流程：询价→销售订单→交货单→发货→开票。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "4.2",
     "title": "可承诺量ATP",
     "body": "订单驱动库存与生产（可承诺量ATP）。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "4.3",
     "title": "采购流程",
     "body": "请购申请→审批下采购订单→供应商交货收货入库→发票三单匹配付款。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "4.4",
     "title": "三单匹配",
     "body": "采购申请→采购订单→收货入库→采购发票校验（三单匹配）。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "4.5",
     "title": "安全库存",
     "body": "为应对需求波动和提前期波动额外留的缓冲库存，MRP计算时加回净需求。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "4.6",
     "title": "再订货点",
     "body": "库存降到某点自动触发补货，结合安全库存与提前期需求量计算。",
     "formula": "ROP = \\text{日均需求} \\times \\text{采购提前期} + \\text{安全库存}",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "可承诺量（ATP）",
     "def": "手里有多少货、能承诺给客户交多少；防止“接单时没货、交不了”。",
     "example": "客户要100辆，现有库存60、在途本周到80→ATP可承诺140辆。"
    },
    {
     "name": "三单匹配",
     "def": "采购付款前系统核对采购订单、收货单、发票三者数量金额一致才付款，防错防舞弊。",
     "example": "订单订100个、仓库实收100个、发票开100个→匹配通过付款；发票写110个则卡住。"
    },
    {
     "name": "安全库存",
     "def": "为应对需求波动和提前期波动额外留的缓冲库存，MRP计算时加回净需求。",
     "example": "螺丝平时月用1000个，但供应不稳→设安全库存200个，低于它就触发补货。"
    },
    {
     "name": "再订货点",
     "def": "库存降到某点自动触发补货，结合安全库存与提前期需求量计算。",
     "example": "日均用5个、提前期10天、安全库存30→再订货点=5×10+30=80个。"
    }
   ],
   "formulas": [
    {
     "title": "再订货点",
     "math": "ROP = \\text{日均需求} \\times \\text{采购提前期} + \\text{安全库存}",
     "note": "库存降到该点即触发补货。"
    },
    {
     "title": "可承诺量 ATP",
     "math": "\\text{ATP} = \\text{现有库存} + \\text{计划入库} - \\text{已承诺订单量}",
     "note": "用于销售接单时判断还能承诺交多少。"
    }
   ],
   "src": {
    "index": "四",
    "title": "销售分销(SD)与采购库存(MM)",
    "sub": "物流的两端：从接单发货到采购入库，单据如何串联。",
    "sections": [
     {
      "h4": "1. SD销售与分销",
      "body": "流程：询价→销售订单→交货单→发货→开票。订单驱动库存与生产（可承诺量ATP）。"
     },
     {
      "h4": "2. MM采购与库存",
      "body": "采购申请→采购订单→收货入库→采购发票校验（三单匹配）。库存管理：入库、出库、移库、盘点。"
     }
    ],
    "terms": [
     {
      "name": "可承诺量（ATP）",
      "plain": "手里有多少货、能<b>承诺</b>给客户交多少；防止“接单时没货、交不了”。",
      "example": "客户要100辆，现有库存60、在途本周到80→ATP可承诺140辆。"
     },
     {
      "name": "三单匹配",
      "plain": "采购付款前系统核对<b>采购订单、收货单、发票</b>三者数量金额一致才付款，防错防舞弊。",
      "example": "订单订100个、仓库实收100个、发票开100个→匹配通过付款；发票写110个则卡住。"
     },
     {
      "name": "安全库存",
      "plain": "为应对需求波动和提前期波动<b>额外留的缓冲库存</b>，MRP计算时加回净需求。",
      "example": "螺丝平时月用1000个，但供应不稳→设安全库存200个，低于它就触发补货。"
     },
     {
      "name": "再订货点",
      "plain": "库存降到某点自动触发补货，结合安全库存与提前期需求量计算。",
      "example": "日均用5个、提前期10天、安全库存30→再订货点=5×10+30=80个。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "销售订单流程"
     ],
     "stem": "<span class=\"q-stem\">SD模块的中文是（　）。</span>",
     "options": [
      "A. 财务会计",
      "B. 销售与分销",
      "C. 物料管理",
      "D. 生产计划"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>Sales & Distribution销售与分销。</p>",
     "kp": "📎 知识点：销售订单流程",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "三单匹配"
     ],
     "stem": "<span class=\"q-stem\">采购付款前核对的“三单”不包括（　）。</span>",
     "options": [
      "A. 采购订单",
      "B. 收货单",
      "C. 采购发票",
      "D. 销售合同"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>三单=订单、收货单、发票；销售合同与采购付款无关。</p>",
     "kp": "📎 知识点：三单匹配",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "安全库存"
     ],
     "stem": "<span class=\"q-stem\">为应对需求与提前期波动额外设置的缓冲库存叫（　）。</span>",
     "options": [
      "A. 周转库存",
      "B. 安全库存",
      "C. 在途库存",
      "D. 残次库存"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>安全库存=波动缓冲，MRP计算时加回。</p>",
     "kp": "📎 知识点：安全库存",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "可承诺量ATP"
     ],
     "stem": "<span class=\"q-stem\">ATP的含义是（　）。</span>",
     "options": [
      "A. 可承诺量，判断还能给客户交多少货",
      "B. 平均库存",
      "C. 安全库存点",
      "D. 采购提前期"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>Available to Promise现有库存+计划入库−已承诺。</p>",
     "kp": "📎 知识点：可承诺量ATP",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "再订货点"
     ],
     "stem": "<span class=\"q-stem\">日均用5个、提前期10天、安全库存30，再订货点为（　）。</span>",
     "options": [
      "A. 80",
      "B. 50",
      "C. 30",
      "D. 500"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>ROP=5×10+30=<b>80个</b>。</p>",
     "kp": "📎 知识点：再订货点",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "采购流程"
     ],
     "stem": "<span class=\"q-stem\">ERP中采购的正确流程是（　）。</span>",
     "options": [
      "A. 采购订单→采购申请→收货→发票",
      "B. 采购申请→采购订单→收货入库→发票校验",
      "C. 发票→订单→收货",
      "D. 收货→申请→订单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>请购申请→审批下采购订单→供应商交货收货入库→发票三单匹配付款。</p>",
     "kp": "📎 知识点：采购流程",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "销售订单流程"
     ],
     "stem": "<span class=\"q-stem\">销售订单在ERP中会驱动（　）。</span>",
     "options": [
      "A. 只影响销售部",
      "B. 库存可用量、发货、开票乃至成本核算",
      "C. 只生成广告",
      "D. 无后续影响"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>订单驱动交货、库存、发票、成本，体现集成性。</p>",
     "kp": "📎 知识点：销售订单流程",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "可承诺量ATP"
     ],
     "stem": "<span class=\"q-stem\">现有库存60、本周计划入库80、已承诺订单100，ATP可承诺（　）。</span>",
     "options": [
      "A. 60",
      "B. 40",
      "C. 80",
      "D. 140"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>ATP=60+80−100=<b>40</b>。</p>",
     "kp": "📎 知识点：可承诺量ATP",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "三单匹配"
     ],
     "stem": "<span class=\"q-stem\">入库实收100个、订单订100个、发票开110个，系统会（　）。</span>",
     "options": [
      "A. 直接付款",
      "B. 卡住不付款，要求核对发票",
      "C. 自动改订单",
      "D. 自动退货"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>数量金额不一致则三单匹配失败，挂起待查，防错付。</p>",
     "kp": "📎 知识点：三单匹配",
     "_chapter": 4
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "安全库存"
     ],
     "stem": "<span class=\"q-stem\">MRP计算净需求时，安全库存应（　）。</span>",
     "options": [
      "A. 减去",
      "B. 加回净需求",
      "C. 忽略",
      "D. 乘2"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>净需求=毛需求−库存−在途+安全库存，保证期末不低于安全库存。</p>",
     "kp": "📎 知识点：安全库存",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "采购流程"
     ],
     "stem": "<span class=\"q-stem\">MM模块的中文是<span class=\"blank\"><b>物料</b></span>管理。</span>",
     "options": [],
     "answer": "<b>物料</b>",
     "explain": "<p>Materials Management物料管理，含采购与库存。</p>",
     "kp": "📎 知识点：采购流程",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "安全库存"
     ],
     "stem": "<span class=\"q-stem\">为应对需求波动额外留的缓冲库存称<span class=\"blank\"><b>安全库存</b></span>。</span>",
     "options": [],
     "answer": "<b>安全库存</b>",
     "explain": "<p>低于它触发补货。</p",
     "kp": "📎 知识点：安全库存",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "三单匹配"
     ],
     "stem": "<span class=\"q-stem\">采购付款前需核对采购订单、收货单和<span class=\"blank\"><b>采购发票</b></span>。</span>",
     "options": [],
     "answer": "<b>采购发票</b>",
     "explain": "<p>三者数量金额一致才付款。</p",
     "kp": "📎 知识点：三单匹配",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "可承诺量ATP"
     ],
     "stem": "<span class=\"q-stem\">ATP=现有库存+计划入库−<span class=\"blank\"><b>已承诺订单量</b></span>。</span>",
     "options": [],
     "answer": "<b>已承诺订单量</b>",
     "explain": "<p>剩余可承诺给新客户的量。</p",
     "kp": "📎 知识点：可承诺量ATP",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "再订货点"
     ],
     "stem": "<span class=\"q-stem\">库存<span class=\"blank\"><b>再订货点（ROP）</b></span>=日均需求×提前期+安全库存。</span>",
     "options": [],
     "answer": "<b>再订货点（ROP）</b>",
     "explain": "<p>降到该点即补货。</p",
     "kp": "📎 知识点：再订货点",
     "_chapter": 4
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "销售订单流程"
     ],
     "stem": "<span class=\"q-stem\">销售业务流程：询价→销售订单→交货单→发货→<span class=\"blank\"><b>开票（开发票）</b></span>。</span>",
     "options": [],
     "answer": "<b>开票（开发票）</b>",
     "explain": "<p>发货后开票形成应收。</p",
     "kp": "📎 知识点：销售订单流程",
     "_chapter": 4
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "采购流程"
     ],
     "stem": "<span class=\"q-stem\">简述ERP中采购到付款的完整流程。</span>",
     "options": [],
     "answer": "<p>需求部门提采购申请→审批→生成采购订单发给供应商→到货后仓库收货入库→登记库存→采购发票到来后系统做三单匹配（订单/收货单/发票）→匹配通过则付款、生成应付凭证。</p>",
     "explain": "<p>需求部门提采购申请→审批→生成采购订单发给供应商→到货后仓库收货入库→登记库存→采购发票到来后系统做三单匹配（订单/收货单/发票）→匹配通过则付款、生成应付凭证。</p>",
     "kp": "📎 知识点：采购流程",
     "_chapter": 4
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "可承诺量ATP"
     ],
     "stem": "<span class=\"q-stem\">什么是ATP？它对销售接单有什么用？</span>",
     "options": [],
     "answer": "<p>可承诺量ATP=现有库存+计划入库−已承诺订单。销售接单时实时查ATP，判断还能承诺客户交多少、何时交，避免超卖和失信。</p>",
     "explain": "<p>可承诺量ATP=现有库存+计划入库−已承诺订单。销售接单时实时查ATP，判断还能承诺客户交多少、何时交，避免超卖和失信。</p>",
     "kp": "📎 知识点：可承诺量ATP",
     "_chapter": 4
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "三单匹配"
     ],
     "stem": "<span class=\"q-stem\">三单匹配为什么能防错防舞弊？</span>",
     "options": [],
     "answer": "<p>它把采购订单（买了多少）、收货单（实收多少）、发票（供应商要收多少）三方自动比对，数量金额不符就挂起付款。杜绝“多开发票”“未收货先付款”“重复付款”等问题。</p>",
     "explain": "<p>它把采购订单（买了多少）、收货单（实收多少）、发票（供应商要收多少）三方自动比对，数量金额不符就挂起付款。杜绝“多开发票”“未收货先付款”“重复付款”等问题。</p>",
     "kp": "📎 知识点：三单匹配",
     "_chapter": 4
    },
    {
     "type": "计算题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "再订货点",
      "安全库存"
     ],
     "stem": "<span class=\"q-stem\">某零件日均需求20件，采购提前期5天，管理层要求安全库存50件。求再订货点；若当前库存150件，是否应补货？</span>",
     "options": [],
     "answer": "<p>ROP=20×5+50=<b>150件</b>；当前库存正好150=再订货点，应立即触发补货。</p>",
     "explain": "<p>ROP=20×5+50=<b>150件</b>；当前库存正好150=再订货点，应立即触发补货。</p>",
     "kp": "📎 知识点：再订货点安全库存",
     "_chapter": 4
    },
    {
     "type": "综合题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "可承诺量ATP",
      "三单匹配"
     ],
     "stem": "<span class=\"q-stem\">① 现有库存200、本周入库300、已承诺450，客户新订单要100，能否承诺？② 该客户采购的物料入库后发票与订单数量不符，财务如何处理？</span>",
     "options": [],
     "answer": "<p>① ATP=200+300−450=50&lt;100，不能全额承诺，只能先承诺50，余50等下批入库；② 三单匹配失败，挂起付款，采购与供应商核对发票数量，更正后再结算付款。</p>",
     "explain": "<p>① ATP=200+300−450=50&lt;100，不能全额承诺，只能先承诺50，余50等下批入库；② 三单匹配失败，挂起付款，采购与供应商核对发票数量，更正后再结算付款。</p>",
     "kp": "📎 知识点：可承诺量ATP三单匹配",
     "_chapter": 4
    }
   ]
  },
  {
   "index": 5,
   "title": "财务与成本（FI/CO）",
   "summary": "本章知识清单：业财一体化、FI财务会计、CO管理会计、成本中心、产品成本核算、应收应付。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "5.1",
     "title": "业财一体化",
     "body": "业务发生时自动生成财务凭证，不用财务再手工录；物流和资金流实时一致。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "5.2",
     "title": "FI财务会计",
     "body": "Financial Accounting财务会计，对外出报表。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "5.3",
     "title": "CO管理会计",
     "body": "FI对外出报表（资产负债表、利润表），按准则；CO对内做管理（成本中心、盈利分析），按管理需要。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "5.4",
     "title": "成本中心",
     "body": "成本中心、内部订单、产品成本核算；",
     "formula": "",
     "exam": ""
    },
    {
     "code": "5.5",
     "title": "产品成本核算",
     "body": "按BOM把料、工、费归集到产品上，算出单位成本，用于定价和利润分析。",
     "formula": "C = \\sum(\\text{BOM物料用量} \\times \\text{单价}) + \\text{直接人工} + \\text{制造费用分摊}",
     "exam": ""
    },
    {
     "code": "5.6",
     "title": "应收应付",
     "body": "总账、应收应付、固定资产；",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "业财一体化",
     "def": "业务发生时自动生成财务凭证，不用财务再手工录；物流和资金流实时一致。",
     "example": "仓库做一笔发货出库→系统自动借：主营业务成本、贷：库存商品，财务无需再录凭证。"
    },
    {
     "name": "成本中心",
     "def": "考核费用责任单位：哪个车间、哪个部门花了多少钱，按中心归集便于控制。",
     "example": "一车间、二车间各设成本中心；电费、工资记到对应中心，月度考核谁超支。"
    },
    {
     "name": "产品成本核算",
     "def": "按BOM把料、工、费归集到产品上，算出单位成本，用于定价和利润分析。",
     "example": "自行车成本=车架50+轮子2×20+脚踏2×5+人工30+制造费用25=155元/辆。"
    },
    {
     "name": "FI与CO区别",
     "def": "FI对外出报表（资产负债表、利润表），按准则；CO对内做管理（成本中心、盈利分析），按管理需要。",
     "example": "给税务局看的利润表走FI；厂长要看“哪个产品赚钱”走CO。"
    }
   ],
   "formulas": [
    {
     "title": "产品单位成本",
     "math": "C = \\sum(\\text{BOM物料用量} \\times \\text{单价}) + \\text{直接人工} + \\text{制造费用分摊}",
     "note": "CO产品成本核算的基本式。"
    }
   ],
   "src": {
    "index": "五",
    "title": "财务与成本（FI/CO）",
    "sub": "物流自动生成资金流：业务单据一动，财务凭证自动记。",
    "sections": [
     {
      "h4": "1. FI财务会计",
      "body": "总账、应收应付、固定资产；业务模块（销售发货/采购入库）自动生成会计凭证，实现“业财一体”。"
     },
     {
      "h4": "2. CO管理会计",
      "body": "成本中心、内部订单、产品成本核算；用于内部考核与决策，区别于对外财报FI。"
     }
    ],
    "terms": [
     {
      "name": "业财一体化",
      "plain": "业务发生时<b>自动生成财务凭证</b>，不用财务再手工录；物流和资金流实时一致。",
      "example": "仓库做一笔发货出库→系统自动借：主营业务成本、贷：库存商品，财务无需再录凭证。"
     },
     {
      "name": "成本中心",
      "plain": "考核<b>费用责任单位</b>：哪个车间、哪个部门花了多少钱，按中心归集便于控制。",
      "example": "一车间、二车间各设成本中心；电费、工资记到对应中心，月度考核谁超支。"
     },
     {
      "name": "产品成本核算",
      "plain": "按BOM把料、工、费归集到产品上，算出<b>单位成本</b>，用于定价和利润分析。",
      "example": "自行车成本=车架50+轮子2×20+脚踏2×5+人工30+制造费用25=155元/辆。"
     },
     {
      "name": "FI与CO区别",
      "plain": "<b>FI</b>对外出报表（资产负债表、利润表），按准则；<b>CO</b>对内做管理（成本中心、盈利分析），按管理需要。",
      "example": "给税务局看的利润表走FI；厂长要看“哪个产品赚钱”走CO。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "FI财务会计"
     ],
     "stem": "<span class=\"q-stem\">FI模块的中文是（　）。</span>",
     "options": [
      "A. 管理会计",
      "B. 财务会计",
      "C. 成本中心",
      "D. 生产计划"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>Financial Accounting财务会计，对外出报表。</p>",
     "kp": "📎 知识点：FI财务会计",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "业财一体化"
     ],
     "stem": "<span class=\"q-stem\">仓库做发货出库后，财务凭证如何产生（　）。</span>",
     "options": [
      "A. 财务手工录",
      "B. 系统自动生成",
      "C. 不需要凭证",
      "D. 月末补录"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>业财一体：业务单据自动生成会计凭证。</p>",
     "kp": "📎 知识点：业财一体化",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "CO管理会计"
     ],
     "stem": "<span class=\"q-stem\">CO模块主要服务于（　）。</span>",
     "options": [
      "A. 对外报税",
      "B. 内部管理与成本控制",
      "C. 银行",
      "D. 客户"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>CO管理会计对内：成本中心、盈利分析。</p>",
     "kp": "📎 知识点：CO管理会计",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "成本中心"
     ],
     "stem": "<span class=\"q-stem\">用于归集和考核部门费用责任的对象是（　）。</span>",
     "options": [
      "A. 供应商",
      "B. 成本中心",
      "C. 产品",
      "D. 仓库"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>成本中心=费用责任单位，如一车间、行政部。</p>",
     "kp": "📎 知识点：成本中心",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "产品成本核算"
     ],
     "stem": "<span class=\"q-stem\">产品单位成本不包括（　）。</span>",
     "options": [
      "A. 直接材料",
      "B. 直接人工",
      "C. 制造费用",
      "D. 销售商品广告收入"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>成本=料+工+费；收入不是成本。</p>",
     "kp": "📎 知识点：产品成本核算",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "应收应付"
     ],
     "stem": "<span class=\"q-stem\">销售发货后未收款，系统形成（　）。</span>",
     "options": [
      "A. 应付账款",
      "B. 应收账款",
      "C. 预付账款",
      "D. 预收账款"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>已发货未收款=应收账款（客户欠我们）。</p>",
     "kp": "📎 知识点：应收应付",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "FI财务会计"
     ],
     "stem": "<span class=\"q-stem\">FI对外出具的主要报表是（　）。</span>",
     "options": [
      "A. 成本中心报表",
      "B. 资产负债表和利润表",
      "C. 员工考勤表",
      "D. BOM表"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>FI按会计准则对外出资产负债表、利润表、现金流量表。</p>",
     "kp": "📎 知识点：FI财务会计",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "产品成本核算"
     ],
     "stem": "<span class=\"q-stem\">自行车BOM料成本90元、人工30元、制造费用分摊35元，单位成本为（　）。</span>",
     "options": [
      "A. 90元",
      "B. 120元",
      "C. 155元",
      "D. 125元"
     ],
     "answer": "<b>C</b>",
     "explain": "<p>90+30+35=<b>155元</b>。</p>",
     "kp": "📎 知识点：产品成本核算",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "CO管理会计"
     ],
     "stem": "<span class=\"q-stem\">厂长想分析“哪个产品赚钱最多”，应使用（　）。</span>",
     "options": [
      "A. FI对外报表",
      "B. CO获利能力分析",
      "C. 税务申报",
      "D. 银行对账单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>CO对内做产品/客户获利分析，FI对外不出此视角。</p>",
     "kp": "📎 知识点：CO管理会计",
     "_chapter": 5
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "业财一体化"
     ],
     "stem": "<span class=\"q-stem\">业财一体化带来的直接效果是（　）。</span>",
     "options": [
      "A. 财务人员增多",
      "B. 业务数据与财务账实时一致、减少重复录入",
      "C. 账实更脱节",
      "D. 只服务大公司"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>单据一次录入自动生成凭证，物流资金流同步。</p>",
     "kp": "📎 知识点：业财一体化",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "FI财务会计"
     ],
     "stem": "<span class=\"q-stem\">FI按会计准则对外出具<span class=\"blank\"><b>财务（三大）</b></span>报表。</span>",
     "options": [],
     "answer": "<b>财务（三大）</b>",
     "explain": "<p>资产负债表、利润表、现金流量表。</p",
     "kp": "📎 知识点：FI财务会计",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "CO管理会计"
     ],
     "stem": "<span class=\"q-stem\">CO的中文是<span class=\"blank\"><b>管理</b></span>会计。</span>",
     "options": [],
     "answer": "<b>管理</b>",
     "explain": "<p>Controlling管理会计，对内服务。</p",
     "kp": "📎 知识点：CO管理会计",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "成本中心"
     ],
     "stem": "<span class=\"q-stem\">一车间、行政部等费用责任单位称为<span class=\"blank\"><b>成本中心</b></span>。</span>",
     "options": [],
     "answer": "<b>成本中心</b>",
     "explain": "<p>按中心归集费用便于考核。</p",
     "kp": "📎 知识点：成本中心",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "产品成本核算"
     ],
     "stem": "<span class=\"q-stem\">产品成本=直接材料+直接人工+<span class=\"blank\"><b>制造费用</b></span>。</span>",
     "options": [],
     "answer": "<b>制造费用</b>",
     "explain": "<p>料工费三项。</p",
     "kp": "📎 知识点：产品成本核算",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "应收应付"
     ],
     "stem": "<span class=\"q-stem\">已销售未收款形成<span class=\"blank\"><b>应收</b></span>账款。</span>",
     "options": [],
     "answer": "<b>应收</b>",
     "explain": "<p>客户欠我们钱=应收；我们欠供应商=应付。</p",
     "kp": "📎 知识点：应收应付",
     "_chapter": 5
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "业财一体化"
     ],
     "stem": "<span class=\"q-stem\">业务单据自动生成<span class=\"blank\"><b>会计（记账）</b></span>凭证，是业财一体的核心。</span>",
     "options": [],
     "answer": "<b>会计（记账）</b>",
     "explain": "<p>发货自动结转成本，采购自动生成应付。</p",
     "kp": "📎 知识点：业财一体化",
     "_chapter": 5
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "FI财务会计"
     ],
     "stem": "<span class=\"q-stem\">比较FI与CO的区别。</span>",
     "options": [],
     "answer": "<p>FI财务会计对外，按会计准则出资产负债表、利润表，服务投资者税务银行；CO管理会计对内，做成本中心、内部订单、产品成本与获利分析，服务管理层决策。前者合规导向，后者管理导向。</p>",
     "explain": "<p>FI财务会计对外，按会计准则出资产负债表、利润表，服务投资者税务银行；CO管理会计对内，做成本中心、内部订单、产品成本与获利分析，服务管理层决策。前者合规导向，后者管理导向。</p>",
     "kp": "📎 知识点：FI财务会计",
     "_chapter": 5
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "业财一体化"
     ],
     "stem": "<span class=\"q-stem\">什么是业财一体化？举例说明。</span>",
     "options": [],
     "answer": "<p>业务发生即自动生成财务凭证，物流与资金流实时一致。例：仓库做发货出库，系统自动借主营业务成本、贷库存商品；采购入库自动形成应付。财务无需再手工录入，账实同步。</p>",
     "explain": "<p>业务发生即自动生成财务凭证，物流与资金流实时一致。例：仓库做发货出库，系统自动借主营业务成本、贷库存商品；采购入库自动形成应付。财务无需再手工录入，账实同步。</p>",
     "kp": "📎 知识点：业财一体化",
     "_chapter": 5
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "成本中心"
     ],
     "stem": "<span class=\"q-stem\">什么是成本中心？为什么要按部门设成本中心？</span>",
     "options": [],
     "answer": "<p>成本中心是归集费用、承担费用责任的组织单位（车间、科室）。按部门设中心后，工资、电费、办公费按中心归集，月度可考核谁超支、谁节约，落实费用责任。</p>",
     "explain": "<p>成本中心是归集费用、承担费用责任的组织单位（车间、科室）。按部门设中心后，工资、电费、办公费按中心归集，月度可考核谁超支、谁节约，落实费用责任。</p>",
     "kp": "📎 知识点：成本中心",
     "_chapter": 5
    },
    {
     "type": "计算题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "产品成本核算"
     ],
     "stem": "<span class=\"q-stem\">产品甲：BOM材料成本每件40元，直接人工每件15元，本月制造费用总额20000元，本月生产甲1000件。求甲的单位成本与总成本。</span>",
     "options": [],
     "answer": "<p>制造费用分摊=20000÷1000=20元/件；单位成本=40+15+20=<b>75元</b>；总成本=75×1000=<b>75000元</b>。</p>",
     "explain": "<p>制造费用分摊=20000÷1000=20元/件；单位成本=40+15+20=<b>75元</b>；总成本=75×1000=<b>75000元</b>。</p>",
     "kp": "📎 知识点：产品成本核算",
     "_chapter": 5
    },
    {
     "type": "综合题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "业财一体化",
      "应收应付"
     ],
     "stem": "<span class=\"q-stem\">销售一批商品500件、单位成本75元、单价100元（含税略），已发货未收款。说明系统自动生成哪些会计分录，以及形成什么往来款。</span>",
     "options": [],
     "answer": "<p>① 确认收入：借：应收账款 50000；贷：主营业务收入 50000。② 结转成本：借：主营业务成本 37500（500×75）；贷：库存商品 37500。形成应收账款50000（客户欠本企业）；收款时借银行存款贷应收账款。整个过程由发货单自动触发，无需财务手工录入。</p>",
     "explain": "<p>① 确认收入：借：应收账款 50000；贷：主营业务收入 50000。② 结转成本：借：主营业务成本 37500（500×75）；贷：库存商品 37500。形成应收账款50000（客户欠本企业）；收款时借银行存款贷应收账款。整个过程由发货单自动触发，无需财务手工录入。</p>",
     "kp": "📎 知识点：业财一体化应收应付",
     "_chapter": 5
    }
   ]
  },
  {
   "index": 6,
   "title": "ERP选型与实施方法论",
   "summary": "本章知识清单：ERP选型因素、总拥有成本TCO、常见ERP产品、实施阶段、业务蓝图、数据准备、关键用户与风险。10选择+6填空+5大题覆盖全部知识点。",
   "points": [
    {
     "code": "6.1",
     "title": "ERP选型",
     "body": "匹配业务需求是第一原则，再看成本、服务、行业经验。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "6.2",
     "title": "总拥有成本TCO",
     "body": "不只是软件License钱，还包括实施、硬件、培训、运维、升级的全部成本。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "6.3",
     "title": "常见ERP产品",
     "body": "常见产品：SAP、Oracle、用友、金蝶。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "6.4",
     "title": "实施阶段",
     "body": "实施第一阶段产出：把企业流程和需求画成一张蓝图，明确系统怎么做、改什么流程。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "6.5",
     "title": "业务蓝图",
     "body": "典型阶段：项目立项→业务蓝图(需求调研)→系统实现(配置/开发)→测试→上线切换→运维支持。",
     "formula": "",
     "exam": ""
    },
    {
     "code": "6.6",
     "title": "数据准备与风险",
     "body": "上线前把主数据和期初库存/余额清洗导入；主数据不准是上线失败常见原因。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "总拥有成本（TCO）",
     "def": "不只是软件License钱，还包括实施、硬件、培训、运维、升级的全部成本。",
     "example": "软件100万，但实施咨询200万、三年运维50万→TCO=350万，选型要算总账。"
    },
    {
     "name": "业务蓝图",
     "def": "实施第一阶段产出：把企业流程和需求画成一张蓝图，明确系统怎么做、改什么流程。",
     "example": "调研后形成《未来业务流程图》：销售订单经哪些审批、库存如何扣减，双方签字作为实施基准。"
    },
    {
     "name": "数据准备",
     "def": "上线前把主数据和期初库存/余额清洗导入；主数据不准是上线失败常见原因。",
     "example": "上线前盘点所有库存、整理物料编码和BOM，否则系统一开MRP全是错数。"
    },
    {
     "name": "关键用户",
     "def": "从各部门选出的既懂业务又学系统的骨干，负责部门内测试、培训和答疑，是实施桥梁。",
     "example": "财务选1个老会计当关键用户，跟着实施顾问配置、再回部门教同事。"
    }
   ],
   "formulas": [],
   "src": {
    "index": "六",
    "title": "ERP选型与实施方法论",
    "sub": "ERP项目成功率不高：选错软件、乱定流程是主因；实施有章可循。",
    "sections": [
     {
      "h4": "1. ERP选型",
      "body": "选型看功能匹配、行业经验、二次开发能力、总拥有成本(TCO)；常见产品：SAP、Oracle、用友、金蝶。"
     },
     {
      "h4": "2. 实施方法论",
      "body": "典型阶段：项目立项→业务蓝图(需求调研)→系统实现(配置/开发)→测试→上线切换→运维支持。关键：高层支持、数据准备、用户培训。"
     }
    ],
    "terms": [
     {
      "name": "总拥有成本（TCO）",
      "plain": "不只是软件License钱，还包括<b>实施、硬件、培训、运维、升级</b>的全部成本。",
      "example": "软件100万，但实施咨询200万、三年运维50万→TCO=350万，选型要算总账。"
     },
     {
      "name": "业务蓝图",
      "plain": "实施第一阶段产出：<b>把企业流程和需求画成一张蓝图</b>，明确系统怎么做、改什么流程。",
      "example": "调研后形成《未来业务流程图》：销售订单经哪些审批、库存如何扣减，双方签字作为实施基准。"
     },
     {
      "name": "数据准备",
      "plain": "上线前把<b>主数据和期初库存/余额</b>清洗导入；主数据不准是上线失败常见原因。",
      "example": "上线前盘点所有库存、整理物料编码和BOM，否则系统一开MRP全是错数。"
     },
     {
      "name": "关键用户",
      "plain": "从各部门选出的<b>既懂业务又学系统</b>的骨干，负责部门内测试、培训和答疑，是实施桥梁。",
      "example": "财务选1个老会计当关键用户，跟着实施顾问配置、再回部门教同事。"
     }
    ]
   },
   "qp": [
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "常见ERP产品"
     ],
     "stem": "<span class=\"q-stem\">下列属于国外主流ERP产品的是（　）。</span>",
     "options": [
      "A. SAP",
      "B. 用友",
      "C. 金蝶",
      "D. 浪潮"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>SAP、Oracle为国外主流；用友、金蝶为国产代表。</p>",
     "kp": "📎 知识点：常见ERP产品",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "ERP选型"
     ],
     "stem": "<span class=\"q-stem\">ERP选型时首先应考虑（　）。</span>",
     "options": [
      "A. 软件价格最低",
      "B. 功能与企业业务流程的匹配度",
      "C. 软件界面最好看",
      "D. 厂商广告最多"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>匹配业务需求是第一原则，再看成本、服务、行业经验。</p>",
     "kp": "📎 知识点：ERP选型",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "easy",
     "number": "第 3 题",
     "tags": [
      "业务蓝图"
     ],
     "stem": "<span class=\"q-stem\">ERP实施需求调研后形成、作为实施基准的文件是（　）。</span>",
     "options": [
      "A. 采购合同",
      "B. 业务蓝图（未来流程方案）",
      "C. 工资表",
      "D. 资产清单"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>业务蓝图描述未来流程与系统配置，双方签字确认。</p>",
     "kp": "📎 知识点：业务蓝图",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "总拥有成本TCO"
     ],
     "stem": "<span class=\"q-stem\">TCO的含义是（　）。</span>",
     "options": [
      "A. 软件license价格",
      "B. 包括软件、实施、硬件、培训、运维升级的全部成本",
      "C. 年维护费",
      "D. 咨询费"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>总拥有成本要看全生命周期总账。</p>",
     "kp": "📎 知识点：总拥有成本TCO",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "实施阶段"
     ],
     "stem": "<span class=\"q-stem\">ERP实施的正确顺序是（　）。</span>",
     "options": [
      "A. 上线→选型→蓝图→实施",
      "B. 选型立项→业务蓝图→系统实现→测试→上线→运维",
      "C. 测试→选型→上线",
      "D. 采购→直接上线"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>典型方法论：立项→蓝图→实现配置开发→测试→切换上线→运维支持。</p>",
     "kp": "📎 知识点：实施阶段",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 6 题",
     "tags": [
      "数据准备与风险"
     ],
     "stem": "<span class=\"q-stem\">ERP上线失败最常见的原因是（　）。</span>",
     "options": [
      "A. 服务器太贵",
      "B. 主数据不准、流程未理顺、高层不支持",
      "C. 员工学历太低",
      "D. 软件太多"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>数据脏乱、流程未再造、缺乏一把手支持是三大主因。</p>",
     "kp": "📎 知识点：数据准备与风险",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "mid",
     "number": "第 7 题",
     "tags": [
      "ERP选型"
     ],
     "stem": "<span class=\"q-stem\">下列不属于选型考量因素的是（　）。</span>",
     "options": [
      "A. 行业经验",
      "B. 二次开发与扩展性",
      "C. 总拥有成本",
      "D. 厂商老板籍贯"
     ],
     "answer": "<b>D</b>",
     "explain": "<p>看功能匹配、行业案例、服务、TCO；与老板籍贯无关。</p>",
     "kp": "📎 知识点：ERP选型",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 8 题",
     "tags": [
      "总拥有成本TCO"
     ],
     "stem": "<span class=\"q-stem\">软件100万、实施200万、三年运维60万、硬件40万，TCO为（　）。</span>",
     "options": [
      "A. 100万",
      "B. 300万",
      "C. 400万",
      "D. 260万"
     ],
     "answer": "<b>C</b>",
     "explain": "<p>TCO=100+200+60+40=<b>400万</b>，不能只看软件价。</p>",
     "kp": "📎 知识点：总拥有成本TCO",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 9 题",
     "tags": [
      "数据准备与风险"
     ],
     "stem": "<span class=\"q-stem\">上线前把期初库存、主数据清洗导入的工作称为（　）。</span>",
     "options": [
      "A. 数据准备",
      "B. 数据备份",
      "C. 数据挖掘",
      "D. 数据销毁"
     ],
     "answer": "<b>A</b>",
     "explain": "<p>静态数据（主数据）+动态数据（期初余额）准备是上线前提。</p>",
     "kp": "📎 知识点：数据准备与风险",
     "_chapter": 6
    },
    {
     "type": "选择题",
     "difficulty": "hard",
     "number": "第 10 题",
     "tags": [
      "业务蓝图"
     ],
     "stem": "<span class=\"q-stem\">“关键用户”在实施中的角色是（　）。</span>",
     "options": [
      "A. 只负责打字",
      "B. 既懂业务又学系统，承担部门测试、培训与答疑的桥梁",
      "C. 代替实施顾问开发",
      "D. 与项目无关"
     ],
     "answer": "<b>B</b>",
     "explain": "<p>关键用户是业务部门与实施团队之间的桥梁。</p>",
     "kp": "📎 知识点：业务蓝图",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 1 题",
     "tags": [
      "常见ERP产品"
     ],
     "stem": "<span class=\"q-stem\">国产代表性ERP软件有用友和<span class=\"blank\"><b>金蝶</b></span>。</span>",
     "options": [],
     "answer": "<b>金蝶</b>",
     "explain": "<p>SAP/Oracle国外，用友/金蝶/浪潮国产。</p",
     "kp": "📎 知识点：常见ERP产品",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "easy",
     "number": "第 2 题",
     "tags": [
      "ERP选型"
     ],
     "stem": "<span class=\"q-stem\">选型第一原则是软件功能与企业<span class=\"blank\"><b>业务流程（需求）</b></span>匹配。</span>",
     "options": [],
     "answer": "<b>业务流程（需求）</b>",
     "explain": "<p>不为便宜而选不匹配的软件。</p",
     "kp": "📎 知识点：ERP选型",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "总拥有成本TCO"
     ],
     "stem": "<span class=\"q-stem\">TCO的中文是<span class=\"blank\"><b>总拥有成本</b></span>。</span>",
     "options": [],
     "answer": "<b>总拥有成本</b>",
     "explain": "<p>全生命周期成本总和。</p",
     "kp": "📎 知识点：总拥有成本TCO",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 4 题",
     "tags": [
      "实施阶段"
     ],
     "stem": "<span class=\"q-stem\">ERP实施蓝图阶段的主要任务是需求调研与<span class=\"blank\"><b>业务流程（未来流程）</b></span>设计。</span>",
     "options": [],
     "answer": "<b>业务流程（未来流程）</b>",
     "explain": "<p>形成业务蓝图作为实施基准。</p",
     "kp": "📎 知识点：实施阶段",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "mid",
     "number": "第 5 题",
     "tags": [
      "数据准备与风险"
     ],
     "stem": "<span class=\"q-stem\">上线前必须清洗导入的主数据和<span class=\"blank\"><b>期初（动态）</b></span>库存/余额数据。</span>",
     "options": [],
     "answer": "<b>期初（动态）</b>",
     "explain": "<p>静态主数据+期初动态数据。</p",
     "kp": "📎 知识点：数据准备与风险",
     "_chapter": 6
    },
    {
     "type": "填空题",
     "difficulty": "hard",
     "number": "第 6 题",
     "tags": [
      "业务蓝图"
     ],
     "stem": "<span class=\"q-stem\">ERP成功实施最重要的组织保障是<span class=\"blank\"><b>一把（最高决策）</b></span>层领导的支持。</span>",
     "options": [],
     "answer": "<b>一把（最高决策）</b>",
     "explain": "<p>“一把手工程”，跨部门协调离不开高层推动。</p",
     "kp": "📎 知识点：业务蓝图",
     "_chapter": 6
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 1 题",
     "tags": [
      "ERP选型"
     ],
     "stem": "<span class=\"q-stem\">ERP选型应考虑哪些主要因素？</span>",
     "options": [],
     "answer": "<p>① 功能与业务流程匹配度；② 行业经验与成功案例；③ 二次开发与扩展性；④ 总拥有成本TCO；⑤ 实施与运维服务能力；⑥ 供应商可持续性。不能只看软件报价。</p>",
     "explain": "<p>① 功能与业务流程匹配度；② 行业经验与成功案例；③ 二次开发与扩展性；④ 总拥有成本TCO；⑤ 实施与运维服务能力；⑥ 供应商可持续性。不能只看软件报价。</p>",
     "kp": "📎 知识点：ERP选型",
     "_chapter": 6
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 2 题",
     "tags": [
      "实施阶段"
     ],
     "stem": "<span class=\"q-stem\">简述ERP实施的典型阶段。</span>",
     "options": [],
     "answer": "<p>项目立项选型→业务蓝图（需求调研与未来流程设计）→系统实现（配置与二次开发）→测试（单元/集成/用户验收）→上线切换（数据导入、并行）→运维与持续优化。强调高层支持、数据准备与用户培训贯穿始终。</p>",
     "explain": "<p>项目立项选型→业务蓝图（需求调研与未来流程设计）→系统实现（配置与二次开发）→测试（单元/集成/用户验收）→上线切换（数据导入、并行）→运维与持续优化。强调高层支持、数据准备与用户培训贯穿始终。</p>",
     "kp": "📎 知识点：实施阶段",
     "_chapter": 6
    },
    {
     "type": "简答题",
     "difficulty": "mid",
     "number": "第 3 题",
     "tags": [
      "总拥有成本TCO"
     ],
     "stem": "<span class=\"q-stem\">为什么ERP选型要算TCO而不是只看软件license价？</span>",
     "options": [],
     "answer": "<p>软件license往往只占总投入一部分，实施咨询、硬件、培训、多年运维与升级才是大头。只看软件价会低估预算，导致项目中途缺钱或砍实施质量，反而推高风险。</p>",
     "explain": "<p>软件license往往只占总投入一部分，实施咨询、硬件、培训、多年运维与升级才是大头。只看软件价会低估预算，导致项目中途缺钱或砍实施质量，反而推高风险。</p>",
     "kp": "📎 知识点：总拥有成本TCO",
     "_chapter": 6
    },
    {
     "type": "论述题",
     "difficulty": "hard",
     "number": "第 4 题",
     "tags": [
      "数据准备与风险"
     ],
     "stem": "<span class=\"q-stem\">论述ERP项目失败的常见原因及防范措施。</span>",
     "options": [],
     "answer": "<p>常见原因：① 高层不支持、跨部门推不动；② 把旧低效流程简单电子化、未做BPR；③ 主数据脏乱、编码不统一；④ 选型只看便宜不匹配；⑤ 用户培训不足、抵触新系统。防范：一把手挂帅、先流程再造、严抓主数据治理、按需求选型、关键用户参与培训、分阶段上线并行运行。</p>",
     "explain": "<p>常见原因：① 高层不支持、跨部门推不动；② 把旧低效流程简单电子化、未做BPR；③ 主数据脏乱、编码不统一；④ 选型只看便宜不匹配；⑤ 用户培训不足、抵触新系统。防范：一把手挂帅、先流程再造、严抓主数据治理、按需求选型、关键用户参与培训、分阶段上线并行运行。</p>",
     "kp": "📎 知识点：数据准备与风险",
     "_chapter": 6
    },
    {
     "type": "综合题",
     "difficulty": "hard",
     "number": "第 5 题",
     "tags": [
      "ERP选型",
      "业务蓝图"
     ],
     "stem": "<span class=\"q-stem\">某中小制造企业要上ERP，请给出选型与实施建议（选国产还是国外、实施步骤、上线前重点）。</span>",
     "options": [],
     "answer": "<p>建议：中小型制造企业优先选用友/金蝶等国产成熟产品，性价比高、本地化服务好；大型复杂集团才考虑SAP/Oracle。实施：立项→业务蓝图（梳理销售/生产/采购/财务流程）→配置开发→测试→期初数据盘点与主数据清洗→并行上线→运维。上线前重点：物料编码统一、BOM准确、库存盘点、关键用户培训。</p>",
     "explain": "<p>建议：中小型制造企业优先选用友/金蝶等国产成熟产品，性价比高、本地化服务好；大型复杂集团才考虑SAP/Oracle。实施：立项→业务蓝图（梳理销售/生产/采购/财务流程）→配置开发→测试→期初数据盘点与主数据清洗→并行上线→运维。上线前重点：物料编码统一、BOM准确、库存盘点、关键用户培训。</p>",
     "kp": "📎 知识点：ERP选型业务蓝图",
     "_chapter": 6
    }
   ]
  }
 ],
 "formulas": [
  {
   "title": "MRP净需求",
   "math": "\\text{净需求} = \\text{毛需求} - \\text{现有库存} - \\text{在途(已分配)} + \\text{安全库存}",
   "note": "按时间段逐期计算，再按提前期倒排下单/开工时间。"
  },
  {
   "title": "再订货点",
   "math": "ROP = \\text{日均需求} \\times \\text{采购提前期} + \\text{安全库存}",
   "note": "库存降到该点即触发补货。"
  },
  {
   "title": "产品单位成本",
   "math": "C = \\sum(\\text{BOM物料用量} \\times \\text{单价}) + \\text{直接人工} + \\text{制造费用分摊}",
   "note": "CO产品成本核算的基本式。"
  },
  {
   "title": "可承诺量 ATP",
   "math": "\\text{ATP} = \\text{现有库存} + \\text{计划入库} - \\text{已承诺订单量}",
   "note": "用于销售接单时判断还能承诺交多少。"
  }
 ],
 "questions": {
  "mcq": [
   {
    "id": "q1-1",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "ERP定义"
    ],
    "stem": "ERP的中文全称是（　）。",
    "options": [
     "企业信息系统",
     "物料需求计划",
     "企业资源计划",
     "制造资源计划"
    ],
    "answer": "C",
    "explain": "ERP=Enterprise Resource Planning企业资源计划。",
    "tip": "对应知识点：ERP定义"
   },
   {
    "id": "q1-2",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "三流合一"
    ],
    "stem": "ERP强调的“三流合一”是指（　）。",
    "options": [
     "物流、资金流、信息流",
     "计划、执行、控制",
     "人流、物流、车流",
     "商流、物流、客流"
    ],
    "answer": "A",
    "explain": "业务单据同时驱动物流、资金流、信息流，数据一次录入全局共享。",
    "tip": "对应知识点：三流合一"
   },
   {
    "id": "q1-3",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "订货点法"
    ],
    "stem": "库存降到预先设定的订货点就补货，这种方法叫（　）。",
    "options": [
     "看板",
     "订货点法(ROP)",
     "JIT",
     "MRP"
    ],
    "answer": "B",
    "explain": "ROP库存订货点法假设需求均匀、提前期固定，是最早的补货思想。",
    "tip": "对应知识点：订货点法"
   },
   {
    "id": "q1-4",
    "chapter": 1,
    "difficulty": "进阶",
    "tags": [
     "基本MRP"
    ],
    "stem": "基本MRP的直接输入不包括（　）。",
    "options": [
     "库存数据",
     "主生产计划MPS",
     "物料清单BOM",
     "财务报表"
    ],
    "answer": "D",
    "explain": "MRP三大输入=MPS+BOM+库存；财务报表是MRPⅡ阶段才集成的。",
    "tip": "对应知识点：基本MRP"
   },
   {
    "id": "q1-5",
    "chapter": 1,
    "difficulty": "进阶",
    "tags": [
     "MRPⅡ"
    ],
    "stem": "MRPⅡ与基本MRP最大的区别是（　）。",
    "options": [
     "只算物料",
     "只用于服务业",
     "集成了生产能力与财务成本，形成闭环模拟",
     "不需要BOM"
    ],
    "answer": "C",
    "explain": "MRPⅡ把物料、能力、资金集成，可模拟“这样排产赚不赚钱”。",
    "tip": "对应知识点：MRPⅡ"
   },
   {
    "id": "q1-6",
    "chapter": 1,
    "difficulty": "进阶",
    "tags": [
     "ERP演进"
    ],
    "stem": "ERP与MRPⅡ相比，集成范围进一步扩大到（　）。",
    "options": [
     "只车间内部",
     "全企业及供应链（分销、财务、人力、跨组织）",
     "只财务",
     "只库存"
    ],
    "answer": "B",
    "explain": "ERP在MRPⅡ基础上扩展到供应链上下游、多工厂、多业态。",
    "tip": "对应知识点：ERP演进"
   },
   {
    "id": "q1-7",
    "chapter": 1,
    "difficulty": "进阶",
    "tags": [
     "闭环MRP"
    ],
    "stem": "闭环MRP相比基本MRP增加了（　）。",
    "options": [
     "BOM",
     "能力需求计划与反馈调整",
     "销售订单",
     "财务核算"
    ],
    "answer": "B",
    "explain": "闭环MRP=物料计划+能力计划+执行反馈，形成计划-实施-反馈闭环。",
    "tip": "对应知识点：闭环MRP"
   },
   {
    "id": "q1-10",
    "chapter": 1,
    "difficulty": "挑战",
    "tags": [
     "MRPⅡ"
    ],
    "stem": "MRPⅡ的核心标志是实现了（　）。",
    "options": [
     "全自动无人生产",
     "物料流与资金流、能力流的集成，可进行“如果…怎样”模拟",
     "物料信息与物流信息的集成",
     "取代销售部门"
    ],
    "answer": "B",
    "explain": "MRPⅡ把生产活动与财务、成本打通，能用货币度量经营结果并模拟。",
    "tip": "对应知识点：MRPⅡ"
   },
   {
    "id": "q1-8",
    "chapter": 1,
    "difficulty": "挑战",
    "tags": [
     "订货点法"
    ],
    "stem": "订货点法不适用于相关需求物料，主要因为（　）。",
    "options": [
     "它按独立需求均匀假设补货，没考虑产品结构和时间，会造成积压或缺料",
     "它只适用于服务业",
     "它不需要库存记录",
     "它太复杂"
    ],
    "answer": "A",
    "explain": "相关需求由成品计划派生，订货点法看不到BOM和时间，必然不准——这才催生了MRP。",
    "tip": "对应知识点：订货点法"
   },
   {
    "id": "q1-9",
    "chapter": 1,
    "difficulty": "挑战",
    "tags": [
     "基本MRP"
    ],
    "stem": "MRP要解决的核心问题是（　）。",
    "options": [
     "员工绩效考核",
     "企业要生产什么、用什么料、缺多少、何时下单",
     "广告投放",
     "企业股票怎么定价"
    ],
    "answer": "B",
    "explain": "MRP回答：要生产什么(MPS)、需要什么(BOM)、已有多少(库存)、还缺多少、何时订。",
    "tip": "对应知识点：基本MRP"
   },
   {
    "id": "q2-1",
    "chapter": 2,
    "difficulty": "基础",
    "tags": [
     "BPR业务流程重组"
    ],
    "stem": "BPR的中文含义是（　）。",
    "options": [
     "企业资源计划",
     "客户关系管理",
     "物料需求计划",
     "业务流程重组"
    ],
    "answer": "D",
    "explain": "Business Process Reengineering业务流程重组。",
    "tip": "对应知识点：BPR业务流程重组"
   },
   {
    "id": "q2-2",
    "chapter": 2,
    "difficulty": "基础",
    "tags": [
     "BOM物料清单"
    ],
    "stem": "描述产品组成结构、供MRP展开的文件是（　）。",
    "options": [
     "物料清单BOM",
     "工资表",
     "资产负债表",
     "会计科目表"
    ],
    "answer": "A",
    "explain": "BOM物料清单=产品结构树，MRP逐层展开的依据。",
    "tip": "对应知识点：BOM物料清单"
   },
   {
    "id": "q2-3",
    "chapter": 2,
    "difficulty": "基础",
    "tags": [
     "主数据"
    ],
    "stem": "下列属于主数据的是（　）。",
    "options": [
     "一张销售订单",
     "本月工资表",
     "一次出库单",
     "物料、供应商、客户档案"
    ],
    "answer": "D",
    "explain": "主数据是长期共享的基础档案；订单/出库单是业务交易数据。",
    "tip": "对应知识点：主数据"
   },
   {
    "id": "q2-4",
    "chapter": 2,
    "difficulty": "进阶",
    "tags": [
     "独立需求"
    ],
    "stem": "下列属于独立需求的是（　）。",
    "options": [
     "客户订单要求的成品自行车",
     "自行车需要的车轮",
     "车轮需要的轮圈",
     "轮圈需要的铝材"
    ],
    "answer": "A",
    "explain": "成品自行车由订单/预测决定=独立需求；零件由其派生=相关需求。",
    "tip": "对应知识点：独立需求"
   },
   {
    "id": "q2-5",
    "chapter": 2,
    "difficulty": "进阶",
    "tags": [
     "相关需求"
    ],
    "stem": "由独立需求物料的数量按BOM展开推导出来的需求叫（　）。",
    "options": [
     "安全需求",
     "相关需求",
     "独立需求",
     "随机需求"
    ],
    "answer": "B",
    "explain": "相关需求由上层物料需求乘BOM用量得出。",
    "tip": "对应知识点：相关需求"
   },
   {
    "id": "q2-6",
    "chapter": 2,
    "difficulty": "进阶",
    "tags": [
     "物料编码"
    ],
    "stem": "ERP中物料编码的设计原则不包括（　）。",
    "options": [
     "唯一性",
     "同一物料多编码并存",
     "有含义、便于识别",
     "标准化"
    ],
    "answer": "B",
    "explain": "一物一码、唯一标准；多编码并存会让MRP算不准。",
    "tip": "对应知识点：物料编码"
   },
   {
    "id": "q2-7",
    "chapter": 2,
    "difficulty": "进阶",
    "tags": [
     "BPR业务流程重组"
    ],
    "stem": "关于BPR与ERP的关系，正确的是（　）。",
    "options": [
     "ERP上线常伴随BPR，把流程优化后再固化到系统",
     "BPR只改报表",
     "BPR就是买软件",
     "上ERP无需改流程"
    ],
    "answer": "A",
    "explain": "不能把旧手工流程简单电子化，应先按端到端流程优化再配置系统。",
    "tip": "对应知识点：BPR业务流程重组"
   },
   {
    "id": "q2-10",
    "chapter": 2,
    "difficulty": "挑战",
    "tags": [
     "独立需求"
    ],
    "stem": "区分独立需求与相关需求的意义在于（　）。",
    "options": [
     "相关需求可由上层计划经BOM自动推导，不必独立预测",
     "没有实际意义",
     "独立需求不需要预测",
     "决定要不要发工资"
    ],
    "answer": "A",
    "explain": "识别相关需求后，零件需求由成品计划乘BOM得出，避免重复预测、减少库存。",
    "tip": "对应知识点：独立需求"
   },
   {
    "id": "q2-8",
    "chapter": 2,
    "difficulty": "挑战",
    "tags": [
     "主数据"
    ],
    "stem": "同一物料在不同部门编码不一致，会直接导致（　）。",
    "options": [
     "没有影响",
     "MRP无法正确汇总库存与需求、系统数据混乱",
     "报表更好看",
     "提高效率"
    ],
    "answer": "B",
    "explain": "主数据是系统地基，编码不统一=地基错，后续计划全错。",
    "tip": "对应知识点：主数据"
   },
   {
    "id": "q2-9",
    "chapter": 2,
    "difficulty": "挑战",
    "tags": [
     "BOM物料清单"
    ],
    "stem": "一辆自行车=1车架+2车轮+2脚踏；1车轮=1轮圈+1轮胎。生产50辆自行车需要轮胎（　）。",
    "options": [
     "200个",
     "25个",
     "100个",
     "50个"
    ],
    "answer": "C",
    "explain": "50辆×2轮/辆×1轮胎/轮=100个轮胎。",
    "tip": "对应知识点：BOM物料清单"
   },
   {
    "id": "q3-1",
    "chapter": 3,
    "difficulty": "基础",
    "tags": [
     "MPS主生产计划"
    ],
    "stem": "MPS的中文含义是（　）。",
    "options": [
     "能力需求计划",
     "物料需求计划",
     "经营计划",
     "主生产计划"
    ],
    "answer": "D",
    "explain": "Master Production Schedule主生产计划，确定最终产品出产计划。",
    "tip": "对应知识点：MPS主生产计划"
   },
   {
    "id": "q3-2",
    "chapter": 3,
    "difficulty": "基础",
    "tags": [
     "MRP输入输出"
    ],
    "stem": "MRP的输出是（　）。",
    "options": [
     "工资单",
     "采购建议和生产建议（计划订单）",
     "财务报表",
     "客户名单"
    ],
    "answer": "B",
    "explain": "MRP输出采购计划单与生产/加工计划单。",
    "tip": "对应知识点：MRP输入输出"
   },
   {
    "id": "q3-3",
    "chapter": 3,
    "difficulty": "基础",
    "tags": [
     "净需求计算"
    ],
    "stem": "净需求=毛需求−现有库存−在途+（　）。",
    "options": [
     "安全库存",
     "工时",
     "销售额",
     "利润"
    ],
    "answer": "A",
    "explain": "净需求公式：补回安全库存缓冲。",
    "tip": "对应知识点：净需求计算"
   },
   {
    "id": "q3-4",
    "chapter": 3,
    "difficulty": "进阶",
    "tags": [
     "提前期"
    ],
    "stem": "要第4周到货、采购提前期2周，最迟应何时下单（　）。",
    "options": [
     "第2周",
     "第6周",
     "第4周",
     "第1周"
    ],
    "answer": "A",
    "explain": "倒排：第4周到货−提前期2周=第2周下单。",
    "tip": "对应知识点：提前期"
   },
   {
    "id": "q3-5",
    "chapter": 3,
    "difficulty": "进阶",
    "tags": [
     "CRP能力计划"
    ],
    "stem": "校验各工作中心工时是否满足计划的是（　）。",
    "options": [
     "MPS",
     "BOM",
     "CRP能力需求计划",
     "MRP"
    ],
    "answer": "C",
    "explain": "CRP把物料计划换算成工作中心负荷，与产能对比。",
    "tip": "对应知识点：CRP能力计划"
   },
   {
    "id": "q3-6",
    "chapter": 3,
    "difficulty": "进阶",
    "tags": [
     "MPS主生产计划"
    ],
    "stem": "MPS计划的对象是（　）。",
    "options": [
     "最终产品（成品）",
     "车间工人",
     "运输车辆",
     "原材料"
    ],
    "answer": "A",
    "explain": "MPS面向最终产品；MRP面向零部件。",
    "tip": "对应知识点：MPS主生产计划"
   },
   {
    "id": "q3-7",
    "chapter": 3,
    "difficulty": "进阶",
    "tags": [
     "MRP输入输出"
    ],
    "stem": "下列不属于MRP输入的是（　）。",
    "options": [
     "库存记录",
     "销售发票",
     "BOM",
     "MPS"
    ],
    "answer": "B",
    "explain": "三输入=MPS、BOM、库存/在途；发票属财务。",
    "tip": "对应知识点：MRP输入输出"
   },
   {
    "id": "q3-10",
    "chapter": 3,
    "difficulty": "挑战",
    "tags": [
     "CRP能力计划"
    ],
    "stem": "CRP显示装配中心周需180工时、产能150工时，应（　）。",
    "options": [
     "调整计划/加班/外协，使负荷与能力平衡",
     "增加产品售价",
     "立即停产",
     "无视"
    ],
    "answer": "A",
    "explain": "能力不平衡时通过调整计划、加班、外协平衡负荷。",
    "tip": "对应知识点：CRP能力计划"
   },
   {
    "id": "q3-8",
    "chapter": 3,
    "difficulty": "挑战",
    "tags": [
     "计划时界"
    ],
    "stem": "计划时界（需求时界/计划时界）的作用是（　）。",
    "options": [
     "控制仓库温度",
     "限制随意改动近期MPS，保证计划稳定",
     "决定发工资日期",
     "没有实际作用"
    ],
    "answer": "B",
    "explain": "时界内计划冻结，防止频繁变动打乱采购生产。",
    "tip": "对应知识点：计划时界"
   },
   {
    "id": "q3-9",
    "chapter": 3,
    "difficulty": "挑战",
    "tags": [
     "净需求计算"
    ],
    "stem": "某零件毛需求500、现有库存200、已分配100、安全库存50，净需求为（　）。",
    "options": [
     "450",
     "250",
     "200",
     "150"
    ],
    "answer": "B",
    "explain": "净需求=500−200−100+50=250。",
    "tip": "对应知识点：净需求计算"
   },
   {
    "id": "q4-1",
    "chapter": 4,
    "difficulty": "基础",
    "tags": [
     "销售订单流程"
    ],
    "stem": "SD模块的中文是（　）。",
    "options": [
     "财务会计",
     "销售与分销",
     "物料管理",
     "生产计划"
    ],
    "answer": "B",
    "explain": "Sales & Distribution销售与分销。",
    "tip": "对应知识点：销售订单流程"
   },
   {
    "id": "q4-2",
    "chapter": 4,
    "difficulty": "基础",
    "tags": [
     "三单匹配"
    ],
    "stem": "采购付款前核对的“三单”不包括（　）。",
    "options": [
     "采购发票",
     "收货单",
     "销售合同",
     "采购订单"
    ],
    "answer": "C",
    "explain": "三单=订单、收货单、发票；销售合同与采购付款无关。",
    "tip": "对应知识点：三单匹配"
   },
   {
    "id": "q4-3",
    "chapter": 4,
    "difficulty": "基础",
    "tags": [
     "安全库存"
    ],
    "stem": "为应对需求与提前期波动额外设置的缓冲库存叫（　）。",
    "options": [
     "残次库存",
     "在途库存",
     "周转库存",
     "安全库存"
    ],
    "answer": "D",
    "explain": "安全库存=波动缓冲，MRP计算时加回。",
    "tip": "对应知识点：安全库存"
   },
   {
    "id": "q4-4",
    "chapter": 4,
    "difficulty": "进阶",
    "tags": [
     "可承诺量ATP"
    ],
    "stem": "ATP的含义是（　）。",
    "options": [
     "平均库存",
     "采购提前期",
     "安全库存点",
     "可承诺量，判断还能给客户交多少货"
    ],
    "answer": "D",
    "explain": "Available to Promise现有库存+计划入库−已承诺。",
    "tip": "对应知识点：可承诺量ATP"
   },
   {
    "id": "q4-5",
    "chapter": 4,
    "difficulty": "进阶",
    "tags": [
     "再订货点"
    ],
    "stem": "日均用5个、提前期10天、安全库存30，再订货点为（　）。",
    "options": [
     "80",
     "30",
     "50",
     "500"
    ],
    "answer": "A",
    "explain": "ROP=5×10+30=80个。",
    "tip": "对应知识点：再订货点"
   },
   {
    "id": "q4-6",
    "chapter": 4,
    "difficulty": "进阶",
    "tags": [
     "采购流程"
    ],
    "stem": "ERP中采购的正确流程是（　）。",
    "options": [
     "采购申请→采购订单→收货入库→发票校验",
     "收货→申请→订单",
     "采购订单→采购申请→收货→发票",
     "发票→订单→收货"
    ],
    "answer": "A",
    "explain": "请购申请→审批下采购订单→供应商交货收货入库→发票三单匹配付款。",
    "tip": "对应知识点：采购流程"
   },
   {
    "id": "q4-7",
    "chapter": 4,
    "difficulty": "进阶",
    "tags": [
     "销售订单流程"
    ],
    "stem": "销售订单在ERP中会驱动（　）。",
    "options": [
     "无后续影响",
     "库存可用量、发货、开票乃至成本核算",
     "只生成广告",
     "只影响销售部"
    ],
    "answer": "B",
    "explain": "订单驱动交货、库存、发票、成本，体现集成性。",
    "tip": "对应知识点：销售订单流程"
   },
   {
    "id": "q4-10",
    "chapter": 4,
    "difficulty": "挑战",
    "tags": [
     "安全库存"
    ],
    "stem": "MRP计算净需求时，安全库存应（　）。",
    "options": [
     "减去",
     "忽略",
     "乘2",
     "加回净需求"
    ],
    "answer": "D",
    "explain": "净需求=毛需求−库存−在途+安全库存，保证期末不低于安全库存。",
    "tip": "对应知识点：安全库存"
   },
   {
    "id": "q4-8",
    "chapter": 4,
    "difficulty": "挑战",
    "tags": [
     "可承诺量ATP"
    ],
    "stem": "现有库存60、本周计划入库80、已承诺订单100，ATP可承诺（　）。",
    "options": [
     "80",
     "40",
     "140",
     "60"
    ],
    "answer": "B",
    "explain": "ATP=60+80−100=40。",
    "tip": "对应知识点：可承诺量ATP"
   },
   {
    "id": "q4-9",
    "chapter": 4,
    "difficulty": "挑战",
    "tags": [
     "三单匹配"
    ],
    "stem": "入库实收100个、订单订100个、发票开110个，系统会（　）。",
    "options": [
     "卡住不付款，要求核对发票",
     "直接付款",
     "自动改订单",
     "自动退货"
    ],
    "answer": "A",
    "explain": "数量金额不一致则三单匹配失败，挂起待查，防错付。",
    "tip": "对应知识点：三单匹配"
   },
   {
    "id": "q5-1",
    "chapter": 5,
    "difficulty": "基础",
    "tags": [
     "FI财务会计"
    ],
    "stem": "FI模块的中文是（　）。",
    "options": [
     "财务会计",
     "成本中心",
     "生产计划",
     "管理会计"
    ],
    "answer": "A",
    "explain": "Financial Accounting财务会计，对外出报表。",
    "tip": "对应知识点：FI财务会计"
   },
   {
    "id": "q5-2",
    "chapter": 5,
    "difficulty": "基础",
    "tags": [
     "业财一体化"
    ],
    "stem": "仓库做发货出库后，财务凭证如何产生（　）。",
    "options": [
     "财务手工录",
     "不需要凭证",
     "系统自动生成",
     "月末补录"
    ],
    "answer": "C",
    "explain": "业财一体：业务单据自动生成会计凭证。",
    "tip": "对应知识点：业财一体化"
   },
   {
    "id": "q5-3",
    "chapter": 5,
    "difficulty": "基础",
    "tags": [
     "CO管理会计"
    ],
    "stem": "CO模块主要服务于（　）。",
    "options": [
     "内部管理与成本控制",
     "客户",
     "对外报税",
     "银行"
    ],
    "answer": "A",
    "explain": "CO管理会计对内：成本中心、盈利分析。",
    "tip": "对应知识点：CO管理会计"
   },
   {
    "id": "q5-4",
    "chapter": 5,
    "difficulty": "进阶",
    "tags": [
     "成本中心"
    ],
    "stem": "用于归集和考核部门费用责任的对象是（　）。",
    "options": [
     "产品",
     "成本中心",
     "供应商",
     "仓库"
    ],
    "answer": "B",
    "explain": "成本中心=费用责任单位，如一车间、行政部。",
    "tip": "对应知识点：成本中心"
   },
   {
    "id": "q5-5",
    "chapter": 5,
    "difficulty": "进阶",
    "tags": [
     "产品成本核算"
    ],
    "stem": "产品单位成本不包括（　）。",
    "options": [
     "直接人工",
     "直接材料",
     "制造费用",
     "销售商品广告收入"
    ],
    "answer": "D",
    "explain": "成本=料+工+费；收入不是成本。",
    "tip": "对应知识点：产品成本核算"
   },
   {
    "id": "q5-6",
    "chapter": 5,
    "difficulty": "进阶",
    "tags": [
     "应收应付"
    ],
    "stem": "销售发货后未收款，系统形成（　）。",
    "options": [
     "应付账款",
     "应收账款",
     "预付账款",
     "预收账款"
    ],
    "answer": "B",
    "explain": "已发货未收款=应收账款（客户欠我们）。",
    "tip": "对应知识点：应收应付"
   },
   {
    "id": "q5-7",
    "chapter": 5,
    "difficulty": "进阶",
    "tags": [
     "FI财务会计"
    ],
    "stem": "FI对外出具的主要报表是（　）。",
    "options": [
     "成本中心报表",
     "BOM表",
     "资产负债表和利润表",
     "员工考勤表"
    ],
    "answer": "C",
    "explain": "FI按会计准则对外出资产负债表、利润表、现金流量表。",
    "tip": "对应知识点：FI财务会计"
   },
   {
    "id": "q5-10",
    "chapter": 5,
    "difficulty": "挑战",
    "tags": [
     "业财一体化"
    ],
    "stem": "业财一体化带来的直接效果是（　）。",
    "options": [
     "账实更脱节",
     "只服务大公司",
     "财务人员增多",
     "业务数据与财务账实时一致、减少重复录入"
    ],
    "answer": "D",
    "explain": "单据一次录入自动生成凭证，物流资金流同步。",
    "tip": "对应知识点：业财一体化"
   },
   {
    "id": "q5-8",
    "chapter": 5,
    "difficulty": "挑战",
    "tags": [
     "产品成本核算"
    ],
    "stem": "自行车BOM料成本90元、人工30元、制造费用分摊35元，单位成本为（　）。",
    "options": [
     "155元",
     "125元",
     "90元",
     "120元"
    ],
    "answer": "A",
    "explain": "90+30+35=155元。",
    "tip": "对应知识点：产品成本核算"
   },
   {
    "id": "q5-9",
    "chapter": 5,
    "difficulty": "挑战",
    "tags": [
     "CO管理会计"
    ],
    "stem": "厂长想分析“哪个产品赚钱最多”，应使用（　）。",
    "options": [
     "银行对账单",
     "税务申报",
     "FI对外报表",
     "CO获利能力分析"
    ],
    "answer": "D",
    "explain": "CO对内做产品/客户获利分析，FI对外不出此视角。",
    "tip": "对应知识点：CO管理会计"
   },
   {
    "id": "q6-1",
    "chapter": 6,
    "difficulty": "基础",
    "tags": [
     "常见ERP产品"
    ],
    "stem": "下列属于国外主流ERP产品的是（　）。",
    "options": [
     "浪潮",
     "SAP",
     "用友",
     "金蝶"
    ],
    "answer": "B",
    "explain": "SAP、Oracle为国外主流；用友、金蝶为国产代表。",
    "tip": "对应知识点：常见ERP产品"
   },
   {
    "id": "q6-2",
    "chapter": 6,
    "difficulty": "基础",
    "tags": [
     "ERP选型"
    ],
    "stem": "ERP选型时首先应考虑（　）。",
    "options": [
     "软件价格最低",
     "软件界面最好看",
     "功能与企业业务流程的匹配度",
     "厂商广告最多"
    ],
    "answer": "C",
    "explain": "匹配业务需求是第一原则，再看成本、服务、行业经验。",
    "tip": "对应知识点：ERP选型"
   },
   {
    "id": "q6-3",
    "chapter": 6,
    "difficulty": "基础",
    "tags": [
     "业务蓝图"
    ],
    "stem": "ERP实施需求调研后形成、作为实施基准的文件是（　）。",
    "options": [
     "工资表",
     "采购合同",
     "业务蓝图（未来流程方案）",
     "资产清单"
    ],
    "answer": "C",
    "explain": "业务蓝图描述未来流程与系统配置，双方签字确认。",
    "tip": "对应知识点：业务蓝图"
   },
   {
    "id": "q6-4",
    "chapter": 6,
    "difficulty": "进阶",
    "tags": [
     "总拥有成本TCO"
    ],
    "stem": "TCO的含义是（　）。",
    "options": [
     "软件license价格",
     "咨询费",
     "年维护费",
     "包括软件、实施、硬件、培训、运维升级的全部成本"
    ],
    "answer": "D",
    "explain": "总拥有成本要看全生命周期总账。",
    "tip": "对应知识点：总拥有成本TCO"
   },
   {
    "id": "q6-5",
    "chapter": 6,
    "difficulty": "进阶",
    "tags": [
     "实施阶段"
    ],
    "stem": "ERP实施的正确顺序是（　）。",
    "options": [
     "采购→直接上线",
     "选型立项→业务蓝图→系统实现→测试→上线→运维",
     "测试→选型→上线",
     "上线→选型→蓝图→实施"
    ],
    "answer": "B",
    "explain": "典型方法论：立项→蓝图→实现配置开发→测试→切换上线→运维支持。",
    "tip": "对应知识点：实施阶段"
   },
   {
    "id": "q6-6",
    "chapter": 6,
    "difficulty": "进阶",
    "tags": [
     "数据准备与风险"
    ],
    "stem": "ERP上线失败最常见的原因是（　）。",
    "options": [
     "员工学历太低",
     "软件太多",
     "主数据不准、流程未理顺、高层不支持",
     "服务器太贵"
    ],
    "answer": "C",
    "explain": "数据脏乱、流程未再造、缺乏一把手支持是三大主因。",
    "tip": "对应知识点：数据准备与风险"
   },
   {
    "id": "q6-7",
    "chapter": 6,
    "difficulty": "进阶",
    "tags": [
     "ERP选型"
    ],
    "stem": "下列不属于选型考量因素的是（　）。",
    "options": [
     "二次开发与扩展性",
     "行业经验",
     "总拥有成本",
     "厂商老板籍贯"
    ],
    "answer": "D",
    "explain": "看功能匹配、行业案例、服务、TCO；与老板籍贯无关。",
    "tip": "对应知识点：ERP选型"
   },
   {
    "id": "q6-10",
    "chapter": 6,
    "difficulty": "挑战",
    "tags": [
     "业务蓝图"
    ],
    "stem": "“关键用户”在实施中的角色是（　）。",
    "options": [
     "与项目无关",
     "代替实施顾问开发",
     "只负责打字",
     "既懂业务又学系统，承担部门测试、培训与答疑的桥梁"
    ],
    "answer": "D",
    "explain": "关键用户是业务部门与实施团队之间的桥梁。",
    "tip": "对应知识点：业务蓝图"
   },
   {
    "id": "q6-8",
    "chapter": 6,
    "difficulty": "挑战",
    "tags": [
     "总拥有成本TCO"
    ],
    "stem": "软件100万、实施200万、三年运维60万、硬件40万，TCO为（　）。",
    "options": [
     "260万",
     "300万",
     "100万",
     "400万"
    ],
    "answer": "D",
    "explain": "TCO=100+200+60+40=400万，不能只看软件价。",
    "tip": "对应知识点：总拥有成本TCO"
   },
   {
    "id": "q6-9",
    "chapter": 6,
    "difficulty": "挑战",
    "tags": [
     "数据准备与风险"
    ],
    "stem": "上线前把期初库存、主数据清洗导入的工作称为（　）。",
    "options": [
     "数据销毁",
     "数据挖掘",
     "数据准备",
     "数据备份"
    ],
    "answer": "C",
    "explain": "静态数据（主数据）+动态数据（期初余额）准备是上线前提。",
    "tip": "对应知识点：数据准备与风险"
   }
  ],
  "short": [
   {
    "id": "s1",
    "chapter": 1,
    "title": "填空ERP定义",
    "prompt": "ERP的英文是Enterprise （　） Planning。",
    "steps": [
     "空格答案：Resource",
     "Resource"
    ],
    "answer": "Resource",
    "pitfalls": [],
    "tags": [
     "ERP定义"
    ]
   },
   {
    "id": "s2",
    "chapter": 1,
    "title": "填空三流合一",
    "prompt": "ERP实现物流、资金流和（　）的统一。",
    "steps": [
     "空格答案：信息流",
     "信息流"
    ],
    "answer": "信息流",
    "pitfalls": [],
    "tags": [
     "三流合一"
    ]
   },
   {
    "id": "s3",
    "chapter": 1,
    "title": "填空基本MRP",
    "prompt": "MRP的三大输入是MPS、BOM和（　）数据。",
    "steps": [
     "空格答案：库存",
     "库存"
    ],
    "answer": "库存",
    "pitfalls": [],
    "tags": [
     "基本MRP"
    ]
   },
   {
    "id": "s4",
    "chapter": 1,
    "title": "填空订货点法",
    "prompt": "库存降到预先设定的（　）就触发补货。",
    "steps": [
     "空格答案：订货点",
     "订货点"
    ],
    "answer": "订货点",
    "pitfalls": [],
    "tags": [
     "订货点法"
    ]
   },
   {
    "id": "s5",
    "chapter": 1,
    "title": "填空MRPⅡ",
    "prompt": "MRPⅡ的中文全称是（　）资源计划。",
    "steps": [
     "空格答案：制造",
     "制造"
    ],
    "answer": "制造",
    "pitfalls": [],
    "tags": [
     "MRPⅡ"
    ]
   },
   {
    "id": "s6",
    "chapter": 1,
    "title": "填空闭环MRP",
    "prompt": "闭环MRP在物料计划之外，增加了（　）需求计划来校验生产能力。",
    "steps": [
     "空格答案：能力（CRP）",
     "能力（CRP）"
    ],
    "answer": "能力（CRP）",
    "pitfalls": [],
    "tags": [
     "闭环MRP"
    ]
   },
   {
    "id": "s7",
    "chapter": 1,
    "title": "简答ERP演进",
    "prompt": "简述ERP发展的五个阶段及其集成范围的扩大。",
    "steps": [
     "① 库存订货点法ROP：按库存经验补货",
     "② 基本MRP：按MPS+BOM+库存算物料",
     "③ 闭环MRP：加入能力计划与反馈",
     "④ MRPⅡ：集成财务成本，物料与资金流合一",
     "⑤ ERP：扩展到全企业供应链、多工厂、分销与人力。趋势=集成范围从物料→全厂→供应链"
    ],
    "answer": "① 库存订货点法ROP：按库存经验补货；② 基本MRP：按MPS+BOM+库存算物料；③ 闭环MRP：加入能力计划与反馈；④ MRPⅡ：集成财务成本，物料与资金流合一；⑤ ERP：扩展到全企业供应链、多工厂、分销与人力。趋势=集成范围从物料→全厂→供应链。",
    "pitfalls": [],
    "tags": [
     "ERP演进"
    ]
   },
   {
    "id": "s8",
    "chapter": 1,
    "title": "简答订货点法",
    "prompt": "为什么订货点法在装配企业会失效？",
    "steps": [
     "它假设需求独立且均匀，但零件需求是由成品计划派生的相关需求",
     "它不看产品结构BOM和时间进度，导致要么料不到位停线、要么多订积压",
     "这正是MRP产生的动因"
    ],
    "answer": "它假设需求独立且均匀，但零件需求是由成品计划派生的相关需求；它不看产品结构BOM和时间进度，导致要么料不到位停线、要么多订积压。这正是MRP产生的动因。",
    "pitfalls": [],
    "tags": [
     "订货点法"
    ]
   },
   {
    "id": "s9",
    "chapter": 1,
    "title": "简答MRPⅡ",
    "prompt": "什么是MRPⅡ？它相比基本MRP有什么进步？",
    "steps": [
     "MRPⅡ制造资源计划，在MRP物料计划基础上集成能力计划、财务与成本，把生产作业用货币量纲反映，实现“如果这样排产成本多少、利润多少”的模拟，物料流与资金流同步"
    ],
    "answer": "MRPⅡ制造资源计划，在MRP物料计划基础上集成能力计划、财务与成本，把生产作业用货币量纲反映，实现“如果这样排产成本多少、利润多少”的模拟，物料流与资金流同步。",
    "pitfalls": [],
    "tags": [
     "MRPⅡ"
    ]
   },
   {
    "id": "s10",
    "chapter": 1,
    "title": "论述三流合一",
    "prompt": "论述ERP“三流合一”对企业管理的意义，并举一例说明。",
    "steps": [
     "传统企业物流（仓库单据）、资金流（财务手工账）、信息流（各部门Excel）彼此割裂、账实不符。ERP让业务单据成为唯一数据源：销售发货同时生成出库记录和会计凭证，库存、成本、利润实时一致",
     "意义：消除信息孤岛、减少重复录入、提高决策实时性。例：仓库发货一键完成库存扣减与成本结转，财务无需再录凭证"
    ],
    "answer": "传统企业物流（仓库单据）、资金流（财务手工账）、信息流（各部门Excel）彼此割裂、账实不符。ERP让业务单据成为唯一数据源：销售发货同时生成出库记录和会计凭证，库存、成本、利润实时一致。意义：消除信息孤岛、减少重复录入、提高决策实时性。例：仓库发货一键完成库存扣减与成本结转，财务无需再录凭证。",
    "pitfalls": [],
    "tags": [
     "三流合一",
     "ERP定义"
    ]
   },
   {
    "id": "s11",
    "chapter": 1,
    "title": "综合基本MRP",
    "prompt": "某自行车厂：MPS第2周出产100辆自行车。每辆自行车需2个轮子。期初轮子库存80个、在途本周到货30个、安全库存10个。求第2周轮子的净需求。",
    "steps": [
     "毛需求=100×2=200个；现有库存80、在途30可动用",
     "净需求=毛需求−库存−在途+安全库存=200−80−30+10=100个。即第2周前轮子还缺100个需安排采购/生产"
    ],
    "answer": "毛需求=100×2=200个；现有库存80、在途30可动用；净需求=毛需求−库存−在途+安全库存=200−80−30+10=100个。即第2周前轮子还缺100个需安排采购/生产。",
    "pitfalls": [],
    "tags": [
     "基本MRP"
    ]
   },
   {
    "id": "s12",
    "chapter": 2,
    "title": "填空BOM物料清单",
    "prompt": "BOM的中文是（　）。",
    "steps": [
     "空格答案：物料清单",
     "物料清单"
    ],
    "answer": "物料清单",
    "pitfalls": [],
    "tags": [
     "BOM物料清单"
    ]
   },
   {
    "id": "s13",
    "chapter": 2,
    "title": "填空主数据",
    "prompt": "全企业共享、长期不变的物料、客户、供应商档案称为（　）。",
    "steps": [
     "空格答案：主数据",
     "主数据"
    ],
    "answer": "主数据",
    "pitfalls": [
     "区别于交易数据（订单、出入库单）。"
    ],
    "tags": [
     "主数据"
    ]
   },
   {
    "id": "s14",
    "chapter": 2,
    "title": "填空相关需求",
    "prompt": "由成品订单派生、按BOM展开得到的物料需求称为（　）需求。",
    "steps": [
     "空格答案：相关",
     "相关"
    ],
    "answer": "相关",
    "pitfalls": [],
    "tags": [
     "相关需求"
    ]
   },
   {
    "id": "s15",
    "chapter": 2,
    "title": "填空物料编码",
    "prompt": "ERP要求物料编码遵循“一物（　）”原则。",
    "steps": [
     "空格答案：一码",
     "一码"
    ],
    "answer": "一码",
    "pitfalls": [],
    "tags": [
     "物料编码"
    ]
   },
   {
    "id": "s16",
    "chapter": 2,
    "title": "填空BPR业务流程重组",
    "prompt": "BPR强调对业务流程进行（　）性再设计，而非渐进改良。",
    "steps": [
     "空格答案：彻底（根本）",
     "彻底（根本）"
    ],
    "answer": "彻底（根本）",
    "pitfalls": [],
    "tags": [
     "BPR业务流程重组"
    ]
   },
   {
    "id": "s17",
    "chapter": 2,
    "title": "填空BOM物料清单",
    "prompt": "BOM是MRP进行（　）展开的依据。",
    "steps": [
     "空格答案：逐层（层次）",
     "逐层（层次）"
    ],
    "answer": "逐层（层次）",
    "pitfalls": [],
    "tags": [
     "BOM物料清单"
    ]
   },
   {
    "id": "s18",
    "chapter": 2,
    "title": "简答主数据",
    "prompt": "什么是主数据？为什么说“主数据质量决定ERP成败”？",
    "steps": [
     "主数据是物料、供应商、客户、会计科目等全企业共享的基础档案",
     "MRP、成本、库存都以主数据计算：物料编码错、BOM错、单位错，后续计划和报表全错",
     "故上线前必须清洗统一主数据"
    ],
    "answer": "主数据是物料、供应商、客户、会计科目等全企业共享的基础档案。MRP、成本、库存都以主数据计算：物料编码错、BOM错、单位错，后续计划和报表全错。故上线前必须清洗统一主数据。",
    "pitfalls": [],
    "tags": [
     "主数据"
    ]
   },
   {
    "id": "s19",
    "chapter": 2,
    "title": "简答独立需求",
    "prompt": "举例说明什么是独立需求、什么是相关需求。",
    "steps": [
     "独立需求：客户订单要的成品自行车，由订单/预测决定",
     "相关需求：由自行车数量乘BOM得到的轮子、车架需求",
     "识别后零件不必单独预测，由成品计划自动推导"
    ],
    "answer": "独立需求：客户订单要的成品自行车，由订单/预测决定。相关需求：由自行车数量乘BOM得到的轮子、车架需求。识别后零件不必单独预测，由成品计划自动推导。",
    "pitfalls": [],
    "tags": [
     "独立需求"
    ]
   },
   {
    "id": "s20",
    "chapter": 2,
    "title": "简答BPR业务流程重组",
    "prompt": "为什么上ERP要先做流程梳理（BPR）？",
    "steps": [
     "若把低效的旧手工流程直接电子化，只会“把混乱自动化”",
     "应先按端到端、面向流程优化（打破部门墙），再把优化后的流程配置进ERP，系统才真正提效"
    ],
    "answer": "若把低效的旧手工流程直接电子化，只会“把混乱自动化”。应先按端到端、面向流程优化（打破部门墙），再把优化后的流程配置进ERP，系统才真正提效。",
    "pitfalls": [],
    "tags": [
     "BPR业务流程重组"
    ]
   },
   {
    "id": "s21",
    "chapter": 2,
    "title": "计算BOM物料清单",
    "prompt": "产品A：1件A=2个B+1个C；1个B=3个D。客户要20件A，期初D库存15个、安全库存0。求D的净需求。",
    "steps": [
     "A毛需求20件→B毛需求=20×2=40个→D毛需求=40×3=120个",
     "净需求=120−库存15=105个"
    ],
    "answer": "A毛需求20件→B毛需求=20×2=40个→D毛需求=40×3=120个；净需求=120−库存15=105个。",
    "pitfalls": [],
    "tags": [
     "BOM物料清单"
    ]
   },
   {
    "id": "s22",
    "chapter": 2,
    "title": "论述BPR业务流程重组",
    "prompt": "某企业各部门物料编码混乱、报销流程跨4个部门。论述上ERP前应如何做流程与数据治理。",
    "steps": [
     "① 数据治理：统一物料主数据，制定编码规则（一物一码），清洗历史物料、BOM、供应商客户档案",
     "② 流程再造：按端到端设计销售到收款、采购到付款流程，打破部门墙（如线上报销自动审批）",
     "③ 成立主数据管理小组负责维护",
     "④ 关键用户参与。避免把混乱旧流程和脏数据搬进系统"
    ],
    "answer": "① 数据治理：统一物料主数据，制定编码规则（一物一码），清洗历史物料、BOM、供应商客户档案；② 流程再造：按端到端设计销售到收款、采购到付款流程，打破部门墙（如线上报销自动审批）；③ 成立主数据管理小组负责维护；④ 关键用户参与。避免把混乱旧流程和脏数据搬进系统。",
    "pitfalls": [],
    "tags": [
     "BPR业务流程重组",
     "主数据"
    ]
   },
   {
    "id": "s23",
    "chapter": 3,
    "title": "填空MPS主生产计划",
    "prompt": "MPS确定的是最终产品在各（　）的出产数量。",
    "steps": [
     "空格答案：时段（时间段）",
     "时段（时间段）"
    ],
    "answer": "时段（时间段）",
    "pitfalls": [],
    "tags": [
     "MPS主生产计划"
    ]
   },
   {
    "id": "s24",
    "chapter": 3,
    "title": "填空净需求计算",
    "prompt": "净需求为正时才需要下达（　）订单。",
    "steps": [
     "空格答案：计划（采购/生产）",
     "计划（采购/生产）"
    ],
    "answer": "计划（采购/生产）",
    "pitfalls": [],
    "tags": [
     "净需求计算"
    ]
   },
   {
    "id": "s25",
    "chapter": 3,
    "title": "填空提前期",
    "prompt": "MRP按提前期把下单/开工时间向（　）倒排。",
    "steps": [
     "空格答案：前（提前）",
     "前（提前）"
    ],
    "answer": "前（提前）",
    "pitfalls": [],
    "tags": [
     "提前期"
    ]
   },
   {
    "id": "s26",
    "chapter": 3,
    "title": "填空CRP能力计划",
    "prompt": "CRP的英文是Capacity （　） Planning。",
    "steps": [
     "空格答案：Requirement",
     "Requirement"
    ],
    "answer": "Requirement",
    "pitfalls": [],
    "tags": [
     "CRP能力计划"
    ]
   },
   {
    "id": "s27",
    "chapter": 3,
    "title": "填空MRP输入输出",
    "prompt": "粗能力计划RCCP是对（　）关键工作中心做校验。",
    "steps": [
     "空格答案：关键（瓶颈）",
     "关键（瓶颈）"
    ],
    "answer": "关键（瓶颈）",
    "pitfalls": [],
    "tags": [
     "MRP输入输出"
    ]
   },
   {
    "id": "s28",
    "chapter": 3,
    "title": "填空计划时界",
    "prompt": "为保持计划稳定，时界内的MPS一般不允许随意（　）。",
    "steps": [
     "空格答案：变动（修改）",
     "变动（修改）"
    ],
    "answer": "变动（修改）",
    "pitfalls": [],
    "tags": [
     "计划时界"
    ]
   },
   {
    "id": "s29",
    "chapter": 3,
    "title": "简答MRP输入输出",
    "prompt": "画出MRP的输入-输出逻辑，说明它如何运转。",
    "steps": [
     "输入：MPS（生产什么）、BOM（用什么料）、库存/在途（已有多少）",
     "运算：逐时段逐层展开毛需求、扣库存、加安全库存得净需求、按提前期倒排",
     "输出：采购计划单、生产加工计划单"
    ],
    "answer": "输入：MPS（生产什么）、BOM（用什么料）、库存/在途（已有多少）；运算：逐时段逐层展开毛需求、扣库存、加安全库存得净需求、按提前期倒排；输出：采购计划单、生产加工计划单。",
    "pitfalls": [],
    "tags": [
     "MRP输入输出"
    ]
   },
   {
    "id": "s30",
    "chapter": 3,
    "title": "简答MPS主生产计划",
    "prompt": "MPS与MRP是什么关系？",
    "steps": [
     "MPS是最终产品的出产计划，是MRP的直接输入",
     "MRP在MPS基础上经BOM展开算出零部件和原材料的需求",
     "MPS定“成品出多少”，MRP定“零件料要多少、何时要”"
    ],
    "answer": "MPS是最终产品的出产计划，是MRP的直接输入；MRP在MPS基础上经BOM展开算出零部件和原材料的需求。MPS定“成品出多少”，MRP定“零件料要多少、何时要”。",
    "pitfalls": [],
    "tags": [
     "MPS主生产计划"
    ]
   },
   {
    "id": "s31",
    "chapter": 3,
    "title": "简答CRP能力计划",
    "prompt": "什么是CRP？它和粗能力计划RCCP有何区别？",
    "steps": [
     "CRP能力需求计划把MRP物料计划换算成各工作中心工时负荷，与可用产能对比找缺口",
     "RCCP粗能力计划只校验少数关键/瓶颈工作中心，用于MPS阶段快速校验",
     "CRP是细能力计划，覆盖全部工作中心"
    ],
    "answer": "CRP能力需求计划把MRP物料计划换算成各工作中心工时负荷，与可用产能对比找缺口。RCCP粗能力计划只校验少数关键/瓶颈工作中心，用于MPS阶段快速校验；CRP是细能力计划，覆盖全部工作中心。",
    "pitfalls": [],
    "tags": [
     "CRP能力计划"
    ]
   },
   {
    "id": "s32",
    "chapter": 3,
    "title": "计算净需求计算",
    "prompt": "某零件第3周毛需求300，期初库存120，安全库存30，无在途；采购提前期1周。求净需求及最迟下单周。",
    "steps": [
     "净需求=300−120+30=210个",
     "要第3周到货，提前期1周→最迟第2周下单210个"
    ],
    "answer": "净需求=300−120+30=210个；要第3周到货，提前期1周→最迟第2周下单210个。",
    "pitfalls": [],
    "tags": [
     "净需求计算",
     "提前期"
    ]
   },
   {
    "id": "s33",
    "chapter": 3,
    "title": "综合MPS主生产计划",
    "prompt": "MPS安排某产品第2周出产80件。装配每件需2工时，装配中心周产能200工时。① 装配中心负荷多少？② 是否需要调整？如何调整？",
    "steps": [
     "① 负荷=80×2=160工时",
     "② 160200，超40工时，需拆分到下周、加班或外协"
    ],
    "answer": "① 负荷=80×2=160工时；② 160<200，产能富余40工时，无需加班；可考虑多排或接急单。若MPS为120件则负荷240>200，超40工时，需拆分到下周、加班或外协。",
    "pitfalls": [],
    "tags": [
     "MPS主生产计划",
     "CRP能力计划"
    ]
   },
   {
    "id": "s34",
    "chapter": 4,
    "title": "填空采购流程",
    "prompt": "MM模块的中文是（　）管理。",
    "steps": [
     "空格答案：物料",
     "物料"
    ],
    "answer": "物料",
    "pitfalls": [],
    "tags": [
     "采购流程"
    ]
   },
   {
    "id": "s35",
    "chapter": 4,
    "title": "填空安全库存",
    "prompt": "为应对需求波动额外留的缓冲库存称（　）。",
    "steps": [
     "空格答案：安全库存",
     "安全库存"
    ],
    "answer": "安全库存",
    "pitfalls": [],
    "tags": [
     "安全库存"
    ]
   },
   {
    "id": "s36",
    "chapter": 4,
    "title": "填空三单匹配",
    "prompt": "采购付款前需核对采购订单、收货单和（　）。",
    "steps": [
     "空格答案：采购发票",
     "采购发票"
    ],
    "answer": "采购发票",
    "pitfalls": [],
    "tags": [
     "三单匹配"
    ]
   },
   {
    "id": "s37",
    "chapter": 4,
    "title": "填空可承诺量ATP",
    "prompt": "ATP=现有库存+计划入库−（　）。",
    "steps": [
     "空格答案：已承诺订单量",
     "已承诺订单量"
    ],
    "answer": "已承诺订单量",
    "pitfalls": [],
    "tags": [
     "可承诺量ATP"
    ]
   },
   {
    "id": "s38",
    "chapter": 4,
    "title": "填空再订货点",
    "prompt": "库存（　）=日均需求×提前期+安全库存。",
    "steps": [
     "空格答案：再订货点（ROP）",
     "再订货点（ROP）"
    ],
    "answer": "再订货点（ROP）",
    "pitfalls": [],
    "tags": [
     "再订货点"
    ]
   },
   {
    "id": "s39",
    "chapter": 4,
    "title": "填空销售订单流程",
    "prompt": "销售业务流程：询价→销售订单→交货单→发货→（　）。",
    "steps": [
     "空格答案：开票（开发票）",
     "开票（开发票）"
    ],
    "answer": "开票（开发票）",
    "pitfalls": [],
    "tags": [
     "销售订单流程"
    ]
   },
   {
    "id": "s40",
    "chapter": 4,
    "title": "简答采购流程",
    "prompt": "简述ERP中采购到付款的完整流程。",
    "steps": [
     "需求部门提采购申请→审批→生成采购订单发给供应商→到货后仓库收货入库→登记库存→采购发票到来后系统做三单匹配（订单/收货单/发票）→匹配通过则付款、生成应付凭证"
    ],
    "answer": "需求部门提采购申请→审批→生成采购订单发给供应商→到货后仓库收货入库→登记库存→采购发票到来后系统做三单匹配（订单/收货单/发票）→匹配通过则付款、生成应付凭证。",
    "pitfalls": [],
    "tags": [
     "采购流程"
    ]
   }
  ]
 },
 "footer": "公开区为站内课程资料整理的同考点练习；老师原始测验与资料在。"
};
