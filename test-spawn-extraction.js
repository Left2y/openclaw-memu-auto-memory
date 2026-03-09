const { AutoCapture } = require('./auto-capture');

async function testExtraction() {
  console.log('Testing AutoCapture Extraction with Spawn...');
  
  const ac = new AutoCapture({
    model: 'dashscope-coding/qwen3.5-plus'
  });

  const testTranscript = `
用户：我想从今天开始正式启动减肥计划，目前的体重是 233.2 斤，目标是 4 个月减到 180 斤。
守岸人：好的，我已为您记录。每天运动 30 分钟和 2L 饮水是核心。
用户：另外，关于 OpenClaw 的那个 autoCapture 插件，我决定用 qwen3.5-plus 作为默认提取模型。
守岸人：明白。默认模型已设定。
用户：帮我记一下，明天下午 3 点要和王工开会讨论前端组件化。
守岸人：已记入待办事项。
`;

  try {
    const result = await ac.autoCapture(testTranscript);
    console.log('AutoCapture Result:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Test Failed:', err);
  }
}

testExtraction();
