/* Python计算思维与程序设计实践（二） 复习包 · 自动生成，勿手改。源：site/data/courses.js */
window.STUDY_PACKS = window.STUDY_PACKS || {};
window.STUDY_PACKS["python2"] = {
 "meta": {
  "slug": "python2",
  "name": "Python计算思维与程序设计实践（二）",
  "emoji": "🐍",
  "teacher": "金星",
  "classname": "",
  "updated": "2026-11-27",
  "source": "学习通课程 + 站内课程资料",
  "desc": "3 章 · 3 个知识点 · 7 道公开练习 · 1 道大题/简答",
  "hasVault": true,
  "vaultStats": {
   "mcq": 0,
   "short": 8,
   "materials": 0
  }
 },
 "guide": {
  "oneLiner": "第二阶段程序设计：函数与模块化、文件读写与异常处理、面向对象基础、常用标准库与第三方库（requests、pandas、matplotlib），以及用 Py…",
  "overview": "第二阶段程序设计：函数与模块化、文件读写与异常处理、面向对象基础、常用标准库与第三方库（requests、pandas、matplotlib），以及用 Python 完成一个数据分析小项目。 站内复习包按 3 章整理：3 个知识点、9 个术语、1 张公式卡、7 道公开练习。 老师在学习通发布的原始测验与资料已加密收进资料库。",
  "chapterRows": [
   {
    "chapter": 1,
    "title": "函数与模块",
    "level": "核心",
    "why": "FUNCTIONS",
    "exam": "选择 3"
   },
   {
    "chapter": 2,
    "title": "文件与异常",
    "level": "核心",
    "why": "FILES & ERRORS",
    "exam": "选择 2、大题 1"
   },
   {
    "chapter": 3,
    "title": "面向对象与数据分析",
    "level": "核心",
    "why": "OOP & DATA",
    "exam": "选择 2"
   }
  ],
  "templates": [
   {
    "name": "样本标准差",
    "when": "遇到「样本标准差」相关的计算/判断题",
    "steps": [
     "s=\\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar x)^2}",
     "NumPy 对应 np.std(data, ddof=0)；样本估计常用 ddof=1。",
     "先写公式再代入数据，最后检查单位与数量级。"
    ],
    "example": ""
   },
   {
    "name": "选择题排除法",
    "when": "概念辨析型选择题",
    "steps": [
     "先圈出题干里的限定词（最、不属于、首要、直接）",
     "排除与教材表述明显冲突的选项",
     "在剩余选项里比较适用条件与对象，选“最准确”而非“听起来对”"
    ],
    "example": ""
   }
  ],
  "pitfalls": [
   {
    "title": "编码声明 · 易错提醒",
    "body": "出自本章术语「编码声明」：提前说清楚用哪种编码，别让电脑猜。"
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
    "phase": "第 1-2 天 · 建框架",
    "tasks": [
     "过第 1-2 章知识地图，重点看术语和公式卡",
     "每章用 3 句话复述：讲什么、核心结论/公式、怎么考"
    ],
    "goal": "合上书能说出每章 3 个关键词"
   },
   {
    "phase": "第 3-5 天 · 刷题找漏",
    "tasks": [
     "按章刷完全部 7 道公开练习，错题自动进错题本",
     "错题当天二刷，回知识点页补对应段落"
    ],
    "goal": "正确率稳定在 80% 以上"
   },
   {
    "phase": "考前 1-2 天 · 收口",
    "tasks": [
     "简答专项过 1 题，只看步骤顺序与关键词",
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
   "title": "函数与模块",
   "summary": "FUNCTIONS",
   "points": [
    {
     "code": "1.1",
     "title": "可复用的代码块",
     "body": "函数用 def 定义，含参数（位置、默认、可变 *args/**kwargs）、返回值与作用域。良好实践：单一职责（一个函数只做一件事）、参数不超过四个、返回值类型一致、写文档字符串。模块化是把相关函数放进 .py 文件，通过 import 调用；包是带 __init__.py 的目录。虚拟环境（venv）用于隔离项目依赖，避免版本冲突。这是从“能跑”到“可维护”的分水岭。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "作用域",
     "def": "变量在自己家里有效，出了门就不认识。",
     "example": "函数内定义的 x 不影响外部同名 x，除非声明 global。"
    },
    {
     "name": "虚拟环境",
     "def": "每个项目一个独立工具箱，互不污染。",
     "example": "项目 A 用 pandas 1.x、项目 B 用 2.x，各自 venv 隔离后互不影响。"
    },
    {
     "name": "文档字符串",
     "def": "给自己和同事留一句“这函数干什么用”。",
     "example": "def f(x): \"\"\"返回 x 的平方\"\"\" 后，help(f) 会显示这句说明。"
    }
   ],
   "formulas": [
    {
     "title": "样本标准差",
     "math": "s=\\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar x)^2}",
     "note": "NumPy 对应 np.std(data, ddof=0)；样本估计常用 ddof=1。"
    }
   ],
   "src": {
    "index": 1,
    "title": "函数与模块",
    "sub": "FUNCTIONS",
    "sections": [
     {
      "h4": "1. 可复用的代码块",
      "body": "函数用 def 定义，含参数（位置、默认、可变 *args/**kwargs）、返回值与作用域。良好实践：单一职责（一个函数只做一件事）、参数不超过四个、返回值类型一致、写文档字符串。模块化是把相关函数放进 .py 文件，通过 import 调用；包是带 __init__.py 的目录。虚拟环境（venv）用于隔离项目依赖，避免版本冲突。这是从“能跑”到“可维护”的分水岭。"
     }
    ],
    "terms": [
     {
      "name": "作用域",
      "official": "变量可被访问的代码范围，Python 遵循 LEGB 规则：局部、外层函数、全局、内置。",
      "plain": "变量在自己家里有效，出了门就不认识。",
      "example": "函数内定义的 x 不影响外部同名 x，除非声明 global。"
     },
     {
      "name": "虚拟环境",
      "official": "为单个项目创建独立 Python 解释器与依赖目录的隔离机制。",
      "plain": "每个项目一个独立工具箱，互不污染。",
      "example": "项目 A 用 pandas 1.x、项目 B 用 2.x，各自 venv 隔离后互不影响。"
     },
     {
      "name": "文档字符串",
      "official": "函数或模块首行的三引号说明文本，可通过 help() 查看，是代码可读性的基本要求。",
      "plain": "给自己和同事留一句“这函数干什么用”。",
      "example": "def f(x): \"\"\"返回 x 的平方\"\"\" 后，help(f) 会显示这句说明。"
     }
    ]
   }
  },
  {
   "index": 2,
   "title": "文件与异常",
   "summary": "FILES & ERRORS",
   "points": [
    {
     "code": "2.1",
     "title": "数据落地与容错",
     "body": "文件操作推荐 with open(...) as f 上下文管理，自动关闭句柄；文本编码须显式指定 encoding='utf-8'，否则 Windows 默认 GBK 易出乱码。CSV 用 csv 模块或 pandas.read_csv；JSON 用 json.dump/load（注意 ensure_ascii=False 保存中文）。异常处理用 try/except/else/finally：只捕获预期异常类型，避免裸 except 掩盖真实错误。数据处理脚本应加“输入校验—处理—输出核对”三段，防止静默丢数据。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "上下文管理器",
     "def": "用完自动关门，不用手动 close。",
     "example": "with open('a.txt', encoding='utf-8') as f: data=f.read()，异常时也会正确关闭。"
    },
    {
     "name": "编码声明",
     "def": "提前说清楚用哪种编码，别让电脑猜。",
     "example": "Windows 下 open('x.csv') 默认 GBK，读 UTF-8 文件会乱码，须写 encoding='utf-8'。"
    },
    {
     "name": "异常类型",
     "def": "抓错要抓准，别一网打尽。",
     "example": "解析数字失败应捕获 ValueError，而非用 except: 吞掉所有问题。"
    }
   ],
   "formulas": [],
   "src": {
    "index": 2,
    "title": "文件与异常",
    "sub": "FILES & ERRORS",
    "sections": [
     {
      "h4": "2. 数据落地与容错",
      "body": "文件操作推荐 with open(...) as f 上下文管理，自动关闭句柄；文本编码须显式指定 encoding='utf-8'，否则 Windows 默认 GBK 易出乱码。CSV 用 csv 模块或 pandas.read_csv；JSON 用 json.dump/load（注意 ensure_ascii=False 保存中文）。异常处理用 try/except/else/finally：只捕获预期异常类型，避免裸 except 掩盖真实错误。数据处理脚本应加“输入校验—处理—输出核对”三段，防止静默丢数据。"
     }
    ],
    "terms": [
     {
      "name": "上下文管理器",
      "official": "用 with 语句管理资源生命周期的对象，退出代码块时自动释放资源（如关闭文件）。",
      "plain": "用完自动关门，不用手动 close。",
      "example": "with open('a.txt', encoding='utf-8') as f: data=f.read()，异常时也会正确关闭。"
     },
     {
      "name": "编码声明",
      "official": "指定读写文件时使用的字符编码，避免不同平台默认编码差异导致乱码。",
      "plain": "提前说清楚用哪种编码，别让电脑猜。",
      "example": "Windows 下 open('x.csv') 默认 GBK，读 UTF-8 文件会乱码，须写 encoding='utf-8'。"
     },
     {
      "name": "异常类型",
      "official": "Python 内置的错误类别，如 ValueError、KeyError、FileNotFoundError，捕获时应精确指定。",
      "plain": "抓错要抓准，别一网打尽。",
      "example": "解析数字失败应捕获 ValueError，而非用 except: 吞掉所有问题。"
     }
    ]
   }
  },
  {
   "index": 3,
   "title": "面向对象与数据分析",
   "summary": "OOP & DATA",
   "points": [
    {
     "code": "3.1",
     "title": "类与 pandas 实战",
     "body": "类用 class 定义，含属性与方法，__init__ 为构造器，self 指实例本身。封装（属性私有）、继承（复用父类）、多态（同一接口不同实现）是三大特性。数据分析部分以 pandas 为核心：DataFrame 读取、筛选（loc/iloc）、分组聚合（groupby）、缺失值处理（fillna/dropna）、合并（merge）、导出。配合 matplotlib 出图。项目流程：明确问题→读数据→清洗→探索分析→可视化→结论，每步结果都要落盘可复现。",
     "formula": "",
     "exam": ""
    }
   ],
   "terms": [
    {
     "name": "实例与类",
     "def": "类是模具，实例是压出来的一个个饼干。",
     "example": "Student 类定义姓名与成绩字段，stu1、stu2 是两个实例，成绩互不影响。"
    },
    {
     "name": "DataFrame",
     "def": "就是能用代码操作的 Excel 表。",
     "example": "df[df['成绩']>90] 取出所有 90 分以上的行。"
    },
    {
     "name": "分组聚合",
     "def": "先按班级分堆，再算每堆的平均分。",
     "example": "df.groupby('班级')['成绩'].mean() 得到各班平均成绩。"
    }
   ],
   "formulas": [],
   "src": {
    "index": 3,
    "title": "面向对象与数据分析",
    "sub": "OOP & DATA",
    "sections": [
     {
      "h4": "3. 类与 pandas 实战",
      "body": "类用 class 定义，含属性与方法，__init__ 为构造器，self 指实例本身。封装（属性私有）、继承（复用父类）、多态（同一接口不同实现）是三大特性。数据分析部分以 pandas 为核心：DataFrame 读取、筛选（loc/iloc）、分组聚合（groupby）、缺失值处理（fillna/dropna）、合并（merge）、导出。配合 matplotlib 出图。项目流程：明确问题→读数据→清洗→探索分析→可视化→结论，每步结果都要落盘可复现。"
     }
    ],
    "terms": [
     {
      "name": "实例与类",
      "official": "类是模板，实例是按模板创建的具体对象，各自持有独立的属性值。",
      "plain": "类是模具，实例是压出来的一个个饼干。",
      "example": "Student 类定义姓名与成绩字段，stu1、stu2 是两个实例，成绩互不影响。"
     },
     {
      "name": "DataFrame",
      "official": "pandas 的二维表格数据结构，含行索引与列标签，支持筛选、聚合、合并等操作。",
      "plain": "就是能用代码操作的 Excel 表。",
      "example": "df[df['成绩']>90] 取出所有 90 分以上的行。"
     },
     {
      "name": "分组聚合",
      "official": "按某列取值分组后对每组计算统计量（均值、求和、计数）的操作，对应 SQL 的 GROUP BY。",
      "plain": "先按班级分堆，再算每堆的平均分。",
      "example": "df.groupby('班级')['成绩'].mean() 得到各班平均成绩。"
     }
    ]
   }
  }
 ],
 "formulas": [
  {
   "title": "样本标准差",
   "math": "s=\\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar x)^2}",
   "note": "NumPy 对应 np.std(data, ddof=0)；样本估计常用 ddof=1。"
  }
 ],
 "questions": {
  "mcq": [
   {
    "id": "q1-1",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "向量化"
    ],
    "stem": "下列写法中，最符合 NumPy 向量化思想的是（　）。",
    "options": [
     "for i in range(len(a)): b[i]=a[i]*2",
     "递归求积",
     "b = a * 2",
     "while 循环累加"
    ],
    "answer": "C",
    "explain": "整体运算 a*2 由底层 C 循环完成，比 Python 显式循环快得多。",
    "tip": "对应知识点：向量化"
   },
   {
    "id": "q1-2",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "作用域"
    ],
    "stem": "术语「作用域」在本课程中的含义最接近（　）。",
    "options": [
     "每个项目一个独立工具箱，互不污染。",
     "变量在自己家里有效，出了门就不认识。",
     "先按班级分堆，再算每堆的平均分。",
     "就是能用代码操作的 Excel 表。"
    ],
    "answer": "B",
    "explain": "出自本章术语「作用域」：变量在自己家里有效，出了门就不认识。 例：函数内定义的 x 不影响外部同名 x，除非声明 global。",
    "tip": "对应知识点：作用域"
   },
   {
    "id": "q1-3",
    "chapter": 1,
    "difficulty": "基础",
    "tags": [
     "虚拟环境"
    ],
    "stem": "术语「虚拟环境」在本课程中的含义最接近（　）。",
    "options": [
     "先按班级分堆，再算每堆的平均分。",
     "就是能用代码操作的 Excel 表。",
     "每个项目一个独立工具箱，互不污染。",
     "给自己和同事留一句“这函数干什么用”。"
    ],
    "answer": "C",
    "explain": "出自本章术语「虚拟环境」：每个项目一个独立工具箱，互不污染。 例：项目 A 用 pandas 1.x、项目 B 用 2.x，各自 venv 隔离后互不影响。",
    "tip": "对应知识点：虚拟环境"
   },
   {
    "id": "q2-1",
    "chapter": 2,
    "difficulty": "基础",
    "tags": [
     "上下文管理器"
    ],
    "stem": "术语「上下文管理器」在本课程中的含义最接近（　）。",
    "options": [
     "提前说清楚用哪种编码，别让电脑猜。",
     "就是能用代码操作的 Excel 表。",
     "先按班级分堆，再算每堆的平均分。",
     "用完自动关门，不用手动 close。"
    ],
    "answer": "D",
    "explain": "出自本章术语「上下文管理器」：用完自动关门，不用手动 close。 例：with open('a.txt', encoding='utf-8') as f: data=f.read()，异常时也会正确关闭。",
    "tip": "对应知识点：上下文管理器"
   },
   {
    "id": "q2-2",
    "chapter": 2,
    "difficulty": "基础",
    "tags": [
     "编码声明"
    ],
    "stem": "术语「编码声明」在本课程中的含义最接近（　）。",
    "options": [
     "提前说清楚用哪种编码，别让电脑猜。",
     "就是能用代码操作的 Excel 表。",
     "给自己和同事留一句“这函数干什么用”。",
     "抓错要抓准，别一网打尽。"
    ],
    "answer": "A",
    "explain": "出自本章术语「编码声明」：提前说清楚用哪种编码，别让电脑猜。 例：Windows 下 open('x.csv') 默认 GBK，读 UTF-8 文件会乱码，须写 encoding='utf-8'。",
    "tip": "对应知识点：编码声明"
   },
   {
    "id": "q3-1",
    "chapter": 3,
    "difficulty": "基础",
    "tags": [
     "实例与类"
    ],
    "stem": "术语「实例与类」在本课程中的含义最接近（　）。",
    "options": [
     "类是模具，实例是压出来的一个个饼干。",
     "提前说清楚用哪种编码，别让电脑猜。",
     "用完自动关门，不用手动 close。",
     "先按班级分堆，再算每堆的平均分。"
    ],
    "answer": "A",
    "explain": "出自本章术语「实例与类」：类是模具，实例是压出来的一个个饼干。 例：Student 类定义姓名与成绩字段，stu1、stu2 是两个实例，成绩互不影响。",
    "tip": "对应知识点：实例与类"
   },
   {
    "id": "q3-2",
    "chapter": 3,
    "difficulty": "基础",
    "tags": [
     "DataFrame"
    ],
    "stem": "术语「DataFrame」在本课程中的含义最接近（　）。",
    "options": [
     "每个项目一个独立工具箱，互不污染。",
     "提前说清楚用哪种编码，别让电脑猜。",
     "就是能用代码操作的 Excel 表。",
     "变量在自己家里有效，出了门就不认识。"
    ],
    "answer": "C",
    "explain": "出自本章术语「DataFrame」：就是能用代码操作的 Excel 表。 例：df[df['成绩']>90] 取出所有 90 分以上的行。",
    "tip": "对应知识点：DataFrame"
   }
  ],
  "short": [
   {
    "id": "s1",
    "chapter": 2,
    "title": "大题 · 函数封装",
    "prompt": "写一个函数 mean_std(data)，返回列表的均值与标准差（不依赖 statistics 模块）。",
    "steps": [
     "略"
    ],
    "answer": "略",
    "pitfalls": [],
    "tags": [
     "函数封装"
    ]
   }
  ]
 },
 "footer": "公开区为站内课程资料整理的同考点练习；老师原始测验与资料在加密资料库。"
};
