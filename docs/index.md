# Background Pro 文档

> [English](./en/index.md) | 中文

## 概述

Background Pro 是一个 VS Code 扩展，允许你为编辑器、侧边栏、面板等区域设置自定义背景图片。支持图片效果、自动轮换、多区域独立配置等功能。

## 快速开始

1. 安装扩展后，打开 VS Code 设置
2. 搜索 "Background Pro"
3. 在 `backgroundPro.images.editor` 中添加图片 URL
4. 背景会立即生效

## 配置详解

### 基础设置

```json
{
    "backgroundPro.enabled": true
}
```

### 全局效果

```json
{
    "backgroundPro.global": {
        "opacity": 0.15,      // 透明度 (0-1)
        "blur": 0,            // 模糊 (0-20px)
        "brightness": 100,    // 亮度 (0-200%)
        "contrast": 100,      // 对比度 (0-200%)
        "saturate": 100       // 饱和度 (0-200%)
    }
}
```

### 图片配置

每个区域可以配置多个图片，支持两种格式：

**简单格式**（仅 URL）：
```json
"https://example.com/image.jpg"
```

**对象格式**（完整配置）：
```json
{
    "url": "https://example.com/image.jpg",
    "useAs": "background",   // background | gif | video
    "opacity": 0.2,
    "size": "cover",         // cover | contain | auto | fill
    "position": "center",
    "repeat": "no-repeat",
    "interval": 60
}
```

### 行为设置

```json
{
    "backgroundPro.behavior": {
        "shuffle": true,
        "shuffleInterval": 60,
        "shuffleOnStart": true,
        "fitMode": "cover"
    }
}
```

### 效果设置

```json
{
    "backgroundPro.effects": {
        "grayscale": 0,    // 灰度 (0-100%)
        "sepia": 0,        // 复古 (0-100%)
        "hueRotate": 0,    // 色相旋转 (0-360deg)
        "invert": 0        // 反色 (0-100%)
    }
}
```

## 图片格式

支持的图片格式：JPG/JPEG、PNG、GIF、WebP、SVG、视频格式（MP4、WebM）

## 推荐设置

**护眼模式**：
```json
{
    "backgroundPro.global": {
        "opacity": 0.1,
        "brightness": 90,
        "contrast": 95
    },
    "backgroundPro.effects": {
        "grayscale": 20
    }
}
```

**暗黑模式**：
```json
{
    "backgroundPro.global": {
        "opacity": 0.08,
        "brightness": 80
    }
}
```

## 常见问题

**背景不显示？**
1. 确认 `backgroundPro.enabled` 为 `true`
2. 检查图片 URL 是否可访问
3. 尝试增加透明度值

**如何为不同区域设置不同背景？**
在 `backgroundPro.images` 下分别配置 `editor`、`sidebar`、`panel` 等区域。

**如何禁用自动轮换？**
设置 `backgroundPro.behavior.shuffle` 为 `false`。