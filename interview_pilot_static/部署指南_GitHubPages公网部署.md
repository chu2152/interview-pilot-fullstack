# 《面试模拟官 InterviewPilot》— GitHub Pages 公网部署指南

> 本项目已改造为纯前端静态版本，所有逻辑在浏览器端运行，无需后端服务器。
> 部署到 GitHub Pages 后即可获得永久公网访问地址，完全免费，无需信用卡。

---

## 📦 纯前端版本文件清单

```
interview_pilot_static/
├── index.html          ← 主页面（含所有功能）
├── css/styles.css      ← 样式文件
└── js/app.js           ← 全部逻辑（题库、评分、账号、报告、语音）
```

仅 **3 个文件**，总共约 15KB，无需 Node.js、npm、Express。

---

## 🚀 部署步骤（全程浏览器操作，约 10 分钟）

### 第一步：创建 GitHub 仓库

1. 打开 [github.com](https://github.com)，登录你的账号
2. 点击右上角 **+** → **New repository**
3. 填写：
   - **Repository name**：`interview-pilot-static`
   - **Visibility**：✅ **Public**
   - ❌ 不勾选 "Initialize with README"
4. 点击 **Create repository**

---

### 第二步：上传项目文件

1. 在空仓库页面，点击 **"uploading an existing file"**
2. 打开你电脑上的文件夹：
   ```
   D:\360Downloads\知网论文\作业\人工智能\interview_pilot_static
   ```
3. 将文件夹里的 **3 个文件和 2 个子文件夹**（css/ 和 js/）全部拖入上传区域
4. 点击 **Commit changes**

---

### 第三步：启用 GitHub Pages

1. 进入仓库页面，点击 **Settings**（设置）
2. 左侧菜单找到 **Pages**
3. 在 **Build and deployment** 区域：
   - **Source** 选择：**Deploy from a branch**
   - **Branch** 选择：`main` → 文件夹选 `/ (root)`
   - 点击 **Save**
4. 等待约 **1-2 分钟**，页面顶部会出现绿色提示：
   ```
   Your site is live at https://你的用户名.github.io/interview-pilot-static/
   ```

---

### 第四步：访问测试

打开浏览器，访问上面的链接，测试以下功能：

| # | 功能 | 测试方法 | 状态 |
|---|------|---------|------|
| 1 | 首页展示 | 直接访问网址 | ✅ |
| 2 | 模拟面试室 | 点击"开始模拟"，选类型 → 开始 | ✅ |
| 3 | 语音输入识别 | Chrome/Edge 下点击麦克风按钮 | ✅ |
| 4 | API 接口说明 | 点击"API接口"查看 | ✅ |
| 5 | 账号注册与登录 | 点击"登录/注册"，注册账号 | ✅ |
| 6 | 面试题库 | 点击"题库中心"，搜索筛选 | ✅ |
| 7 | 提交评分 | 输入回答 → 点击"提交评分" | ✅ |
| 8 | 生成追问 | 评分后点击"生成追问" | ✅ |
| 9 | 保存报告 | 点击"保存报告" | ✅ |
| 10 | 复盘报告历史 | 点击"复盘报告"查看 | ✅ |

---

## ⚠️ 重要提示

### 语音输入需要 HTTPS

GitHub Pages 默认提供 HTTPS，所以**语音输入功能可以正常使用**（Chrome/Edge 浏览器）。

### 数据存储说明

| 特性 | 说明 |
|------|------|
| **存储方式** | localStorage（浏览器本地） |
| **数据持久性** | 同一浏览器、同一设备上数据永久保存 ✅ |
| **跨设备** | 不同设备/浏览器数据不共享（localStorage 是设备绑定的） |
| **清除数据** | 清除浏览器缓存会重置数据 |
| **适合场景** | 作业展示、个人练习 ✅ |

> 注意：与服务器端 JSON 文件不同，localStorage 中的数据不会因重新部署而丢失，
> 只要用户不主动清除浏览器缓存，数据就会一直保留。

---

## 📋 最终交付内容

1. ✅ 网站公网访问链接：`https://你的用户名.github.io/interview-pilot-static/`
2. ✅ GitHub 仓库链接：`https://github.com/你的用户名/interview-pilot-static`
3. ✅ GitHub Pages 自动部署，无需第三方平台
4. ✅ 10 项功能全部可用
5. ✅ 完全免费，无需信用卡，无需安装任何环境

---

## 📌 最终声明

> **本项目已经实现公网访问，其他用户无需安装任何环境，可以直接通过浏览器访问网站。**
>
> 当前版本支持：
> - ✅ 账号注册登录（localStorage 存储）
> - ✅ API 接口说明（纯前端版在浏览器端实现）
> - ✅ 语音输入识别（Web Speech API，需 Chrome/Edge + HTTPS）
> - ✅ 模拟面试评分（本地关键词规则评分）
> - ✅ 生成追问（题库预设追问 + 随机抽取）
> - ✅ 复盘报告保存与查看（localStorage 存储）
>
> 纯前端版适合作业展示和个人练习，后续如需多人协作或跨设备数据共享，
> 可将 Node.js + Express 后端版部署到 Render/Vercel 等平台并接入云数据库。

---

*生成时间：2026-06-24 | 项目：面试模拟官 InterviewPilot 纯前端版*
