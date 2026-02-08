# 宝可梦弹珠台 - Playable Ad

一款基于宝可梦主题的弹珠台休闲小游戏，目标产出为 Playable Ad（可玩广告）格式的单 HTML 文件。

## 项目结构

```
Project Pinball/
├── index.html                    # 开发入口（加载模块）
├── README.md                     # 本文件
│
├── src/                          # 源代码
│   ├── css/
│   │   └── style.css             # 主样式表
│   ├── js/
│   │   ├── main.js               # 游戏启动与主循环
│   │   ├── config.js             # 游戏配置与物理参数
│   │   ├── math/
│   │   │   └── Vec2.js           # 二维向量工具类
│   │   ├── engine/
│   │   │   ├── Physics.js        # 碰撞检测与物理响应
│   │   │   ├── Renderer.js       # Canvas 渲染管线
│   │   │   └── Input.js          # 键盘 + 触屏输入管理
│   │   ├── entities/
│   │   │   ├── Ball.js           # 弹珠
│   │   │   ├── Flipper.js        # 挡板
│   │   │   ├── Bumper.js         # 弹射器
│   │   │   └── Wall.js           # 墙壁
│   │   ├── scenes/
│   │   │   ├── GameScene.js      # 主游戏场景
│   │   │   └── TitleScene.js     # 标题场景（占位）
│   │   └── ui/
│   │       ├── HUD.js            # 分数/生命值显示
│   │       └── GameOverPanel.js  # 游戏结束弹窗
│   └── data/
│       └── tables/
│           └── table1.json       # 弹珠台布局数据
│
├── assets/                       # 游戏资源
│   ├── images/
│   │   ├── sprites/              # 宝可梦 / 角色精灵图
│   │   ├── table/                # 弹珠台背景与元素贴图
│   │   ├── ui/                   # 按钮、图标、HUD 图形
│   │   └── effects/              # 粒子 / 碰撞特效
│   ├── audio/
│   │   ├── bgm/                  # 背景音乐
│   │   └── sfx/                  # 音效
│   ├── fonts/                    # 自定义字体
│   └── spine/                    # Spine 骨骼动画
│
├── docs/                         # 文档资料
│   ├── design/                   # 游戏设计文档
│   └── references/               # 参考素材
│
├── tools/                        # 构建工具
│   └── build.js                  # 单文件打包脚本
│
└── dist/                         # 构建输出目录
```

## 快速开始

### 开发环境

本项目使用原生 ES 模块开发，需要通过 HTTP 服务器运行（不能直接用 `file://` 协议打开）。

**方式一：VS Code / Cursor Live Server 插件**

1. 安装 Live Server 插件
2. 右键 `index.html` -> "Open with Live Server"

**方式二：Python 内置服务器**

```bash
cd "Project Pinball"
python -m http.server 8080
```

然后打开浏览器访问 `http://localhost:8080`

**方式三：Node.js**

```bash
npx serve .
```

### 操控方式

| 操作 | 键盘 | 触屏 |
|------|------|------|
| 左挡板 | `A` 或 `←` | 触摸屏幕左半区 |
| 右挡板 | `D` 或 `→` | 触摸屏幕右半区 |

## 构建产出

运行以下命令将项目打包为单个自包含 HTML 文件（适用于广告平台投放）：

```bash
node tools/build.js
```

输出文件位于 `dist/` 目录。

## 技术栈

- **渲染**：HTML5 Canvas 2D
- **语言**：原生 JavaScript（ES 模块）
- **物理**：自研轻量物理引擎（子步碰撞检测）
- **构建**：Node.js 脚本（资源内联 + 合并）
- **目标**：单 HTML 文件，体积 < 5MB

## 开发规范

- 所有源码文件使用 ES 模块（`import`/`export`）
- 弹珠台布局数据存放在 `src/data/tables/` 下的 JSON 文件中
- 图片、音频等资源放入 `assets/` 对应子目录
- 设计文档和参考资料放入 `docs/`
