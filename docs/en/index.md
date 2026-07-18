# Background Pro Documentation

> English | [中文](../index.md)

## Overview

Background Pro is a VS Code extension that allows you to set custom background images for the editor, sidebar, panel, and other areas. It supports image effects, automatic rotation, and independent configuration for each area.

## Quick Start

1. After installing the extension, open VS Code Settings
2. Search for "Background Pro"
3. Add image URLs to `backgroundPro.images.editor`
4. The background will take effect immediately

## Configuration

### Basic Settings

```json
{
    "backgroundPro.enabled": true
}
```

### Global Effects

```json
{
    "backgroundPro.global": {
        "opacity": 0.15,      // Opacity (0-1)
        "blur": 0,            // Blur (0-20px)
        "brightness": 100,    // Brightness (0-200%)
        "contrast": 100,      // Contrast (0-200%)
        "saturate": 100       // Saturation (0-200%)
    }
}
```

### Image Configuration

Each area can be configured with multiple images in two formats:

**Simple format** (URL only):
```json
"https://example.com/image.jpg"
```

**Object format** (full configuration):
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

### Behavior Settings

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

### Effects Settings

```json
{
    "backgroundPro.effects": {
        "grayscale": 0,    // Grayscale (0-100%)
        "sepia": 0,        // Sepia (0-100%)
        "hueRotate": 0,    // Hue rotation (0-360deg)
        "invert": 0        // Invert (0-100%)
    }
}
```

## Image Formats

Supported formats: JPG/JPEG, PNG, GIF, WebP, SVG, Video (MP4, WebM)

## Recommended Settings

**Eye Comfort Mode**:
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

**Dark Mode**:
```json
{
    "backgroundPro.global": {
        "opacity": 0.08,
        "brightness": 80
    }
}
```

## FAQ

**Background not showing?**
1. Ensure `backgroundPro.enabled` is `true`
2. Check if the image URL is accessible
3. Try increasing the opacity value

**How to set different backgrounds for different areas?**
Configure `editor`, `sidebar`, `panel` etc. separately under `backgroundPro.images`.

**How to disable auto rotation?**
Set `backgroundPro.behavior.shuffle` to `false`.