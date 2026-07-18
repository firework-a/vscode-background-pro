# Background Pro

> English | [中文](../README.md)

Modern, powerful background customization extension for VS Code.

## Features

- **Multiple Background Areas**: Editor, Sidebar, Panel, Auxiliary Bar, Fullscreen
- **Image Effects**: Opacity, Blur, Brightness, Contrast, Saturation
- **Advanced Filters**: Grayscale, Sepia, Hue Rotate, Invert
- **Auto Shuffle**: Automatically rotate backgrounds on interval
- **Dark/Light Theme**: Automatic theme detection
- **Modern UI**: Clean status bar integration
- **Easy Configuration**: Full settings UI support

## Installation

```bash
pnpm install
pnpm run build
pnpm run package
```

Then install the `.vsix` file in VS Code.

## Configuration

Open VS Code Settings and search for "Background Pro":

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
pnpm install
pnpm run watch
pnpm run build
pnpm run package
```

## Documentation

See [docs](./) directory for detailed documentation.

## License

MIT