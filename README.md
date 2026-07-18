# Background Pro

> [English](./docs/README_EN.md) | 中文

现代、强大的 VS Code 背景自定义扩展。

## 功能特性

- **多区域背景**：编辑器、侧边栏、面板、辅助栏、全屏
- **图片效果**：透明度、模糊、亮度、对比度、饱和度
- **高级滤镜**：灰度、复古、色相旋转、反色
- **自动轮换**：按时间间隔自动更换背景
- **深色/浅色主题**：自动检测主题
- **现代 UI**：简洁的状态栏集成
- **便捷配置**：完整的设置界面支持

## 安装

```bash
pnpm install
pnpm run build
pnpm run package
```

然后在 VS Code 中安装 `.vsix` 文件。

## 配置

打开 VS Code 设置，搜索 "Background Pro"：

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
pnpm install
pnpm run watch
pnpm run build
pnpm run package
```

## 文档

详细文档请查看 [docs](./docs/README.md) 

## 许可证

MIT