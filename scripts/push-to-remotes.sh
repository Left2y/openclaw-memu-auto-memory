#!/bin/bash
# 一键推送到 GitHub 和 Gitea

set -e

REPO_DIR="$HOME/.openclaw/workspace/skills/memu-auto-memory"
cd "$REPO_DIR"

echo "📤 推送到远程仓库..."
echo ""

# 检查是否有未提交的更改
if [[ -n $(git status --porcelain) ]]; then
  echo "⚠️  检测到未提交的更改"
  read -p "是否提交？(y/n): " confirm
  if [[ "$confirm" == "y" ]]; then
    git add -A
    read -p "提交信息： " message
    git commit -m "$message"
  fi
fi

# 推送到 GitHub
if git remote | grep -q "origin"; then
  echo ""
  echo "→ 推送到 GitHub..."
  git push origin main
  echo "✅ GitHub 推送成功"
else
  echo ""
  echo "⚠️  GitHub remote 未配置"
  read -p "是否添加？(y/n): " confirm
  if [[ "$confirm" == "y" ]]; then
    git remote add origin https://github.com/Left2y/openclaw-memu-auto-memory.git
    git push -u origin main
    echo "✅ GitHub 推送成功"
  fi
fi

# 推送到 Gitea
if git remote | grep -q "gitea"; then
  echo ""
  echo "→ 推送到 Gitea..."
  git push gitea main
  echo "✅ Gitea 推送成功"
else
  echo ""
  echo "⚠️  Gitea remote 未配置"
  read -p "是否添加？(y/n): " confirm
  if [[ "$confirm" == "y" ]]; then
    git remote add gitea http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git
    git push -u gitea main
    echo "✅ Gitea 推送成功"
  fi
fi

echo ""
echo "🎉 推送完成！"
echo ""
echo "📦 仓库地址:"
echo "  GitHub: https://github.com/Left2y/openclaw-memu-auto-memory"
echo "  Gitea:  http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory"
echo ""
