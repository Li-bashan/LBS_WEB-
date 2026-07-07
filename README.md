# LBS_WEB 个人网站

![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black)
![React](https://img.shields.io/badge/React-19.2.0-149ECA)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23.24-FF69B4)
![License](https://img.shields.io/badge/License-Personal-yellow)

基于 **Next.js + React + TypeScript** 构建的个人网站，用来整理李巴山的个人介绍、公开表达、图片档案、视频片段与小红书内容入口。项目已经包含完整的静态媒体资源，可直接本地运行、生产构建并部署到服务器。

## ✨ 项目特色

- 🚀 **现代化前端栈**：采用 Next.js App Router、React 19、TypeScript 和 Tailwind CSS 4 构建
- 🎬 **视频内容展示**：内置本地 MP4 视频资源，支持站内选择与播放
- 🖼️ **图片档案整理**：包含个人照片、展示图库、小红书图文配图等多类视觉素材
- 🎭 **动效交互体验**：使用 Framer Motion 实现首屏与内容模块的进入动画
- 📱 **响应式页面布局**：适配桌面端与移动端浏览，适合个人主页长期展示
- 🌐 **独立部署友好**：支持 `npm run build` 生产构建与 `npm run start` 服务器运行

## ✨ 功能特性

- 👤 **个人介绍**：展示个人身份、表达方向、内容主题与联系方式
- 🧭 **首屏导航**：包含 About、Projects、Contact 等页面锚点导航
- 📝 **内容精选**：整理小红书文章入口、主题标签和图文说明
- 🖼️ **图片展示**：通过 `public/image-show` 和 `public/xiaohongshu-images` 展示图片内容
- 🎥 **视频展示**：通过 `public/video-show` 播放骑行、生活记录等视频片段
- 📮 **联系入口**：提供邮箱联系入口，适合长期公开展示
- ⚡ **生产部署**：可通过 PM2、Nginx 或云服务器直接运行 Next.js 服务

## 🏗️ 技术架构

```text
LBS_WEB
├── app/                    # Next.js App Router 页面入口
│   ├── globals.css          # 全局样式
│   ├── layout.tsx           # 页面布局与元信息
│   └── page.tsx             # 首页组合入口
├── components/              # 页面组件
│   ├── hero.tsx             # 首屏区域
│   ├── about.tsx            # 关于模块
│   ├── projects.tsx         # 内容、图片、视频展示模块
│   ├── contact.tsx          # 联系模块
│   └── footer.tsx           # 页脚
├── public/                  # 前端可直接访问的静态资源
│   ├── image-show/          # 展示图片
│   ├── portrait/            # 个人头像/照片
│   ├── video-show/          # 视频展示资源
│   └── xiaohongshu-images/  # 小红书内容配图
├── image_show/              # 原始图片素材
├── image_myself/            # 原始个人照片素材
└── video_show/              # 原始视频素材
```

## 🚀 快速开始

### 环境要求

- Node.js 20+
- npm 10+

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

### 生产构建

```bash
npm run build
npm run start
```

## 📦 项目脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动本地开发服务 |
| `npm run build` | 生成生产构建 |
| `npm run start` | 启动生产服务 |
| `npm run lint` | 执行 ESLint 检查 |

## 🌍 服务器运行

当前项目可使用 PM2 在服务器上常驻运行：

```bash
npm ci
npm run build
pm2 start npm --name lbs-web -- run start -- -H 0.0.0.0 -p 3000
pm2 save
```

已验证的线上访问地址：

```text
http://117.72.191.213:3000/
```

## 📁 静态资源说明

- `public/video-show/`：页面实际引用的视频文件
- `public/image-show/`：页面实际引用的展示图片
- `public/portrait/`：个人头像或主视觉照片
- `public/xiaohongshu-images/`：小红书内容配图
- `video_show/`、`image_show/`、`image_myself/`：原始素材备份目录

## 🧩 核心依赖

- **Next.js**：页面框架与生产构建
- **React**：组件化 UI
- **TypeScript**：类型约束
- **Tailwind CSS**：样式系统
- **Framer Motion**：动效能力

## 📌 项目定位

这个网站不是传统意义上的作品集模板，而是一个持续生长的个人内容档案：它把文字、图片、视频、项目片段和生活观察放在同一个空间里，让访问者更完整地看到一个人正在形成中的表达方式。
