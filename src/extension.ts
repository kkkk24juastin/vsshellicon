import * as vscode from 'vscode';
import { CommandHandler } from './commandHandler';

let commandHandler: CommandHandler | undefined;

/**
 * 插件激活时调用
 */
export function activate(context: vscode.ExtensionContext): void {
    commandHandler = new CommandHandler();

    // 注册运行命令
    const disposable = vscode.commands.registerCommand('shellRunner.run', () => {
        commandHandler?.runShellScript();
    });

    context.subscriptions.push(disposable);
}

/**
 * 插件停用时调用
 */
export function deactivate(): void {
    commandHandler?.dispose();
}
