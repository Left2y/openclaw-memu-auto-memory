# 📤 推送到远程仓库指南

## 当前状态

- ✅ 本地 Git 仓库已初始化
- ✅ 首次提交已完成（v0.1.0）
- ⏳ 远程仓库待创建

---

## 方案 A：推送到 GitHub（推荐）

### 1. 创建 GitHub 仓库

访问：https://github.com/new

**仓库信息**：
- **Repository name**: `openclaw-memu-auto-memory`
- **Description**: `OpenClaw Dual Auto Memory System - autoRecall + autoCapture`
- **Visibility**: Public（公开）
- **Initialize**: ❌ 不要勾选（我们已有代码）

### 2. 推送代码

```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory

# 添加远程仓库（替换为你的 GitHub 用户名）
git remote add origin https://github.com/Left2y/openclaw-memu-auto-memory.git

# 推送
git push -u origin main
```

### 3. 验证

访问：https://github.com/Left2y/openclaw-memu-auto-memory

---

## 方案 B：推送到 NAS Gitea

### 1. 创建 Gitea 仓库

访问：http://192.168.2.217:8418/repo/create

**仓库信息**：
- **仓库名称**: `openclaw-memu-auto-memory`
- **描述**: `OpenClaw 双自动记忆系统`
- **私有**: ❌ 不勾选
- **初始化**: ❌ 不要勾选

### 2. 推送代码

```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory

# 添加远程仓库
git remote add gitea http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git

# 推送
git push -u gitea main
```

### 3. 验证

访问：http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory

---

## 方案 C：两者都推送

```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory

# 添加两个远程
git remote add origin https://github.com/Left2y/openclaw-memu-auto-memory.git
git remote add gitea http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git

# 推送到两个远程
git push -u origin main
git push gitea main
```

---

## 后续更新

```bash
cd ~/.openclaw/workspace/skills/memu-auto-memory

# 提交更改
git add -A
git commit -m "fix: 描述你的更改"

# 推送到所有远程
git push origin main
git push gitea main
```

---

## 版本发布

### 打标签
```bash
git tag -a v0.1.0 -m "Initial release"
git push origin v0.1.0
git push gitea v0.1.0
```

### GitHub Release
访问：https://github.com/Left2y/openclaw-memu-auto-memory/releases/new
- **Tag version**: `v0.1.0`
- **Release title**: `v0.1.0 - Initial Release`
- **Description**: 自动生成 changelog

---

## 安装方式

### 从 GitHub 安装
```bash
git clone https://github.com/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory
```

### 从 Gitea 安装
```bash
git clone http://192.168.2.217:8418/Left2y/openclaw-memu-auto-memory.git ~/.openclaw/workspace/skills/memu-auto-memory
```

---

*最后更新：2026-03-09*
