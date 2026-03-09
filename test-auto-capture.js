const { AutoCapture } = require('./auto-capture');
const SessionMonitor = require('./session-monitor');

// 模拟对话内容（减肥计划/技术架构/待办）
const testTranscript = `
用户：我想从今天开始正式启动减肥计划，目前的体重是 233.2 斤，目标是 4 个月减到 180 斤。
守岸人：好的，我已为您记录。每天运动 30 分钟和 2L 饮水是核心。
用户：另外，关于 OpenClaw 的那个 autoCapture 插件，我决定用 qwen3.5-plus 作为默认提取模型。
守岸人：明白。默认模型已设定。
用户：帮我记一下，明天下午 3 点要和王工开会讨论前端组件化。
守岸人：已记入待办事项。
`;

async function runTest() {
  console.log('Testing AutoCapture MVP...');
  
  const ac = new AutoCapture({
    // 模拟提取，不调用外部命令
  });

  // 模拟提取出的数据
  const mockMemories = [
    {
      category: 'Fact',
      topic: '减肥计划',
      content: '当前体重 233.2 斤，目标 4 个月减到 180 斤。核心是每天运动 30 分钟和 2L 饮水。',
      timestamp: new Date().toISOString()
    },
    {
      category: 'Decision',
      topic: 'OpenClaw 架构',
      content: 'autoCapture 插件使用 qwen3.5-plus 作为默认提取模型。',
      timestamp: new Date().toISOString()
    },
    {
      category: 'Action Item',
      topic: '会议安排',
      content: '明天下午 3 点和王工开会讨论前端组件化。',
      timestamp: new Date().toISOString()
    }
  ];
  
  const monitor = new SessionMonitor(1000); // 设置短超时用于测试
  
  monitor.onEnd(async () => {
    console.log('Session ended detected by monitor.');
    
    // 绕过 extractor 调用，直接测试 storage 和 deduper
    console.log('Using mock memories for storage test...');
    await ac.storage.save(mockMemories);
    
    // 检查是否有文件生成
    const fs = require('fs');
    const path = require('path');
    const topicDir = path.join(__dirname, 'memory/topics');
    if (fs.existsSync(topicDir)) {
      const files = fs.readdirSync(topicDir);
      console.log('Generated topic files:', files);
      if (files.length > 0) {
        console.log('Sample file content:', fs.readFileSync(path.join(topicDir, files[0]), 'utf-8'));
      }
    }
  });

  // 模拟活动
  console.log('Simulating activity...');
  monitor.updateActivity();
  
  // 模拟等待超时
  console.log('Waiting for session timeout (1s)...');
  setTimeout(() => {
    // 检查是否已处理（通过日志判断）
  }, 3000);
}

runTest().catch(console.error);
