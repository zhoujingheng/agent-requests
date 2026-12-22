# Agent 接单台

一个静态单页网站：客户填写 Agent 需求、报价、工期，提交后数据本地汇总并转发到你的邮箱。

## 功能

- 📝 客户提交表单：需求标题、类型、描述、预算报价、期望工期、称呼、联系方式
- ✅ 表单必填校验
- 💾 数据保存在浏览器 localStorage，可在「需求管理」查看
- 📊 支持导出 CSV / JSON，可删除单条或清空
- 📧 提交后通过 Web3Forms 免费转发到你的邮箱（无需后端，需配置 access key）
- 📋 提交成功页提供「复制需求单 / 用邮件发送」兜底，确保不漏单
- 📱 响应式，适配手机

## 部署到 GitHub Pages

1. 本仓库推动成功后，进入 GitHub 仓库 → Settings → Pages
2. Source 选择 `Deploy from a branch`，分支选 `main`，目录 `/ (root)`，保存
3. 稍等片刻，访问 `https://zhoujingheng.github.io/agent-requests/`

## 邮件通知设置（Web3Forms）

原先的 FormSubmit 端点在该网络下持续超时，已弃用，改用 Web3Forms（免费 250 次/月、无需激活邮箱、key 可公开放前端）。

1. 打开 https://web3forms.com/ → 点 **Create Your Form**（https://app.web3forms.com/onboarding/create）
2. 输入邮箱 `294046665@qq.com` 完成验证，获取 **access key**
3. 把 `app.js` 第 8 行的 `YOUR_WEB3FORMS_ACCESS_KEY` 换成你的 key：
   ```js
   const WEB3FORMS_ACCESS_KEY = "这里填你的key";
   ```
4. commit + push 到 GitHub，等待 Pages 更新

> 收件邮箱在 `app.js` 顶部的 `NOTIFY_EMAIL`（同时用于兜底「用邮件发送」按钮）。
> 未配置 key 时客户仍可提交，页面会引导客户复制需求单或用邮件客户端发送，不会漏单。

## 本地预览

```bash
cd 项目目录
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```
