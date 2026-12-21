# Agent 接单台

一个静态单页网站：客户填写 Agent 需求、报价、工期，提交后数据本地汇总并转发到你的邮箱。

## 功能

- 📝 客户提交表单：需求标题、类型、描述、预算报价、期望工期、称呼、联系方式
- ✅ 表单必填校验
- 💾 数据保存在浏览器 localStorage，可在「需求管理」查看
- 📊 支持导出 CSV / JSON，可删除单条或清空
- 📧 提交后通过 Web3Forms 免费转发到你的邮箱（无需后端，需配置 access key）
- 📱 响应式，适配手机

## 部署到 GitHub Pages

1. 本仓库推动成功后，进入 GitHub 仓库 → Settings → Pages
2. Source 选择 `Deploy from a branch`，分支选 `main`，目录 `/ (root)`，保存
3. 稍等片刻，访问 `https://zhoujingheng.github.io/agent-requests/`

## 邮件通知设置（Web3Forms）

邮件通知通过 Web3Forms 实现（免费 250 次/月，无需后端）。需填一个 access key：

1. 打开 https://web3forms.com/ → 点 **Create Your Form**
2. 输入邮箱 `294046665@qq.com`，按提示获取 **access key**（它会发到你邮箱/页面显示）
3. 把 `app.js` 第 7 行的 `YOUR_WEB3FORMS_ACCESS_KEY` 替换成你的 key：
   ```js
   const WEB3FORMS_ACCESS_KEY = "这里填你的key";
   ```
4. 重新 commit + push 到 GitHub，等待 Pages 更新即可

> 说明：access key 可公开放前端，无需激活邮箱。未填 key 时客户仍能提交（数据存浏览器本地），只是不发邮件。
> 之前用的 FormSubmit 因端点不稳定已弃用。

## 本地预览

```bash
cd 项目目录
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```
