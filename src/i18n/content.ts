import type { Chapter } from "@/content/site.ts"
import type { SchoolId } from "@/content/team.ts"

export type Lang = "en" | "zh"
const licenseId = "Apache-2.0"

// Group phrases when a line break inside a term would change how the copy reads.
export type Prose = string | readonly string[]
type Step = { chapter: string; caption: Prose }
type Term = { name: string; body: Prose }

export type Content = {
  meta: { title: string }
  nav: Record<Chapter, string> & { github: string; organizationStars: string; menu: string; switchLang: string; primaryLabel: string; footerLabel: string }
  hero: {
    openSource: string
    latestRelease: string
    foundations: string
    titleMain: string
    titleFor?: string
    titleDomain: string
    titleRole: string
    download: string
  }
  film: { title: string; caption: string; play: string }
  workspace: { title: string; lede: Prose; imageAlt: string; parts: readonly Term[] }
  workflow: { title: string; lede: Prose; steps: readonly Step[] }
  agents: {
    title: string
    lede: Prose
    more: string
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
    powerIntegrity: Term
    emc: Term
    parasitics: Term
    skill: Term
    yours: { name: string; run: string; reset: string }
  }
  closing: { platformsLabel: string }
  team: {
    title: string
    lede: Prose
    core: string
    institutions: string
    schoolNames: Record<SchoolId, readonly [string, string]>
  }
  footer: { license: string; talentLab: string; tueEes: string }
}

const en: Content = {
  meta: { title: "OpenPE · AI-Native Workbench for Power Electronics Engineer" },
  nav: {
    workspace: "Workspace",
    workflow: "Workflow",
    agents: "Agents",
    plugins: "Plugins",
    team: "Team",
    github: "GitHub",
    organizationStars: "Total stars across public repositories",
    menu: "Menu",
    switchLang: "Switch to Chinese",
    primaryLabel: "Primary navigation",
    footerLabel: "Footer navigation",
  },
  hero: {
    openSource: "Open Source",
    latestRelease: "Latest release",
    foundations: "Built with open source",
    titleMain: "AI-Native Workbench",
    titleFor: "for",
    titleDomain: "Power Electronics",
    titleRole: "Engineer",
    download: "Download",
  },
  film: {
    title: "Watch the workflow",
    caption: "EMC Flyback",
    play: "Play the demo",
  },
  workspace: {
    title: "Design alongside your Agent",
    lede: "Chat with your Agent on the left and edit the schematic, PCB layout, 3D assembly or native KiCad files on the right. Select a marker to explore the workspace.",
    imageAlt: "OpenPE with the Agent sidebar on the left and transformer T1 selected in the EMC Flyback layout",
    parts: [
      { name: "Agent sidebar", body: "Show or hide chat with the top-left button. Your draft stays in place." },
      { name: "Message your Agent", body: "Ask about the circuit or request an edit." },
      { name: "Design workspace", body: "Open Schematic, Layout, Assembly or Source." },
      { name: "Properties", body: "Inspect or edit the selection." },
      { name: "Layout plugins", body: "Check PCB temperature, parasitics, EMC risks and power integrity." },
    ],
  },
  workflow: {
    title: "From schematic to enclosure",
    lede: "One project from circuit to enclosure. Edit directly or ask your agent at any step.",
    steps: [
      {
        chapter: "Schematic",
        caption: "Your agent runs an ngspice transient and tunes R15 until VOUT sits inside ±1%.",
      },
      {
        chapter: "Layout",
        caption: "Place a group of parts, then mark a region and comment for your agent.",
      },
      {
        chapter: "Module",
        caption: "Model the enclosure from dimensions, then refine posts, walls and lid in conversation.",
      },
    ],
  },
  agents: {
    title: "Work with your local Agent",
    lede: "The mode sets agent permissions. Your AI provider receives the prompts and context you send.",
    more: "More Agents",
    architecture: {
      title: "OpenPE architecture",
      description: "The GUI supplies project context to the Agent, and both use the Uniform API for Core and plugins.",
      agent: "Agent",
      human: "Human",
      context: "Context Management",
      gui: "GUI",
      api: "Uniform API",
      core: { name: "Core", body: "Electronic design automation" },
      plugins: { name: "Plugins", body: "Physics-based design verification" },
    },
  },
  plugins: {
    title: "Extend the workbench",
    lede: "Six built-in plugins cover circuit simulation, PCB analysis and layout guidance. You can also write your own in JavaScript.",
    thermal: {
      name: "Layout Thermal",
      body: "Map PCB temperatures with Gmsh and Elmer.",
    },
    spice: {
      name: "SPICE Simulation",
      body: "Run a transient from the schematic.",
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
      body: "Guide power-electronics PCB design and review.",
    },
    yours: {
      name: "Your plugin",
      run: "Run",
      reset: "Reset",
    },
  },
  closing: {
    platformsLabel: "Runs on",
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
  footer: {
    license: `${licenseId} · © 2026 OpenPE contributors`,
    talentLab: "Westlake University TalentLab",
    tueEes: "TU/e Electrical Energy Systems",
  },
}

const zh: Content = {
  meta: { title: "OpenPE · 电力电子工程师的 AI-Native 工作台" },
  nav: {
    workspace: "工作区",
    workflow: "工作流",
    agents: "Agent",
    plugins: "插件",
    team: "团队",
    github: "GitHub",
    organizationStars: "组织公开仓库星标总数",
    menu: "菜单",
    switchLang: "切换到英文",
    primaryLabel: "主导航",
    footerLabel: "页脚导航",
  },
  hero: {
    openSource: "开源",
    latestRelease: "最新版本",
    foundations: "基于开源技术",
    titleMain: "AI-Native 工作台",
    titleDomain: "电力电子",
    titleRole: "工程师的",
    download: "下载",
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
      "三维装配和 KiCad 源文件。",
      "点击图中标记，",
      "了解各区域的用途。",
    ],
    imageAlt: "OpenPE 左侧展开 Agent 对话，右侧在 EMC Flyback 布局中选中变压器 T1",
    parts: [
      { name: "Agent 侧边栏", body: ["点击左上角的按钮", "收起或展开对话。", "草稿会保留。"] },
      { name: "给 Agent 发消息", body: ["询问电路原理，", "或提出修改请求。"] },
      { name: "设计工作区", body: ["切换视图，", "查看原理图、", "PCB 布局、", "三维装配和源文件。"] },
      { name: "属性面板", body: "查看或编辑所选对象。" },
      { name: "布局插件", body: ["查看 PCB 温度、", "寄生参数、", "EMC 风险和电源完整性。"] },
    ],
  },
  workflow: {
    title: "从原理图到外壳",
    lede: ["从电路设计到外壳建模，", "都在同一个工程里完成。", "每一步都可以自己动手，", "也可以请 Agent 协助。"],
    steps: [
      {
        chapter: "原理图",
        caption: ["Agent 运行 ngspice 瞬态仿真，", "调整 R15，", "将 VOUT 误差控制在 ±1% 以内。"],
      },
      {
        chapter: "PCB 布局",
        caption: ["放好一组元件后，", "圈出需要调整的区域，", "写下批注发给 Agent。"],
      },
      {
        chapter: "外壳建模",
        caption: ["按尺寸建立外壳模型，", "再与 Agent 讨论如何调整", "立柱、侧壁和盖板。"],
      },
    ],
  },
  agents: {
    title: "与本地 Agent 协作",
    lede: [
      "Agent 在工程中的操作权限",
      "取决于接入模式。",
      "你选择的 AI 服务商",
      "会收到你发送的提示词和上下文。",
    ],
    more: "更多 Agent",
    architecture: {
      title: "OpenPE 架构",
      description: ["图形界面向 Agent 提供工程上下文，", "两者通过统一 API 调用核心与插件。"],
      agent: "Agent",
      human: "用户",
      context: "上下文管理",
      gui: "图形界面",
      api: "统一 API",
      core: { name: "核心", body: ["驱动电子设计", "自动化"] },
      plugins: { name: "插件", body: ["以物理仿真", "验证设计"] },
    },
  },
  plugins: {
    title: "扩展工作台",
    lede: [
      "六款内置插件涵盖电路仿真、",
      "PCB 分析和布局指导。",
      "你也可以用 JavaScript ",
      "编写自己的插件。",
    ],
    thermal: {
      name: "Layout Thermal",
      body: ["用 Gmsh 和 Elmer ", "计算 PCB 温度分布。"],
    },
    spice: {
      name: "SPICE Simulation",
      body: ["基于原理图", "进行瞬态仿真。"],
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
      body: ["为电力电子 PCB ", "设计和审查提供指导。"],
    },
    yours: {
      name: "自定义插件",
      run: "运行",
      reset: "重置",
    },
  },
  closing: {
    platformsLabel: "支持系统",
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
  footer: {
    license: `${licenseId} · © 2026 OpenPE 贡献者`,
    talentLab: "西湖大学 TalentLab",
    tueEes: "TU/e 电能系统研究组",
  },
}

export const pluginOutput = {
  title: "Sample output",
  ready: "Run to count parts.",
} as const

export const closingCopy = {
  line1: "What will you",
  power: "Power",
  between: " next, ",
  engineer: "Engineer",
} as const

export const content: Record<Lang, Content> = { en, zh }
