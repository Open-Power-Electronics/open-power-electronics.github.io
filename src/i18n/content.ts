import type { NavLinkId } from "@/content/site.ts"
import type { SchoolId } from "@/content/team.ts"

export type Lang = "en" | "zh"
const licenseId = "Apache-2.0"

export const foundations = [
  { name: "KiCad", icon: "/technology/kicad-mono.svg" },
  { name: "Open CASCADE", icon: "/technology/opencascade.png" },
  { name: "ngspice", icon: "/technology/ngspice-mono.png" },
  { name: "Pulsim", icon: "/technology/pulsim-mono.svg" },
  { name: "Gmsh", icon: "/technology/gmsh-mono.png" },
  { name: "Elmer", icon: "/technology/elmer-mono.png" },
  { name: "Git", icon: "/technology/git.svg" },
] as const

export type Foundation = (typeof foundations)[number]["name"]

// Group phrases when a line break inside a term would change how the copy reads.
export type Prose = string | readonly string[]
type Step = { chapter: string; caption: Prose }
type Term = { name: string; body: Prose }

export type Content = {
  meta: { title: string }
  nav: Record<NavLinkId, string> & { github: string; organizationStars: string; menu: string; languageName: string; switchLang: string; primaryLabel: string; footerLabel: string }
  hero: {
    openSource: string
    latestRelease: string
    titleMain: string
    titleFor?: string
    titleDomain: string
    titleRole: string
    download: string
  }
  downloadDialog: {
    title: string
    close: string
    loading: string
    unavailable: string
    choose: string
    debian: string
    linuxRequirement: string
    confirm: string
    releases: string
  }
  film: { title: string; caption: string; play: string }
  workspace: { title: string; lede: Prose; imageAlt: string; parts: readonly Term[] }
  workflow: { title: string; lede: Prose; steps: readonly Step[] }
  agents: {
    title: string
    lede: Prose
    architecture: {
      title: string
      description: Prose
      agent: string
      human: string
      context: string
      gui: string
      api: string
      core: Term
      plugins: Term
    }
  }
  plugins: {
    title: string
    lede: Prose
    thermal: Term
    spice: Term
    pulsim: Term
    powerIntegrity: Term
    emc: Term
    parasitics: Term
    skill: Term
    yours: { name: string; run: string; reset: string; output: string; ready: string }
  }
  team: {
    title: string
    lede: Prose
    core: string
    institutions: string
    schoolNames: Record<SchoolId, readonly [string, string]>
  }
  closing: {
    platformsLabel: string
    downloads: string
  }
  footer: {
    license: string
    talentLab: string
    tueEes: string
    foundations: string
  }
}

const en: Content = {
  meta: { title: "OpenPE · AI-Native Workbench for Power Electronics Engineers" },
  nav: {
    workspace: "Workspace",
    workflow: "Workflow",
    agents: "Agents",
    plugins: "Plugins",
    team: "Team",
    powerPelican: "Power-Pelican",
    github: "GitHub",
    organizationStars: "Total stars across public repositories",
    menu: "Menu",
    languageName: "中文",
    switchLang: "Switch to Chinese (中文)",
    primaryLabel: "Primary navigation",
    footerLabel: "Footer navigation",
  },
  hero: {
    openSource: "Open Source",
    latestRelease: "Latest release",
    titleMain: "AI-Native Workbench",
    titleFor: "for",
    titleDomain: "Power Electronics",
    titleRole: "Engineers",
    download: "Download",
  },
  downloadDialog: {
    title: "Download OpenPE",
    close: "Close",
    loading: "Checking available installers…",
    unavailable: "Couldn’t load installers.",
    choose: "Choose an installer",
    debian: "Debian",
    linuxRequirement: "Requires glibc 2.41+",
    confirm: "Confirm download",
    releases: "GitHub Releases",
  },
  film: {
    title: "Watch the workflow",
    caption: "EMC Flyback",
    play: "Play the demo",
  },
  workspace: {
    title: "Design alongside your Agent",
    lede: "Chat with your Agent on the left. On the right, switch between Schematic, Layout, Assembly and Source. Select a marker to explore the workspace.",
    imageAlt: "EMC Flyback in OpenPE with the Agent sidebar on the left, the PCB in the center and properties for transformer T1 on the right",
    parts: [
      { name: "Agent sidebar", body: "Show or hide chat with the top-left button. Your draft stays in place." },
      { name: "Message your Agent", body: "Ask about the circuit or request an edit." },
      { name: "Design workspace", body: "Edit the schematic, PCB and 3D assembly directly in your original project files." },
      { name: "Properties", body: "Inspect or edit the selection." },
      { name: "Layout plugins", body: "Check PCB temperature, parasitics, EMC risks and power integrity." },
    ],
  },
  workflow: {
    title: "From schematic to assembly",
    lede: "Follow the EMC Flyback project across three editors. Edit directly or ask your Agent for help at any step.",
    steps: [
      {
        chapter: "Schematic",
        caption: "After tuning R15, VOUT stays within ±1% of 12 V over the last 2 ms of the SPICE transient.",
      },
      {
        chapter: "Layout",
        caption: "Press Tab to accept the placement preview. Board annotations attach screenshots and comments to your next message.",
      },
      {
        chapter: "Assembly",
        caption: "Inspect the populated PCB in 3D, then model the enclosure, mounting posts and clear lid around it.",
      },
    ],
  },
  agents: {
    title: "Choose your Agent",
    lede: "Select a local CLI in Settings → Agents. In Review mode, you decide which edits to apply. Your provider receives the prompts and context you send.",
    architecture: {
      title: "OpenPE architecture",
      description: "The Agent receives context from the open project. The GUI and Agent use the same API to access Core and plugins.",
      agent: "Agent",
      human: "Human",
      context: "Context Management",
      gui: "GUI",
      api: "Uniform API",
      core: { name: "Core", body: "Project editing and undo" },
      plugins: { name: "Plugins", body: "Simulation, analysis and guidance" },
    },
  },
  plugins: {
    title: "Extend your workbench",
    lede: "Seven built-in plugins cover circuit simulation, PCB analysis and layout guidance. You can also install local JavaScript plugins.",
    thermal: {
      name: "Layout Thermal",
      body: "Estimate steady-state PCB temperatures with Gmsh and Elmer.",
    },
    spice: {
      name: "SPICE",
      body: "Run ngspice transients and inspect voltage and current waveforms.",
    },
    pulsim: {
      name: "Pulsim",
      body: "Simulate switching circuits with sampled control loops and PWM.",
    },
    powerIntegrity: {
      name: "Power Integrity",
      body: "Map DC voltage drop and current density on the PCB.",
    },
    emc: {
      name: "EMC Analysis",
      body: "Review PCB geometry for EMC risks.",
    },
    parasitics: {
      name: "Layout Parasitics",
      body: "Extract pad-to-pad DC resistance and partial inductance.",
    },
    skill: {
      name: "PE Layout Skill",
      body: "Give your Agent guidance on PCB placement, routing and review.",
    },
    yours: {
      name: "Your plugin",
      run: "Run",
      reset: "Reset",
      output: "Sample output",
      ready: "Run to count schematic components.",
    },
  },
  team: {
    title: "The OpenPE team",
    lede: "OpenPE is developed by contributors from leading universities around the world.",
    core: "Authors",
    institutions: "Universities",
    schoolNames: {
      berkeley: ["University of", "California, Berkeley"],
      ucla: ["University of", "California, Los Angeles"],
      mit: ["Massachusetts", "Institute of Technology"],
      glasgow: ["University of", "Glasgow"],
      eindhoven: ["Eindhoven University", "of Technology"],
      westlake: ["Westlake", "University"],
    },
  },
  closing: {
    platformsLabel: "Runs on",
    downloads: "Total downloads",
  },
  footer: {
    license: `${licenseId} · © 2026 OpenPE contributors`,
    talentLab: "Westlake University TalentLab",
    tueEes: "TU/e Electrical Energy Systems",
    foundations: "Built with open source",
  },
}

const zh: Content = {
  meta: { title: "OpenPE · 电力电子工程师的 AI 原生工作台" },
  nav: {
    workspace: "工作区",
    workflow: "工作流",
    agents: "Agent",
    plugins: "插件",
    team: "团队",
    powerPelican: "Power-Pelican",
    github: "GitHub",
    organizationStars: "组织公开仓库星标总数",
    menu: "菜单",
    languageName: "English",
    switchLang: "切换到英文 (English)",
    primaryLabel: "主导航",
    footerLabel: "页脚导航",
  },
  hero: {
    openSource: "开源",
    latestRelease: "最新版本",
    titleMain: "AI 原生工作台",
    titleDomain: "电力电子",
    titleRole: "工程师的",
    download: "下载",
  },
  downloadDialog: {
    title: "下载 OpenPE",
    close: "关闭",
    loading: "正在查找安装包…",
    unavailable: "暂时无法获取安装包。",
    choose: "选择安装包",
    debian: "Debian",
    linuxRequirement: "需要 glibc 2.41+",
    confirm: "确认下载",
    releases: "查看所有版本",
  },
  film: {
    title: "工作流演示",
    caption: "EMC Flyback",
    play: "播放演示",
  },
  workspace: {
    title: "与 Agent 协作设计",
    lede: [
      "在左侧与 Agent 对话，",
      "在右侧编辑原理图、",
      "PCB 布局、",
      "整板装配和原始工程文件。",
      "点击图中标记，",
      "了解各区域的用途。",
    ],
    imageAlt: "OpenPE 中的 EMC Flyback 工程，左侧是 Agent 侧栏，中间是 PCB 布局，右侧显示变压器 T1 的属性",
    parts: [
      { name: "Agent 侧边栏", body: ["点击左上角的按钮", "收起或展开对话。", "草稿会保留。"] },
      { name: "给 Agent 发消息", body: ["询问电路原理，", "或提出修改请求。"] },
      { name: "设计工作区", body: ["在 Schematic、", "Layout、", "Assembly 和 Source ", "之间切换。"] },
      { name: "属性面板", body: "查看或编辑所选对象。" },
      { name: "布局插件", body: ["查看 PCB 温度、", "寄生参数、", "EMC 风险和电源完整性。"] },
    ],
  },
  workflow: {
    title: "从原理图到整板装配",
    lede: ["以 EMC Flyback 为例，", "在同一个工程中完成电路仿真、", "PCB 布局和整板装配。", "每一步都可以自己动手，", "也可以请 Agent 协助。"],
    steps: [
      {
        chapter: "原理图",
        caption: ["调整 R15 后，", "在 SPICE 瞬态仿真的最后 2 ms 内，", "VOUT 保持在 12 V ±1% 范围内。"],
      },
      {
        chapter: "PCB 布局",
        caption: ["按 Tab 确认预览中的元件位置，", "然后在板上添加批注。", "截图和批注会随下一条消息发给 Agent。"],
      },
      {
        chapter: "整板装配",
        caption: ["在三维视图中查看装好元器件的 PCB，", "再为它设计外壳、", "安装柱和透明盖板。"],
      },
    ],
  },
  agents: {
    title: "选择你的 Agent",
    lede: [
      "在 Settings → Agents 中选择本机的命令行工具。",
      "在 Review（审阅）模式下，",
      "由你决定应用哪些修改。",
      "服务商会收到你发送的提示词和上下文。",
    ],
    architecture: {
      title: "OpenPE 架构",
      description: ["Agent 获取当前工程的上下文。", "图形界面和 Agent 通过统一 API 调用核心与插件。"],
      agent: "Agent",
      human: "用户",
      context: "上下文管理",
      gui: "图形界面",
      api: "统一 API",
      core: { name: "核心", body: "工程编辑与撤销" },
      plugins: { name: "插件", body: ["仿真、分析", "与设计指导"] },
    },
  },
  plugins: {
    title: "扩展工作台",
    lede: [
      "七款内置插件涵盖电路仿真、",
      "PCB 分析和布局指导。",
      "也可以安装本地 JavaScript 插件。",
    ],
    thermal: {
      name: "Layout Thermal",
      body: ["用 Gmsh 和 Elmer ", "估算 PCB 稳态温度分布。"],
    },
    spice: {
      name: "SPICE",
      body: ["运行 ngspice 瞬态仿真，", "查看电压和电流波形。"],
    },
    pulsim: {
      name: "Pulsim",
      body: ["为开关电路配置采样控制环路和 PWM，", "运行闭环仿真。"],
    },
    powerIntegrity: {
      name: "Power Integrity",
      body: ["查看 PCB 上的直流压降", "和电流密度分布。"],
    },
    emc: {
      name: "EMC Analysis",
      body: ["审查 PCB 几何结构，", "排查 EMC 风险。"],
    },
    parasitics: {
      name: "Layout Parasitics",
      body: ["提取两个焊盘之间的", "直流电阻和部分电感。"],
    },
    skill: {
      name: "PE Layout Skill",
      body: ["为 Agent 提供 PCB ", "布局、布线和审查指导。"],
    },
    yours: {
      name: "自定义插件",
      run: "运行",
      reset: "重置",
      output: "示例输出",
      ready: "点击运行，统计原理图中的元件数量。",
    },
  },
  team: {
    title: "OpenPE 团队",
    lede: ["来自全球多所高校的贡献者", "共同开发了 OpenPE。"],
    core: "作者",
    institutions: "院校",
    schoolNames: {
      berkeley: ["加州大学", "伯克利分校"],
      ucla: ["加州大学", "洛杉矶分校"],
      mit: ["麻省", "理工学院"],
      glasgow: ["格拉斯哥", "大学"],
      eindhoven: ["埃因霍温", "理工大学"],
      westlake: ["西湖", "大学"],
    },
  },
  closing: {
    platformsLabel: "支持系统",
    downloads: "累计下载",
  },
  footer: {
    license: `${licenseId} · © 2026 OpenPE 贡献者`,
    talentLab: "西湖大学 TalentLab",
    tueEes: "TU/e 电能系统研究组",
    foundations: "基于开源技术",
  },
}

export const closingCopy = {
  line1: "What will you",
  power: "Power",
  between: " next, ",
  engineer: "Engineer",
} as const

export const content: Record<Lang, Content> = { en, zh }
