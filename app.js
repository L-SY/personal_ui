/*
 * Start here when adapting the template.
 * Keep this object small: it should describe the project, not its implementation.
 */
const TEMPLATE_CONFIG = {
  name: 'New Idea',
  subtitle: 'Personal workspace',
  eyebrow: 'PERSONAL UI / STARTER',
  description: 'A calm workspace for shaping small projects.',
  status: '进行中',
  progress: 36,
  updated: '今天更新',
  brief: '用一句话说明这个想法解决什么问题，以及它为什么值得继续。',
  audience: '你自己或一小组使用者',
  format: '轻量网页工具',
  scope: '先完成最小可用版本',
  nextStep: '确定第一个可验证的功能',
  accent: '#3b5bdb'
};

let records = [
  { id: 'IDEA-006', title: '制作首版可交互原型', type: '设计', status: '进行中', owner: 'You', updated: '今天 16:20' },
  { id: 'IDEA-005', title: '整理用户反馈与限制条件', type: '研究', status: '待处理', owner: 'You', updated: '今天 11:40' },
  { id: 'IDEA-004', title: '确定最小功能范围', type: '任务', status: '已完成', owner: 'You', updated: '昨天' },
  { id: 'IDEA-003', title: '比较三个可行方案', type: '研究', status: '已完成', owner: 'You', updated: '8 月 28 日' },
  { id: 'IDEA-002', title: '记录关键假设', type: '备注', status: '待处理', owner: 'You', updated: '8 月 27 日' },
  { id: 'IDEA-001', title: '写下最初的问题', type: '备注', status: '已完成', owner: 'You', updated: '8 月 26 日' }
];

const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];
const toast = document.querySelector('.toast');
const dialog = document.querySelector('#record-dialog');
const sidebar = document.querySelector('#sidebar');
const sidebarBackdrop = document.querySelector('#sidebar-backdrop');
const searchInput = document.querySelector('#record-search');
let activeFilter = '全部';
let toastTimer;

function applyConfig(config) {
  const resolvedConfig = { ...config, progressLabel: `${config.progress}%` };
  document.title = `${config.name} — Personal UI`;
  document.documentElement.style.setProperty('--color-accent', config.accent);
  document.documentElement.style.setProperty('--color-accent-soft', `color-mix(in srgb, ${config.accent} 9%, white)`);

  document.querySelectorAll('[data-config]').forEach(element => {
    const key = element.dataset.config;
    if (key in resolvedConfig) element.textContent = resolvedConfig[key];
  });

  document.querySelectorAll('[data-config-width="progress"]').forEach(element => {
    element.style.width = `${Math.max(0, Math.min(100, config.progress))}%`;
  });

  document.querySelectorAll('[data-setting]').forEach(input => {
    const key = input.dataset.setting;
    if (key in config) input.value = config[key];
  });
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function closeSidebar() {
  sidebar.classList.remove('is-open');
  sidebarBackdrop.classList.remove('is-visible');
}

function switchPage(name) {
  pages.forEach(page => page.classList.toggle('is-active', page.id === `page-${name}`));
  navItems.forEach(item => item.classList.toggle('is-active', item.dataset.page === name));
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]);
}

function statusBadge(status) {
  const safeStatus = escapeHtml(status);
  return `<span class="state-badge" data-status="${safeStatus}">${safeStatus}</span>`;
}

function recordRow(record, compact = false) {
  const safeRecord = Object.fromEntries(Object.entries(record).map(([key, value]) => [key, escapeHtml(value)]));
  if (compact) {
    return `<tr>
      <td class="id-cell">${safeRecord.id}</td>
      <td class="title-cell">${safeRecord.title}</td>
      <td>${safeRecord.type}</td>
      <td>${statusBadge(record.status)}</td>
      <td>${safeRecord.updated}</td>
    </tr>`;
  }

  return `<tr>
    <td class="select-cell"><input type="checkbox" aria-label="选择 ${safeRecord.id}"></td>
    <td class="id-cell">${safeRecord.id}</td>
    <td class="title-cell">${safeRecord.title}</td>
    <td>${safeRecord.type}</td>
    <td>${statusBadge(record.status)}</td>
    <td>${safeRecord.owner}</td>
    <td>${safeRecord.updated}</td>
    <td><button class="row-action" data-toast="在这里接入记录菜单" aria-label="记录操作">•••</button></td>
  </tr>`;
}

function filteredRecords() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  return records.filter(record => {
    const matchesStatus = activeFilter === '全部' || record.status === activeFilter;
    const haystack = `${record.id} ${record.title} ${record.type}`.toLocaleLowerCase();
    return matchesStatus && haystack.includes(query);
  });
}

function renderRecords() {
  const visibleRecords = filteredRecords();
  document.querySelector('#records-table').innerHTML = visibleRecords.map(record => recordRow(record)).join('');
  document.querySelector('#recent-records').innerHTML = records.slice(0, 4).map(record => recordRow(record, true)).join('');
  document.querySelector('#empty-state').classList.toggle('is-hidden', visibleRecords.length > 0);
  document.querySelector('#record-count').textContent = records.length;
  document.querySelector('#nav-record-count').textContent = records.length;
  document.querySelector('#open-count').textContent = records.filter(record => record.status !== '已完成').length;
}

document.addEventListener('click', event => {
  const pageControl = event.target.closest('[data-page]');
  if (pageControl) switchPage(pageControl.dataset.page);

  const toastControl = event.target.closest('[data-toast]');
  if (toastControl) showToast(toastControl.dataset.toast);
});

document.querySelectorAll('[data-open-dialog]').forEach(element => {
  element.addEventListener('click', () => dialog.showModal());
});

document.querySelector('#menu-button').addEventListener('click', () => {
  sidebar.classList.add('is-open');
  sidebarBackdrop.classList.add('is-visible');
});

sidebarBackdrop.addEventListener('click', closeSidebar);

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('is-active', item === chip));
    renderRecords();
  });
});

searchInput.addEventListener('input', renderRecords);

document.querySelector('#clear-filter').addEventListener('click', () => {
  activeFilter = '全部';
  searchInput.value = '';
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('is-active', chip.dataset.filter === '全部'));
  renderRecords();
});

document.querySelector('#create-record').addEventListener('click', event => {
  const form = document.querySelector('#record-form');
  if (!form.reportValidity()) {
    event.preventDefault();
    return;
  }

  const data = new FormData(form);
  records.unshift({
    id: `IDEA-${String(records.length + 1).padStart(3, '0')}`,
    title: data.get('title'),
    type: data.get('type'),
    status: data.get('status'),
    owner: 'You',
    updated: '刚刚'
  });
  form.reset();
  renderRecords();
  showToast('记录已添加到当前页面');
});

document.querySelector('[data-save-form]').addEventListener('click', () => showToast('草稿已保存在当前页面'));
document.querySelector('#workspace-form').addEventListener('submit', event => event.preventDefault());

document.querySelectorAll('[data-setting]').forEach(input => {
  input.addEventListener('input', () => {
    document.querySelectorAll(`[data-config="${input.dataset.setting}"]`).forEach(element => {
      element.textContent = input.value;
    });
  });
});

document.querySelector('#accent-picker').addEventListener('input', event => {
  const value = event.target.value;
  document.documentElement.style.setProperty('--color-accent', value);
  document.documentElement.style.setProperty('--color-accent-soft', `color-mix(in srgb, ${value} 9%, white)`);
  document.querySelector('#accent-value').textContent = value.toUpperCase();
  document.querySelector('[data-accent-code]').textContent = value.toUpperCase();
  document.querySelector('[data-accent-swatch]').style.setProperty('--swatch', value);
});

applyConfig(TEMPLATE_CONFIG);
renderRecords();
