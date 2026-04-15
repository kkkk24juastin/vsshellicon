# Shell Runner 🐚▶️

一个 VSCode 扩展插件，使 Shell 脚本可以像 Python 一样直接在 VSCode 中运行，无需手动打开终端执行。

## 功能特性

- **编辑器标题栏 Run 按钮** — 打开 `.sh`/`.bash`/`.zsh`/`.ksh` 文件时，右上角显示 ▶ 按钮，一键运行
- **右键菜单运行** — 在编辑器中右键选择 "Run Shell Script" 即可运行
- **集成终端输出** — 脚本在 VSCode 集成终端中运行，输出直接可见
- **终端复用** — 多次运行复用同一终端，避免终端数量膨胀

## 安装

### 从 VSIX 安装

1. 下载最新的 `shell-runner-*.vsix` 文件
2. 打开 VSCode，按 `Ctrl+Shift+X` 打开扩展面板
3. 点击右上角 `...` → 「从 VSIX 安装...」
4. 选择下载的 `.vsix` 文件
5. 重启 VSCode

### 命令行安装

```bash
code --install-extension shell-runner-0.1.0.vsix
```

## 使用方式

1. 在 VSCode 中打开任意 `.sh` 文件
2. 点击编辑器右上角的 **▶ 按钮**，或 **右键** 选择 **"Run Shell Script"**
3. 脚本将在底部集成终端中运行

## 配置项

在 VSCode 设置中搜索 `shellRunner` 可配置以下选项：

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `shellRunner.interpreter` | Shell 解释器路径 | `/bin/bash` |
| `shellRunner.clearBeforeRun` | 运行前是否清空终端 | `false` |
| `shellRunner.saveBeforeRun` | 运行前是否自动保存文件 | `true` |
| `shellRunner.terminalName` | 终端名称 | `Shell Runner` |

## 开发

### 环境要求

- Node.js >= 18
- VSCode >= 1.85.0

### 构建

```bash
# 安装依赖
npm install

# 编译
npm run compile

# 打包 VSIX
npx @vscode/vsce package --allow-missing-repository
```

### 项目结构

```
src/
├── extension.ts          # 插件入口，注册命令
├── commandHandler.ts     # 核心运行逻辑
├── terminalManager.ts    # 终端管理（创建/复用）
└── fileUtils.ts          # 文件类型判断、路径转义
```

## 许可证

MIT
