import * as vscode from 'vscode';

export class StatusBarManager implements vscode.Disposable {
    private statusBarItem: vscode.StatusBarItem;

    constructor() {
        this.statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
        this.statusBarItem.command = 'backgroundPro.openSettings';
        this.statusBarItem.tooltip = 'Background Pro Settings';
        this.statusBarItem.show();
    }

    update(enabled: boolean): void {
        if (enabled) {
            this.statusBarItem.text = '$(image) BG Pro';
            this.statusBarItem.tooltip = 'Background Pro: Enabled (Click to configure)';
            this.statusBarItem.backgroundColor = undefined;
        } else {
            this.statusBarItem.text = '$(close) BG Pro';
            this.statusBarItem.tooltip = 'Background Pro: Disabled (Click to enable)';
            this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        }
    }

    dispose(): void {
        this.statusBarItem.dispose();
    }
}
