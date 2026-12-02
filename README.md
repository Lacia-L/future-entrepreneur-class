# 未来企业家班 · 学习站

杭州电子科技大学卓越学院「未来企业家班」（经管类特色实验班）课程学习站。本站把班级公开培养方案中的核心课程整理为**教材与公开课、知识点讲义、分章练习、模拟套卷**四部分，供班级同学课前预习、课后复习与考前自测使用。

> 本站课程清单依据杭电卓越学院经管类实验班**公开培养方案**整理，教材为公开渠道常用教材参考，习题为学习站自编练习。最新培养方案以教务系统与课堂要求为准。
> 📋 课程清单完整性审计报告（对照培养方案逐项核对，含缺失课程与候选待定项）：见 **[AUDIT.md](AUDIT.md)**。

## 课程清单（51 门 · 5 类）

> 数量口径：以下为 `data/courses.index.js` 中的实际课程数，与首页统计一致。
> 复习中心覆盖其中 **21 门**（`data/study/index.js`），并非全部课程都做了复习包。

| 分类 | 门数 |
| --- | --- |
| 经管核心 | 12 |
| 数理编程 | 5 |
| 成长通识 | 1 |
| 创业特色 | 1 |
| 通用参考 | 32 |
| **合计** | **51** |

## 2026-12-02 更新记录（结构改造）

本轮针对"打开慢、空壳课程多、资料库名不副实、非专业课占位"做了以下改造：

1. **首屏提速**：首页改为只加载 `data/courses.index.js`（约 24KB），课程详情点开时才按需加载 `data/<slug>.json`。原先首屏要下载 4.3MB 的 `data/courses.js`，还另存了一份重复的 5.2MB `courses.json`，现已删除重复文件。
2. **下架 24 门课程**：分三批清理，课程数 68 → 51。
   - 第一批 8 门（无原题、无资料）：形势与政策 1/2/3、戏剧鉴赏、体育-软式排球、劳动教育观、雅思英语 1、Python（二）。
   - 第二批 12 门（非专业 / 占位）：体育-健美操、大学生心理健康教育 2、大学军事、国家安全教育、雅思英语 2，以及 CFA 系列 7 门。
   - 第三批 4 门（仅 2 道题的模板占位）：数学建模基础创新实践 1、高等数学实验 1、生成式人工智能应用基础、大学英语听说。
3. **移除加密资料库**：全部 22 个 `.vault.js` 加密文件已删除，资料库解密入口下线，站点不再要求任何密码。复习中心对老师曾发布内容的课程标注「📦 已归档 N 道原题 + N 项资料」，其余标注「无老师资料」。
4. **修复复习地图移动端显示**：原样式在窄屏把表格和卡片两套视图同时隐藏，现已修正。
5. **复习中心增加筛选**：可按「有资料 / 无老师资料」筛选，并能直接看到每门课的真实题量。
6. **清理数据脏值**：修掉误写入数据字段的网页转义字符。

### 已知限制

- **原加密内容已不可恢复**：`.vault.js` 文件已从仓库删除，仅在 Git 历史中可找回；若当时未保留密码，内容本身无法解密。
- 站内自编题目的表述与考点覆盖按学科通识整理，不等同于任课教师的实际考核口径。

### 数理编程（14 门）

| 课程 | 入口 |
| --- | --- |
| 高等数学（甲） | `index.html#course/gaoshu` |
| 线性代数 | `index.html#course/xianxingdaishu` |
| 概率论与数理统计 | `index.html#course/gailvlun` |
| 运筹学 | `index.html#course/yunchouxue` |
| Java 程序设计（经管类编程基础） | `index.html#course/java` |
| Python 程序设计（经管类编程基础） | `index.html#course/python` |
| 人工智能导论（通识） | `index.html#course/rengongzhineng` |
| C 语言程序设计（补充/兴趣课程） | `index.html#course/c-yuyan` |
| 计量经济学 | `index.html#course/jiliangjingjixue` |
| 金融编程基础 | `index.html#course/jinrongbianchengjichu` |
| 离散数学 | `index.html#course/lisanshuxue` |
| 数据结构 | `index.html#course/shujujiegou` |
| 计算机网络 | `index.html#course/jisuanjiwangluo` |
| 大数据分析方法与应用 | `index.html#course/dashujufenxi` |

### 经管核心（26 门）

| 课程 | 入口 |
| --- | --- |
| 微观经济学 | `index.html#course/weiguan` |
| 宏观经济学 | `index.html#course/hongguan` |
| 管理学 | `index.html#course/guanlixue` |
| 会计学基础 | `index.html#course/kuaiji` |
| 中级财务会计 | `index.html#course/zhongjikuaiji` |
| 高级财务会计 | `index.html#course/gaojikuaiji` |
| 金融学（甲） | `index.html#course/jinrongxue` |
| 投资学 | `index.html#course/touzixue` |
| 公司金融 | `index.html#course/gongsijinrong` |
| 统计学（乙） | `index.html#course/tongjixue` |
| 经济法 | `index.html#course/jingjifa` |
| 税法 | `index.html#course/shuifa` |
| 会计信息系统 | `index.html#course/kuaijixinxixitong` |
| 成本管理会计 | `index.html#course/chengbenguanlikuaiji` |
| 财务管理 | `index.html#course/caiwuguanli` |
| 高级财务管理 | `index.html#course/gaojicaiwuguanli` |
| 财务会计 | `index.html#course/caiwukuaiji` |
| 审计学 | `index.html#course/shenjixue` |
| 计算机审计 | `index.html#course/jisuanjishenji` |
| 国际金融 | `index.html#course/guojijinrong` |
| 金融工程学 | `index.html#course/jinronggongcheng` |
| 商业银行管理 | `index.html#course/shangyeyinxingguanli` |
| 管理信息系统 | `index.html#course/guanlixinxixitong` |
| Web应用开发技术 | `index.html#course/webyingyongkaifa` |
| ERP系统原理 | `index.html#course/ERPxitongyuanli` |
| 商务智能 | `index.html#course/shangwuzhineng` |

### 思政通识（7 门）

| 课程 | 入口 |
| --- | --- |
| 大学军事（军事理论） | `index.html#course/junshi` |
| 思想道德与法治 | `index.html#course/sidao` |
| 中国近现代史纲要 | `index.html#course/jinxiandaishi` |
| 马克思主义基本原理 | `index.html#course/mayuan` |
| 毛泽东思想和中国特色社会主义理论体系概论（含习概） | `index.html#course/maogai` |
| 习近平新时代中国特色社会主义思想概论 | `index.html#course/xigai` |
| 形势与政策 | `index.html#course/xingshi` |

### 成长通识（6 门）

| 课程 | 入口 |
| --- | --- |
| 大学生心理健康教育 | `index.html#course/xinlijiankang` |
| 大学生职业发展与就业指导 | `index.html#course/zhiyefazhan` |
| 大学英语（精读 / 听说） | `index.html#course/daxueyingyu` |
| 雅思 / 托福（英语拓展） | `index.html#course/yasi-tuofu` |
| 专业学科导论 | `index.html#course/xuekedaolun` |
| 体育（体育 1–4） | `index.html#course/tiyu` |

### 创业特色（3 门）

| 课程 | 入口 |
| --- | --- |
| 创新创业基础 | `index.html#course/chuangxin` |
| 创业管理 | `index.html#course/chuangyeguanli` |
| 商业模式创新 | `index.html#course/shangyemoshi` |

## 每门课的四个板块

1. **教材与公开课**：杭电官网公开渠道可查证到的教材信息；查不到时写明口径并给出常用教材参考 + 中国大学 MOOC / 学堂在线 / 国家高等教育智慧教育平台 / **B 站 / 抖音**等真实公开课与教程合集链接（个别暂无法核实的链接标注「链接待核实」并注明课程名与平台）。
2. **知识点讲义**：按章节/模块组织的讲义，每个专有名词配「通俗解释 + 具体例子」（如边际成本给出完整计算示例）；数学类课程另附公式速查卡片。
3. **分章练习**：按章节逐章出题，每章含选择题 / 填空题 / 大题（该章不适用的题型已说明），覆盖该章全部知识点，难度由易到难；每题含答案、详细解析与知识点标签。
4. **模拟套卷**：全书综合模拟卷（每门 2 套），题型参照真实考试，覆盖各章核心知识点；每套独立成卷，附完整答案与详细解析，每题标注对应知识点。

## 2026-10-17 更新记录

- 🆕 批量新增 21 门专业课：对照 2017 级经管类实验班培养方案教学进程表，补齐 5 个重点专业（会计学 / 财务管理 / 审计学 / 金融学 / 信息管理与信息系统）的**学科必修 + 专业必修**全部缺口；选修、通识选修、个性化课程、实践教学环节按约定不做。
  - 会计 / 财管 / 审计方向 7 门：税法、会计信息系统、成本管理会计、财务管理、审计学、高级财务管理、计算机审计；
  - 金融学方向 6 门：计量经济学、国际金融、金融编程基础、财务会计、金融工程学、商业银行管理；
  - 信管方向 8 门：离散数学、数据结构、计算机网络、管理信息系统、Web应用开发技术、ERP系统原理、商务智能、大数据分析方法与应用。
- 每门均按 **158 题** 标准制作（6 章 × 每章 10 选择 + 6 填空 + 5 大题，另 2 套全书模拟卷各 16 题），含教材（公开渠道查证 / 参考口径）、公开课（MOOC + B 站 + 抖音真实链接）、章节化知识点讲义（专有名词配通俗解释 + 例子）、公式速查、分章练习、模拟套卷；每题含答案、详细解析与知识点标签。
- 全站课程总数更新为 **56 门 · 5 类**，总题量 5604 道。

## 2026-10-16 更新记录

- 🆕 新增 3 门课程：**雅思 / 托福（英语拓展）**（成长通识）、**中级财务会计**、**高级财务会计**（经管核心，会计方向主干课延伸）。
- 📈 题目量全面升级：全站按 **每门课程至少 150 道题** 的标准制作（选择 / 填空 / 大题），新增 3 门各含 6 章 158 题（分章练习每章 10 选择 + 6 填空 + 5 大题，另附 2 套全书模拟卷各 16 题），每题含答案、详细解析与知识点标签。
- 每门均含：教材与公开课（MOOC + B 站 + 抖音真实链接）、章节化知识点讲义（专有名词配通俗解释+例子）、公式速查、分章练习、2 套全书模拟卷。
- 全站课程总数更新为 **35 门 · 5 类**，总题量 2286 道。

## 2026-10-16（前一轮）更新记录

- 🆕 新增 3 门课程（与原有课程同规格）：**商业模式创新**（创业特色）、**投资学**（经管核心，教材锚点：博迪《投资学》第10版）、**公司金融**（经管核心，教材锚点：罗斯《公司理财》第11版）。
- 每门均含：教材与公开课（MOOC + B 站 + 抖音真实链接）、章节化知识点讲义（专有名词配通俗解释+例子）、公式速查、分章练习（每章选择/填空/大题）、2 套全书模拟卷。
- 全站课程总数更新为 **32 门 · 5 类**。

## 2026-10-15 更新记录

- 🆕 新增 5 门课程（与原有课程同规格）：**Java 程序设计**、**Python 程序设计**（经管类编程基础，替代原 C 语言主修地位）、**习近平新时代中国特色社会主义思想概论**（现行独立设课通识必修）、**体育（体育 1–4）**（体测项目训练 + 体育理论）、**人工智能导论（通识）**（全校 1+X+Y 数智通识必修）。
- 🔧 **C 语言程序设计**保留为补充/兴趣课程（培养方案现行编程主线为 Java/Python），meta/desc 已标注定位。
- ✅ 思政课程核查：马克思主义基本原理教材标注与模块标题已对齐 2023 年版马工程教材；毛概（含习概）补充《习近平新时代中国特色社会主义思想概论（2023年版）》教材条目。
- 📺 全部 29 门课程已补充 B 站 / 抖音 教程合集条目（保留原有慕课条目）。
- 📋 课程完整性审计结论见 AUDIT.md：确实缺失 3 门（已补制），候选待定 6 项（大学计算机基础、大学英语拓展课、雅思/托福英语、大学生国家安全教育、劳动教育、军训/体质测试等课外环节）。

## 本地预览

方式一（推荐）：直接用浏览器打开根目录 `index.html`（数学公式由 KaTeX CDN 渲染，需联网）。

方式二（本地静态服务器，体验与线上一致）：

```bash
# 在站点根目录执行
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库（或复用原站仓库），把**本目录**整体上传（`index.html`、`assets/`、`data/`、`README.md`、`AUDIT.md`）。
2. 仓库 Settings → Pages → Source 选择 `main` 分支根目录，保存后即可通过 `https://<用户名>.github.io/<仓库名>/` 访问。

注意：全站使用相对路径互相链接（课程数据存放在 `data/courses.js`），上传时请保持目录结构不变。

## 目录结构

```
future-entrepreneur-class/
├── index.html          ← 数据驱动单页站（首页 + 课程详情，hash 路由）
├── README.md
├── AUDIT.md            ← 课程清单完整性审计报告（对照培养方案）
├── assets/
│   ├── css/style.css   ← 共享样式（奶酪奶油主题，含深浅双主题）
│   └── js/main.js      ← 首页渲染 / 搜索筛选 / 课程四板块渲染 / 页签切换 / KaTeX
└── data/
    ├── courses.js      ← 全部课程数据（window.COURSES，页面加载入口）
    ├── courses.json    ← 同一数据的可读 JSON（便于维护/复用）
    ├── <slug>.json     ← 每门课一份源数据（schema 见 data/schema.md）
    └── schema.md       ← 数据格式规范
```

## 技术说明

- 架构：数据驱动单页应用 —— 课程内容全部以 JSON 数据存放，`main.js` 按 hash 路由渲染首页与课程详情（教材与公开课 / 知识点讲义 / 公式速查 / 分章练习 / 模拟套卷 五个页签）。
- 主题：延续原站「奶酪奶油」视觉（`#F5B942` 主色），支持浅色 / 深色切换（localStorage 记忆）。
- 数学公式：KaTeX `0.16.11`（jsDelivr CDN），公式写在 `\(…\)` / `\[…\]` 中。
- 无构建工具、无外部框架，纯静态 HTML + CSS + 原生 JS + JSON 数据，GitHub Pages 可直接托管（`file://` 直接打开亦可正常使用）。
