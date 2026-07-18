import * as vscode from 'vscode';
import { BackgroundManager } from './core/BackgroundManager';
import { Commands } from './commands/Commands';
import { ConfigManager } from './core/ConfigManager';
import { StatusBarManager } from './ui/StatusBarManager';

let backgroundManager: BackgroundManager | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
    try {
        const configManager = new ConfigManager();
        const statusBar = new StatusBarManager();

        backgroundManager = new BackgroundManager(configManager, statusBar);
        await backgroundManager.initialize();

        const commands = new Commands(backgroundManager, configManager);
        commands.register(context);

        context.subscriptions.push(
            vscode.workspace.onDidChangeConfiguration(async (e) => {
                if (e.affectsConfiguration('backgroundPro')) {
                    await backgroundManager?.refresh();
                }
            })
        );

        context.subscriptions.push({
            dispose: () => {
                try {
                    backgroundManager?.dispose();
                } catch (e) {
                    console.error('Background Pro: Error during disposal', e);
                } finally {
                    backgroundManager = undefined;
                }
            }
        });
    } catch (e) {
        console.error('Background Pro: Failed to activate', e);
        vscode.window.showErrorMessage(
            'Background Pro: Failed to activate. ' + `Error: ${e instanceof Error ? e.message : String(e)}`
        );
    }
}

export function deactivate(): void {
    try {
        backgroundManager?.dispose();
    } catch (e) {
        console.error('Background Pro: Error during deactivation', e);
    } finally {
        backgroundManager = undefined;
    }
}
