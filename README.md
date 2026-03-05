# Second Brain - 第二大脑

一个简洁、优雅的个人知识管理系统，基于 Next.js 构建。

![screenshot](./screenshot.png)

## 功能特性

- 🔍 **全局搜索** - 按 `Cmd+K` (或 `Ctrl+K`) 快速搜索所有记忆
- 📋 **记忆列表** - 按日期分组展示所有笔记、对话和收藏
- 🏷️ **多维筛选** - 按类型、日期范围、标签筛选
- 🎨 **干净界面** - 极简设计，专注内容
- 📱 **响应式** - 适配桌面和移动设备
- ⌨️ **键盘导航** - 支持键盘快捷操作

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **搜索**: Fuse.js (模糊搜索)
- **图标**: Lucide React

## 开始使用

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 启动
npm start
```

访问 `http://localhost:3000`

## 数据结构

记忆项包含以下字段：

```typescript
interface Memory {
  id: string;           // 唯一标识
  title: string;        // 标题
  content: string;      // 内容
  type: MemoryType;     // 类型: conversation | note | idea | bookmark | task
  date: string;         // 日期 (YYYY-MM-DD)
  tags: string[];       // 标签列表
  source?: string;      // 来源 (可选)
}
```

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Cmd/Ctrl + K` | 打开全局搜索 |
| `↑ / ↓` | 搜索结果导航 |
| `Enter` | 打开选中项 |
| `Esc` | 关闭弹窗/详情 |

## 自定义数据

编辑 `data/memories.ts` 文件添加你自己的记忆数据。

## 项目结构

```
second-brain/
├── app/              # Next.js App Router
├── components/       # React 组件
├── data/            # 数据文件
├── lib/             # 工具函数
├── types/           # TypeScript 类型
└── ...
```

## License

MIT
