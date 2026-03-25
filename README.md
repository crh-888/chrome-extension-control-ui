# OpenClaw Control UI

一个用于 OpenClaw 控制面板的 Chrome 扩展程序。

## 功能特性

- 🔗 快速连接 OpenClaw 服务
- 📊 实时状态监控
- ⚙️ 灵活的设置配置
- 🚀 一键打开控制面板

## 安装方法

### 开发者模式安装

1. 打开 Chrome 浏览器，访问 `chrome://extensions/`
2. 开启右上角的「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择本项目文件夹
5. 扩展程序安装完成

### 打包安装

```bash
# 在 chrome://extensions/ 页面点击「打包扩展程序」
# 选择项目目录进行打包
```

## 使用说明

1. 点击浏览器工具栏中的扩展图标
2. 配置服务器地址（默认：`http://localhost:8080`）
3. 如需认证，输入 API Key
4. 点击「保存设置」
5. 使用快捷按钮进行操作

## 配置项

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| 服务器地址 | OpenClaw 服务地址 | `http://localhost:8080` |
| API Key | 认证密钥（可选） | 空 |

## 开发

### 项目结构

```
chrome-extension-control-ui/
├── manifest.json      # 扩展配置文件
├── popup.html         # 弹出窗口 HTML
├── popup.css          # 样式文件
├── popup.js           # 弹出窗口脚本
├── background.js      # 后台服务脚本
├── icons/             # 图标资源
└── README.md          # 说明文档
```

### 本地开发

1. 克隆仓库
2. 在 Chrome 中以开发者模式加载
3. 修改代码后在扩展页面点击「刷新」按钮

## 技术栈

- Chrome Extension Manifest V3
- Vanilla JavaScript
- CSS3 (暗色主题)
- Chrome Storage API

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

---

**作者**: [crh-888](https://github.com/crh-888)