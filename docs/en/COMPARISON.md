# Background Pro vs vscode-background

> English | [中文](../COMPARISON.md)

## Architecture Comparison

| Feature | vscode-background | Background Pro |
|---------|-------------------|----------------|
| Code Structure | Flat structure | Modular (core/ui/commands) |
| Configuration | Direct read | ConfigManager encapsulation |
| Patch Generation | Multiple class inheritance | Single PatchGenerator |
| UI Feedback | Popup | Status bar + popup |

## Feature Enhancements

### New Features

1. **Video Background Support** - Support MP4/WebM video as background
2. **GIF Animation Support** - Support GIF animation background
3. **Advanced Filter Effects** - Grayscale, Sepia, Hue Rotate, Invert
4. **Auto Shuffle** - Configurable interval, random on startup
5. **Theme Auto Switch** - Follow VS Code dark/light theme
6. **Better Configuration Experience** - Complete Settings UI, real-time preview

### Improved Features

1. **Clearer Configuration Structure** - Grouped by area, unified global effect configuration
2. **Code Quality** - Pure TypeScript, better type definitions
3. **Performance Optimization** - Smaller injected code, memory leak prevention

## Migration Guide

Migrating from vscode-background:

1. Uninstall old extension
2. Install Background Pro
3. Convert old configuration to new format

Configuration mapping:
- `background.enabled` → `backgroundPro.enabled`
- `background.editor.images` → `backgroundPro.images.editor`
- `background.editor.style.opacity` → `backgroundPro.global.opacity`