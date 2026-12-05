# me

Percy Kuang 的个人主页，线上地址：<https://percykuang.me>

技术栈：React 19 + TypeScript + Vite + Tailwind CSS 4，代码检查用 oxlint，格式化用 oxfmt。

## 开发

```bash
pnpm install
```

```bash
pnpm dev
```

## 常用命令

| 命令           | 作用                                     |
| -------------- | ---------------------------------------- |
| `pnpm dev`     | 本地开发，默认 <http://localhost:5173>   |
| `pnpm build`   | 类型检查并构建到 `dist/`                 |
| `pnpm preview` | 本地预览构建产物                         |
| `pnpm lint`    | oxlint 代码检查                          |
| `pnpm format`  | oxfmt 格式化全部文件                     |
| `pnpm check`   | 检查 + 格式校验 + 类型检查，提交前跑一遍 |

## 代码规范

参考 Vite、Vitest 的做法，用 oxfmt 格式化、oxlint 检查：

- 单引号、不写分号、多行末尾加逗号，每行最多 100 字符
- import 自动排序，Tailwind 类名按官方顺序自动排序
- oxlint 开启 correctness（报错）以及 suspicious、perf（警告），并加上 React Hooks 规则
- `.editorconfig` 统一缩进和换行；VS Code 安装推荐的 Oxc 插件后，保存时会自动格式化

## 修改内容

页面上的文字（简介、项目、技术栈）都在 `src/data/profile.ts`，改这一个文件即可。

## 部署

项目托管在腾讯云 EdgeOne Makers（项目名 `percykuang-me`），已关联本仓库。推送到 `master` 分支会自动构建并部署：

- 构建命令：`pnpm run build`
- 输出目录：`dist`
- 加速区域：全球可用区（不含中国大陆）。`percykuang.me` 没有 ICP 备案，所以不能使用中国大陆节点；备案后需要新建一个「含中国大陆」的项目并重新绑定域名，因为项目创建后不能修改加速区域。
- 域名解析在阿里云：`@` 的 CNAME 指向 `percykuang.me.pages.dnsoe5.com`，`edgeonereclaim` 的 TXT 记录用于 EdgeOne 验证域名归属。
