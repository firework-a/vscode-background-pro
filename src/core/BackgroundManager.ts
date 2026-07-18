import * as fs from 'fs';
import * as path from 'path';
import * as vscode from 'vscode';
import { BackgroundProConfig, ConfigManager, ImageConfig, ImagesConfig } from './ConfigManager';
import { PatchGenerator } from './PatchGenerator';
import { StatusBarManager } from '../ui/StatusBarManager';

interface AreaPatch {
    area: string;
    selector: string;
    images: (string | ImageConfig)[];
}

type WorkbenchType = 'html' | 'js';

interface WorkbenchInfo {
    path: string;
    type: WorkbenchType;
}

const PATCH_START_HTML = '<!-- background-pro-start -->';
const PATCH_END_HTML = '<!-- background-pro-end -->';
const PATCH_START_JS = '/* background-pro-start */';
const PATCH_END_JS = '/* background-pro-end */';

export class BackgroundManager implements vscode.Disposable {
    private readonly disposables: vscode.Disposable[] = [];
    private shuffleIntervals: ReturnType<typeof setInterval>[] = [];
    private runtimeImages: Partial<ImagesConfig> = {};

    constructor(
        private readonly configManager: ConfigManager,
        private readonly statusBar: StatusBarManager
    ) {}

    async initialize(): Promise<void> {
        if (!this.configManager.enabled) {
            this.statusBar.update(false);
            return;
        }

        if (this.configManager.config.behavior.shuffleOnStart) {
            this.shuffleImagesInMemory();
        }

        await this.applyPatch();
        this.startShuffleTimers();
        this.statusBar.update(true);
    }

    async refresh(): Promise<void> {
        this.clearShuffleTimers();
        this.runtimeImages = {};

        if (!this.configManager.enabled) {
            await this.removePatch();
            this.statusBar.update(false);
            return;
        }

        await this.applyPatch();
        this.startShuffleTimers();
        this.statusBar.update(true);
    }

    async toggle(): Promise<void> {
        const enabled = !this.configManager.enabled;
        await this.configManager.updateEnabled(enabled);
        await this.refresh();
    }

    async shuffleBackground(): Promise<void> {
        this.shuffleImagesInMemory();
        await this.applyPatch();
        vscode.window.showInformationMessage('Background Pro: Backgrounds shuffled!');
    }

    async restoreDefaults(): Promise<void> {
        await this.configManager.updateEnabled(true);
        await this.configManager.updateGlobal({
            opacity: 0.15,
            blur: 0,
            brightness: 100,
            contrast: 100,
            saturate: 100
        });
        await this.configManager.updateEffects({
            grayscale: 0,
            sepia: 0,
            hueRotate: 0,
            invert: 0
        });
        await this.refresh();
        vscode.window.showInformationMessage('Background Pro: Defaults restored!');
    }

    private shuffleImagesInMemory(): void {
        const areas: (keyof ImagesConfig)[] = ['editor', 'sidebar', 'panel', 'auxiliarybar', 'fullscreen'];

        for (const area of areas) {
            const images = this.configManager.getImagesForArea(area);
            if (images.length > 1) {
                this.runtimeImages[area] = this.shuffleArray([...images]);
            }
        }
    }

    private getEffectiveConfig(): BackgroundProConfig {
        const config = this.configManager.config;
        if (Object.keys(this.runtimeImages).length === 0) {
            return config;
        }

        const images: ImagesConfig = { ...config.images };
        (Object.keys(this.runtimeImages) as (keyof ImagesConfig)[]).forEach((area) => {
            const runtime = this.runtimeImages[area];
            if (runtime && runtime.length > 0) {
                images[area] = runtime;
            }
        });

        return { ...config, images };
    }

    private async applyPatch(): Promise<void> {
        try {
            const workbenchInfo = this.getWorkbenchPath();
            if (!workbenchInfo) {
                vscode.window.showErrorMessage(
                    'Background Pro: Cannot locate VS Code workbench file. ' +
                        'Please ensure VS Code is installed correctly.'
                );
                return;
            }

            if (!fs.existsSync(workbenchInfo.path)) {
                return;
            }

            if (!this.checkWritePermission(workbenchInfo.path)) {
                vscode.window.showErrorMessage(
                    'Background Pro: No write permission for the workbench file. ' +
                        'Try running VS Code as administrator, or check file permissions for:\n' +
                        workbenchInfo.path
                );
                return;
            }

            let content = await fs.promises.readFile(workbenchInfo.path, 'utf-8');
            content = this.stripPatch(content, workbenchInfo.type);

            const patch = this.generatePatch();
            if (!patch) {
                return;
            }

            content = this.injectPatch(content, patch, workbenchInfo.type);

            await fs.promises.writeFile(workbenchInfo.path, content, 'utf-8');
        } catch (error) {
            console.error('Background Pro: Failed to apply patch', error);
            vscode.window.showErrorMessage(
                'Background Pro: Failed to apply background patch. ' +
                    'If VS Code is installed in a system directory, try running as administrator.\n' +
                    `Error: ${error instanceof Error ? error.message : String(error)}`
            );
        }
    }

    private async removePatch(): Promise<void> {
        try {
            const workbenchInfo = this.getWorkbenchPath();
            if (!workbenchInfo || !fs.existsSync(workbenchInfo.path)) {
                return;
            }

            let content = await fs.promises.readFile(workbenchInfo.path, 'utf-8');
            content = this.stripPatch(content, workbenchInfo.type);

            await fs.promises.writeFile(workbenchInfo.path, content, 'utf-8');
        } catch (error) {
            console.error('Background Pro: Failed to remove patch', error);
        }
    }

    private injectPatch(content: string, patch: string, type: WorkbenchType): string {
        if (type === 'html') {
            return content.replace(
                '</html>',
                `${PATCH_START_HTML}\n<script>${patch}</script>\n${PATCH_END_HTML}\n</html>`
            );
        }

        // JS file: append code directly with JS comment markers
        // Wrap in an IIFE that waits for DOM readiness
        return content + `\n${PATCH_START_JS}\n(function(){${patch}})();\n${PATCH_END_JS}\n`;
    }

    private stripPatch(content: string, type: WorkbenchType): string {
        if (type === 'html') {
            return content.replace(/<!-- background-pro-start -->[\s\S]*?<!-- background-pro-end -->\n?/g, '');
        }

        return content.replace(/\/\* background-pro-start \*\/[\s\S]*?\/\* background-pro-end \*\/\n?/g, '');
    }

    private checkWritePermission(filePath: string): boolean {
        try {
            fs.accessSync(filePath, fs.constants.W_OK);
            return true;
        } catch {
            return false;
        }
    }

    private generatePatch(): string | null {
        const config = this.getEffectiveConfig();
        const areas: AreaPatch[] = [
            { area: 'editor', selector: '.monaco-workbench .editor-instance', images: config.images.editor },
            { area: 'sidebar', selector: '.monaco-workbench .part.sidebar', images: config.images.sidebar },
            { area: 'panel', selector: '.monaco-workbench .part.panel', images: config.images.panel },
            {
                area: 'auxiliarybar',
                selector: '.monaco-workbench .part.auxiliarybar',
                images: config.images.auxiliarybar
            },
            { area: 'fullscreen', selector: '.monaco-workbench', images: config.images.fullscreen }
        ];

        const hasImages = areas.some((a) => a.images.length > 0);
        if (!hasImages) {
            return null;
        }

        return PatchGenerator.generate(config, areas);
    }

    private startShuffleTimers(): void {
        const { shuffle, shuffleInterval } = this.configManager.config.behavior;
        if (!shuffle) {
            return;
        }

        const intervalMs = (shuffleInterval || 60) * 1000;
        const timer = setInterval(() => {
            this.shuffleBackground();
        }, intervalMs);

        this.shuffleIntervals.push(timer);
    }

    private clearShuffleTimers(): void {
        this.shuffleIntervals.forEach((timer) => clearInterval(timer));
        this.shuffleIntervals = [];
    }

    private getWorkbenchPath(): WorkbenchInfo | null {
        // Use require.main?.filename for more reliable path detection (like vscode-background)
        const mainFilename = require.main?.filename;
        const vscodeAppRoot = (vscode as any).appRoot;
        const base = mainFilename?.length
            ? path.dirname(mainFilename)
            : vscodeAppRoot
                ? path.join(vscodeAppRoot, 'out')
                : null;

        if (!base) {
            return null;
        }

        // HTML workbench files (desktop)
        // electron-browser for older VS Code, electron-sandbox for newer versions
        const htmlPaths = [
            path.join(base, 'vs', 'code', 'electron-browser', 'workbench', 'workbench.html'),
            path.join(base, 'vs', 'code', 'electron-sandbox', 'workbench', 'workbench.html')
        ];

        for (const p of htmlPaths) {
            if (fs.existsSync(p)) {
                return { path: p, type: 'html' as const };
            }
        }

        // JS bundle files (fallback)
        const jsPaths = [
            path.join(base, 'vs', 'workbench', 'workbench.desktop.main.js'),
            path.join(base, 'vs', 'workbench', 'workbench.main.js')
        ];

        for (const p of jsPaths) {
            if (fs.existsSync(p)) {
                return { path: p, type: 'js' as const };
            }
        }

        return null;
    }

    private shuffleArray<T>(array: T[]): T[] {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    dispose(): void {
        this.clearShuffleTimers();
        this.disposables.forEach((d) => d.dispose());
    }
}
