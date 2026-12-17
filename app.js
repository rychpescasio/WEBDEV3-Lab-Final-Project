const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (t, r) => String(t ?? '').replace(/\{(\w+)\}/g, (_, k) => esc(r[k]));
const age = b => Math.floor((Date.now() - new Date(b)) / 31557600000);
const today = () => new Date().toISOString().slice(0, 10);
const KEY = 'brgy-prototype-v3', SKEY = 'brgy-session';
let CFG, FILES, TONE_OF, ST = {}, me = null;
const lastRef = {}, DB = {}, dlg = $('#dlg');

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const sess = {
  get() { try { return sessionStorage.getItem(SKEY); } catch (e) { return null; } },
  set(v) { try { v ? sessionStorage.setItem(SKEY, v) : sessionStorage.removeItem(SKEY); } catch (e) {} }
};
const save = () => store.set(KEY, { DB, ST });
const brand = () => ({ ...CFG.brand, ...ST });
const hash = async s => {
  try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  catch (e) { return btoa(s); }
};

const tag = s => `<span class="tag ${TONE_OF[s] || ''}">${esc(s)}</span>`;
const toast = m => { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; setTimeout(() => (t.style.display = 'none'), 2600); };
const match = (r, f) => (!f.in || f.in.includes(r[f.key])) && (!f.notIn || !f.notIn.includes(r[f.key])) && (f.exists === undefined || !!r[f.key] == f.exists);
const idOf = (c, r) => r[CFG.collections[c]];
const find = (c, id) => DB[c].find(r => idOf(c, r) == id);
const form = n => { const f = CFG.forms[n]; if (!f.extends) return f; const b = form(f.extends); return { ...b, ...f, fields: f.fields || b.fields, rules: [...(b.rules || []), ...(f.rules || [])] }; };
const nextId = f => f.prefix + String(Math.max(0, ...DB[f.target].map(r => parseInt(String(r[f.idKey]).slice(f.prefix.length)) || 0)) + 1).padStart(f.pad, '0');
const canManage = p => !p.manage || (me && me.role == p.manage);
const head = (p, rec = brand()) => `<h1>${fmt(p.title, rec)}</h1><p class="sub">${fmt(p.sub, rec)}</p>`;
const addBtn = p => !p.add || !canManage(p) ? '' : p.add.to ? `<a class="btn gold" href="#${p.add.to}">${p.add.label}</a>` : `<button class="gold" data-dlg="${p.add.form}">${p.add.label}</button>`;
const options = (key, sel) => { const l = [...CFG.lists[key]]; if (sel && !l.includes(sel)) l.push(sel); return l.map(x => `<option ${x == sel ? 'selected' : ''}>${esc(x)}</option>`).join(''); };

const calc = s => {
  const rows = DB[s.source];
  if (s.calc == 'unique') return new Set(rows.map(r => r[s.key]).filter(Boolean)).size;
  if (s.calc == 'where') return rows.filter(r => match(r, s.filter)).length;
  return rows.length;
};
const group = (rows, key) => {
  const g = new Map();
  rows.forEach(r => g.set(r[key] || CFG.ui.none, [...(g.get(r[key] || CFG.ui.none) || []), r]));
  return [...g].map(([k, m]) => ({ ...m[0], [key]: k, members: m.length, names: m.map(x => x.name).join(', ') }));
};
const btns = (list, c, r, cls = 'sm') => list.filter(a => !a.when || match(r, a.when)).map(a => `<button class="${cls} ${a.cls || ''}" data-do="${a.do}" data-c="${c}" data-id="${esc(idOf(c, r))}" data-form="${a.form || ''}" data-v="${esc(a.value || '')}">${a.label}</button>`).join(' ');
const feedItem = (a, p) => `<div class="ann"><b>${esc(a[p.item.title])}</b> ${tag(a[p.item.tag])} <small>${esc(a[p.item.date])}</small><p>${esc(a[p.item.body])}</p>${canManage(p) && p.itemActions ? `<div class="item-actions">${btns(p.itemActions, p.source, a)}</div>` : ''}</div>`;
const bars = c => CFG.lists[c.list].map(v => { const n = DB[c.source].filter(r => r[c.key] == v).length; return `<div class="row"><span style="width:150px">${esc(v)}</span><i style="width:${n * c.unit}px"></i><b>${n}</b></div>`; }).join('');

const cell = (c, r, p) => {
  if (c.type == 'age') return age(r[c.key]);
  if (c.type == 'tag') return tag(r[c.key]);
  if (c.type == 'bold') return `<b>${esc(r[c.key])}</b>`;
  if (c.type == 'actions') return btns(c.actions, p.source, r) || CFG.ui.dash;
  return esc(r[c.key]);
};
const field = (f, v) => {
  const val = v ?? (f.default == 'today' ? today() : f.default == 'user.name' ? me?.name : f.default) ?? '', n = f.key ? ` name="${f.key}"` : '', req = f.required === false ? '' : ' required';
  const input = f.type == 'select' ? `<select${n}>${options(f.list, val)}</select>` : f.type == 'textarea' ? `<textarea${n} rows="3"${f.required ? ' required' : ''}>${esc(val)}</textarea>`
    : f.type == 'file' ? '<input type="file">' : `<input${n} type="${f.type || 'text'}" value="${esc(f.type == 'password' ? '' : val)}" placeholder="${esc(f.placeholder || '')}"${req}>`;
  return `<label>${f.label}${input}</label>`;
};
const formHTML = (name, dialog, rec, edit, extra = '') => {
  const f = form(name);
  const actions = dialog ? `<div class="bar end" style="margin-top:12px"><button type="button" class="ghost" data-x>${CFG.messages.cancel}</button><button class="gold">${f.ok}</button></div>` : `<div class="bar" style="margin-top:12px"><button class="gold">${f.ok}</button>${extra}</div>`;
  return `<form data-form="${name}"${edit ? ` data-edit="${edit}"` : ''} ${dialog ? '' : 'class="card pad"'}>${f.fields.map(x => field(x, rec && x.key ? rec[x.key] : undefined)).join('')}<p class="err" data-err></p>${actions}</form>`;
};

const R = {
  login: p => `<div class="login"><form class="card" data-login><div class="brand" style="color:var(--navy)">${esc(brand().name)}<small>${esc(brand().city)}</small></div><h2>${p.title}</h2><p class="sub">${p.sub}</p>
    ${DB.accounts.length ? '' : `<div class="note">${p.firstRun}</div>`}${ST.demoNote ? `<div class="note">${esc(ST.demoNote)}</div>` : ''}${p.fields.map(f => `<label>${f.label}<input type="${f.type || 'text'}" required></label>`).join('')}<p class="err" data-err></p>
    <div class="bar"><button class="gold" style="width:100%">${p.button}</button></div>${DB.accounts.length ? '' : `<button type="button" class="ghost" data-do="sample" style="width:100%;margin-top:10px">${CFG.ui.loadSample}</button>`}<p class="sub" style="margin:14px 0 0">${p.signup.label} <a href="#${p.signup.to}">${p.signup.link}</a></p></form></div>`,

  dashboard: p => head(p) + `<div class="stats">${p.stats.map(s => `<div class="card stat"><b>${calc(s)}</b><span>${s.label}</span></div>`).join('')}</div><div class="two">${p.panels.map(x => {
    const rows = DB[x.source].filter(r => match(r, x.filter));
    return `<div class="card pad"><h2>${x.title}</h2>${rows.map(r => `<div class="row">${fmt(x.line, r)} ${tag(r[x.tag])}</div>`).join('') || x.empty}<a class="btn sm" href="#${x.link.to}" style="margin-top:8px">${x.link.label}</a></div>`;
  }).join('')}</div>`,

  table: (p, key) => {
    let rows = DB[p.source].slice();
    if (p.mine) rows = rows.filter(r => r[p.mine] == me.ref);
    if (p.group) rows = group(rows, p.group);
    if (p.reverse) rows.reverse();
    return head(p) + `<div class="bar"><input data-filter="t-${key}" placeholder="${CFG.ui.search}" aria-label="Search"> ${addBtn(p)}</div>
      <div class="card wrap"><table id="t-${key}"><thead><tr>${p.cols.map(c => `<th>${c.label}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${p.cols.map(c => `<td>${cell(c, r, p)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${p.cols.length}" class="empty">${p.empty}</td></tr>`}</tbody></table></div>`;
  },
  feed: p => head(p) + `<div class="bar">${addBtn(p)}</div><div class="card">${DB[p.source].slice().reverse().map(a => feedItem(a, p)).join('') || `<div class="empty">${p.empty}</div>`}</div>`,
  cards: p => head(p) + `<div class="bar">${addBtn(p)}</div>` + (DB[p.source].length ? `<div class="three">${DB[p.source].map(r => `<div class="card pad"><b>${esc(r[p.main])}</b><br><small>${esc(r[p.secondary])}</small><div class="item-actions">${btns(p.itemActions, p.source, r)}</div></div>`).join('')}</div>` : `<div class="card empty">${p.empty}</div>`),

  form: p => {
    const t = p.firstRun && !DB.accounts.length ? p.firstRun : p, extra = (p.buttons || []).map(b => `<button type="button" class="${b.cls}" data-do="${b.do}">${b.label}</button>`).join('');
    const rec = p.form == 'settings' ? brand() : null;
    return head(t) + (p.aside ? `<div class="two">${formHTML(p.form, false, rec)}<div class="card pad"><h2>${p.aside.title}</h2><p>${p.aside.text}</p></div></div>` : formHTML(p.form, false, rec, '', extra)) + (p.back ? `<p><a href="#${p.back.to}">${p.back.label}</a></p>` : '');
  },
  receipt: p => {
    const src = p.source || 'requests', r = lastRef[src] && find(src, lastRef[src]);
    if (!r) return head({ title: p.title, sub: p.empty.sub }) + `<a class="btn gold" href="#${p.empty.to}">${p.empty.label}</a>`;
    return head(p) + `<div class="card pad"><p style="margin:0">${p.label}</p><div class="ref">${esc(idOf(src, r))}</div><p>${p.lines.map(l => fmt(l, r)).join('<br>')}</p>${tag(r.status)}<div class="bar" style="margin-top:16px">${p.buttons.map(b => `<a class="btn ${b.cls}" href="#${b.to}">${b.label}</a>`).join('')}</div></div>`;
  },
  status: p => {
    const mine = DB.requests.filter(r => r.accountRef == me.ref), r = (lastRef.requests && find('requests', lastRef.requests)) || mine[mine.length - 1];
    if (!r) return head({ title: p.title, sub: p.empty.sub }) + `<a class="btn gold" href="#${p.empty.to}">${p.empty.label}</a>`;
    const i = CFG.steps.indexOf(r.status), last = CFG.steps.length - 1, d = p.info;
    return head(p, r) + `<div class="two"><div class="card pad"><ul class="tl">${CFG.steps.map((s, j) => `<li class="${i < 0 ? '' : j < i || i == last ? 'done' : j == i ? 'now' : ''}">${s}</li>`).join('')}</ul>${i < 0 ? `<p>${tag(r.status)} ${p.rejected} ${esc(r.reason || '')}</p>` : ''}</div>
      <div class="card pad"><h2>${d.title}</h2><p>${d.text}</p>${r.control && i == last ? `<button class="gold" data-do="cert" data-c="requests" data-id="${esc(r.ref)}">${d.button}</button>` : ''}<p><a href="#${d.link.to}">${d.link.label}</a></p></div></div>`;
  },
  reports: p => head(p) + `<div class="two">${p.charts.map(c => `<div class="card pad"><h2>${c.title}</h2>${bars(c)}</div>`).join('')}</div>`
};

function render() {
  me = DB.accounts.find(a => a.ref == sess.get()) || null;
  let key = (location.hash || '#' + CFG.home).slice(1);
  if (!CFG.pages[key]) key = CFG.home;
  let pg = CFG.pages[key];
  if (!pg.public && !me) key = CFG.home;
  else if (me && (pg.guest || (pg.roles && !pg.roles.includes(me.role)))) key = CFG.roleHome[me.role];
  if (location.hash != '#' + key) { location.hash = key; return; }
  pg = CFG.pages[key];
  if (pg.type == 'login') { $('#app').innerHTML = R.login(pg); return; }
  if (pg.bare) { $('#app').innerHTML = `<div class="login"><div style="width:min(480px,100%)">${R[pg.type](pg, key)}</div></div>`; window.scrollTo(0, 0); return; }
  const step = CFG.flow.pages[key], active = pg.navAs || key;
  const flow = step ? `<div class="steps">${CFG.flow.labels.map((x, i) => `<span class="${i + 1 == step ? 'cur' : ''}">${i + 1} ${x}</span>`).join('')}</div>` : '';
  const nav = CFG.nav.filter(g => g.role == me.role).map(g => `<div class="grp">${g.group}</div>${g.pages.map(k => `<a href="#${k}" class="${k == active ? 'on' : ''}">${CFG.pages[k].nav}</a>`).join('')}`).join('');
  const acct = `<div class="grp">${CFG.account.label}</div><div class="who">${esc(me.name)}<small>${me.role}</small></div>${CFG.account.links.map(l => `<a href="#${l.to}" data-do="${l.do}">${l.label}</a>`).join('')}`;
  $('#app').innerHTML = `<div class="shell"><aside><div class="brand">${esc(brand().name)}<small>${esc(brand().city)}</small></div>${nav}${acct}</aside><main>${flow}${R[pg.type](pg, key)}</main></div>`;
  window.scrollTo(0, 0);
}

function openForm(name, c, id) {
  const rec = id ? find(c, id) : null;
  dlg.innerHTML = `<h2>${form(name).title}</h2>${formHTML(name, true, rec, id ? c + ':' + id : '')}`;
  dlg.showModal();
}
function openConfirm(text, yes, attrs) {
  dlg.innerHTML = `<h2>${text}</h2><div class="bar end"><button class="ghost" data-x>${CFG.messages.cancel}</button><button class="gold" ${attrs}>${yes}</button></div>`;
  dlg.showModal();
}
function openDetails(c, id) {
  const r = find(c, id), d = CFG.details[c];
  dlg.innerHTML = `<h2>${esc(r[d.title])}</h2><p>${d.fields.map(f => `${f.label}: ${f.type == 'age' ? age(r[f.key]) : esc(r[f.key] || CFG.ui.dash)}`).join('<br>')}</p><div class="bar end"><button data-x>${d.close}</button></div>`;
  dlg.showModal();
}
function openCert(id) {
  const r = find('requests', id), b = brand();
  const ctx = { ...b, ...r, barangay: b.name, cityPart: b.city ? ', ' + b.city : '' };
  dlg.innerHTML = `<div class="cert">${CFG.certificate.lines.map(l => fmt(l, ctx)).join('')}</div><div class="bar end" style="margin-top:14px"><button data-x>${CFG.certificate.close}</button></div>`;
  dlg.showModal();
}
async function loadSample() {
  const s = structuredClone(SAMPLE);
  ST = { ...s.settings, demoNote: s.note };
  FILES.forEach(f => (DB[f] = s[f] || []));
  for (const a of DB.accounts) { a.pass = await hash(a.email.toLowerCase() + a.password); delete a.password; }
  save(); sess.set(null); if (dlg.open) dlg.close(); location.hash = '#login'; render();
}
function verify(r) {
  r.status = CFG.accountStatus.verified;
  if (r.role == CFG.roles.resident && !DB.residents.some(x => x.accountRef == r.ref)) {
    const f = form('addRes');
    DB.residents.push({ id: nextId(f), name: r.name, birth: r.birth, sex: r.sex, purok: r.purok, hh: '', address: r.address, voter: 'No', accountRef: r.ref });
  }
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-dlg],[data-x],[data-do]'); if (!b) return;
  const d = b.dataset, r = d.c && d.id && find(d.c, d.id);
  if ('x' in d) { dlg.close(); return; }
  if (d.dlg) return openForm(d.dlg);
  if (d.do == 'view') return openDetails(d.c, d.id);
  if (d.do == 'edit') return openForm(d.form, d.c, d.id);
  if (d.do == 'cert') return openCert(d.id);
  if (d.do == 'delete') return openConfirm(CFG.messages.deleteAsk, CFG.messages.delete, `data-do="confirmdel" data-c="${d.c}" data-id="${esc(d.id)}"`);
  if (d.do == 'reset') return openConfirm(CFG.messages.resetAsk, CFG.messages.erase, 'data-do="resetgo"');
  if (d.do == 'sample') return DB.accounts.length ? openConfirm(CFG.messages.sampleAsk, CFG.messages.sampleYes, 'data-do="samplego"') : loadSample();
  if (d.do == 'samplego') return loadSample();
  if (d.do == 'resetgo') { store.del(KEY); sess.set(null); location.hash = '#login'; location.reload(); return; }
  if (d.do == 'logout') { sess.set(null); me = null; render(); return; }
  if (d.do == 'track') { lastRef.requests = d.id; location.hash = '#status'; return; }
  if (d.do == 'confirmdel') { DB[d.c] = DB[d.c].filter(x => idOf(d.c, x) != d.id); dlg.close(); toast(CFG.messages.deleted); }
  else if (d.do == 'advance') {
    r.status = CFG.steps[CFG.steps.indexOf(r.status) + 1];
    if (r.status == CFG.issueAt) { r.issued = today(); r.control = CFG.certificate.prefix + new Date().getFullYear() + '-' + String(Math.max(0, ...DB.requests.map(x => parseInt(String(x.control || '').split('-').pop()) || 0)) + 1).padStart(4, '0'); }
    toast(fmt(CFG.messages.advance, r));
  } else if (d.do == 'set') { r.status = d.v; toast(fmt(CFG.messages.set, r)); }
  else if (d.do == 'verify') { verify(r); toast(CFG.messages.verified); }
  else return;
  save(); render();
});

const rules = {
  unique: (r, v, cur, f) => DB[r.in || f.target].some(x => x !== cur && r.keys.every(k => String(x[k]).toLowerCase() == v[k].toLowerCase())),
  pastDate: (r, v) => new Date(v[r.key]) > new Date(),
  min: (r, v) => v[r.key].length < r.n,
  match: (r, v) => v[r.keys[0]] != v[r.keys[1]]
};

async function login(t) {
  const [email, pw] = [...t.querySelectorAll('input')].map(i => i.value.trim()), err = x => (t.querySelector('[data-err]').textContent = x);
  const a = DB.accounts.find(x => x.email.toLowerCase() == email.toLowerCase());
  if (!a || a.pass !== await hash(a.email.toLowerCase() + pw)) return err(CFG.messages.badLogin);
  if (a.status == CFG.accountStatus.pending) return err(CFG.messages.pending);
  if (a.status == CFG.accountStatus.rejected) return err(CFG.messages.rejected);
  sess.set(a.ref); location.hash = '#' + CFG.roleHome[a.role]; render();
}

document.addEventListener('submit', async e => {
  e.preventDefault();
  const t = e.target;
  if ('login' in t.dataset) return login(t);
  const f = form(t.dataset.form), data = new FormData(t), err = x => (t.querySelector('[data-err]').textContent = x);
  const edit = t.dataset.edit ? t.dataset.edit.split(':') : null, cur = edit && find(edit[0], edit[1]), vals = {};
  f.fields.forEach(x => x.key && (vals[x.key] = String(data.get(x.key) ?? '').trim()));
  for (const r of f.rules || []) if (rules[r.type](r, vals, cur, f)) return err(r.msg);
  const stored = { ...vals };
  f.fields.filter(x => x.noStore).forEach(x => delete stored[x.key]);
  if (f.single) { Object.assign(ST, stored); }
  else if (cur) { Object.assign(cur, stored, f.apply); }
  else {
    const first = f.firstRun && !DB[f.target].length, rec = { ...f.defaults, ...stored, ...(first ? f.firstRun : {}) };
    if (f.passwordKey) rec.pass = await hash(vals.email.toLowerCase() + vals[f.passwordKey]);
    if (f.today) rec[f.today] = today();
    if (f.ownerKey) rec[f.ownerKey] = me.ref;
    if (f.idKey) rec[f.idKey] = nextId(f);
    DB[f.target].push(rec);
    if (f.then?.remember) lastRef[f.target] = rec[f.idKey];
  }
  save();
  if (f.then?.route) { location.hash = '#' + f.then.route; return; }
  dlg.open && dlg.close(); render(); toast(f.msg);
});
document.addEventListener('input', e => {
  const id = e.target.dataset.filter; if (!id) return;
  const q = e.target.value.toLowerCase();
  document.querySelectorAll(`#${id} tbody tr`).forEach(tr => (tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'));
});

function boot() {
  CFG = CONFIG;
  FILES = Object.keys(CFG.collections);
  const saved = store.get(KEY);
  ST = saved?.ST || {};
  FILES.forEach(f => (DB[f] = saved?.DB?.[f] || []));
  TONE_OF = Object.fromEntries(Object.entries(CFG.tone).flatMap(([t, list]) => list.map(s => [s, t])));
  addEventListener('hashchange', render);
  render();
}
boot();
