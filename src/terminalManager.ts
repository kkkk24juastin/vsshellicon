import * as vscode from 'vscode';

/**
 * 终端管理器
 * 负责终端的创建、复用和清理
 */
export class TerminalManager {
    private terminal: vscode.Terminal | undefined;

    /**
     * 获取或创建终端
     * 复用已有的同名终端，避免每次运行都创建新终端
     * @param name 终端名称
     * @returns VSCode 终端实例
     */
    getOrCreateTerminal(name: string): vscode.Terminal {
        // 查找已有的同名终端
        const existing = vscode.window.terminals.find(t => t.name === name);
        if (existing) {
            this.terminal = existing;
            return existing;
        }

        // 创建新终端
        this.terminal = vscode.window.createTerminal(name);
        return this.terminal;
    }

    /**
     * 清理终端资源
     */
    dispose(): void {
        if (this.terminal) {
            this.terminal.dispose();
            this.terminal = undefined;
        }
    }
}
