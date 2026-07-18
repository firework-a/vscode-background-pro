<p align="center">
  <img src="public/logo.png" alt="Background Pro" width="128">
</p>

<h1 align="center">Background Pro</h1>

<p align="center">
  现代、强大的 VS Code 背景自定义插件
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.3-green" alt="Version">
  <img src="https://img.shields.io/badge/VS%20Code-1.85%2B-blue?logo=visual-studio-code" alt="VS Code 1.85+">
  <img src="https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/pnpm-8%2B-orange?logo=pnpm" alt="pnpm">
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/firework-a/vscode-background-pro" alt="License">
  </a>
</p>

<p align="center">
  <a href="./docs/README_EN.md">English</a> | 中文
</p>

---

## 功能特性

- **多区域背景** — 编辑器、侧边栏、面板、辅助栏、全屏
- **图片效果** — 透明度、模糊、亮度、对比度、饱和度
- **高级滤镜** — 灰度、复古、色相旋转、反色
- **自动轮换** — 按时间间隔自动更换背景
- **深色/浅色主题** — 自动检测主题切换
- **现代 UI** — 简洁的状态栏集成
- **便捷配置** — 完整的设置界面支持

## 安装

### 从市场安装

在 VS Code 扩展市场搜索 **Background Pro**，点击安装。

### 手动安装

```bash
pnpm install
pnpm run build
pnpm run package
```

然后在 VS Code 中安装生成的 `.vsix` 文件。

## 快速开始

1. 安装扩展
2. 打开 VS Code 设置，搜索 "Background Pro"
3. 在 `backgroundPro.images.editor` 中添加图片 URL
4. 背景立即生效

## 配置

```json
{
    "backgroundPro.enabled": true,
    "backgroundPro.global": {
        "opacity": 0.15,
        "blur": 0,
        "brightness": 100,
        "contrast": 100,
        "saturate": 100
    },
    "backgroundPro.images": {
        "editor": [
            "https://example.com/image1.jpg",
            {
                "url": "https://example.com/image2.jpg",
                "opacity": 0.2,
                "size": "cover"
            }
        ],
        "sidebar": [],
        "panel": [],
        "auxiliarybar": [],
        "fullscreen": []
    },
    "backgroundPro.behavior": {
        "shuffle": true,
        "shuffleInterval": 60,
        "shuffleOnStart": true,
        "fitMode": "cover"
    },
    "backgroundPro.effects": {
        "grayscale": 0,
        "sepia": 0,
        "hueRotate": 0,
        "invert": 0
    }
}
```

详细配置说明请查看 [文档](./docs/index.md)。

## 命令

| 命令 | 描述 |
|------|------|
| `Background Pro: Enable` | 启用背景扩展 |
| `Background Pro: Disable` | 禁用背景扩展 |
| `Background Pro: Open Settings` | 打开扩展设置 |
| `Background Pro: Random Background` | 随机切换背景 |
| `Background Pro: Restore Defaults` | 恢复默认设置 |

## 开发

```bash
# 克隆项目
git clone https://github.com/firework-a/vscode-background-pro.git
cd vscode-background-pro

# 安装依赖
pnpm install

# 启动开发
pnpm run watch

# 构建
pnpm run build

# 打包
pnpm run package
```

## 文档

- [项目概述](./docs/index.md) — 功能介绍、配置详解、常见问题
- [开发指南](./docs/DEVELOPMENT.md) — 项目结构、核心模块、开发流程
- [贡献指南](./docs/CONTRIBUTING.md) — 如何报告问题、提交代码
- [更新日志](./docs/CHANGELOG.md) — 版本更新记录
- [功能对比](./docs/COMPARISON.md) — 与 vscode-background 的对比

## 许可证

[MIT](./LICENSE)
