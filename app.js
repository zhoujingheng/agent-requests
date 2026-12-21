/* ================= 配置 ================= */
// 接收需求的邮箱：客户提交后，FormSubmit 会把内容转发到这里。改成你自己的邮箱即可。
const NOTIFY_EMAIL = "294046665@qq.com";
// FormSubmit 首次使用需激活：第一次提交后，去邮箱点确认链接，之后即可正常转发。
const FORMSUBMIT_URL = "https://formsubmit.co/ajax/" + NOTIFY_EMAIL;

const STORAGE_KEY = "agent_requests_v1";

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

/* ================= 存储 ================= */
function loadRequests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function saveRequests(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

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
    ["title", "请填写需求标题"],
    ["type", "请选择 Agent 类型"],
    ["budget", "请填写预算报价"],
    ["desc", "请填写需求描述"],
    ["name", "请填写你的称呼"],
    ["contact", "请填写联系方式"],
  ];
  form.querySelectorAll(".err").forEach((e) => (e.textContent = ""));
  form.querySelectorAll(".invalid").forEach((e) => e.classList.remove("invalid"));
  let ok = true;
  for (const [id, msg] of checks) {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      setError(el, msg);
      ok = false;
    }
  }
  const budget = document.getElementById("budget");
  if (budget.value && Number(budget.value) < 0) {
    setError(budget, "报价不能为负数");
    ok = false;
  }
  if (!ok) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
  }
  return ok;
}

/* ================= 提交 ================= */
async function forwardByEmail(data) {
  // 静默转发到邮箱；失败不影响本地保存（客户仍能在管理面板看到/导出）
  try {
    await fetch(FORMSUBMIT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `【新需求】${data.title} · ¥${data.budget}`,
        _template: "table",
        需求标题: data.title,
        Agent类型: data.type,
        预算报价: "¥" + data.budget,
        期望工期: data.timeline || "不限/可协商",
        需求描述: data.desc,
        联系人: data.name,
        联系方式: data.contact,
        提交时间: fmtTime(data.time),
      }),
    });
    return true;
  } catch (e) {
    return false;
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "提交中…";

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

  form.hidden = true;
  successBox.hidden = false;
  successMsg.textContent = emailed
    ? "已收到你的需求，我会尽快评估。合适的单子会主动联系你。"
    : "已收到你的需求（本地已记录），我会尽快评估并联系你。";
  successBox.scrollIntoView({ behavior: "smooth", block: "center" });

  submitBtn.disabled = false;
  submitBtn.textContent = "提交需求";
});

anotherBtn.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  successBox.hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ================= 管理面板 ================= */
function openAdmin() {
  renderAdmin();
  adminModal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeAdmin() {
  adminModal.hidden = true;
  document.body.style.overflow = "";
}
document.getElementById("adminLink").addEventListener("click", (e) => { e.preventDefault(); openAdmin(); });
document.getElementById("adminLinkFooter").addEventListener("click", (e) => { e.preventDefault(); openAdmin(); });
adminModal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-close")) closeAdmin(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !adminModal.hidden) closeAdmin(); });

function renderAdmin() {
  const list = loadRequests();
  countNum.textContent = list.length;
  adminTbody.innerHTML = "";
  emptyState.hidden = list.length > 0;

  list.forEach((d) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fmtTime(d.time)}</td>
      <td><b>${escapeHtml(d.title)}</b></td>
      <td>${escapeHtml(d.type)}</td>
      <td>¥${escapeHtml(d.budget)}</td>
      <td>${escapeHtml(d.timeline || "不限/可协商")}</td>
      <td>${escapeHtml(d.name)}</td>
      <td>${escapeHtml(d.contact)}</td>
      <td class="desc-cell"><span title="${escapeHtml(d.desc)}">${escapeHtml(d.desc)}</span></td>
      <td><button class="del-btn" data-id="${d.id}">删除</button></td>
    `;
    adminTbody.appendChild(tr);
  });

  adminTbody.querySelectorAll(".del-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!confirm("确定删除这条需求？")) return;
      saveRequests(loadRequests().filter((x) => x.id !== btn.dataset.id));
      renderAdmin();
      showToast("已删除");
    });
  });
}

/* ================= 导出 ================= */
function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const list = loadRequests();
  if (!list.length) return showToast("暂无数据可导出");
  download(JSON.stringify(list, null, 2), `agent需求_${stamp()}.json`, "application/json;charset=utf-8");
  showToast("已导出 JSON");
});
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const list = loadRequests();
  if (!list.length) return showToast("暂无数据可导出");
  const head = ["提交时间", "需求标题", "Agent类型", "预算报价", "期望工期", "联系人", "联系方式", "需求描述"];
  const rows = list.map((d) => [
    fmtTime(d.time), d.title, d.type, "¥" + d.budget, d.timeline || "不限/可协商",
    d.name, d.contact, d.desc,
  ]);
  const csv = [head, ...rows]
    .map((row) => row.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(","))
    .join("\r\n");
  download("\uFEFF" + csv, `agent需求_${stamp()}.csv`, "text/csv;charset=utf-8");
  showToast("已导出 CSV");
});
document.getElementById("clearBtn").addEventListener("click", () => {
  if (!loadRequests().length) return showToast("暂无数据");
  if (!confirm("确定清空全部需求记录？此操作不可恢复，建议先导出备份。")) return;
  saveRequests([]);
  renderAdmin();
  showToast("已清空");
});
