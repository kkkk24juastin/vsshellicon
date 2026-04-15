import * as vscode from 'vscode';

/**
 * 支持的 Shell 脚本扩展名
 */
const SHELL_EXTENSIONS = ['.sh', '.bash', '.zsh', '.ksh'];

/**
 * Shebang 行匹配模式
 * 匹配: #!/bin/bash, #!/bin/sh, #!/usr/bin/env bash, #!/usr/local/bin/zsh 等
 */
const SHEBANG_PATTERN = /^#!\s*\/(usr\/)?(local\/)?bin\/(env\s+)?(ba|z|da|k)?sh/;

/**
 * 判断文件是否为 Shell 脚本
 * @param document VSCode 文本文档
 * @returns 是否为 Shell 脚本
 */
export function isShellScript(document: vscode.TextDocument): boolean {
    // 检查文件扩展名
    const ext = document.uri.path.substring(document.uri.path.lastIndexOf('.'));
    if (SHELL_EXTENSIONS.includes(ext)) {
        return true;
    }

    // 检查 shebang 行（仅对未保存的文件或无扩展名的文件）
    if (document.lineCount > 0) {
        const firstLine = document.lineAt(0).text;
        if (SHEBANG_PATTERN.test(firstLine)) {
            return true;
        }
    }

    return false;
}

/**
 * 获取文件路径并进行转义处理
 * @param document VSCode 文本文档
 * @returns 转义后的文件路径
 */
export function getEscapedFilePath(document: vscode.TextDocument): string {
    const filePath = document.uri.fsPath;
    // 使用单引号包裹路径，并转义路径中已有的单引号
    return `'${filePath.replace(/'/g, "'\\''")}'`;
}
