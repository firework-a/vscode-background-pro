import { BackgroundProConfig, ImageConfig } from './ConfigManager';

interface AreaPatch {
    area: string;
    selector: string;
    images: (string | ImageConfig)[];
}

interface ResolvedImage {
    url: string;
    useAs: 'background' | 'gif' | 'video';
    opacity?: number;
    size?: string;
    position?: string;
    repeat?: string;
    interval?: number;
}

export class PatchGenerator {
    static generate(config: BackgroundProConfig, areas: AreaPatch[]): string {
        const scripts: string[] = [
            this.generateInitScript(),
            this.generateThemeFix(),
            ...areas.map((area) => this.generateAreaScript(area, config))
        ];

        return this.minify(scripts.filter(Boolean).join('\n'));
    }

    private static generateInitScript(): string {
        return `
            (function() {
                window.__BG_PRO__ = window.__BG_PRO__ || {};
                window.__BG_PRO__.containers = {};
                window.__BG_PRO__.observers = [];
                window.__BG_PRO__.timers = {};

                window.__BG_PRO__.cleanup = function() {
                    if (window.__BG_PRO__.observers) {
                        window.__BG_PRO__.observers.forEach(function(o) {
                            try { o.disconnect(); } catch(e) {}
                        });
                    }
                    window.__BG_PRO__.observers = [];

                    if (window.__BG_PRO__.timers) {
                        Object.keys(window.__BG_PRO__.timers).forEach(function(k) {
                            clearTimeout(window.__BG_PRO__.timers[k]);
                        });
                    }
                    window.__BG_PRO__.timers = {};
                };

                window.__BG_PRO__.cleanup();
            })();
        `;
    }

    private static generateThemeFix(): string {
        return `
            (function() {
                function applyTheme() {
                    var isDark = document.body.classList.contains('vscode-dark');
                    document.documentElement.style.setProperty('--bg-pro-theme', isDark ? 'dark' : 'light');
                    document.documentElement.setAttribute('data-bg-pro-theme', isDark ? 'dark' : 'light');

                    var backgrounds = document.querySelectorAll('.bg-pro-background');
                    backgrounds.forEach(function(el) {
                        var baseOpacity = el.getAttribute('data-base-opacity') || '0.15';
                        var op = parseFloat(baseOpacity);
                        el.style.opacity = isDark ? String(op) : String(op * 0.6);
                    });
                }

                var observer = new MutationObserver(function(mutations) {
                    mutations.forEach(function(mutation) {
                        if (mutation.attributeName === 'class') {
                            applyTheme();
                        }
                    });
                });

                observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
                applyTheme();

                if (window.__BG_PRO__ && window.__BG_PRO__.observers) {
                    window.__BG_PRO__.observers.push(observer);
                }
            })();
        `;
    }

    private static generateAreaScript(area: AreaPatch, config: BackgroundProConfig): string {
        if (area.images.length === 0) {
            return '';
        }

        const images = area.images.map((img) => this.resolveImage(img));
        const { opacity, blur, brightness, contrast, saturate } = config.global;
        const { grayscale, sepia, hueRotate, invert } = config.effects;
        const { fitMode, shuffleInterval } = config.behavior;

        const defaultFilter = `blur(${blur}px) brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) grayscale(${grayscale}%) sepia(${sepia}%) hue-rotate(${hueRotate}deg) invert(${invert}%)`;

        const containerStyle =
            'position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:0;overflow:hidden;';
        const bgStyleBase = `position:absolute;top:0;left:0;right:0;bottom:0;background-position:center;background-repeat:no-repeat;transition:background-image 0.3s ease;`;

        const areaName = area.area;
        const selector = area.selector;
        const imagesJson = JSON.stringify(images);
        const defaultOpacity = String(opacity);
        const defaultFitMode = fitMode;
        const defaultInterval = shuffleInterval || 60;

        return `
            (function() {
                var selector = ${JSON.stringify(selector)};
                var images = ${imagesJson};
                var containerStyle = ${JSON.stringify(containerStyle)};
                var bgStyleBase = ${JSON.stringify(bgStyleBase)};
                var defaultOpacity = ${JSON.stringify(defaultOpacity)};
                var defaultFitMode = ${JSON.stringify(defaultFitMode)};
                var defaultInterval = ${defaultInterval};
                var areaName = ${JSON.stringify(areaName)};
                var defaultFilter = ${JSON.stringify(defaultFilter)};
                var currentIndex = 0;
                var areaTimerKey = 'area_' + areaName;

                function getImgStyle(img) {
                    var op = img.opacity != null ? String(img.opacity) : defaultOpacity;
                    var size = img.size || defaultFitMode;
                    var pos = img.position || 'center';
                    var rep = img.repeat || 'no-repeat';
                    return bgStyleBase +
                        'background-size:' + size + ';' +
                        'background-position:' + pos + ';' +
                        'background-repeat:' + rep + ';' +
                        'opacity:' + op + ';' +
                        'filter:' + defaultFilter + ';' +
                        'transition:opacity 0.3s ease,background-image 0.3s ease;';
                }

                function createContainer(el) {
                    if (el.__bgProContainer__) {
                        el.__bgProContainer__.remove();
                        el.__bgProContainer__ = null;
                        el.__bgProBg__ = null;
                        el.__bgProVideo__ = null;
                    }

                    var container = document.createElement('div');
                    container.className = 'bg-pro-container bg-pro-' + areaName;
                    container.style.cssText = containerStyle;

                    el.style.position = el.style.position || 'relative';
                    el.appendChild(container);

                    el.__bgProContainer__ = container;

                    return container;
                }

                function createBackgroundEl(container, img) {
                    var bg = document.createElement('div');
                    bg.className = 'bg-pro-background';
                    bg.setAttribute('data-base-opacity', img.opacity != null ? String(img.opacity) : defaultOpacity);

                    if (img.useAs === 'video') {
                        var video = document.createElement('video');
                        video.src = img.url;
                        video.autoplay = true;
                        video.loop = true;
                        video.muted = true;
                        video.setAttribute('playsinline', '');
                        video.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:' +
                            (img.size || defaultFitMode) + ';opacity:' +
                            (img.opacity != null ? String(img.opacity) : defaultOpacity) +
                            ';filter:' + defaultFilter + ';';
                        bg.appendChild(video);
                        container.__bgProVideo__ = video;
                    } else {
                        bg.style.cssText = getImgStyle(img);
                        bg.style.backgroundImage = 'url("' + img.url + '")';
                    }

                    container.appendChild(bg);
                    return bg;
                }

                function findElements() {
                    var elements = document.querySelectorAll(selector);
                    if (elements.length === 0) {
                        elements = document.querySelectorAll('.monaco-workbench');
                    }
                    return elements;
                }

                function initialize() {
                    var elements = findElements();
                    elements.forEach(function(el) {
                        var container = createContainer(el);
                        var img = images[currentIndex] || images[0];
                        if (img) {
                            el.__bgProBg__ = createBackgroundEl(container, img);
                        }
                    });
                }

                function next() {
                    currentIndex = (currentIndex + 1) % images.length;
                    var elements = findElements();
                    elements.forEach(function(el) {
                        var container = el.__bgProContainer__;
                        var oldBg = el.__bgProBg__;
                        if (!container) {
                            container = createContainer(el);
                        } else if (oldBg) {
                            oldBg.remove();
                        }

                        var img = images[currentIndex];
                        if (img) {
                            el.__bgProBg__ = createBackgroundEl(container, img);
                        }
                    });
                }

                function scheduleNext() {
                    var img = images[currentIndex];
                    var interval = (img && img.interval != null) ? img.interval : defaultInterval;
                    var delay = interval * 1000;

                    if (window.__BG_PRO__.timers[areaTimerKey]) {
                        clearTimeout(window.__BG_PRO__.timers[areaTimerKey]);
                    }

                    if (images.length > 1) {
                        window.__BG_PRO__.timers[areaTimerKey] = setTimeout(function() {
                            next();
                            scheduleNext();
                        }, delay);
                    }
                }

                window.__BG_PRO__.containers[areaName] = {
                    initialize: initialize,
                    next: next,
                    scheduleNext: scheduleNext
                };

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', function() {
                        initialize();
                        scheduleNext();
                    });
                } else {
                    initialize();
                    scheduleNext();
                }

                var observer = new MutationObserver(function(mutations) {
                    var needsInit = false;
                    mutations.forEach(function(mutation) {
                        if (mutation.addedNodes.length > 0) {
                            needsInit = true;
                        }
                    });
                    if (needsInit) {
                        setTimeout(initialize, 100);
                    }
                });

                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });

                if (window.__BG_PRO__ && window.__BG_PRO__.observers) {
                    window.__BG_PRO__.observers.push(observer);
                }
            })();
        `;
    }

    private static resolveImage(image: string | ImageConfig): ResolvedImage {
        if (typeof image === 'string') {
            return { url: image, useAs: 'background' };
        }

        return {
            url: image.url,
            useAs: image.useAs || 'background',
            opacity: image.opacity,
            size: image.size,
            position: image.position,
            repeat: image.repeat,
            interval: image.interval
        };
    }

    private static minify(code: string): string {
        // Protect string literals (single, double, backtick) from minification
        const strings: string[] = [];
        let result = code.replace(/(["'`])((?:\\.|(?!\1)[\s\S])*)\1/g, (match) => {
            strings.push(match);
            return `__STRING_${strings.length - 1}__`;
        });

        result = result
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/.*$/gm, '')
            .replace(/\s+/g, ' ')
            .replace(/\s*([{}();:,=+\-<>!&|?])\s*/g, '$1')
            .trim();

        // Restore string literals
        result = result.replace(/__STRING_(\d+)__/g, (_, i) => strings[parseInt(i, 10)]);

        return result;
    }
}
