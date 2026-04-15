#!/bin/bash

# Shell Runner 插件测试脚本

echo "=============================="
echo "  Shell Runner 插件测试"
echo "=============================="
echo ""

# 当前时间
echo "📅 当前时间: $(date '+%Y-%m-%d %H:%M:%S')"
echo ""

# 当前用户
echo "👤 当前用户: $(whoami)"
echo ""

# 系统信息
echo "🖥️  系统信息:"
echo "   内核: $(uname -s)"
echo "   版本: $(uname -r)"
echo "   架构: $(uname -m)"
echo ""

# 当前目录
echo "📁 当前目录: $(pwd)"
echo ""

# 循环测试
echo "🔢 循环测试:"
for i in 1 2 3 4 5; do
    echo "   第 $i 次循环 ✅"
done
echo ""

# 条件判断测试
echo "✔️  条件判断测试:"
if [ "$(uname -s)" = "Linux" ]; then
    echo "   当前系统是 Linux 🐧"
else
    echo "   当前系统不是 Linux"
fi
echo ""

echo "=============================="
echo "  测试完成！🎉"
echo "=============================="
