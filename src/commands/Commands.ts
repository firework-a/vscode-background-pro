import * as vscode from 'vscode';
import { BackgroundManager } from '../core/BackgroundManager';
import { ConfigManager } from '../core/ConfigManager';

export class Commands {
    constructor(
        private readonly backgroundManager: BackgroundManager,
        private readonly configManager: ConfigManager
    ) {}

    register(context: vscode.ExtensionContext): void {
        context.subscriptions.push(
            vscode.commands.registerCommand('backgroundPro.enable', async () => {
                await this.configManager.updateEnabled(true);
                await this.backgroundManager.refresh();
                vscode.window.showInformationMessage('Background Pro: Enabled');
            })
        );

        context.subscriptions.push(
            vscode.commands.registerCommand('backgroundPro.disable', async () => {
                await this.configManager.updateEnabled(false);
                await this.backgroundManager.refresh();
                vscode.window.showInformationMessage('Background Pro: Disabled');
            })
        );

        context.subscriptions.push(
            vscode.commands.registerCommand('backgroundPro.openSettings', () => {
                vscode.commands.executeCommand('workbench.action.openSettings', 'backgroundPro');
            })
        );

        context.subscriptions.push(
            vscode.commands.registerCommand('backgroundPro.randomBackground', async () => {
                await this.backgroundManager.shuffleBackground();
            })
        );

        context.subscriptions.push(
            vscode.commands.registerCommand('backgroundPro.restoreDefaults', async () => {
                await this.backgroundManager.restoreDefaults();
            })
        );
    }
}
