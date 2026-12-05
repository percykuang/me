// 页面上的所有文字内容都在这个文件里，改内容只需要改这里。

export type Link = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  links: Link[];
  featured?: boolean;
};

export type StackGroup = {
  label: string;
  items: string[];
};

export type Focus = {
  title: string;
  description: string;
};

export const profile = {
  name: "Percy Kuang",
  shortName: "Percy",
  role: "前端开发工程师",
  roleEn: "Frontend Engineer",
  headline: {
    before: "我用 React 和 TypeScript 构建",
    highlight: "清晰、快速、好用",
    after: "的 Web 界面。",
  },
  intro: "关注组件设计、前端工程化和交互细节，也在探索 AI 与前端结合的产品形态。",
  github: "https://github.com/percykuang",
};

export const about = [
  "我是一名前端开发工程师，日常工作围绕 React 和 TypeScript 展开。比起堆砌功能，我更在意界面是否清楚、交互是否顺手、代码是否经得起后续迭代。",
  "工作之外，我喜欢把反复遇到的问题沉淀成工具：通用 Hooks、表格组件、项目脚手架、构建插件。最近在做面试通，一个帮助候选人练习技术面试的 AI 产品。",
];

export const focus: Focus[] = [
  {
    title: "界面与交互",
    description: "从信息层级到动效节奏，让界面一眼看得懂、用起来顺手。",
  },
  {
    title: "组件与架构",
    description: "设计可组合、类型完整的组件和 Hooks，让业务代码保持简单。",
  },
  {
    title: "工程化",
    description: "脚手架、构建、规范和自动化，把重复劳动交给工具。",
  },
];

export const projects: Project[] = [
  {
    name: "面试通",
    description:
      "面向前端与编程面试的 AI 面试辅导产品。帮助候选人梳理项目经历、组织表达、模拟追问，把「会做」练成「会讲」。",
    tags: ["Next.js", "TypeScript", "AI"],
    links: [
      { label: "访问网站", href: "https://mianshitong.chat" },
      { label: "源码", href: "https://github.com/percykuang/mianshitong-next" },
    ],
    featured: true,
  },
  {
    name: "pk-hooks",
    description:
      "React Hooks 工具库。包含大文件上传方案 useFileUploader：分片上传、断点续传、秒传和并发控制。",
    tags: ["React", "Hooks", "TypeScript"],
    links: [{ label: "源码", href: "https://github.com/percykuang/pk-hooks" }],
  },
  {
    name: "ProTable",
    description: "基于 Ant Design Table 的增强表格组件，插件化架构，内置列宽拖拽等能力。",
    tags: ["React", "Ant Design", "组件库"],
    links: [{ label: "源码", href: "https://github.com/percykuang/pro-table" }],
  },
  {
    name: "werk-cli",
    description: "基于 TypeScript 的命令行脚手架，一条命令创建 Vue 3 项目模板。",
    tags: ["CLI", "Node.js", "Vue 3"],
    links: [{ label: "源码", href: "https://github.com/percykuang/werk-cli" }],
  },
  {
    name: "css-scope-loader",
    description: "Webpack Loader，自动给 React 项目的类名加上作用域前缀，实现样式隔离。",
    tags: ["Webpack", "CSS", "构建工具"],
    links: [{ label: "源码", href: "https://github.com/percykuang/css-scope-loader" }],
  },
];

export const stack: StackGroup[] = [
  { label: "语言与框架", items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue 3"] },
  { label: "样式与 UI", items: ["Tailwind CSS", "CSS Modules", "Ant Design", "组件库设计"] },
  { label: "工程化", items: ["Vite", "Webpack", "pnpm", "Node.js", "CLI 工具"] },
  { label: "质量与协作", items: ["Oxlint", "ESLint", "Git", "CI/CD"] },
];
