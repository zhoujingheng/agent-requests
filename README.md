# Agent 接单台

一个静态单页网站：客户填写 Agent 需求、报价、工期，提交后数据本地汇总并转发到你的邮箱。

## 功能

- 📝 客户提交表单：需求标题、类型、描述、预算报价、期望工期、称呼、联系方式
- ✅ 表单必填校验
- 💾 数据保存在浏览器 localStorage，可在「需求管理」查看
- 📊 支持导出 CSV / JSON，可删除单条或清空
- 📧 提交后通过 FormSubmit 免费转发到你的邮箱（无需后端）
- 📱 响应式，适配手机

## 部署到 GitHub Pages

1. 本仓库推动成功后，进入 GitHub 仓库 → Settings → Pages
2. Source 选择 `Deploy from a branch`，分支选 `main`，目录 `/ (root)`，保存
3. 稍等片刻，访问 `https://zhoujingheng.github.io/agent-requests/`

## 修改接收邮箱

编辑 `app.js` 顶部的 `NOTIFY_EMAIL`，改成你的邮箱，重新 commit + push 即可。

> 邮件转发用 FormSubmit 标准端点（通过隐藏 iframe 提交，稳定且不刷新页面）。
> 首次使用若未激活：去接收邮箱找到 FormSubmit 的确认邮件并点确认链接。当前邮箱已激活，无需此步。

## 本地预览

```bash
cd 项目目录
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```
