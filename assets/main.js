/* ==========================================================
   四页共用：滚动入场 + 技能条 + 中英文切换
   ========================================================== */
(function () {
  "use strict";

  /* ---------- 滚动入场 ---------- */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

  /* ---------- 技能条填充 ---------- */
  var barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute("data-width");
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".skill-fill").forEach(function (el) { barObserver.observe(el); });

  /* ==========================================================
     中英文切换：精确文本查字典替换，用 WeakMap 记录原文
     ========================================================== */
  var DICT = {
    /* 导航 / 通用 */
    "首页": "Home", "关于": "About", "项目": "Projects", "联系": "Contact",
    "关于我": "About Me", "联系我": "Contact Me",
    "个人简介": "Profile", "专业方向": "Focus Areas", "继续了解": "Explore More",
    "自我介绍": "Introduction", "学习经历": "Education", "技能清单": "Skills",
    "技能": "Skills", "实验项目": "Lab Projects", "项目作品": "Projects",
    "专业技能熟悉度": "Skill Proficiency",

    /* 首页 Hero */
    "昆明理工大学 · 电子信息工程专业 · 在读": "KMUST · Electronic & Information Engineering · Undergraduate",
    "昆明理工大学 · 电子信息工程 · 电子261班": "KMUST · Electronic Engineering · Class 261",
    "热爱硬件与编程的电子信息专业学生。从点亮第一颗 LED 到用 Python 处理传感器数据，享受把想法变成看得见、摸得着作品的过程。踏实、细致、乐于动手。": "An EE student passionate about hardware and coding. From lighting the first LED to processing sensor data with Python, I enjoy turning ideas into real works. Diligent, meticulous, and hands-on.",
    "查看项目作品": "View Projects",

    /* 首页简介 */
    "我是昆明理工大学电子261班的李雅婷，电子信息工程专业在读学生。专业学习涵盖电路分析、模拟/数字电子技术、单片机原理、信号与系统与 Python 程序设计。 我对接线与调试有耐心，喜欢从零搭建小型电子系统：从单片机控制流水灯，到用 Python 读取温度传感器并可视化数据， 每一次\"跑通\"都让我更相信\"": "I am Li Yating, a Class 261 student at Kunming University of Science and Technology, majoring in Electronic & Information Engineering. Studies cover circuit analysis, analog/digital electronics, MCU principles, signals & systems, and Python programming. I am patient with wiring and debugging, and enjoy building small systems from scratch: from MCU running lights to reading temperature sensors with Python, every time it works I believe more in \"",
    "动手做": "learning by doing",
    "\"是最好的学习方式。": "\" is the best way to learn.",
    "电子": "Class ", "所在班级": "Class",
    "昆明理工大学 · 电子信息工程": "KMUST · Electronic Engineering",
    "门": " Courses", "核心硬件课程": "Core Hardware Courses", "电路 · 模电 · 数电 · 单片机": "Circuits · Analog · Digital · MCU",
    "个": " Projects", "课程实验项目": "Lab Projects", "软硬件结合，均已跑通": "Hardware + software, all verified",
    "项": " Areas", "技能方向": "Skill Areas", "硬件电路 + Python 编程": "Circuits + Python",

    /* 首页专业方向 */
    "硬件电路": "Hardware Circuits",
    "熟悉常用电子元件与电路基础，能看懂原理图、完成简单电路焊接与调试。": "Familiar with common components and circuit basics; able to read schematics and do simple circuit soldering and debugging.",
    "电路分析": "Circuit Analysis", "模拟电子": "Analog Electronics", "数字电子": "Digital Electronics",
    "单片机开发": "MCU Development",
    "掌握 51 单片机基础与 C 语言编程，能做 GPIO 控制、定时中断等基础实验。": "Mastered 51 MCU basics and C programming; able to do GPIO control, timer interrupts and other experiments.",
    "51单片机": "51 MCU", "C语言": "C Language",
    "Python 编程": "Python Programming",
    "能用 Python 处理数据、读取串口并将传感器数据绘制成直观的图表。": "Able to process data with Python, read serial ports and plot sensor data into intuitive charts.",
    "串口通信": "Serial Communication",
    "个人介绍与学习经历": "Profile & learning experience",
    "实验项目与实现说明": "Lab projects & implementation",
    "公开邮箱与 GitHub": "Public email & GitHub",

    /* 关于页 */
    "你好，我是": "Hello, I am ",
    "，来自昆明理工大学电子261班，电子信息工程专业在读学生。 我对电子与信息技术有浓厚兴趣，专业课上认真对待每一次实验——无论是焊接电路、搭建单片机最小系统， 还是编写 Python 程序处理数据，我都习惯先把原理弄懂，再动手验证。": ", from Class 261 at Kunming University of Science and Technology, majoring in Electronic & Information Engineering. I have a strong interest in electronics, taking every lab seriously—whether soldering circuits or building MCU systems, or writing Python programs, I always understand the principle first, then verify hands-on.",
    "我性格细致、有耐心，遇到 bug 愿意沉下来一点点排查。相信扎实的理论基础加上足够的动手实践， 才能把书本上的知识真正变成自己的能力。希望在未来继续深耕嵌入式与数据处理方向。": "I am meticulous and patient, willing to dig into bugs step by step. I believe solid theory plus hands-on practice turns book knowledge into real ability, and hope to keep deepening in embedded systems and data processing.",
    "李雅婷 · 电子261班": "Li Yating · Class 261",
    "电子信息工程专业 · 本科在读": "Electronic & Information Engineering · Undergraduate",
    "昆明理工大学 · 电子261班": "KMUST · Class 261",
    "至今": "Present",
    "系统学习专业核心课程，并完成了单片机、传感器与 Python 相关的课程实验项目。": "Studied core courses systematically and completed MCU, sensor and Python lab projects.",
    "专业核心课程": "Core Courses", "夯实理论基础": "Solid theoretical foundation",
    "电路分析基础、模拟电子技术、数字电子技术、单片机原理及应用、信号与系统、Python 程序设计等。": "Circuit analysis, analog electronics, digital electronics, MCU principles, signals & systems, Python programming, etc.",
    "课程实验与动手实践": "Labs & Hands-on", "软硬件结合": "Hardware + software",
    "完成四路流水灯、温度检测小程序等实验，熟悉从电路搭建、程序编写到调试验证的完整流程。": "Completed running lights, temperature detection and other experiments; familiar with the full flow from circuit building to verification.",

    /* 技能 */
    "硬件与仿真": "Hardware & Simulation", "工具软件": "Software Tools", "其他能力": "Other Skills",
    "李雅婷证件照": "Li Yating's photo", "展开导航": "Open menu",
    "面包板实操": "Breadboard practice", "Office": "Office",
    "：LED、电阻、按键基础电路接线、测试": ": LED, resistor, button basic circuit wiring and testing",
    "看懂基础原理图，认识常用电子元器件（电阻、电容、二极管等）": "Read basic schematics; recognize common components (resistors, capacitors, diodes, etc.)",
    "：Word 报告排版、Excel 数据整理、PPT 汇报制作": ": Word report formatting, Excel data organization, PPT presentations",
    "绘图": "Drawing", "：Visio 画电路框图、简单流程图": ": Visio circuit block diagrams and flowcharts",
    "英语": "English", "：四级备考，能看懂简单芯片、器件英文手册": ": CET-4 prep; able to read simple chip datasheets in English",
    "电路基础（模电 / 数电）": "Circuit Basics (Analog / Digital)", "单片机 / C 语言": "MCU / C Language",
    "Python 程序设计": "Python Programming", "Multisim / 电路仿真": "Multisim / Circuit Simulation",
    "HTML + CSS 静态网页": "HTML + CSS Static Web", "熟练": "Proficient", "掌握": "Familiar",
    "想看看我做过哪些实验项目？": "Want to see my lab projects?", "查看项目作品 →": "View Projects →",

    /* 项目页 */
    "以下是课程中完成的几个实验项目，覆盖单片机硬件控制、传感器数据采集与 Python 数据处理，均已完成搭建与调试。": "Lab projects covering MCU hardware control, sensor data acquisition and Python data processing—all built and verified.",
    "温度检测 Python 小程序": "Python Temperature Monitor",
    "用 Python 读取温度传感器（DS18B20）经串口上传的数据，实时显示温度并在超过阈值时发出提醒，同时用 matplotlib 绘制温度变化曲线。": "Read DS18B20 temperature data via serial in Python, display in real time with threshold alerts, and plot curves with matplotlib.",
    "通过 pyserial 读取串口数据并解析温度值": "Read serial data with pyserial and parse temperature values",
    "设置温度阈值，超温时输出提示信息": "Set a temperature threshold and alert when exceeded",
    "用 matplotlib 实时绘制温度曲线，直观展示变化趋势": "Plot real-time temperature curves with matplotlib to show trends",
    "实验数据整理与可视化": "Lab Data Processing & Visualization",
    "用 Python 对多组实验测量数据进行整理、求平均值与误差分析，并生成图表，把枯燥的数据变成直观的结论，提升实验报告质量。": "Use Python to organize measurement data, compute averages and error analysis, and generate charts—turning raw data into clear conclusions.",
    "用 pandas 进行数据清洗与统计计算": "Data cleaning and statistics with pandas",
    "用 matplotlib 绘制折线图与柱状图": "Line and bar charts with matplotlib",
    "自动生成实验数据汇总表格": "Auto-generate lab data summary tables",

    "四路流水灯": "4-Channel Running LED",
    "🕒 2026.11　·　瑞萨 RA4M2mini 开发板": "🕒 2026.11 · Renesas RA4M2mini Board",
    "基于瑞萨 RA4M2mini 开发板的 GPIO 控制实验。通过程序控制四个 LED 依次点亮与熄灭，实现循环流水效果，并在开发板上完成硬件接线与实测验证。": "GPIO control experiment on the Renesas RA4M2mini board. Program four LEDs to light in sequence for a running effect, with hardware wiring and real-board verification.",
    "在瑞萨 RA4M2mini 开发板上完成 LED 与限流电阻的电路连接": "Wire LEDs and current-limiting resistors on the RA4M2mini board",
    "编写延时函数与移位控制逻辑，实现多种流水点亮模式": "Write delay functions and shift logic for multiple running patterns",
    "下载程序到开发板实测，验证了硬件电路与程序逻辑的正确性": "Download to the board and verify circuit and logic correctness",
    "实验实录 · 瑞萨 RA4M2mini 四路流水灯（约 1 分 45 秒）": "Demo video · Renesas RA4M2mini running LED (~1 min 45 s)",

    "LED 按键控制电路实验（项目2）": "LED Button Control Circuit (Project 2)",
    "🕒 2026.11　·　控制瑞萨板 LED 闪烁": "🕒 2026.11 · Renesas board LED blinking",
    "在瑞萨开发板基础上完成的按键控制 LED 实验，通过硬件电路实现人机交互。": "A button-controlled LED experiment on the Renesas board, implementing human-machine interaction via hardware.",
    "目标": "Goal", "：实现按键按下点亮 LED，松开熄灭": ": press to light LED, release to turn off",
    "我的工作": "My work", "：看懂原理图，独立完成接线、排查虚接等故障，验证电路逻辑": ": read schematics, wired independently, fixed loose contacts, verified logic",
    "收获": "Takeaway", "：理解限流电阻作用，学会基础硬件调试": ": understood current-limiting resistors, learned basic hardware debugging",
    "实验实录 · 控制瑞萨板 LED 闪烁（约 1 分 33 秒）": "Demo video · Renesas board LED blinking (~1 min 33 s)",

    "▶ 在线试玩": "▶ Play Online",
    "《深夜实验：串口异闻录》恐怖解谜互动游戏": "\"Midnight Lab: Serial Port Anomaly\" Horror Puzzle Game",
    "23:47，薛导发来排错任务。屏幕随即乱码，错误弹窗层层叠起，右上角的眼球一眨不眨。答对三题才能逃离，答错，整页文字将彻底崩坏。": "At 23:47, the advisor sends an urgent debugging task. The screen glitches, error pop-ups stack up, and an eye in the corner never blinks. Answer three questions correctly to escape—get one wrong and the whole page collapses into chaos.",
    "用 HTML / CSS 搭建故障风界面、层叠报错弹窗与动态眼球元素": "Build a glitch-style UI, stacked error pop-ups and animated eye elements with HTML / CSS",
    "用 JavaScript 实现三题排错解谜、乱码文字崩坏与多结局分支": "Implement three-question debugging puzzles, text corruption and multiple endings with JavaScript",
    "用 Web Audio 合成氛围音效，部署到 GitHub Pages 可直接在线游玩": "Synthesize atmospheric audio with Web Audio and deploy on GitHub Pages for instant play",
    "在线试玩 ↗ https://jiezouyubulushi.github.io/scarygame/": "Play online ↗ https://jiezouyubulushi.github.io/scarygame/",

    "简易数字电压表": "Simple Digital Voltmeter",
    "基于单片机 ADC 模块的电压采集实验。将模拟电压转换为数字量，并在数码管上实时显示测量值，练习了 A/D 转换与显示驱动。": "Voltage acquisition using the MCU ADC module. Convert analog voltage to digital and display on a 7-segment display, practicing A/D conversion and display driving.",
    "理解 ADC 采样原理与参考电压设置": "Understand ADC sampling principles and reference voltage settings",
    "编写数码管动态扫描显示程序": "Write dynamic-scanning display program for 7-segment displays",
    "对比万用表实测值，误差控制在合理范围": "Compare with multimeter readings, keeping error within a reasonable range",

    "个人简历静态网页": "Static Resume Website",
    "🕒 2026.11　·　HTML + CSS、GitHub Pages": "🕒 2026.11 · HTML + CSS, GitHub Pages",
    "搭建的线上个人简历站点，四个独立页面互相跳转，已通过 GitHub Pages 部署到公网，可直接访问。": "An online resume site with four interlinked pages, deployed via GitHub Pages for public access.",
    "：搭建线上个人简历站点，支持多页面跳转，可公网访问": ": build an online resume with multi-page navigation and public access",
    "：编写页面结构、调整样式、处理图片路径，部署到 GitHub Pages 解决 404 问题": ": wrote structure, adjusted styles, handled image paths, deployed and fixed 404 errors",
    "：掌握静态网页基础、理解相对路径、学会 GitHub 仓库管理与 Pages 部署": ": mastered static web basics, relative paths, GitHub repo management and Pages deployment",
    "访问在线简历 ↗ https://jiezouyubulushi.github.io/resume/": "View online resume ↗ https://jiezouyubulushi.github.io/resume/",
    "对项目或合作感兴趣？欢迎联系我。": "Interested in my projects or collaboration? Feel free to contact me.",
    "查看联系方式 →": "Contact Me →",

    /* 联系页 */
    "欢迎联系我": "Get In Touch",
    "无论是关于项目、学习，还是简单的交流，都欢迎通过以下方式找到我。": "Whether about projects, study or just a chat, feel free to reach me below.",
    "复制": "Copy", "School / Class / Major": "School / Class / Major",
    "昆明理工大学 · 电子261班 · 电子信息工程": "KMUST · Class 261 · Electronic Engineering",
    "校园 · 中国": "Campus · China",
    "期待与你交流": "Looking Forward to Connecting",
    "如果你也喜欢电子制作、单片机或 Python 编程，或者想交流学习心得，欢迎发邮件给我。我会尽快回复。": "If you also enjoy electronics, microcontrollers or Python, or want to share learning experiences, email me. I'll reply soon.",
    "发送邮件 →": "Send Email →", "← 返回首页": "← Back to Home",
    "© 2026 李雅婷 · 昆明理工大学 · 电子信息工程 · 电子261班": "© 2026 Li Yating · KMUST · Electronic Engineering · Class 261",

    /* 补充：strong 片段 / 标签 / 时间 / 注释 / 视频提示 */
    "会用": "Proficient in ",
    "搭建模拟电路、数字电路仿真，看懂波形": " for analog/digital circuit simulation, read waveforms",
    "您的浏览器不支持视频播放，请下载后查看。": "Your browser does not support video. Please download to view.",
    "// 四路流水灯核心逻辑（瑞萨 RA4M2mini）": "// 4-channel running LED logic (Renesas RA4M2mini)",
    "// 依次点亮第 i 个 LED": "// light up the i-th LED in turn",
    "🕒 2026.11 · 控制瑞萨板 LED 闪烁": "🕒 2026.11 · Renesas board LED blinking",
    "🕒 2026.11 · 瑞萨 RA4M2mini 开发板": "🕒 2026.11 · Renesas RA4M2mini Board",
    "联系方式": "Contact", "恐怖解谜": "Horror Puzzle", "相对路径": "Relative Paths",
    "《深夜实验：串口异闻录》恐怖解谜互动游戏封面": "\"Midnight Lab: Serial Port Anomaly\" Horror Puzzle Game cover",
    "ADC采样": "ADC Sampling", "GPIO控制": "GPIO Control", "数据分析": "Data Analysis",
    "数码管": "7-Segment", "单片机": "MCU", "瑞萨RA4M2mini": "Renesas RA4M2mini",
    "面包板": "Breadboard", "LED灯": "LED", "电阻": "Resistor", "按键": "Button", "杜邦线": "Jumper Wires"
  };

  var origText = new WeakMap();   // 文本节点 -> 原文
  var origAttr = new WeakMap();   // 元素 -> {attr: 原文}
  var STORE_KEY = "resumeLang";
  var currentLang = localStorage.getItem(STORE_KEY) || "zh";

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function walk(node, toEn) {
    if (!node) return;
    if (node.nodeType === 3) {
      var raw = node.nodeValue;
      var key = norm(raw);
      if (!key) return;
      if (toEn) {
        if (!origText.has(node)) origText.set(node, raw);
        var en = DICT[key];
        if (en) {
          var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
          node.nodeValue = lead + en + trail;
        }
      } else if (origText.has(node)) {
        node.nodeValue = origText.get(node);
      }
      return;
    }
    if (node.nodeType === 1) {
      if (node.nodeName === "SCRIPT" || node.nodeName === "STYLE") return;
      if (node.classList && node.classList.contains("lang-switch")) return;
      ["alt", "placeholder"].forEach(function (attr) {
        var v = node.getAttribute(attr);
        if (!v) return;
        if (toEn) {
          if (!origAttr.has(node)) origAttr.set(node, {});
          var bag = origAttr.get(node);
          if (!(attr in bag)) bag[attr] = v;
          var en = DICT[norm(v)];
          if (en) node.setAttribute(attr, en);
        } else if (origAttr.has(node) && attr in origAttr.get(node)) {
          node.setAttribute(attr, origAttr.get(node)[attr]);
        }
      });
      var c = node.firstChild;
      while (c) { var n = c.nextSibling; walk(c, toEn); c = n; }
    }
  }

  function titleZh() {
    var m = { "index.html": "李雅婷 · 个人简历 | 电子信息工程", "about.html": "关于我 · 李雅婷 | 个人简历",
      "projects.html": "项目作品 · 李雅婷 | 个人简历", "contact.html": "联系方式 · 李雅婷 | 个人简历" };
    return m[location.pathname.split("/").pop()] || "李雅婷 · 个人简历";
  }
  function titleEn() {
    var m = { "index.html": "Li Yating · Resume | Electronic Engineering", "about.html": "About · Li Yating | Resume",
      "projects.html": "Projects · Li Yating | Resume", "contact.html": "Contact · Li Yating | Resume" };
    return m[location.pathname.split("/").pop()] || "Li Yating · Resume";
  }

  function updateBtn() {
    var btn = document.querySelector(".lang-switch");
    if (!btn) return;
    btn.querySelector(".zh").classList.toggle("active", currentLang === "zh");
    btn.querySelector(".en").classList.toggle("active", currentLang === "en");
  }

  function applyLang(lang) {
    var toEn = lang === "en";
    walk(document.body, toEn);
    document.documentElement.lang = toEn ? "en" : "zh-CN";
    document.title = toEn ? titleEn() : titleZh();
    localStorage.setItem(STORE_KEY, lang);
    currentLang = lang;
    updateBtn();
    // 通知联系页复制按钮更新文案
    if (window.onLangChange) window.onLangChange(lang);
  }

  function createSwitch() {
    var nav = document.querySelector(".nav-inner");
    if (!nav) return;
    var btn = document.createElement("button");
    btn.className = "lang-switch";
    btn.type = "button";
    btn.title = "切换语言 / Switch language";
    btn.innerHTML = '<span class="lang-opt zh">中</span><span class="lang-sep">/</span><span class="lang-opt en">EN</span>';
    btn.addEventListener("click", function () {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });
    nav.appendChild(btn);
    updateBtn();
  }

  function init() {
    createSwitch();
    if (currentLang === "en") applyLang("en");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
