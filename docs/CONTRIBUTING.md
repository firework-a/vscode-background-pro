# 贡献指南

> [English](./en/CONTRIBUTING.md) | 中文

感谢你对 Background Pro 的关注！我们欢迎各种形式的贡献。

## 报告问题

1. 在 GitHub Issues 中搜索是否已有相同问题
2. 如果没有，创建新的 Issue
3. 提供详细的问题描述和复现步骤
4. 包含 VS Code 版本和操作系统信息

## 提交代码

1. Fork 项目
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送到分支：`git push origin feature/amazing-feature`
5. 创建 Pull Request

## 代码规范

- 使用 TypeScript 严格模式
- 遵循现有的代码风格
- 确保所有现有测试通过

## 提交信息

- `feat: 添加新功能`
- `fix: 修复问题`
- `docs: 更新文档`
- `refactor: 重构代码`

## 开发环境

- Node.js 18+
- pnpm
- VS Code

```bash
git clone https://github.com/your-username/vsc-background-pro.git
cd vsc-background-pro
pnpm install
pnpm run watch
```

## 许可证

贡献即表示你同意你的代码在 MIT 许可证下发布。