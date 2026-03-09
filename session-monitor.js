const fs = require('fs');
const path = require('path');

class SessionMonitor {
  constructor(timeoutMs = 10 * 60 * 1000) {
    this.timeoutMs = timeoutMs;
    this.timer = null;
    this.onSessionEnd = null;
    this.lastActivity = Date.now();
  }

  // 更新活动时间，重置计时器
  updateActivity() {
    this.lastActivity = Date.now();
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      this.triggerEnd();
    }, this.timeoutMs);
  }

  // 手动触发结束（用于测试或强制提取）
  triggerEnd() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.onSessionEnd) {
      this.onSessionEnd();
    }
  }

  // 监听结束事件
  onEnd(callback) {
    this.onSessionEnd = callback;
  }
}

module.exports = SessionMonitor;
