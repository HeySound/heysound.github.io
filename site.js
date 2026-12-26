'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const project = 'https://github.com/abaichuan1017/HeyBuds';
const translations = [...all('[data-zh]')].map(node => [node, node.textContent]);
const langSwitch = $('#language');
const nav = $('#navigation');
const toggle = $('#toggle');
const dialog = $('dialog');
const query = $('#query');
const results = $('#results');
const more = $('#more');
let zh = false;

function setLocale(chinese) {
  zh = chinese;
  document.documentElement.lang = zh ? 'zh-Hans' : 'en';
  document.title = zh ? 'HeySound — 在 Mac 菜单栏管理耳机和音箱' : 'HeySound — Headphones and speakers in your Mac menu bar';
  for (const [node, english] of translations) node.textContent = zh ? node.dataset.zh : english;
  langSwitch.hidden = false;
  $('#language span').lang = zh ? 'en' : 'zh-Hans';
  $('#language span').textContent = zh ? 'EN' : '中文';
  langSwitch.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
  picker.setAttribute('aria-label', zh ? '选择应用' : 'Select an app');
  nav.setAttribute('aria-label', zh ? '主导航' : 'Main');
  toggle.setAttribute('aria-label', zh ? '菜单' : 'Menu');
  $('#close').setAttribute('aria-label', zh ? '关闭' : 'Close');
  query.placeholder = zh ? '搜索品牌或型号' : 'Search by brand or model';
  query.setAttribute('aria-label', query.placeholder);
  $('[data-link=speaker]').href = project + '/blob/heyspeaker-v0.1-beta.1/README' + (zh ? '' : '_EN') + '.md';
  $('[data-link=helper]').href = project + '/blob/main/docs/ADAPT_DEVICE.md' + (zh ? '' : '#english');
  $('[data-link=apple]').href = 'https://support.apple.com/' + (zh ? 'zh-cn' : 'en-us') + '/102445';
  selectApp(activeApp.id);
  renderDevices();
}

const picker = $('.app-picker');
const appButtons = [...picker.querySelectorAll('button')];
const appIDs = appButtons.map(button => button.getAttribute('aria-controls'));
const initial = location.hash.slice(1);
let activeApp = document.getElementById(appIDs.includes(initial) ? initial : appIDs[0]);

function updatePreview() {
  const link = activeApp.querySelector('.screen');
  const current = activeApp.querySelector('.views [aria-pressed="true"]');
  const key = current?.dataset.shot || link.dataset.first;
  const lang = key.startsWith('buds') ? '' : zh ? '-zh' : '-en';
  const url = 'assets/' + key + lang + '.webp';
  const name = activeApp.querySelector('h2').textContent;
  const label = current ? name + ' · ' + current.textContent : name;
  const image = link.querySelector('img') || new Image();
  if (!image.parentNode) link.prepend(image);
  image.alt = label;
  // Each screenshot has a different aspect ratio. Keep the original proportions.
  if (image.getAttribute('src') !== url) {
    image.removeAttribute('width');
    image.removeAttribute('height');
    image.src = url;
  }
  link.href = url;
  link.setAttribute('aria-label', zh ? '放大查看 ' + label : 'Enlarge ' + label);
}

function selectApp(id) {
  activeApp = document.getElementById(id);
  for (const [i, button] of appButtons.entries()) {
    const selected = appIDs[i] === id;
    document.getElementById(appIDs[i]).hidden = !selected;
    button.setAttribute('aria-pressed', String(selected));
  }
  updatePreview();
}
picker.hidden = false;
for (const [i, button] of appButtons.entries()) {
  button.onclick = () => {
    selectApp(appIDs[i]);
    history.replaceState(null, '', '#' + appIDs[i]);
  };
}

for (const group of all('.views')) {
  group.hidden = false;
  for (const button of group.querySelectorAll('button')) {
    button.onclick = () => {
      group.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      updatePreview();
    };
  }
}

// Product links also come from the GitHub profile and device lookup.
window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  if (appIDs.includes(id)) {
    selectApp(id);
    window.scrollTo(0, 0);
  }
});

function menu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.hidden = false;
toggle.onclick = () => {
  const open = !nav.classList.contains('open');
  menu(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
};
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});

if (dialog.showModal) {
  for (const link of all('[data-preview]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const id = link.dataset.preview;
      const app = $('#' + id);
      const name = app.querySelector('.screen img').alt;
      $('#preview-title').textContent = name;
      $('#preview-image').src = app.querySelector('.screen img').src;
      $('#preview-image').alt = name + (zh ? ' 界面示例' : ' interface preview');
      const download = app.querySelector('.button');
      $('#preview-app').href = download.href;
      $('#preview-app span').textContent = download.textContent;
      dialog.showModal();
    });
  }
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('#close, #preview-app')) dialog.close();
  };
}

// Keep edition and read-only notes from the release catalog alongside the model.
const aliases = {
  'OnePlus': '一加', 'realme': '真我', 'HUAWEI': '华为', 'EDIFIER': '漫步者',
  'Xiaomi': '小米', 'Redmi': '红米', 'Sony': '索尼', 'Samsung': '三星', 'Google': '谷歌',
  'Soundcore': '声阔 Anker 安克', 'Sennheiser': '森海塞尔', 'HONOR': '荣耀',
  'Bowers & Wilkins': '宝华韦健 B&W', 'ROSE': '弱水时砂', 'Baseus': '倍思'
};

const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const models = [];
if (typeof budsCatalog !== 'undefined') {
  for (const [group, labels] of Object.entries(budsCatalog)) {
    for (const label of labels) {
      const [name, rawNote] = label.replace(/）$/, '').split('（');
      const note = rawNote || ({
        'WF-C500': '仅电量 / Battery only',
        'WF-C510': '环境声与关闭 / Ambient Sound and Off'
      })[name] || '';
      const brands = group.startsWith('其他') ? ['realme'] : group.split(' / ');
      const brand = brands.find(part => normalize(name).startsWith(normalize(part))) || brands[0];
      const hasBrand = normalize(name).startsWith(normalize(brand));
      const labelName = hasBrand ? name : brand + ' ' + name;
      const model = hasBrand ? name.slice(brand.length).trim() : name;
      const aliasesForModel = (aliases[brand] || '').split(' ').map(alias => alias + model);
      const key = [labelName, ...aliasesForModel, note.match(/[A-Z0-9]{6,}/)?.[0] || ''].map(normalize).join(' ');
      models.push({ name: labelName, note, key, app: 'HeyBuds' });
    }
  }
}
const budsCount = models.length;
const speakerModels = [
  ['EDIFIER M60', '漫步者', '输入源和智能背光', 'Inputs and smart backlight'],
  ['EDIFIER M90', '漫步者', '输入源', 'Inputs'],
  ['Klipsch ProMedia Lumina 2.1', '杰士 1073451', '输入源和灯光 · 仅 1073451 固件 1.0.1', 'Inputs and lighting · 1073451, firmware 1.0.1 only']
];
for (const [name, alias, cn, en] of speakerModels) {
  models.push({ name, key: normalize(name) + ' ' + normalize(alias + name.slice(name.indexOf(' '))), cn, en, app: 'HeySpeaker' });
}

function localNote(entry) {
  if (entry.app === 'HeySpeaker') return zh ? '实验性控制 · ' + entry.cn : 'Experimental · ' + entry.en;
  const parts = entry.note.split(' / ');
  const id = parts[0].match(/^[A-Z0-9]+，/)?.[0] || '';
  const firmware = parts[1]?.match(/ · [\d.]+$/)?.[0] || '';
  if (zh) return parts[0] + firmware;
  return parts[1] ? id.replace('，', ' · ') + parts[1] : parts[0];
}

let limit = 6;
function renderDevices() {
  if (!budsCount) return;
  $('.lookup').hidden = false;
  const tokens = query.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const matches = tokens.length ? models.filter(m => tokens.every(t => m.key.includes(t))) : [];
  results.replaceChildren();
  const summary = zh ? ' 条目录记录 · 另有 3 款音箱可尝试硬件控制' : ' catalog entries · 3 experimental speaker profiles';
  $('#status').textContent = !tokens.length ? 'HeyBuds ' + budsVersion + ' · ' + budsCount + summary
    : matches.length === 0 ? (zh ? '目录中未找到匹配型号。音箱仍可尝试系统输出切换。' : 'No matching entry. System output switching may still work for speakers.')
    : (zh ? '找到 ' + matches.length + ' 条记录' : matches.length + (matches.length === 1 ? ' match' : ' matches'));
  for (const entry of matches.slice(0, limit)) {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = entry.name;
    const note = localNote(entry);
    if (note) {
      const small = document.createElement('small');
      small.textContent = note;
      label.append(small);
    }
    const link = document.createElement('a');
    link.href = '#' + entry.app.toLowerCase();
    const icon = new Image(24, 24);
    icon.src = 'assets/' + entry.app + '.webp';
    icon.alt = '';
    link.append(icon, entry.app + ' ↑');
    li.append(label, link);
    results.append(li);
  }
  more.hidden = matches.length <= limit;
  $('#unlisted').hidden = !tokens.length || matches.length > 0;
}
query.oninput = () => { limit = 6; renderDevices(); };
for (const button of all('.examples button')) {
  button.onclick = () => {
    query.value = button.textContent;
    query.oninput();
    query.focus({ preventScroll: true });
    query.select();
  };
}
more.onclick = () => { limit += 12; renderDevices(); };

let preferred = new URLSearchParams(location.search).get('lang');
if (!preferred) {
  try { preferred = localStorage.getItem('heysound-lang'); } catch {}
}
setLocale((preferred || navigator.language).toLowerCase().startsWith('zh'));
langSwitch.onclick = () => {
  setLocale(!zh);
  const lang = zh ? 'zh' : 'en';
  try { localStorage.setItem('heysound-lang', lang); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
};
