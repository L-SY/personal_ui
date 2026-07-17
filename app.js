const pages = [...document.querySelectorAll('.page')];
const navButtons = [...document.querySelectorAll('.nav-button')];
const toastElement = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toastElement.textContent = message;
  toastElement.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toastElement.classList.remove('is-visible'), 2200);
}

function switchPage(name) {
  pages.forEach(page => page.classList.toggle('is-active', page.id === `page-${name}`));
  navButtons.forEach(button => button.classList.toggle('is-active', button.dataset.page === name));
}

document.querySelectorAll('[data-page]').forEach(element => {
  element.addEventListener('click', event => {
    if (event.target.closest('.overview-cover button')) {
      event.stopPropagation();
      showToast('这是静态 UI 展示，未连接上传服务');
      return;
    }
    switchPage(element.dataset.page);
  });
});

document.querySelectorAll('[data-message]').forEach(element => {
  element.addEventListener('click', () => showToast(element.dataset.message));
});

document.querySelectorAll('[data-toast]').forEach(element => {
  element.addEventListener('click', () => showToast(element.dataset.toast));
});

document.querySelector('.star-button').addEventListener('click', event => {
  event.preventDefault();
  event.currentTarget.classList.toggle('is-active');
  event.currentTarget.textContent = event.currentTarget.classList.contains('is-active') ? '★' : '☆';
});

document.querySelectorAll('[data-entry-section]').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('[data-entry-section]').forEach(item => item.classList.toggle('is-active', item === tab));
    document.querySelector('#entry-raw').classList.toggle('is-hidden', tab.dataset.entrySection !== 'raw');
    document.querySelector('#entry-surface').classList.toggle('is-hidden', tab.dataset.entrySection !== 'surface');
  });
});

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('is-active', item === chip));
  });
});

document.querySelectorAll('[data-view]').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach(item => item.classList.toggle('is-active', item === tab));
    document.querySelector('#analysis-table').classList.toggle('is-active', tab.dataset.view === 'table');
    document.querySelector('#analysis-charts').classList.toggle('is-active', tab.dataset.view === 'charts');
  });
});

function createTemperatureCells(containerId, startIndex) {
  const container = document.querySelector(containerId);
  for (let offset = 0; offset < 16; offset += 1) {
    const index = startIndex + offset;
    const cell = document.createElement('label');
    cell.className = 'temperature-cell';
    cell.innerHTML = `
      <small>TF${String(index).padStart(2, '0')}</small>
      <output>—</output>
      <span><input type="number" value="180" aria-label="TF${index} 设定温度"><input type="checkbox" checked aria-label="TF${index} 启用"></span>
    `;
    container.appendChild(cell);
  }
}

createTemperatureCells('#temperature-a', 1);
createTemperatureCells('#temperature-b', 17);

const mockRecords = [
  ['127', '202604251000050007150036', '0036', '2026-04-25', '15', '1000×500×07', '1.79', '10.026', '0.0714', '70.0'],
  ['126', '202604251000050007150035', '0035', '2026-04-25', '15', '1000×500×07', '1.66', '9.957', '0.0667', '71.5'],
  ['125', '202604251000050007150034', '0034', '2026-04-25', '15', '1000×500×07', '1.66', '9.894', '0.0671', '71.5'],
  ['124', '202604251000050007150033', '0033', '2026-04-25', '15', '1000×500×07', '1.72', '9.916', '0.0694', '71.5'],
  ['123', '202604251000050007150032', '0032', '2026-04-25', '15', '1000×500×07', '1.64', '9.941', '0.0660', '72.0'],
  ['122', '202604251000050007150031', '0031', '2026-04-25', '15', '1000×500×07', '1.71', '9.925', '0.0689', '72.0'],
  ['121', '202604251000050007150030', '0030', '2026-04-25', '15', '1000×500×07', '1.71', '9.967', '0.0686', '70.5'],
  ['120', '202604251000050007150029', '0029', '2026-04-25', '15', '1000×500×07', '1.36', '10.342', '0.0526', '65.0'],
  ['119', '202604251000050007150028', '0028', '2026-04-25', '15', '1000×500×07', '1.36', '10.250', '0.0531', '65.0'],
  ['118', '202604251000050007150027', '0027', '2026-04-25', '15', '1000×500×07', '1.71', '9.922', '0.0689', '72.0'],
  ['117', '202604251000050007150026', '0026', '2026-04-25', '15', '1000×500×07', '1.76', '9.964', '0.0707', '72.5'],
  ['116', '202604251000050007150025', '0025', '2026-04-25', '15', '1000×500×07', '1.49', '10.271', '0.0580', '72.5']
];

const recordsBody = document.querySelector('#records-body');
mockRecords.forEach(record => {
  const row = document.createElement('tr');
  row.innerHTML = `<td><input type="checkbox" aria-label="选择记录 ${record[0]}"></td><td>☆</td>${record.map((value, index) => `<td class="${index < 2 ? 'mono-cell' : ''}">${value}</td>`).join('')}`;
  recordsBody.appendChild(row);
});

const chartSeries = [
  { title: '密度', unit: 'g/cm³', color: '#4263eb', min: 0.052, max: 0.072, values: [63, 58, 65, 52, 69, 61, 67, 56, 71, 62, 66, 59, 68, 64, 70, 57] },
  { title: '厚度', unit: 'mm', color: '#862e9c', min: 6.71, max: 12.50, values: [42, 46, 40, 72, 44, 39, 43, 41, 58, 36, 38, 47, 34, 43, 37, 41] },
  { title: '光滑面硬度', unit: 'HC', color: '#c2255c', min: 53.5, max: 73.5, values: [66, 72, 63, 69, 58, 65, 71, 61, 68, 52, 64, 70, 56, 67, 62, 69] },
  { title: '粗糙面硬度', unit: 'HC', color: '#e8590c', min: 56.5, max: 73.0, values: [62, 67, 58, 65, 70, 61, 68, 56, 64, 71, 60, 66, 59, 69, 63, 67] }
];

function chartSvg(series) {
  const width = 520;
  const height = 190;
  const margin = 18;
  const step = (width - margin * 2) / (series.values.length - 1);
  const points = series.values.map((value, index) => `${margin + index * step},${height - margin - value * 1.9}`).join(' ');
  const circles = series.values.map((value, index) => `<circle cx="${margin + index * step}" cy="${height - margin - value * 1.9}" r="3" fill="${series.color}" stroke="#fff" stroke-width="1.5"/>`).join('');
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${series.title}趋势演示">
      <line x1="${margin}" y1="35" x2="${width - margin}" y2="35" stroke="#c92a2a" stroke-dasharray="5 5" opacity=".65"/>
      <line x1="${margin}" y1="158" x2="${width - margin}" y2="158" stroke="#1971c2" stroke-dasharray="5 5" opacity=".65"/>
      <polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
      ${circles}
    </svg>`;
}

const chartGrid = document.querySelector('#chart-grid');
chartSeries.forEach(series => {
  const card = document.createElement('article');
  card.className = 'chart-card';
  card.style.setProperty('--series', series.color);
  card.innerHTML = `<header><h3><i></i>${series.title} <span>${series.unit}</span></h3><span>最高 ${series.max}　最低 ${series.min}</span></header>${chartSvg(series)}`;
  chartGrid.appendChild(card);
});
