# Development Guide

> English | [中文](../DEVELOPMENT.md)

## Project Structure

```
src/
├── commands/           # Command handlers
│   └── Commands.ts    # Command registration
├── core/              # Core functionality
│   ├── BackgroundManager.ts  # Background management
│   ├── ConfigManager.ts      # Configuration management
│   └── PatchGenerator.ts     # Patch generation
├── ui/                # User interface
│   └── StatusBarManager.ts   # Status bar management
└── extension.ts       # Extension entry point
```

## Core Modules

**BackgroundManager** - Manages background lifecycle: initialize and refresh backgrounds, apply and remove CSS patches, manage auto-shuffle timers.

**ConfigManager** - Manages extension configuration: read and update VS Code settings, provide configuration access interface, handle configuration change events.

**PatchGenerator** - Generates CSS/JS patches injected into VS Code: generate style rules based on configuration, handle multiple background areas, support image effects and filters.

**StatusBarManager** - Manages status bar display: show extension enabled state, provide quick action entry.

## Development Workflow

```bash
# Install dependencies
pnpm install

# Start watch mode
pnpm run watch

# Build
pnpm run build

# Package
pnpm run package
```

## Debugging

1. Open project in VS Code
2. Press F5 to start Extension Development Host
3. Test extension in new window

## Code Standards

- Use TypeScript strict mode
- Follow Oxlint rules
- Format code with Oxfmt