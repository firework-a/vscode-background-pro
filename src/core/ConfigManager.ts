import * as vscode from 'vscode';

export interface GlobalConfig {
    opacity: number;
    blur: number;
    brightness: number;
    contrast: number;
    saturate: number;
}

export interface ImageConfig {
    url: string;
    useAs?: 'background' | 'gif' | 'video';
    opacity?: number;
    size?: string;
    position?: string;
    repeat?: string;
    interval?: number;
}

export interface ImagesConfig {
    editor: (string | ImageConfig)[];
    sidebar: (string | ImageConfig)[];
    panel: (string | ImageConfig)[];
    auxiliarybar: (string | ImageConfig)[];
    fullscreen: (string | ImageConfig)[];
}

export interface BehaviorConfig {
    shuffle: boolean;
    shuffleInterval: number;
    shuffleOnStart: boolean;
    fitMode: string;
}

export interface EffectsConfig {
    grayscale: number;
    sepia: number;
    hueRotate: number;
    invert: number;
}

export interface BackgroundProConfig {
    enabled: boolean;
    global: GlobalConfig;
    images: ImagesConfig;
    behavior: BehaviorConfig;
    effects: EffectsConfig;
}

export class ConfigManager {
    private static readonly SECTION = 'backgroundPro';

    get enabled(): boolean {
        return this.getConfiguration().enabled;
    }

    get config(): BackgroundProConfig {
        return this.getConfiguration();
    }

    private getConfiguration(): BackgroundProConfig {
        const config = vscode.workspace.getConfiguration(ConfigManager.SECTION);
        return {
            enabled: config.get<boolean>('enabled', true),
            global: config.get<GlobalConfig>('global', {
                opacity: 0.15,
                blur: 0,
                brightness: 100,
                contrast: 100,
                saturate: 100
            }),
            images: config.get<ImagesConfig>('images', {
                editor: [],
                sidebar: [],
                panel: [],
                auxiliarybar: [],
                fullscreen: []
            }),
            behavior: config.get<BehaviorConfig>('behavior', {
                shuffle: false,
                shuffleInterval: 60,
                shuffleOnStart: true,
                fitMode: 'cover'
            }),
            effects: config.get<EffectsConfig>('effects', {
                grayscale: 0,
                sepia: 0,
                hueRotate: 0,
                invert: 0
            })
        };
    }

    async updateEnabled(enabled: boolean): Promise<void> {
        const config = vscode.workspace.getConfiguration(ConfigManager.SECTION);
        await config.update('enabled', enabled, vscode.ConfigurationTarget.Global);
    }

    async updateImages(area: keyof ImagesConfig, images: (string | ImageConfig)[]): Promise<void> {
        const config = vscode.workspace.getConfiguration(ConfigManager.SECTION);
        await config.update(`images.${area}`, images, vscode.ConfigurationTarget.Global);
    }

    async updateGlobal(global: Partial<GlobalConfig>): Promise<void> {
        const config = vscode.workspace.getConfiguration(ConfigManager.SECTION);
        const current = this.config.global;
        await config.update('global', { ...current, ...global }, vscode.ConfigurationTarget.Global);
    }

    async updateEffects(effects: Partial<EffectsConfig>): Promise<void> {
        const config = vscode.workspace.getConfiguration(ConfigManager.SECTION);
        const current = this.config.effects;
        await config.update('effects', { ...current, ...effects }, vscode.ConfigurationTarget.Global);
    }

    getImagesForArea(area: keyof ImagesConfig): (string | ImageConfig)[] {
        return this.config.images[area] || [];
    }

    getImageUrl(image: string | ImageConfig): string {
        return typeof image === 'string' ? image : image.url;
    }

    getImageConfig(image: string | ImageConfig): Partial<ImageConfig> {
        if (typeof image === 'string') {
            return {};
        }
        return image;
    }
}
