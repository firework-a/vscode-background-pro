<p align="center">
  <img src="../public/logo.png" alt="Background Pro" width="128">
</p>

<h1 align="center">Background Pro</h1>

<p align="center">
  Modern, powerful background customization plugin for VS Code
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.3-green" alt="Version">
  <img src="https://img.shields.io/badge/VS%20Code-1.85%2B-blue?logo=visual-studio-code" alt="VS Code 1.85+">
  <img src="https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/pnpm-8%2B-orange?logo=pnpm" alt="pnpm">
  <a href="../LICENSE">
    <img src="https://img.shields.io/github/license/firework-a/vscode-background-pro" alt="License">
  </a>
</p>

<p align="center">
  English | <a href="../README.md">中文</a>
</p>

---

## Features

- **Multiple Background Areas** — Editor, Sidebar, Panel, Auxiliary Bar, Fullscreen
- **Image Effects** — Opacity, Blur, Brightness, Contrast, Saturation
- **Advanced Filters** — Grayscale, Sepia, Hue Rotate, Invert
- **Auto Shuffle** — Automatically rotate backgrounds on interval
- **Dark/Light Theme** — Automatic theme detection
- **Modern UI** — Clean status bar integration
- **Easy Configuration** — Full settings UI support

## Installation

### From Marketplace

Search for **Background Pro** in the VS Code Extension Marketplace and click Install.

### Manual Installation

```bash
pnpm install
pnpm run build
pnpm run package
```

Then install the generated `.vsix` file in VS Code.

## Quick Start

1. Install the extension
2. Open VS Code Settings and search for "Background Pro"
3. Add image URLs to `backgroundPro.images.editor`
4. Background takes effect immediately

## Configuration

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

See [documentation](./index.md) for detailed configuration.

## Commands

| Command | Description |
|---------|-------------|
| `Background Pro: Enable` | Enable background extension |
| `Background Pro: Disable` | Disable background extension |
| `Background Pro: Open Settings` | Open extension settings |
| `Background Pro: Random Background` | Shuffle to random background |
| `Background Pro: Restore Defaults` | Restore default settings |

## Development

```bash
# Clone
git clone https://github.com/firework-a/vscode-background-pro.git
cd vscode-background-pro

# Install dependencies
pnpm install

# Start development
pnpm run watch

# Build
pnpm run build

# Package
pnpm run package
```

## Documentation

- [Overview](./index.md) — Features, configuration, FAQ
- [Development Guide](./en/DEVELOPMENT.md) — Project structure, core modules, workflow
- [Contributing Guide](./en/CONTRIBUTING.md) — How to report issues, submit code
- [Changelog](./en/CHANGELOG.md) — Version history
- [Comparison](./en/COMPARISON.md) — vs vscode-background

## License

[MIT](../LICENSE)
