# 汽车产线工艺检测看板

一个基于 React + Tailwind CSS 构建的现代化汽车产线工艺检测看板系统。

## 功能特性

- **三级钻取视图**：
  - Level 1: 概览视图 - 展示四大工艺车间（冲压、焊装、涂装、总装）
  - Level 2: 工位详情 - 展示选定车间下的所有工位
  - Level 3: 检测明细 - 展示选定工位的具体检测项列表

- **视觉状态指示**：
  - `hasData: true` → 绿色（活跃/运行中）
  - `hasData: false` → 灰色（待机中）

- **动态数据支持**：通过修改 `src/data/mockData.js` 即可自动渲染新的工位和检测项

## 技术栈

- React 18
- Tailwind CSS 3
- Vite

## 前置要求

在运行本项目之前，您需要先安装 **Node.js**（版本 16 或更高）和 **npm**。

### 安装 Node.js

1. **下载 Node.js**：
   - 访问 [Node.js 官网](https://nodejs.org/)
   - 下载 LTS（长期支持）版本（推荐）
   - 选择 Windows 安装程序（.msi）

2. **安装 Node.js**：
   - 运行下载的安装程序
   - 按照安装向导完成安装（默认会同时安装 npm）
   - 安装完成后，**重启 PowerShell 或命令提示符**

3. **验证安装**：
   打开新的 PowerShell 或命令提示符，运行以下命令验证安装：

   ```bash
   node --version
   npm --version
   ```

   如果显示版本号，说明安装成功。

## 快速开始

### 步骤 1: 安装项目依赖

在项目根目录下打开 PowerShell 或命令提示符，运行：

```bash
npm install
```

这将安装所有必需的依赖包（React、Tailwind CSS、Vite 等）。

### 步骤 2: 启动开发服务器

安装完成后，运行：

```bash
npm run dev
```

开发服务器启动后，您会看到类似以下的输出：

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 步骤 3: 在浏览器中查看

打开浏览器，访问 `http://localhost:5173/` 即可查看看板界面。

### 构建生产版本

如果需要构建用于生产环境的版本：

```bash
npm run build
```

构建完成后，文件将输出到 `dist` 目录。

## 项目结构

```
├── src/
│   ├── components/          # React 组件
│   │   ├── Dashboard.jsx    # 主看板组件（三级视图逻辑）
│   │   ├── WorkshopCard.jsx # 车间卡片组件
│   │   ├── StationCard.jsx  # 工位卡片组件
│   │   └── InspectionList.jsx # 检测明细列表组件
│   ├── data/
│   │   └── mockData.js      # Mock 数据（可动态修改）
│   ├── App.jsx              # 主应用组件
│   ├── main.jsx             # React 入口文件
│   └── index.css            # Tailwind CSS 样式
├── index.html               # HTML 入口
├── package.json
├── tailwind.config.js       # Tailwind 配置
├── vite.config.js           # Vite 配置
└── README.md
```

## 数据格式

Mock 数据位于 `src/data/mockData.js`，结构如下：

```javascript
[
  {
    id: "workshop_id",
    name: "车间名称",
    stations: [
      {
        id: "station_id",
        name: "工位名称",
        hasData: true/false,  // true=绿色(活跃), false=灰色(待机)
        inspections: [
          {
            name: "检测项名称",
            status: "ok" | "warning" | "error"  // 正常/警告/异常
          }
        ]
      }
    ]
  }
]
```

## 自定义数据

只需修改 `src/data/mockData.js` 文件，添加或修改车间、工位和检测项，界面会自动渲染新的内容。

## 界面特性

- 响应式设计，支持移动端和桌面端
- 现代化 UI，使用渐变和阴影效果
- 流畅的过渡动画
- 面包屑导航，方便层级跳转
- 状态指示灯，清晰展示运行状态

