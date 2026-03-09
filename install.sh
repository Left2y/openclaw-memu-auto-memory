#!/bin/bash
# autoRecall 插件安装脚本

set -e

PLUGIN_DIR="$HOME/.openclaw/workspace/skills/memu-auto-recall"

echo "🔧 安装 autoRecall 插件..."

# 1. 启用 OpenClaw 插件系统
echo "→ 启用插件系统..."
openclaw config set plugins.enabled true

# 2. 注册 pre-message 钩子（如果 OpenClaw 支持）
echo "→ 配置插件钩子..."
# 注意：OpenClaw 插件系统可能不直接支持 pre-message 钩子
# 我们创建一个包装脚本来实现自动调用

# 3. 创建自动调用包装脚本
cat > "$HOME/.openclaw/workspace/scripts/auto-recall-wrapper.js" << 'EOF'
#!/usr/bin/env node
/**
 * autoRecall 包装脚本
 * 在 OpenClaw 处理消息前自动调用 autoRecall
 */

const { autoRecall } = require('../skills/memu-auto-recall/auto-recall');

async function main() {
  const userInput = process.argv[2];
  if (!userInput) {
    console.log('Usage: node auto-recall-wrapper.js <user input>');
    process.exit(1);
  }

  const context = await autoRecall(userInput);
  if (context) {
    console.log(context);
  } else {
    console.log('__NO_RECALL__');
  }
}

main().catch(console.error);
EOF

chmod +x "$HOME/.openclaw/workspace/scripts/auto-recall-wrapper.js"

# 4. 输出使用说明
echo ""
echo "✅ 安装完成！"
echo ""
echo "📖 使用方式："
echo ""
echo "方式 1: 手动调用（测试用）"
echo "  node ~/.openclaw/workspace/scripts/auto-recall-wrapper.js \"上次说的计划是什么？\""
echo ""
echo "方式 2: 在 OpenClaw 中集成（推荐）"
echo "  编辑 ~/.openclaw/agents/main/bootstrap.js 或在会话开始前调用 autoRecall"
echo ""
echo "方式 3: 创建 cron 任务（定时同步）"
echo "  参考 ~/.openclaw/cron/ 目录下的现有任务配置"
echo ""
echo "🧪 测试命令："
echo "  cd $PLUGIN_DIR && node test-auto-recall.js"
echo ""
