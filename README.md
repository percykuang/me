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

## 修改内容

页面上的文字（简介、项目、技术栈）都在 `src/data/profile.ts`，改这一个文件即可。

## 部署

项目托管在腾讯云 EdgeOne Makers，已关联本仓库。推送到 `master` 分支会自动构建并部署：

- 构建命令：`pnpm build`
- 输出目录：`dist`
