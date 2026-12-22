/* ================= 配置 ================= */
// 接收需求的邮箱（用于兜底邮件按钮）
const NOTIFY_EMAIL = "294046665@qq.com";
// Web3Forms 邮件通知：把下面占位符换成你的 access key
// 申请：https://web3forms.com/ → Create Your Form → 输入 294046665@qq.com → 复制 key
// 免费 250 次/月，key 可公开放前端，无需激活邮箱
const WEB3FORMS_ACCESS_KEY = "d9fd12c3-8d28-416d-81c6-c5a1d4a6854a";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const STORAGE_KEY = "agent_requests_v1";
const LANG_KEY = "agent_site_lang";

/* ================= 多语言字典 ================= */
const I18N = {
  zh: {
    pageTitle: "Agent 接单台 · 发布你的 AI Agent 需求",
    brand: "Agent 接单台",
    navHow: "合作流程", navPost: "发布需求", navAdmin: "需求管理",
    badge: "✨ AI Agent 定制对接",
    heroTitle1: "发布你的 ", heroTitle2: "Agent 需求",
    heroSub: "需求、报价、工期都由你来定。<br>提交后我会认真评估，<strong>合适的单子主动与你联系</strong>。",
    ctaPost: "立即发布需求 →", ctaHow: "了解流程",
    stat1: "已落地 Agent", stat2: "专属对接", stat3: "需求响应",
    artScope: "需求", artBudget: "报价", artTime: "工期",
    artSubmitted: "✓ 已提交", artContact: "💬 主动联系你",
    howTitle: "合作流程", howSub: "简单三步，把想法交给我",
    step1Title: "填写需求", step1Desc: "说清场景、预算与期望时间，信息越具体越好评估。",
    step2Title: "我来评估", step2Desc: "筛选匹配度高、可交付的需求，认真对待每一份托付。",
    step3Title: "主动联系", step3Desc: "合适的单子我会主动对接细节、方案与交付计划。",
    formTitle: "发布需求", formSub: '带 <span class="req">*</span> 为必填项',
    fTitle: "需求标题", fType: "Agent 类型", fBudget: "预算报价", fDesc: "需求描述",
    fTimeline: "期望交付时间", fName: "你的称呼", fContact: "联系方式",
    phTitle: "一句话概括，如：电商客服知识库问答 Agent",
    phBudget: "例如：3000",
    phDesc: "尽量描述：业务场景、要解决的问题、期望功能、有无现成资料等。",
    phName: "如：张先生 / 李明", phContact: "邮箱或微信号，方便我联系你",
    optSelect: "请选择类型", opt1: "智能客服 / 问答", opt2: "知识库 / 文档检索",
    opt3: "数据分析 / 报表", opt4: "自动化工作流", opt5: "内容生成 / 文案", opt6: "其他定制",
    tl0: "不限 / 可协商", tl1: "越快越好", tl2: "1 周内", tl3: "2 周内", tl4: "1 个月内", tl5: "长期合作",
    privacy: "🔒 你的信息仅用于需求评估与对接，不会公开。",
    submitBtn: "提交需求", submitting: "提交中…",
    successTitle: "需求已提交",
    successMsgBase: "已收到你的需求，我会尽快评估。合适的单子会主动联系你。",
    successMsgLocal: "需求已记录在本页面。为确保我收到，请点下方「复制需求单」或「用邮件发送」发给我。",
    anotherBtn: "再发布一条",
    copyReq: "复制需求单", mailtoBtn: "用邮件发送",
    successTip: "若未收到自动通知，可复制或点击「用邮件发送」直接发给我。",
    copied: "需求单已复制，可直接发给我",
    mailSubjectTpl: "Agent 需求：",
    footerText: "Agent 接单台 · 让好想法落地", backTop: "回到顶部",
    adminTitle: "📋 需求管理", adminSub: "数据保存在当前浏览器，可导出备份",
    adminCount: '共 <b id="countNum">0</b> 条需求',
    exportCsv: "导出 CSV", exportJson: "导出 JSON", clearBtn: "清空",
    thTime: "时间", thTitle: "标题", thType: "类型", thBudget: "报价", thTime2: "工期",
    thName: "联系人", thContact: "联系方式", thDesc: "描述", thOp: "操作",
    emptyState: "还没有需求记录", delBtn: "删除",
    errTitle: "请填写需求标题", errType: "请选择 Agent 类型", errBudget: "请填写预算报价",
    errDesc: "请填写需求描述", errName: "请填写你的称呼", errContact: "请填写联系方式",
    errBudgetNeg: "报价不能为负数",
    confirmDel: "确定删除这条需求？", confirmClear: "确定清空全部需求记录？此操作不可恢复，建议先导出备份。",
    deleted: "已删除", cleared: "已清空", noData: "暂无数据可导出", noDataClear: "暂无数据",
    exportedCsv: "已导出 CSV", exportedJson: "已导出 JSON",
    flexible: "不限/可协商",
    mailSubject: "【新需求】",
    mail: { title: "需求标题", type: "Agent类型", budget: "预算报价", timeline: "期望工期",
            desc: "需求描述", name: "联系人", contact: "联系方式", time: "提交时间" },
    csvHead: ["提交时间", "需求标题", "Agent类型", "预算报价", "期望工期", "联系人", "联系方式", "需求描述"],
  },
  en: {
    pageTitle: "Agent Hub · Post Your AI Agent Request",
    brand: "Agent Hub",
    navHow: "How it works", navPost: "Post a Request", navAdmin: "Requests",
    badge: "✨ AI Agent Custom Development",
    heroTitle1: "Post your ", heroTitle2: "Agent Request",
    heroSub: "You set the scope, budget and timeline.<br>We'll review carefully and <strong>reach out if it's a good fit</strong>.",
    ctaPost: "Post a request →", ctaHow: "How it works",
    stat1: "Agents delivered", stat2: "1-on-1 support", stat3: "Fast response",
    artScope: "Scope", artBudget: "Budget", artTime: "Timeline",
    artSubmitted: "✓ Submitted", artContact: "💬 We'll contact you",
    howTitle: "How It Works", howSub: "Three simple steps to bring your idea to life",
    step1Title: "Describe it", step1Desc: "Share the scenario, budget and timeline — the more detail, the better.",
    step2Title: "We review", step2Desc: "We screen for high-fit, deliverable requests and treat every one seriously.",
    step3Title: "We reach out", step3Desc: "For a good fit, we'll proactively discuss details, approach and delivery.",
    formTitle: "Post a Request", formSub: 'Fields marked <span class="req">*</span> are required',
    fTitle: "Request title", fType: "Agent type", fBudget: "Budget", fDesc: "Description",
    fTimeline: "Expected timeline", fName: "Your name", fContact: "Contact",
    phTitle: "One line summary, e.g. E-commerce customer service QA Agent",
    phBudget: "e.g. 3000",
    phDesc: "Describe your business scenario, the problem to solve, expected features, and any existing materials.",
    phName: "e.g. Mr. Zhang / Li Ming", phContact: "Email or WeChat ID so we can reach you",
    optSelect: "Select a type", opt1: "Customer service / QA", opt2: "Knowledge base / Doc search",
    opt3: "Data analysis / Reporting", opt4: "Workflow automation", opt5: "Content generation / Copywriting", opt6: "Other custom",
    tl0: "Flexible / Negotiable", tl1: "As soon as possible", tl2: "Within 1 week", tl3: "Within 2 weeks", tl4: "Within 1 month", tl5: "Long-term collaboration",
    privacy: "🔒 Your information is only used for evaluation and contact, never published.",
    submitBtn: "Submit request", submitting: "Submitting…",
    successTitle: "Request submitted",
    successMsgBase: "We've received your request and will review it shortly. We'll reach out if it's a good fit.",
    successMsgLocal: "Your request is saved on this page. To make sure we receive it, please copy or email it using the buttons below.",
    anotherBtn: "Post another",
    copyReq: "Copy request", mailtoBtn: "Send via email",
    successTip: "If automatic notification fails, copy or email the request directly.",
    copied: "Request copied — send it to us",
    mailSubjectTpl: "Agent Request: ",
    footerText: "Agent Hub · Bring good ideas to life", backTop: "Back to top",
    adminTitle: "📋 Request Management", adminSub: "Data is stored in this browser; export for backup",
    adminCount: '<b id="countNum">0</b> requests total',
    exportCsv: "Export CSV", exportJson: "Export JSON", clearBtn: "Clear all",
    thTime: "Time", thTitle: "Title", thType: "Type", thBudget: "Budget", thTime2: "Timeline",
    thName: "Contact name", thContact: "Contact info", thDesc: "Description", thOp: "Action",
    emptyState: "No requests yet", delBtn: "Delete",
    errTitle: "Please enter a request title", errType: "Please select an Agent type", errBudget: "Please enter a budget",
    errDesc: "Please enter a description", errName: "Please enter your name", errContact: "Please enter contact info",
    errBudgetNeg: "Budget cannot be negative",
    confirmDel: "Delete this request?", confirmClear: "Clear all requests? This cannot be undone. Export a backup first.",
    deleted: "Deleted", cleared: "Cleared", noData: "No data to export", noDataClear: "No data",
    exportedCsv: "CSV exported", exportedJson: "JSON exported",
    flexible: "Flexible/Negotiable",
    mailSubject: "[New Request] ",
    mail: { title: "Title", type: "Agent Type", budget: "Budget", timeline: "Timeline",
            desc: "Description", name: "Contact", contact: "Contact Info", time: "Submitted" },
    csvHead: ["Submitted", "Title", "Agent Type", "Budget", "Timeline", "Contact Name", "Contact Info", "Description"],
  },
};

let LANG = "zh";
let lastEmailed = false;
function t(key) { return (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key] || key; }

/* ================= DOM ================= */
const form = document.getElementById("requestForm");
const submitBtn = document.getElementById("submitBtn");
const successBox = document.getElementById("successBox");
const successMsg = document.getElementById("successMsg");
const anotherBtn = document.getElementById("anotherBtn");
const toast = document.getElementById("toast");

const adminModal = document.getElementById("adminModal");
const adminTbody = document.getElementById("adminTbody");
const emptyState = document.getElementById("emptyState");
const countNum = document.getElementById("countNum");

/* ================= 语言切换 ================= */
function applyLang(lang) {
  LANG = lang === "en" ? "en" : "zh";
  document.documentElement.lang = LANG === "en" ? "en" : "zh-CN";
  localStorage.setItem(LANG_KEY, LANG);
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  // 恢复 countNum（innerHTML 替换会重建 id）
  const c = document.getElementById("countNum");
  if (c) c.textContent = loadRequests().length;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === LANG);
  });
  // 切换语言后，若成功提示正显示，同步其文本
  if (!successBox.hidden) successMsg.textContent = lastEmailed ? t("successMsgBase") : t("successMsgLocal");
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* ================= 存储 ================= */
function loadRequests() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch (e) { return []; }
}
function saveRequests(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

/* ================= 工具 ================= */
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.hidden = true), 2600);
}
function fmtTime(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

/* ================= 校验 ================= */
function setError(field, msg) {
  const err = field.parentElement.querySelector(".err");
  if (err) err.textContent = msg;
  field.classList.toggle("invalid", !!msg);
}
function validate() {
  const checks = [
    ["title", "errTitle"], ["type", "errType"], ["budget", "errBudget"],
    ["desc", "errDesc"], ["name", "errName"], ["contact", "errContact"],
  ];
  form.querySelectorAll(".err").forEach((e) => (e.textContent = ""));
  form.querySelectorAll(".invalid").forEach((e) => e.classList.remove("invalid"));
  let ok = true;
  for (const [id, msgKey] of checks) {
    const el = document.getElementById(id);
    if (!el.value.trim()) { setError(el, t(msgKey)); ok = false; }
  }
  const budget = document.getElementById("budget");
  if (budget.value && Number(budget.value) < 0) { setError(budget, t("errBudgetNeg")); ok = false; }
  if (!ok) { const f = form.querySelector(".invalid"); if (f) f.focus(); }
  return ok;
}

/* ================= 提交 ================= */
function buildRequestText(data) {
  const m = I18N[LANG].mail;
  return [
    `${m.title}: ${data.title}`,
    `${m.type}: ${data.type}`,
    `${m.budget}: ¥${data.budget}`,
    `${m.timeline}: ${data.timeline || t("flexible")}`,
    `${m.desc}: ${data.desc}`,
    `${m.name}: ${data.name}`,
    `${m.contact}: ${data.contact}`,
    `${m.time}: ${fmtTime(data.time)}`,
  ].join("\n");
}

async function forwardByEmail(data) {
  // 未配置 key 时跳过，走兜底复制/发信流程
  if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY.indexOf("YOUR_") === 0) return false;
  const m = I18N[LANG].mail;
  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `${t("mailSubject")}${data.title} · ¥${data.budget}`,
        from_name: "Agent Hub",
        replyto: data.contact.includes("@") ? data.contact : undefined,
        [m.title]: data.title,
        [m.type]: data.type,
        [m.budget]: "¥" + data.budget,
        [m.timeline]: data.timeline || t("flexible"),
        [m.desc]: data.desc,
        [m.name]: data.name,
        [m.contact]: data.contact,
        [m.time]: fmtTime(data.time),
      }),
    });
    const json = await res.json();
    return !!(json && json.success);
  } catch (e) { return false; }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;
  submitBtn.disabled = true;
  submitBtn.textContent = t("submitting");

  const data = {
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    time: new Date().toISOString(),
    title: document.getElementById("title").value.trim(),
    type: document.getElementById("type").value,
    budget: document.getElementById("budget").value.trim(),
    desc: document.getElementById("desc").value.trim(),
    timeline: document.getElementById("timeline").value,
    name: document.getElementById("name").value.trim(),
    contact: document.getElementById("contact").value.trim(),
  };

  const list = loadRequests();
  list.unshift(data);
  saveRequests(list);

  const emailed = await forwardByEmail(data);
  lastEmailed = emailed;
  // 兜底：复制需求单 + mailto 按钮（无论自动通知是否成功都提供）
  const text = buildRequestText(data);
  document.getElementById("copyReqBtn").onclick = async () => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    showToast(t("copied"));
  };
  document.getElementById("mailtoBtn").href =
    `mailto:${NOTIFY_EMAIL}?subject=${encodeURIComponent(t("mailSubjectTpl") + data.title)}&body=${encodeURIComponent(text)}`;

  form.hidden = true;
  successBox.hidden = false;
  successMsg.textContent = emailed ? t("successMsgBase") : t("successMsgLocal");
  successBox.scrollIntoView({ behavior: "smooth", block: "center" });

  submitBtn.disabled = false;
  submitBtn.textContent = t("submitBtn");
});

anotherBtn.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  successBox.hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ================= 管理面板 ================= */
function openAdmin() { renderAdmin(); adminModal.hidden = false; document.body.style.overflow = "hidden"; }
function closeAdmin() { adminModal.hidden = true; document.body.style.overflow = ""; }
document.getElementById("adminLink").addEventListener("click", (e) => { e.preventDefault(); openAdmin(); });
document.getElementById("adminLinkFooter").addEventListener("click", (e) => { e.preventDefault(); openAdmin(); });
adminModal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closeAdmin(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !adminModal.hidden) closeAdmin(); });

function renderAdmin() {
  const list = loadRequests();
  const c = document.getElementById("countNum");
  if (c) c.textContent = list.length;
  adminTbody.innerHTML = "";
  emptyState.hidden = list.length > 0;
  const flex = t("flexible");
  list.forEach((d) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fmtTime(d.time)}</td>
      <td><b>${escapeHtml(d.title)}</b></td>
      <td>${escapeHtml(d.type)}</td>
      <td>¥${escapeHtml(d.budget)}</td>
      <td>${escapeHtml(d.timeline || flex)}</td>
      <td>${escapeHtml(d.name)}</td>
      <td>${escapeHtml(d.contact)}</td>
      <td class="desc-cell"><span title="${escapeHtml(d.desc)}">${escapeHtml(d.desc)}</span></td>
      <td><button class="del-btn" data-id="${d.id}">${t("delBtn")}</button></td>
    `;
    adminTbody.appendChild(tr);
  });
  adminTbody.querySelectorAll(".del-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!confirm(t("confirmDel"))) return;
      saveRequests(loadRequests().filter((x) => x.id !== btn.dataset.id));
      renderAdmin();
      showToast(t("deleted"));
    });
  });
}

/* ================= 导出 ================= */
function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const list = loadRequests();
  if (!list.length) return showToast(t("noData"));
  download(JSON.stringify(list, null, 2), `agent_requests_${stamp()}.json`, "application/json;charset=utf-8");
  showToast(t("exportedJson"));
});
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const list = loadRequests();
  if (!list.length) return showToast(t("noData"));
  const head = I18N[LANG].csvHead;
  const flex = t("flexible");
  const rows = list.map((d) => [
    fmtTime(d.time), d.title, d.type, "¥" + d.budget, d.timeline || flex, d.name, d.contact, d.desc,
  ]);
  const csv = [head, ...rows]
    .map((row) => row.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(","))
    .join("\r\n");
  download("\uFEFF" + csv, `agent_requests_${stamp()}.csv`, "text/csv;charset=utf-8");
  showToast(t("exportedCsv"));
});
document.getElementById("clearBtn").addEventListener("click", () => {
  if (!loadRequests().length) return showToast(t("noDataClear"));
  if (!confirm(t("confirmClear"))) return;
  saveRequests([]);
  renderAdmin();
  showToast(t("cleared"));
});

/* ================= 初始化 ================= */
applyLang(localStorage.getItem(LANG_KEY) || "zh");
