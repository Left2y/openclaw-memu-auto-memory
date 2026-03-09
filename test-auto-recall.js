#!/usr/bin/env node
/**
 * autoRecall MVP 独立测试脚本
 */

const path = require('path');
const { autoRecall } = require('./auto-recall');

async function runTests() {
  console.log('🧪 autoRecall MVP 测试开始\n');
  console.log('=' .repeat(50));

  const testCases = [
    {
      name: '测试 1: 触发词 "上次"',
      input: '上次我说的那个计划是什么？',
      expectRecall: true
    },
    {
      name: '测试 2: 触发词 "之前"',
      input: '记得我之前提到的 UI 设计项目吗？',
      expectRecall: true
    },
    {
      name: '测试 3: 触发词 "那个"',
      input: '那个减肥计划现在怎么样了？',
      expectRecall: true
    },
    {
      name: '测试 4: 无触发词',
      input: '今天天气不错。',
      expectRecall: false
    },
    {
      name: '测试 5: 触发词 "计划"',
      input: '帮我看看今天的待办计划',
      expectRecall: true
    },
    {
      name: '测试 6: 触发词 "记得"',
      input: '你还记得我说过要减肥吗',
      expectRecall: true
    },
    {
      name: '测试 7: 复杂查询',
      input: '上次说的 NAS Gitea 同步后来成功了吗',
      expectRecall: true
    }
  ];

  let passed = 0;
  let failed = 0;

  for (const test of testCases) {
    console.log(`\n${test.name}`);
    console.log(`输入：${test.input}`);
    console.log('-'.repeat(40));

    try {
      const result = await autoRecall(test.input);
      const triggered = result !== null && result !== '';

      if (triggered === test.expectRecall) {
        console.log(`✅ 预期：${test.expectRecall ? '触发' : '不触发'} | 实际：${triggered ? '触发' : '不触发'}`);
        passed++;

        if (result) {
          console.log(`\n📋 检索结果:\n${result.substring(0, 300)}${result.length > 300 ? '...' : ''}`);
        }
      } else {
        console.log(`❌ 预期：${test.expectRecall ? '触发' : '不触发'} | 实际：${triggered ? '触发' : '不触发'}`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ 测试异常：${error.message}`);
      failed++;
    }

    console.log('=' .repeat(50));
  }

  console.log('\n📊 测试结果汇总');
  console.log('=' .repeat(50));
  console.log(`通过：${passed}/${testCases.length}`);
  console.log(`失败：${failed}/${testCases.length}`);
  console.log('=' .repeat(50));

  if (failed === 0) {
    console.log('🎉 所有测试通过！');
  } else {
    console.log('⚠️  部分测试失败，请检查。');
  }
}

runTests().catch(console.error);
