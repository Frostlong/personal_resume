# 个人简历网站

一个基于数据驱动的个人简历网站，使用纯 HTML、CSS 和 JavaScript 构建。

## 项目特点

- 内容与样式分离，更新简历只需修改 JSON 文件
- 响应式设计，支持移动端和桌面端
- 简洁专业的蓝白配色方案
- 部署简单，支持 GitHub Pages / Cloudflare Pages

## 项目结构

```
cursor_demo/
├── index.html              # 主页面
├── css/
│   └── style.css           # 样式文件
├── js/
│   └── app.js              # 数据渲染逻辑
├── data/
│   └── resume.json         # 简历数据源
├── images/
│   ├── avatar.jpg          # 头像照片
│   └── projects/           # 项目截图
└── README.md               # 项目说明
```

## 快速开始

### 本地预览

1. 克隆或下载项目
2. 在项目根目录启动一个本地服务器：

   使用 Python:
   ```bash
   python -m http.server 8000
   ```

   使用 Node.js (http-server):
   ```bash
   npx http-server
   ```

   使用 VS Code Live Server 扩展

3. 浏览器访问 `http://localhost:8000`

### 更新简历内容

编辑 `data/resume.json` 文件即可更新简历内容：

```json
{
  "name": "你的名字",
  "title": "你的职位",
  "bio": "个人简介",
  "email": "your@email.com",
  "skills": {
    "languages": ["JavaScript", "TypeScript"],
    "frameworks": ["React", "Vue"],
    "tools": ["Git", "Docker"]
  }
}
```

## 部署到 GitHub Pages

### 步骤 1: 创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 创建新仓库（命名任意，如 `resume`）
3. 仓库设为 Public

### 步骤 2: 上传代码

```bash
git init
git add .
git commit -m "Initial commit: resume website"
git branch -M main
git remote add origin https://github.com/your-username/resume.git
git push -u origin main
```

### 步骤 3: 启用 GitHub Pages

1. 进入仓库 Settings → Pages
2. Source 选择：Deploy from a branch
3. Branch 选择：main → / (root)
4. 点击 Save

### 步骤 4: 访问网站

等待 1-2 分钟，访问 `https://your-username.github.io/resume/`

## 部署到 Cloudflare Pages

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 Pages，点击 "Create a project"
3. 选择 "Upload assets"
4. 上传所有项目文件
5. 部署完成后即可获得访问链接

## 添加图片

1. 将头像照片命名为 `avatar.jpg`，放入 `images/` 目录
2. 将项目截图放入 `images/projects/` 目录
3. 在 `resume.json` 中引用图片路径：
   ```json
   "avatar": "/images/avatar.jpg"
   ```

## 自定义样式

编辑 `css/style.css` 文件可以自定义：

- 颜色方案（修改 `--primary-color` 等变量）
- 字体大小
- 间距和布局

## 技术栈

- HTML5 - 页面结构
- CSS3 - 样式设计
- JavaScript (ES6+) - 数据渲染
- JSON - 数据源

## 浏览器支持

- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动端浏览器

## 未来可扩展

- 添加暗黑模式
- 支持中英双语切换
- 添加博客功能
- 集成评论系统
- 升级到 Hugo 静态生成器

## License

MIT
