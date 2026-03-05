import { Memory, MemoryType } from '@/types';

export const mockMemories: Memory[] = [
  {
    id: '1',
    title: '股票行情分析 - AI算力板块',
    content: '分析了2026年3月A股行情，AI算力产业链是最强主线。光模块、AI芯片、半导体设备值得关注。政策持续推进"人工智能+"行动，阿里、华为等巨头加大投资。',
    type: 'conversation',
    date: '2026-03-05',
    tags: ['股票', 'AI', '投资', '分析'],
    source: '与Kimi的对话'
  },
  {
    id: '2',
    title: 'Second Brain 系统设计思路',
    content: '构建一个个人知识管理系统，核心功能包括：全文搜索、按类型筛选、时间线视图、标签系统。技术栈选择Next.js + Tailwind + Fuse.js。',
    type: 'idea',
    date: '2026-03-05',
    tags: ['项目', '笔记', '设计'],
  },
  {
    id: '3',
    title: '前端性能优化清单',
    content: '1. 图片懒加载和WebP格式\n2. 代码分割和动态导入\n3. 缓存策略： stale-while-revalidate\n4. 减少重排重绘\n5. 使用Web Workers处理大量计算',
    type: 'note',
    date: '2026-03-04',
    tags: ['前端', '性能', '技术'],
  },
  {
    id: '4',
    title: '人形机器人投资机会',
    content: 'Figure AI发布Helix模型，特斯拉Optimus进展迅速。国内政策明确应用场景牵引战略。关注：减速器、传感器、丝杠、Tier1厂商。',
    type: 'note',
    date: '2026-03-04',
    tags: ['机器人', '投资', '科技'],
  },
  {
    id: '5',
    title: 'React 19新特性',
    content: 'React 19带来了Server Components、Actions、useOptimistic等重要更新。需要重点学习的新概念：\n- Server Actions\n- useFormStatus\n- useOptimistic\n- Document Metadata API',
    type: 'bookmark',
    date: '2026-03-03',
    tags: ['React', '前端', '学习'],
    source: 'React官方文档'
  },
  {
    id: '6',
    title: '白板应用技术选型',
    content: 'Electron + React + Canvas API。考虑使用Fabric.js或自研渲染引擎。性能是关键，需要优化大量图形元素的渲染。',
    type: 'conversation',
    date: '2026-03-03',
    tags: ['白板', 'Electron', '项目'],
    source: '与Kimi的对话'
  },
  {
    id: '7',
    title: '2026年读书清单',
    content: '技术类：\n- 《Designing Data-Intensive Applications》\n- 《Building Microservices》\n\n产品类：\n- 《The Lean Startup》\n- 《Hooked》',
    type: 'note',
    date: '2026-03-02',
    tags: ['读书', '计划'],
  },
  {
    id: '8',
    title: '半导体行业涨价潮',
    content: '存储芯片率先涨价，美光、三星、SK海力士4月起提高NAND报价。涨价从存储蔓延至功率器件、晶圆代工、封测等环节。关注国产替代机会。',
    type: 'note',
    date: '2026-03-01',
    tags: ['半导体', '投资', '行业'],
  },
  {
    id: '9',
    title: 'Next.js项目结构最佳实践',
    content: 'app目录结构：\n- (routes) - 路由分组\n- api - API路由\n- components - 共享组件\n- lib - 工具函数\n- hooks - 自定义hooks\n- types - TypeScript类型',
    type: 'note',
    date: '2026-02-28',
    tags: ['Next.js', '最佳实践', '前端'],
  },
  {
    id: '10',
    title: '工作计划：Q1目标',
    content: '1. 完成白板应用MVP\n2. 学习Rust基础\n3. 深入研究AI应用开发\n4. 输出3篇技术博客',
    type: 'task',
    date: '2026-02-27',
    tags: ['工作', '计划', '目标'],
  },
  {
    id: '11',
    title: 'TypeScript高级类型技巧',
    content: '实用技巧：\n- Conditional Types\n- Mapped Types\n- Template Literal Types\n- infer关键字\n- 递归类型',
    type: 'note',
    date: '2026-02-26',
    tags: ['TypeScript', '技术'],
  },
  {
    id: '12',
    title: 'AI编程助手对比',
    content: '对比了Cursor、GitHub Copilot、Claude Code等工具。Cursor在代码理解和项目级操作上表现最好。Claude Code适合复杂架构设计讨论。',
    type: 'conversation',
    date: '2026-02-25',
    tags: ['AI', '工具', '效率'],
    source: '与Kimi的对话'
  }
];

export const memoryTypeLabels: Record<MemoryType, string> = {
  conversation: '对话',
  note: '笔记',
  idea: '灵感',
  bookmark: '收藏',
  task: '任务'
};

export const memoryTypeColors: Record<MemoryType, string> = {
  conversation: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  note: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  idea: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  bookmark: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  task: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
};
