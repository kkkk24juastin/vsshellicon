# VSCode Shell Runner 插件 - 设计与实现计划

## 1. 项目概述

开发一个 VSCode 扩展插件，使 `.sh` 等 Shell 脚本可以像 Python 一样直接在 VSCode 中运行，无需手动打开终端执行。

## 2. 功能需求

| 功能 | 描述 |
|------|------|
| 编辑器标题栏 Run 按钮 | 在编辑器右上角显示运行按钮，点击即可运行当前脚本 |
| 右键菜单运行 | 在编辑器右键菜单中添加"Run Shell Script"选项 |
| 集成终端输出 | 脚本在 VSCode 集成终端中运行，输出直接可见 |

## 3. 架构设计

### 3.1 核心流程

```mermaid
flowchart TD
    A[用户触发运行] --> B{触发方式?}
    B -->|标题栏按钮| C[执行 runShellScript 命令]
    B -->|右键菜单| C
    C --> D[获取当前活动编辑器]
    D --> E{是否为 Shell 脚本?}
    E -->|否| F[提示用户非 Shell 文件]
    E -->|是| G[检查文件是否已保存]
    G --> H{是否需要保存?}
    H -->|是| I[保存文件]
    H -->|否| J[获取文件路径]
    I --> J
    J --> K[获取/创建终端]
    K --> L[在终端中执行脚本]
    L --> M[脚本运行完成]
```

### 3.2 模块结构

```mermaid
flowchart LR
    subgraph VSCode Extension
        A[extension.ts - 入口文件]
        B[commandHandler.ts - 命令处理]
        C[terminalManager.ts - 终端管理]
        D[fileUtils.ts - 文件工具]
    end
    A --> B
    B --> C
    B --> D
```

### 3.3 各模块职责

| 模块 | 职责 |
|------|------|
| `extension.ts` | 插件入口，注册命令和事件监听 |
| `commandHandler.ts` | 处理运行命令的核心逻辑 |
| `terminalManager.ts` | 管理终端的创建、复用和清理 |
| `fileUtils.ts` | 文件类型判断、路径处理等工具函数 |

## 4. 项目文件结构

```
vsshellicon/
├── src/
│   ├── extension.ts          # 插件入口
│   ├── commandHandler.ts     # 命令处理逻辑
│   ├── terminalManager.ts    # 终端管理
│   └── fileUtils.ts          # 文件工具函数
├── package.json              # 插件清单（命令、菜单声明）
├── tsconfig.json             # TypeScript 配置
├── .vscodeignore             # 打包忽略文件
├── .gitignore                # Git 忽略文件
└── README.md                 # 插件说明文档
```

## 5. 详细实现步骤

### 5.1 初始化项目

- 创建 `package.json`，包含插件元数据、依赖声明、命令/菜单贡献点
- 创建 `tsconfig.json`，配置 TypeScript 编译选项
- 创建 `.vscodeignore` 和 `.gitignore`

### 5.2 package.json 关键配置

**命令贡献：**
- `shellRunner.run`：运行当前 Shell 脚本

**菜单贡献：**
- `editor/title`：编辑器标题栏添加 Run 按钮（仅对 Shell 文件显示）
- `editor/context`：右键菜单添加"Run Shell Script"选项（仅对 Shell 文件显示）

**when 条件：**
- 使用 `resourceExtname == .sh` 控制按钮和菜单仅在 Shell 文件时显示

**配置项：**
- `shellRunner.interpreter`：默认解释器路径（默认 `/bin/bash`）
- `shellRunner.clearBeforeRun`：运行前是否清空终端（默认 `false`）
- `shellRunner.saveBeforeRun`：运行前是否保存文件（默认 `true`）
- `shellRunner.terminalName`：终端名称（默认 `Shell Runner`）

### 5.3 实现 fileUtils.ts

- `isShellScript(document: TextDocument): boolean` - 判断文件是否为 Shell 脚本
  - 检查文件扩展名：`.sh`, `.bash`, `.zsh`, `.ksh`
  - 检查 shebang 行：`#!/bin/bash`, `#!/bin/sh`, `#!/usr/bin/env bash` 等
- `getFilePath(document: TextDocument): string` - 获取文件的可执行路径
  - 处理空格等特殊字符的转义

### 5.4 实现 terminalManager.ts

- `getOrCreateTerminal(name: string): Terminal` - 获取或创建终端
  - 复用已有的同名终端，避免每次运行都创建新终端
- `disposeTerminal()` - 清理终端资源
- 监听终端关闭事件，清理引用

### 5.5 实现 commandHandler.ts

- `runShellScript()` - 核心运行逻辑
  1. 获取当前活动编辑器
  2. 验证是否为 Shell 脚本
  3. 根据配置决定是否保存文件
  4. 获取文件路径并转义
  5. 获取或创建终端
  6. 根据配置决定是否清空终端
  7. 构建执行命令：`interpreter filepath`
  8. 在终端中执行命令

### 5.6 实现 extension.ts

- `activate(context: ExtensionContext)` - 注册命令和事件
- `deactivate()` - 清理终端资源

### 5.7 图标资源

- 使用 VSCode 内置的 `play` 图标 (`$(play)`) 作为标题栏 Run 按钮图标，无需额外资源文件

## 6. 关键技术点

### 6.1 文件类型判断

```typescript
// 扩展名判断
const shellExtensions = ['.sh', '.bash', '.zsh', '.ksh'];

// shebang 判断
const shebangPattern = /^#!\s*\/(usr\/)?(local\/)?bin\/(env\s+)?(ba|z|da|k)?sh/;
```

### 6.2 终端复用策略

```typescript
// 查找已有同名终端
const existing = vscode.window.terminals.find(t => t.name === terminalName);
if (existing) return existing;
// 否则创建新终端
return vscode.window.createTerminal(terminalName);
```

### 6.3 路径转义

```typescript
// 处理文件路径中的空格和特殊字符
const escapedPath = filePath.replace(/ /g, '\\ ').replace(/'/g, "\\'");
```

### 6.4 标题栏按钮 when 条件

```json
"when": "resourceExtname == .sh || resourceExtname == .bash || resourceExtname == .zsh"
```

## 7. 用户体验设计

- **Run 按钮**：使用 VSCode 内置 play 图标，与 Python 插件风格一致
- **终端行为**：复用同一终端，避免终端数量膨胀
- **错误提示**：非 Shell 文件时显示友好的提示信息
- **自动保存**：默认运行前自动保存，避免运行旧版本代码
