// Structured course data for 《蓝桥杯单片机零基础入门》

window.COURSE_DATA = {
  sections: [
    { id: "sec-01", num: "01", title: "封面", short: "封面" },
    { id: "sec-02", num: "02", title: "什么是单片机", short: "单片机" },
    { id: "sec-03", num: "03", title: "为什么参加蓝桥杯", short: "竞赛价值" },
    { id: "sec-04", num: "04", title: "蓝桥杯获奖比例", short: "获奖比例" },
    { id: "sec-05", num: "05", title: "认识竞赛开发板", short: "开发板" },
    { id: "sec-06", num: "06", title: "编程用什么语言", short: "C语言" },
    { id: "sec-07", num: "07", title: "安装什么软件", short: "开发软件" },
    { id: "sec-08", num: "08", title: "什么是烧录", short: "烧录流程" },
    { id: "sec-09", num: "09", title: "比赛形式与试卷结构", short: "赛制试卷" },
    { id: "sec-10", num: "10", title: "考场流程与训练工具", short: "考场与4T" },
    { id: "sec-11", num: "11", title: "全年备赛时间线", short: "备赛规划" }
  ],

  boardModules: [
    {
      id: "mcu",
      name: "IAP15F2K61S2",
      category: "主控芯片",
      summary: "整块开发板的核心大脑，负责运行C语言程序并调度所有外设。",
      detail: "往届蓝桥杯单片机竞赛常见主控芯片（STC 15系列增强型8051内核），内置Flash程序存储器与RAM，配合74HC138译码器与74HC573锁存器控制各外设。注：不同届次硬件平台可能调整，以当届正式文件为准。",
      coords: { x: 268, y: 156, w: 158, h: 112 }
    },
    {
      id: "led",
      name: "LED",
      category: "输出指示",
      summary: "灯光控制，用于状态提示与基础IO输出训练。",
      detail: "由8颗发光二极管（L1–L8）组成，通过锁存器控制对应端口电平高低变化，实现点亮、熄灭、流水灯及系统工作状态指示。",
      coords: { x: 46, y: 58, w: 162, h: 52 }
    },
    {
      id: "seg",
      name: "数码管",
      category: "数字显示",
      summary: "数字显示，用于实时呈现温度、时间、频率或电压数值。",
      detail: "两位一体或四位一体拼装的8位七段数码管（动态扫描驱动），能够清晰显示数字、小数点与部分字母符号，是竞赛中最主要的实时数据显示界面。",
      coords: { x: 230, y: 48, w: 236, h: 72 }
    },
    {
      id: "buzzer",
      name: "蜂鸣器",
      category: "声音提示",
      summary: "声音提示，用于按键反馈或越限报警。",
      detail: "圆柱形无源/有源蜂鸣器配合ULN2003驱动芯片发声，当传感器采集值超过设定阈值或操作触发时，发出提示音或报警音。",
      coords: { x: 500, y: 48, w: 152, h: 74 }
    },
    {
      id: "relay",
      name: "继电器",
      category: "开关控制",
      summary: "控制通断，模拟控制外部强电或执行机构的开关动作。",
      detail: "利用小电流控制大电流回路的电磁开关。当温度、光照或液位满足条件时，单片机通过驱动芯片控制继电器吸合或断开。",
      coords: { x: 500, y: 136, w: 152, h: 92 }
    },
    {
      id: "ds18b20",
      name: "DS18B20",
      category: "温度采集",
      summary: "温度采集，单总线数字温度传感器。",
      detail: "TO-92封装高精度数字温度传感器，仅需一根单总线数据线即可与单片机通信，直接输出数字温度值，常用于恒温控制与环境监测赛题。",
      coords: { x: 46, y: 128, w: 162, h: 56 }
    },
    {
      id: "ds1302",
      name: "DS1302",
      category: "时钟管理",
      summary: "时钟管理，实时时钟芯片（RTC）。",
      detail: "可精确记录年、月、日、时、分、秒，配合32.768kHz晶振与备用电池独立走时，广泛用于电子钟、定时触发与数据记录。",
      coords: { x: 46, y: 198, w: 162, h: 66 }
    },
    {
      id: "key",
      name: "按键",
      category: "人机输入",
      summary: "接收操作，用于界面切换、参数加减与模式控制。",
      detail: "4×4矩阵按键（S4–S19，可跳线配置为独立按键）。单片机通过扫描引脚电平变化识别短按、长按等用户操作，是人机交互最核心的输入方式。",
      coords: { x: 46, y: 278, w: 198, h: 124 }
    },
    {
      id: "eeprom",
      name: "EEPROM",
      category: "数据保存",
      summary: "数据保存，掉电后参数依然不会丢失。",
      detail: "常用型号如AT24C02（I2C总线接口），用于保存用户设定的阈值、历史极值或次数统计，开发板断电重启后仍可读取。",
      coords: { x: 266, y: 298, w: 162, h: 102 }
    },
    {
      id: "pcf8591",
      name: "PCF8591",
      category: "模数/数模转换",
      summary: "AD/DA转换，连接模拟信号与数字世界。",
      detail: "通过I2C总线通信，可将光敏电阻、滑动变阻器（Rb2）等连续变化的模拟电压转换为数字量（AD），或输出模拟电压信号（DA）。",
      coords: { x: 454, y: 254, w: 198, h: 148 }
    }
  ],

  cModules: {
    led: {
      title: "LED.c — 灯光控制模块",
      desc: "通过一维数组直接记录指定编号 LED 的亮灭状态",
      code: `<span class="tok-cmt">// 控制指定编号的 LED 亮灭（1：点亮，0：熄灭）</span>
<span class="tok-kw">void</span> <span class="tok-fn">LED_Set</span>(<span class="tok-type">unsigned char</span> num, <span class="tok-type">unsigned char</span> state)
{
    <span class="tok-hi">LED_Buf[num] = state;</span> <span class="tok-cmt">// 直接记录对应编号指示灯的状态</span>
}`
    },
    key: {
      title: "Key.c — 按键检测模块",
      desc: "扫描按键引脚电平并返回按下的键值，供主程序切换界面或调整参数",
      code: `<span class="tok-cmt">// 扫描按键并返回按下的键值</span>
<span class="tok-type">unsigned char</span> <span class="tok-fn">Key_Scan</span>(<span class="tok-kw">void</span>)
{
    <span class="tok-hi"><span class="tok-kw">if</span> (P3_0 == <span class="tok-num">0</span>) <span class="tok-kw">return</span> <span class="tok-num">7</span>;</span> <span class="tok-cmt">// 检测到 S7 按下</span>
    <span class="tok-hi"><span class="tok-kw">if</span> (P3_1 == <span class="tok-num">0</span>) <span class="tok-kw">return</span> <span class="tok-num">6</span>;</span> <span class="tok-cmt">// 检测到 S6 按下</span>
    <span class="tok-kw">return</span> <span class="tok-num">0</span>;                <span class="tok-cmt">// 无按键按下</span>
}`
    },
    display: {
      title: "Display.c — 数码管显示模块",
      desc: "将采集到的温度或状态数值拆分为十位与个位，写入数码管显示缓存",
      code: `<span class="tok-cmt">// 将温度数值拆分写入数码管显示缓存</span>
<span class="tok-kw">void</span> <span class="tok-fn">Display_Temp</span>(<span class="tok-type">unsigned char</span> temp)
{
    <span class="tok-hi">Seg_Buf[<span class="tok-num">6</span>] = temp / <span class="tok-num">10</span>;</span> <span class="tok-cmt">// 十位</span>
    <span class="tok-hi">Seg_Buf[<span class="tok-num">7</span>] = temp % <span class="tok-num">10</span>;</span> <span class="tok-cmt">// 个位</span>
}`
    },
    main: {
      title: "main.c — 主程序调度模块",
      desc: "在主循环中按顺序调用各功能模块，使整体程序结构清晰易读",
      code: `<span class="tok-kw">void</span> <span class="tok-fn">main</span>(<span class="tok-kw">void</span>)
{
    <span class="tok-kw">while</span> (<span class="tok-num">1</span>) {
        <span class="tok-hi">key = Key_Scan();</span>       <span class="tok-cmt">// 读按键</span>
        <span class="tok-hi">temp = Read_Temp();</span>     <span class="tok-cmt">// 采温度</span>
        Display_Temp(temp);     <span class="tok-cmt">// 刷显示</span>
    }
}`
    }
  },

  softwareTools: {
    keil: {
      name: "Keil uVision",
      role: "程序编写与编译环境（IDE）",
      badge: "写代码 · 编工程 · 生成HEX",
      windowTitle: "Keil uVision5 — Project: Lanqiao_Demo.uvproj",
      features: [
        "编写符合嵌入式规范的C语言程序",
        "管理工程文件结构（main.c、驱动模块、头文件）",
        "对源代码进行语法检查与编译",
        "生成可写入单片机的标准 HEX 可执行文件"
      ],
      note: "Keil 是一款通用嵌入式集成开发环境，负责把人类可读的 C 语言代码“翻译”为机器可执行的 HEX 文件。"
    },
    stclsp: {
      name: "STC-ISP",
      role: "STC芯片烧录与辅助工具",
      badge: "选芯片 · 载HEX · 下载到板卡",
      windowTitle: "STC-ISP — STC MCU Download Utility",
      features: [
        "选择对应的STC单片机芯片型号（如 IAP15F2K61S2）",
        "加载 Keil 编译生成的 HEX 文件",
        "配置串口号（需CH340等驱动支持）与下载选项",
        "将程序通过串口写入单片机芯片内部",
        "辅助生成部分定时器初值与软件延时代码"
      ],
      note: "注意区分三者概念：STC 是单片机芯片品牌；Keil 是编写与编译代码的软件；STC-ISP 是专门用于将程序下载进 STC 芯片的烧录工具。"
    }
  },

  flashSteps: [
    {
      id: "code",
      step: "01",
      title: "编写C代码",
      short: "在 Keil 中完成业务逻辑与驱动代码",
      detail: "开发者使用C语言编写初始化、按键扫描、传感器读取与控制逻辑（.c / .h 文件）。"
    },
    {
      id: "compile",
      step: "02",
      title: "Keil编译",
      short: "检查语法并将C语言翻译为机器码",
      detail: "点击 Build / Rebuild，编译器检查语法错误与警告，将高级语言转换为单片机可识别的二进制指令。"
    },
    {
      id: "hex",
      step: "03",
      title: "生成HEX文件",
      short: "烧录流程的核心桥梁文件",
      detail: "编译通过后输出 .hex 文件（十六进制机器码格式）。需在 Keil 工程设置中勾选 Create HEX File。"
    },
    {
      id: "download",
      step: "04",
      title: "STC-ISP下载",
      short: "经由 USB转串口驱动（如CH340）写入芯片",
      detail: "电脑端安装 CH340 等 USB 转串口驱动后，STC-ISP 通过数据线将 HEX 文件写入单片机内部的非易失性存储器中。"
    },
    {
      id: "run",
      step: "05",
      title: "单片机执行程序",
      short: "断电重启后依然按新程序自动运行",
      detail: "烧录完成并复位后，单片机主控芯片从头开始执行写入的指令，点亮LED、刷新数码管并响应传感器输入。"
    }
  ],

  timeline: [
    {
      id: "p1",
      date: "10—12月",
      name: "起步期",
      kind: "prep",
      kindLabel: "报名 + 基础起步",
      tag: "官网注册报名 · 建立硬件手感",
      tasks: [
        "关注官网及学院通知，完成竞赛注册报名",
        "熟悉开发板硬件分布，配置 Keil uVision 与 STC-ISP 开发环境",
        "完成 LED、数码管、独立/矩阵按键等基础模块训练"
      ],
      outcome: "完成报名并独立搭建开发环境，能够编写基础输入输出程序并烧录验证。"
    },
    {
      id: "p2",
      date: "1月",
      name: "夯实期",
      kind: "prep",
      kindLabel: "核心外设突破",
      tag: "定时器与传感器 · 逐个击破",
      tasks: [
        "掌握定时器中断原理，建立非阻塞定时思维",
        "完成 DS18B20 温度传感器、DS1302 时钟芯片驱动训练",
        "学习 PCF8591 AD/DA 转换与 EEPROM 掉电存储"
      ],
      outcome: "熟练掌握竞赛高频外设模块的独立驱动与稳定数据读取。"
    },
    {
      id: "p3",
      date: "2月",
      name: "进阶期",
      kind: "prep",
      kindLabel: "系统联动训练",
      tag: "多模块联动 · 界面状态机",
      tasks: [
        "开展多模块联动训练（采集 + 显示 + 报警 + 开关控制）",
        "攻克短按、长按等复杂按键逻辑处理",
        "掌握多界面切换状态机架构设计"
      ],
      outcome: "具备将零散外设模块组合成完整小型控制系统的架构能力。"
    },
    {
      id: "p4",
      date: "3月",
      name: "真题冲刺期",
      kind: "prep",
      kindLabel: "真题与模板固化",
      tag: "历年省赛真题 · 个人代码模板",
      tasks: [
        "系统开展历年省赛真题训练（往届参考）",
        "进行完整综合题限时练习，锻炼需求拆解与排错速度",
        "整理并固化一套稳定可靠的个人底层代码模板"
      ],
      outcome: "形成稳定的考场编程节奏与快速定位 Bug 的实战能力。"
    },
    {
      id: "p5",
      date: "4月中上旬",
      name: "省级选拔赛",
      kind: "event",
      kindLabel: "重要赛事节点 · 省赛",
      tag: "4月实战检验期 · 全真模拟迎战省赛",
      tasks: [
        "进行全真模拟考试，严格把控5小时（往届参考）作答节奏",
        "使用 4T 训练平台开展薄弱模块专项训练与查漏补缺",
        "【4月中上旬】参加省级选拔赛（具体日期以当届官方通知为准）"
      ],
      outcome: "稳定发挥 85 分综合程序设计题核心实力，冲击省级一等奖晋级资格。"
    },
    {
      id: "p6",
      date: "6月上旬",
      name: "全国总决赛",
      kind: "event-final",
      kindLabel: "重要赛事节点 · 国赛",
      tag: "省赛一等奖晋级 · 巅峰对决",
      tasks: [
        "省赛一等奖获得者晋级全国总决赛备战阶段",
        "强化复杂多外设并发控制、边界条件与高精度时序稳定性训练",
        "【6月上旬】参加全国总决赛（具体日期以当届官方通知为准）"
      ],
      outcome: "全力冲击国家级一等奖/二等奖，兑现高水平 A2 类竞赛认可价值。"
    }
  ]
};
