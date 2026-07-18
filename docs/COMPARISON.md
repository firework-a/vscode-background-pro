# Background Pro vs vscode-background

> [English](./en/COMPARISON.md) | 中文

## 架构对比

| 特性 | vscode-background | Background Pro |
|------|-------------------|----------------|
| 代码结构 | 扁平结构 | 模块化 (core/ui/commands) |
| 配置管理 | 直接读取 | ConfigManager 封装 |
| 补丁生成 | 多个类继承 | 单一 PatchGenerator |
| UI 反馈 | 弹窗 | 状态栏 + 弹窗 |

## 功能增强

### 新增功能

1. **视频背景支持** - 支持 MP4/WebM 视频作为背景
2. **GIF 动画支持** - 支持 GIF 动画背景
3. **高级滤镜效果** - 灰度、棕褐色、色相旋转、反色
4. **自动轮播** - 可配置间隔时间、启动时随机
5. **主题自动切换** - 跟随 VS Code 深色/浅色主题
6. **更好的配置体验** - 完整的 Settings UI、实时预览

### 改进功能

1. **配置结构更清晰** - 按区域分组、全局效果统一配置
2. **代码质量** - 纯 TypeScript、更好的类型定义
3. **性能优化** - 更小的注入代码、内存泄漏防护

## 迁移指南

从 vscode-background 迁移：

1. 卸载旧扩展
2. 安装 Background Pro
3. 将旧配置转换为新格式

配置映射：
- `background.enabled` → `backgroundPro.enabled`
- `background.editor.images` → `backgroundPro.images.editor`
- `background.editor.style.opacity` → `backgroundPro.global.opacity`