# 语文教学指引

这是一个面向初中语文优等生的语文教学指引介绍页，聚焦深度阅读、思辨表达、作文提升、古诗文鉴赏和课堂方法。

## 本地预览

最简单的方式是直接打开仓库根目录下的 `index.html`。

也可以启动本地静态服务：

```bash
python -m http.server 8088 --bind 127.0.0.1
```

然后访问：

```text
http://127.0.0.1:8088/
```

## 自动检查

```bash
npm test
```

检查内容包括页面关键文案、导航锚点、静态资源路径和基础响应式样式。

## 部署到 GitHub Pages

1. 将仓库推送到 GitHub。
2. 打开仓库的 `Settings`。
3. 进入 `Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. `Branch` 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub 生成访问地址。

页面是纯静态文件，不需要构建步骤。
