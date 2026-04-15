import * as vscode from 'vscode';
import { isShellScript, getEscapedFilePath } from './fileUtils';
import { TerminalManager } from './terminalManager';

/**
 * 命令处理器
 * 处理 Shell 脚本运行的核心逻辑
 */
export class CommandHandler {
    private terminalManager: TerminalManager;

    constructor() {
        this.terminalManager = new TerminalManager();
    }

    /**
     * 运行 Shell 脚本
     */
    async runShellScript(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('没有打开的编辑器');
            return;
        }

        const document = editor.document;

        // 验证是否为 Shell 脚本
        if (!isShellScript(document)) {
            vscode.window.showWarningMessage('当前文件不是 Shell 脚本');
            return;
        }

        // 获取配置
        const config = vscode.workspace.getConfiguration('shellRunner');
        const saveBeforeRun = config.get<boolean>('saveBeforeRun', true);
        const clearBeforeRun = config.get<boolean>('clearBeforeRun', false);
        const interpreter = config.get<string>('interpreter', '/bin/bash');
        const terminalName = config.get<string>('terminalName', 'Shell Runner');

        // 根据配置决定是否保存文件
        if (saveBeforeRun) {
            await document.save();
        }

        // 获取转义后的文件路径
        const filePath = getEscapedFilePath(document);

        // 获取或创建终端
        const terminal = this.terminalManager.getOrCreateTerminal(terminalName);

        // 根据配置决定是否清空终端
        if (clearBeforeRun) {
            terminal.sendText('clear');
        }

        // 在终端中执行脚本
        terminal.sendText(`${interpreter} ${filePath}`);

        // 显示终端
        terminal.show(true);
    }

    /**
     * 清理资源
     */
    dispose(): void {
        this.terminalManager.dispose();
    }
}
