/* ============================================================
   PokeIdle Wiki — vanilla SPA
   ============================================================ */
(() => {
  'use strict';

  // ---------------- constants / i18n ----------------
  const LS = { lang: 'piw-lang', theme: 'piw-theme' };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const T = {
    zh: {
      pokedex: '图鉴', moves: '招式', locations: '地点', about: '关于',
      searchPh: '搜索宝可梦 / 招式 / 地点  Search…',
      all: '全部', type: '属性', gen: '世代', sort: '排序',
      sortDex: '图鉴编号', sortBst: '种族值', sortName: '名称',
      result: '条结果', noResult: '没有匹配的内容',
      species: '宝可梦', move: '招式', location: '地点',
      bst: '种族值', total: '总和', abilities: '特性', hiddenAbility: '隐藏特性',
      eggGroups: '蛋组', weight: '体重', growth: '成长速度', expYield: '基础经验',
      baseStats: '种族值', evolutions: '进化链', noEvolution: '不会进化',
      levelUpMoves: '升级招式', tmMoves: 'TM / HM 兼容',
      region: '地区',
      encounterLocations: '出没地点',
      encounterSpecies: '可遇到的宝可梦',
      noEncounter: '野外不可遇见（传说 / 团体战 / 特殊获取）',
      noEncounterHere: '这个地点暂无野外遭遇数据',
      level: '等级', moveName: '招式', power: '威力', accuracy: '命中', pp: 'PP',
      category: '分类', priority: '优先度', crit: '会心率', effect: '附加效果',
      effectImplemented: '已实现', effectPlain: '仅伤害 / 无附加效果',
      desc: '说明', learners: '可学此招式的宝可梦',
      physical: '物理', special: '特殊', status: '变化',
      route: '路线', chance: '概率', weight2: '权重',
      connections: '连接地点', unlock: '解锁条件', noUnlock: '初始开放',
      town: '城镇', raid: '团体战',
      backPokedex: '返回图鉴', backMoves: '返回招式', backLocations: '返回地点',
      notFound: '没有找到这个条目', loading: '正在载入图鉴数据…',
      dataSource: '数据来源', disclaimer: '非官方粉丝项目',
      moveCount: '招式', speciesCount: '可玩物种',
      searchHint: '输入名称、编号、属性、特性或招式',
      tmPrice: '价格', tmFree: 'HM · 免费', machine: '机器',
      stats: '统计', generated: '数据生成于',
      aboutTitle: '关于这个 Wiki',
      langNote: '中文界面中，英文小字为对照。',
      themeAuto: '跟随系统', themeLight: '日间', themeDark: '夜间',
      onlyEffect: '仅显示有效果的招式', clear: '清除筛选',
      noMoveLearners: '暂无宝可梦可学此招式',
      hp: 'HP', attack: '攻击', defense: '防御', spAttack: '特攻', spDefense: '特防', speed: '速度',
      unknown: '未知',
    },
    en: {
      pokedex: 'Pokédex', moves: 'Moves', locations: 'Locations', about: 'About',
      searchPh: 'Search Pokémon / moves / locations…',
      all: 'All', type: 'Type', gen: 'Generation', sort: 'Sort',
      sortDex: 'Dex number', sortBst: 'Base stat total', sortName: 'Name',
      result: 'results', noResult: 'No matching entries',
      species: 'Pokémon', move: 'Move', location: 'Location',
      bst: 'BST', total: 'Total', abilities: 'Abilities', hiddenAbility: 'Hidden ability',
      eggGroups: 'Egg groups', weight: 'Weight', growth: 'Growth rate', expYield: 'Base EXP',
      baseStats: 'Base stats', evolutions: 'Evolution', noEvolution: 'Does not evolve',
      levelUpMoves: 'Level-up moves', tmMoves: 'TM / HM compatibility',
      region: 'Region',
      encounterLocations: 'Where to find',
      encounterSpecies: 'Wild encounters',
      noEncounter: 'Not available in the wild (legendary / raid / special)',
      noEncounterHere: 'No wild encounter data for this location',
      level: 'Lv.', moveName: 'Move', power: 'Power', accuracy: 'Acc.', pp: 'PP',
      category: 'Category', priority: 'Priority', crit: 'Crit ratio', effect: 'Effect',
      effectImplemented: 'implemented', effectPlain: 'Damage only / no secondary effect',
      desc: 'Description', learners: 'Pokémon that can learn this move',
      physical: 'Physical', special: 'Special', status: 'Status',
      route: 'Route', chance: 'Chance', weight2: 'Weight',
      connections: 'Connections', unlock: 'Unlock', noUnlock: 'Available from start',
      town: 'Town', raid: 'Raid',
      backPokedex: 'Back to Pokédex', backMoves: 'Back to moves', backLocations: 'Back to locations',
      notFound: 'Entry not found', loading: 'Loading Pokédex data…',
      dataSource: 'Data source', disclaimer: 'Unofficial fan project',
      moveCount: 'Moves', speciesCount: 'Playable species',
      searchHint: 'Name, number, type, ability or move',
      tmPrice: 'Price', tmFree: 'HM · free', machine: 'Machine',
      stats: 'Stats', generated: 'Data generated',
      aboutTitle: 'About this Wiki',
      langNote: 'Chinese mode shows English in small type as a reference.',
      themeAuto: 'System', themeLight: 'Light', themeDark: 'Dark',
      onlyEffect: 'Only moves with an effect', clear: 'Clear filters',
      noMoveLearners: 'No Pokémon can learn this move',
      hp: 'HP', attack: 'Attack', defense: 'Defense', spAttack: 'Sp. Atk', spDefense: 'Sp. Def', speed: 'Speed',
      unknown: 'Unknown',
    },
  };

  const state = {
    lang: localStorage.getItem(LS.lang) || 'zh',
    theme: localStorage.getItem(LS.theme) || 'auto',
    dexType: 'all',
    dexGen: 'all',
    dexSort: 'dex',
    moveType: 'all',
    moveCat: 'all',
    moveEffect: false,
    searchIndex: 0,
    searchItems: [],
  };

  const qs = new URLSearchParams(location.search);
  if (qs.get('theme') === 'light' || qs.get('theme') === 'dark') state.theme = qs.get('theme');
  if (qs.get('lang') === 'en' || qs.get('lang') === 'zh') state.lang = qs.get('lang');

  let DATA = null;
  const idx = {    speciesByKey: new Map(),
    speciesByDex: new Map(),
    moveById: new Map(),
    tmById: new Map(),
    routeById: new Map(),
    locById: new Map(),
    learners: new Map(),      // moveId -> [speciesKey]
    speciesSearch: new Map(), // key -> string
    moveSearch: new Map(),
    locSearch: new Map(),
    routeSearch: new Map(),
  };

  const isZh = () => state.lang === 'zh';
  const tx = (k) => (T[state.lang] && T[state.lang][k]) || T.zh[k] || k;
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const enSub = (s) => (isZh() && s ? `<span class="en-sub">${esc(s)}</span>` : '');
  const enSubRaw = (html) => (isZh() && html ? `<span class="en-sub">${html}</span>` : '');
  const moveDesc = (m, plain = false) => {
    const main = isZh() ? (m.descZh || m.shortDesc) : m.shortDesc;
    const sub = isZh() && m.descZh ? m.shortDesc : '';
    return main ? `<p class="move-desc${plain ? ' plain' : ''}">${esc(main)}${sub ? `<span class="en-sub">${esc(sub)}</span>` : ''}</p>` : '';
  };
  const pad = (n) => String(n).padStart(3, '0');
  const dexNo = (n) => `#${pad(n)}`;
  const typeInfo = (t) => (DATA && DATA.types[t]) || { en: t, zh: t, color: '#999' };
  const typeZh = (t) => typeInfo(t).zh;
  const catZh = (c) => ({ physical: tx('physical'), special: tx('special'), status: tx('status') }[c] || c);
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const num = (v) => (v == null || v === '' ? '—' : v);
  const moveGet = (id) => idx.moveById.get(norm(id)) || idx.moveById.get(id) || null;

  function urlFor(kind, id) {
    if (kind === 'species') return `#/pokemon/${id}`;
    if (kind === 'move') return `#/move/${id}`;
    if (kind === 'location') return `#/location/${id}`;
    return '#/pokedex';
  }

  // ---------------- theme / lang ----------------
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const t = state.theme === 'auto' ? (mqDark.matches ? 'dark' : 'light') : state.theme;
    document.documentElement.dataset.theme = t;
    const btn = $('#theme-toggle');
    if (btn) {
      const icon = state.theme === 'auto' ? '◐' : state.theme === 'light' ? '☀' : '☾';
      const label = state.theme === 'auto' ? tx('themeAuto') : state.theme === 'light' ? tx('themeLight') : tx('themeDark');
      btn.querySelector('.theme-icon').textContent = icon;
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#0b0d10' : '#f4f1e9';
  }
  mqDark.addEventListener('change', () => { if (state.theme === 'auto') applyTheme(); });

  function applyLang() {
    document.documentElement.lang = isZh() ? 'zh-CN' : 'en';
    document.title = isZh() ? 'PokeIdle Wiki · 宝可梦图鉴 / 招式 / 地点' : 'PokeIdle Wiki · Pokédex, Moves & Locations';
    document.documentElement.dataset.lang = state.lang;
    const btn = $('#lang-toggle');
    if (btn) {
      btn.textContent = isZh() ? 'EN' : '中';
      btn.title = isZh() ? 'Switch to English' : '切换为中文';
    }
    const NAV = { pokedex: ['图鉴', 'Pokédex'], moves: ['招式', 'Moves'], locations: ['地点', 'Locations'], about: ['关于', 'About'] };
    const sideNote = $('.side-note-v');
    if (sideNote) {
      sideNote.innerHTML = isZh()
        ? '可玩物种<small>playable species</small>'
        : 'playable species<small>可玩物种</small>';
    }
    $$('[data-nav]').forEach(el => {
      const k = el.dataset.nav;
      const label = el.querySelector('.nav-label, .tab-label');
      if (!label || !NAV[k]) return;
      label.innerHTML = isZh()
        ? `${NAV[k][0]}<small>${NAV[k][1]}</small>`
        : `${NAV[k][1]}<small>${NAV[k][0]}</small>`;
    });
    const input = $('#global-search');
    if (input) {
      const short = window.innerWidth < 620;
      input.placeholder = isZh()
        ? (short ? '搜索宝可梦…' : '搜索宝可梦 / 招式 / 地点  Search…')
        : (short ? 'Search Pokémon / moves…' : 'Search Pokémon / moves / locations…');
    }
  }

  // ---------------- data loading ----------------
  async function load() {
    try {
      const res = await fetch('data/app.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      DATA = await res.json();
      buildIndex();
      applyTheme();
      applyLang();
      window.addEventListener('hashchange', render);
      render();
    } catch (err) {
      console.error(err);
      $('#main').innerHTML = `<div class="empty"><p><strong>数据加载失败 / Failed to load data</strong></p><p>${esc(err.message)}</p></div>`;
    }
  }

  function buildIndex() {
    for (const s of DATA.species) {
      idx.speciesByKey.set(s.key, s);
      idx.speciesByDex.set(s.dex, s);
    }
    for (const m of DATA.moves) { idx.moveById.set(m.id, m); idx.moveById.set(norm(m.id), m); }
    for (const t of DATA.tms) idx.tmById.set(t.id, t);
    for (const r of DATA.routes) idx.routeById.set(r.id, r);
    for (const l of DATA.locations) idx.locById.set(l.id, l);

    for (const s of DATA.species) {
      const movable = new Set();
      for (const e of s.levelUp) movable.add(e.moveId);
      for (const mid of s.machines) {
        const tm = idx.tmById.get(mid);
        if (tm) movable.add(tm.moveId);
      }
      for (const mid of movable) {
        if (!idx.learners.has(mid)) idx.learners.set(mid, []);
        idx.learners.get(mid).push(s.key);
      }
      const moveNames = [];
      for (const mid of movable) {
        const m = moveGet(mid);
        if (m) moveNames.push(m.name, m.nameZh);
      }
      idx.speciesSearch.set(s.key, [
        s.name, s.nameZh, pad(s.dex), s.dex,
        ...s.types, ...s.typesZh,
        ...s.abilities.flatMap(a => [a.en, a.zh]),
        s.hiddenAbility ? s.hiddenAbility.en + ' ' + s.hiddenAbility.zh : '',
        ...moveNames,
      ].join(' ').toLowerCase());
    }

    for (const m of DATA.moves) {
      idx.moveSearch.set(m.id, [
        m.name, m.nameZh, m.type, m.typeZh, m.category, catZh(m.category),
        m.effectZh || '', m.descZh || '', m.shortDesc || '',
        m.power ? String(m.power) : '',
      ].join(' ').toLowerCase());
    }
    for (const l of DATA.locations) {
      const reg = DATA.regions.find(r => r.id === l.region) || {};
      idx.locSearch.set(l.id, [l.name, l.nameZh, l.description || '', l.typeZh, reg.name || '', reg.nameZh || ''].join(' ').toLowerCase());
    }
    for (const r of DATA.routes) {
      idx.routeSearch.set(r.id, [r.name, r.nameZh].join(' ').toLowerCase());
    }
  }

  // ---------------- router ----------------
  function parseHash() {
    const raw = (location.hash || '#/pokedex').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { view: 'pokedex' };
    const view = parts[0];
    const id = parts.slice(1).join('/');
    if (['pokedex', 'moves', 'locations', 'map', 'about', 'pokemon', 'move', 'location'].includes(view)) {
      return { view, id };
    }
    return { view: 'pokedex' };
  }

  function setActiveNav(view) {
    const sideNote = $('.side-note-v');
    if (sideNote) {
      sideNote.innerHTML = isZh()
        ? '可玩物种<small>playable species</small>'
        : 'playable species<small>可玩物种</small>';
    }
    $$('[data-nav]').forEach(el => {
      const v = el.dataset.nav;
      const on = v === view || (view === 'pokemon' && v === 'pokedex') || (view === 'move' && v === 'moves') || ((view === 'location' || view === 'map') && v === 'locations');
      el.classList.toggle('active', on);
    });
  }

  function render() {
    if (!DATA) return;
    closeSearch();
    const gi = $('#global-search');
    if (gi && document.activeElement !== gi) gi.value = '';
    const r = parseHash();
    setActiveNav(r.view);
    const main = $('#main');
    let html = '';
    switch (r.view) {
      case 'pokemon': html = viewPokemon(r.id); break;
      case 'move': html = viewMove(r.id); break;
      case 'moves': html = viewMoves(); break;
      case 'location': html = viewLocation(r.id); break;
      case 'locations': html = viewLocations(r.id); break;
      case 'map': html = viewMap(r.id); break;
      case 'about': html = viewAbout(); break;
      default: html = viewPokedex();
    }
    main.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    // re-apply translated chrome
    applyLang();
    applyTheme();
  }

  // ---------------- shared components ----------------
  function typeChip(t, small = true) {
    const info = typeInfo(t);
    const active = isZh() ? info.zh : info.en;
    return `<span class="chip type-chip" style="--tc:${info.color}">${esc(active)}${small ? `<small>${esc(isZh() ? info.en : info.zh)}</small>` : ''}</span>`;
  }
  function typeButtons(selected, attr) {
    const types = Object.keys(DATA.types);
    return `<div class="chip-row" role="group" aria-label="${tx('type')}">
      <button class="chip ${selected === 'all' ? 'active' : ''}" data-${attr}="all">${tx('all')}<small>ALL</small></button>
      ${types.map(t => `<button class="chip type-chip ${selected === t ? 'active' : ''}" style="--tc:${typeInfo(t).color}" data-${attr}="${t}">${esc(isZh() ? typeInfo(t).zh : typeInfo(t).en)}<small>${esc(isZh() ? typeInfo(t).en : typeInfo(t).zh)}</small></button>`).join('')}
    </div>`;
  }
  function pagerHead(title, en, sub, actions = '') {
    return `<div class="page-head">
      <div>
        <div class="eyebrow">${esc(en)}</div>
        <h1 class="page-title">${esc(title)}</h1>
        ${sub ? `<p class="page-sub">${esc(sub)}</p>` : ''}
      </div>
      ${actions ? `<div class="page-actions">${actions}</div>` : ''}
    </div>`;
  }
  function backLink(href, label) {
    return `<a class="back-link" href="${href}">← ${esc(label)}</a>`;
  }

  // ---------------- pokedex ----------------
  function filteredSpecies() {
    let list = DATA.species.slice();
    if (state.dexType !== 'all') list = list.filter(s => s.types.includes(state.dexType));
    if (state.dexGen !== 'all') {
      const g = Number(state.dexGen);
      const ranges = { 1: [1, 151], 2: [152, 251], 3: [252, 386], 4: [387, 493], 5: [494, 649] };
      const range = ranges[g];
      if (range) list = list.filter(s => s.dex >= range[0] && s.dex <= range[1]);
    }
    if (state.dexSort === 'bst') list.sort((a, b) => b.bst - a.bst);
    else if (state.dexSort === 'name') list.sort((a, b) => (isZh() ? a.nameZh : a.name).localeCompare(isZh() ? b.nameZh : b.name, 'zh'));
    else list.sort((a, b) => a.dex - b.dex);
    return list;
  }

  function viewPokedex() {
    const list = filteredSpecies();
    const cards = list.map(s => `
      <a class="mon-card" href="#/pokemon/${s.key}" data-dex="${s.dex}" style="--tc:${typeInfo(s.types[0]).color}">
        <div class="mon-no">${dexNo(s.dex)} · ${esc(s.types.map(t => isZh() ? typeZh(t) : t).join(' / '))}</div>
        <h2 class="mon-name">${esc(isZh() ? s.nameZh : s.name)}${enSub(isZh() ? s.name : s.nameZh)}</h2>
        <div class="mon-types">${s.types.map(t => typeChip(t)).join('')}</div>
        <div class="mon-foot"><span>${tx('bst')} <b>${s.bst}</b></span><span>${esc(s.abilities[0] ? (isZh() ? s.abilities[0].zh : s.abilities[0].en) : '—')}</span></div>
      </a>`).join('');

    return `<section class="view">
      ${pagerHead(isZh() ? '图鉴' : 'Pokédex', 'Pokédex', isZh()
        ? `${DATA.meta.speciesCount} 只可玩宝可梦 · ${DATA.meta.moveCount} 个招式 · ${DATA.meta.locationCount} 个地点`
        : `${DATA.meta.speciesCount} playable species · ${DATA.meta.moveCount} moves · ${DATA.meta.locationCount} locations`)}
      <div class="toolbar">
        <span class="toolbar-label">${tx('type')}</span>
        ${typeButtons(state.dexType, 'dex-type')}
        <span class="toolbar-label" style="margin-left:8px">${tx('gen')}</span>
        <div class="chip-row" role="group" aria-label="${tx('gen')}">
          ${['all', '1', '2', '3', '4', '5'].map(g => {
            const roman = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' }[g];
            return `<button class="chip ${state.dexGen === g ? 'active' : ''}" data-dex-gen="${g}" title="${g === 'all' ? tx('all') : 'Generation ' + roman}">${g === 'all' ? tx('all') : roman}${g !== 'all' ? `<small>GEN</small>` : ''}</button>`;
          }).join('')}
        </div>
        <select class="select" id="dex-sort" aria-label="${tx('sort')}">
          <option value="dex" ${state.dexSort === 'dex' ? 'selected' : ''}>${tx('sortDex')}</option>
          <option value="bst" ${state.dexSort === 'bst' ? 'selected' : ''}>${tx('sortBst')}</option>
          <option value="name" ${state.dexSort === 'name' ? 'selected' : ''}>${tx('sortName')}</option>
        </select>
        <span class="count-note">${list.length} ${tx('result')}</span>
      </div>
      ${list.length ? `<div class="card-grid">${cards}</div>` : `<div class="empty"><p>${tx('noResult')}</p><button class="chip" data-clear-dex>${tx('clear')}</button></div>`}
    </section>`;
  }

  // ---------------- pokemon detail ----------------
  function statColor(v) {
    if (v >= 120) return '#3d8fb0';
    if (v >= 95) return '#3f7d5c';
    if (v >= 70) return '#8a9a3f';
    if (v >= 50) return '#b0762b';
    return '#a8433a';
  }

  function evolutionSection(s) {
    const chain = [];
    let cur = s;
    const seen = new Set();
    while (cur && cur.prevoKey && idx.speciesByKey.has(cur.prevoKey) && !seen.has(cur.prevoKey)) {
      seen.add(cur.prevoKey);
      cur = idx.speciesByKey.get(cur.prevoKey);
      chain.unshift(cur);
    }
    chain.push(s);
    const nodes = [];
    chain.forEach((node, i) => {
      if (i > 0) {
        const prev = chain[i - 1];
        const ev = (prev.evolutions || []).find(e => e.into === node.key);
        nodes.push(`<div class="evo-arrow"><span class="arr">→</span><small>${esc(ev ? (isZh() ? ev.conditionZh : ev.conditionEn) : '')}</small></div>`);
      }
      const isCur = node.key === s.key;
      nodes.push(`<a class="evo-node ${isCur ? 'current' : ''}" href="#/pokemon/${node.key}" style="--tc:${typeInfo(node.types[0]).color}">
        <span class="evo-no">${dexNo(node.dex)}</span>
        <span class="evo-name">${esc(isZh() ? node.nameZh : node.name)}</span>
        ${enSub(isZh() ? node.name : node.nameZh)}
      </a>`);
    });
    if ((s.evolutions || []).length) {
      nodes.push(`<div class="evo-arrow"><span class="arr">→</span></div>`);
      for (const ev of s.evolutions) {
        const t = idx.speciesByKey.get(ev.into);
        if (!t) continue;
        nodes.push(`<a class="evo-node" href="#/pokemon/${t.key}" style="--tc:${typeInfo(t.types[0]).color}">
          <span class="evo-no">${dexNo(t.dex)}</span>
          <span class="evo-name">${esc(isZh() ? t.nameZh : t.name)}</span>
          ${enSub(isZh() ? t.name : t.nameZh)}
          <span class="evo-no">${esc(isZh() ? ev.conditionZh : ev.conditionEn)}</span>
        </a>`);
      }
    }
    if (nodes.length === 1) {
      return `<div class="panel"><div class="panel-head"><h2 class="section-title">${tx('evolutions')}${enSub('Evolution')}</h2></div><p class="page-sub" style="margin:0">${tx('noEvolution')}</p></div>`;
    }
    return `<div class="panel"><div class="panel-head"><h2 class="section-title">${tx('evolutions')}${enSub('Evolution')}</h2></div><div class="evo-chain">${nodes.join('')}</div></div>`;
  }

  function viewPokemon(key) {
    const s = idx.speciesByKey.get(key);
    if (!s) return `<div class="empty"><p>${tx('notFound')}</p><a class="back-link" href="#/pokedex">← ${tx('backPokedex')}</a></div>`;
    const stats = [
      ['hp', s.stats.hp], ['attack', s.stats.attack], ['defense', s.stats.defense],
      ['spAttack', s.stats.spAttack], ['spDefense', s.stats.spDefense], ['speed', s.stats.speed],
    ];
    const statRows = stats.map(([k, v]) => `
      <div class="stat-row">
        <div class="stat-label">${tx(k)}<small>${esc({ hp: 'HP', attack: 'ATK', defense: 'DEF', spAttack: 'SPA', spDefense: 'SPD', speed: 'SPE' }[k])}</small></div>
        <div class="stat-track"><div class="stat-fill" style="width:${Math.min(100, v / 180 * 100)}%;--stat-color:${statColor(v)}"></div></div>
        <div class="stat-val">${v}</div>
      </div>`).join('');

    const abilities = s.abilities.map(a => `<div class="ability-item"><span>${esc(isZh() ? a.zh : a.en)}${enSub(isZh() ? a.en : a.zh)}</span></div>`).join('')
      + (s.hiddenAbility ? `<div class="ability-item hidden"><span>${esc(isZh() ? s.hiddenAbility.zh : s.hiddenAbility.en)}${enSub(isZh() ? s.hiddenAbility.en : s.hiddenAbility.zh)}</span><small>${tx('hiddenAbility')}</small></div>` : '');

    const levelRows = s.levelUp.map(e => {
      const m = moveGet(e.moveId);
      return `<tr data-move-link="${e.moveId}">
        <td class="lvl">${e.level}</td>
        <td><div class="move-cell"><b>${esc(isZh() && m ? m.nameZh : (m ? m.name : e.moveId))}</b><small>${esc(isZh() ? (m ? m.name : '') : (m ? m.nameZh : ''))}</small></div></td>
        <td>${m ? typeChip(m.type) : ''}</td>
        <td class="hide-sm">${m ? esc(catZh(m.category)) : ''}</td>
        <td class="num">${m ? num(m.power) : '—'}</td>
        <td class="num hide-sm">${m ? m.accuracy : '—'}</td>
        <td class="num hide-sm">${m ? m.pp : '—'}</td>
      </tr>`;
    }).join('');

    const tmRows = s.machines.map(id => {
      const tm = idx.tmById.get(id);
      if (!tm) return '';
      const m = moveGet(tm.moveId);
      return `<tr data-move-link="${tm.moveId}">
        <td class="lvl">${esc(tm.label)}</td>
        <td><div class="move-cell"><b>${esc(isZh() && m ? m.nameZh : (m ? m.name : tm.moveName))}</b><small>${esc(isZh() ? (m ? m.name : '') : (m ? m.nameZh : ''))}</small></div></td>
        <td>${typeChip(tm.moveType)}</td>
        <td class="hide-sm">${tm.kind.toUpperCase()}</td>
        <td class="num hide-sm">${tm.price == null ? tx('tmFree') : '$' + tm.price.toLocaleString()}</td>
      </tr>`;
    }).join('');

    const encRows = s.encounters.map(e => {
      const r = idx.routeById.get(e.routeId);
      const reg = regionById(e.region || 'kanto');
      return `<tr>
        <td><a href="#/location/${e.routeId}"><b>${esc(isZh() ? (r ? r.nameZh : e.routeId) : (r ? r.name : e.routeId))}</b>${enSub(isZh() && r ? r.name : (r ? r.nameZh : ''))}</a></td>
        <td class="hide-sm">${esc(isZh() ? reg.nameZh : reg.name)}</td>
        <td class="num">${e.minLevel}–${e.maxLevel}</td>
        <td class="num hide-sm">${e.weight}</td>
        <td>
          <div style="display:flex;align-items:center;gap:7px">
            <div class="enc-bar"><i style="width:${Math.min(100, e.chance * 2.4)}%"></i></div>
            <span class="num">${e.chance}%</span>
          </div>
        </td>
      </tr>`;
    }).join('');

    const facts = `
      <div class="fact-grid">
        <div class="fact"><dt>${tx('weight')}</dt><dd>${s.weightkg != null ? s.weightkg + ' kg' : '—'}</dd></div>
        <div class="fact"><dt>${tx('growth')}</dt><dd>${esc(isZh() ? s.growthRateZh : s.growthRateEn)}${enSub(isZh() ? s.growthRate : s.growthRateZh)}</dd></div>
        <div class="fact"><dt>${tx('expYield')}</dt><dd>${s.baseExpYield ?? '—'}</dd></div>
        <div class="fact"><dt>${tx('eggGroups')}</dt><dd>${s.eggGroups.map(g => esc(isZh() ? g.zh : g.en)).join(' · ') || '—'}</dd></div>
      </div>`;

    return `<section class="view">
      ${backLink('#/pokedex', tx('backPokedex'))}
      <div class="detail-hero" data-dex="${s.dex}" style="--tc:${typeInfo(s.types[0]).color}">
        <div class="hero-main">
          <div class="eyebrow">${dexNo(s.dex)}</div>
          <h1 class="hero-name">${esc(isZh() ? s.nameZh : s.name)}${enSub(isZh() ? s.name : s.nameZh)}</h1>
          <div class="hero-meta">${s.types.map(t => typeChip(t)).join('')}<span class="chip">${tx('gen')} ${s.dex <= 151 ? 'I' : s.dex <= 251 ? 'II' : s.dex <= 386 ? 'III' : s.dex <= 493 ? 'IV' : 'V'}</span></div>
        </div>
        <div class="hero-side">
          <div class="bst-big">${s.bst}<small>${tx('bst')}</small></div>
        </div>
      </div>

      <div class="detail-layout">
        <div class="detail-col">
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('abilities')}${enSub('Abilities')}</h2></div>
            <div class="ability-list">${abilities || '—'}</div>
          </div>
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('baseStats')}${enSub('Base stats')}</h2><span class="count-note">${s.bst}</span></div>
            <div class="stat-list">${statRows}</div>
          </div>
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('stats')}</h2></div>
            ${facts}
          </div>
          ${evolutionSection(s)}
        </div>

        <div class="detail-col">
          <div class="panel flush">
            <div class="panel-head" style="padding:16px 16px 0;margin-bottom:10px"><h2 class="section-title">${tx('levelUpMoves')}${enSub('Level-up moves')}</h2><span class="count-note">${s.levelUp.length}</span></div>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>${tx('level')}</th><th>${tx('moveName')}</th><th>${tx('type')}</th><th class="hide-sm">${tx('category')}</th><th>${tx('power')}</th><th class="hide-sm">${tx('accuracy')}</th><th class="hide-sm">${tx('pp')}</th></tr></thead>
              <tbody>${levelRows || `<tr><td colspan="7">—</td></tr>`}</tbody>
            </table></div>
          </div>

          <div class="panel flush">
            <div class="panel-head" style="padding:16px 16px 0;margin-bottom:10px"><h2 class="section-title">${tx('tmMoves')}${enSub('TM / HM')}</h2><span class="count-note">${s.machines.length}</span></div>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>${tx('machine')}</th><th>${tx('moveName')}</th><th>${tx('type')}</th><th class="hide-sm">TM/HM</th><th class="hide-sm">${tx('tmPrice')}</th></tr></thead>
              <tbody>${tmRows || `<tr><td colspan="5">—</td></tr>`}</tbody>
            </table></div>
          </div>

          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('encounterLocations')}${enSub('Where to find')}</h2><span class="count-note">${s.encounters.length}</span></div>
            ${s.encounters.length ? `<div class="table-wrap"><table class="data-table enc-table">
              <thead><tr><th>${tx('route')}</th><th class="hide-sm">${tx('region') || '地区'}</th><th>${tx('level')}</th><th class="hide-sm">${tx('weight2')}</th><th>${tx('chance')}</th></tr></thead>
              <tbody>${encRows}</tbody></table></div>` : `<p class="page-sub" style="margin:0">${tx('noEncounter')}</p>`}
          </div>
        </div>
      </div>
    </section>`;
  }

  // ---------------- moves ----------------
  function filteredMoves() {
    let list = DATA.moves.slice();
    if (state.moveType !== 'all') list = list.filter(m => m.type === state.moveType);
    if (state.moveCat !== 'all') list = list.filter(m => m.category === state.moveCat);
    if (state.moveEffect) list = list.filter(m => m.effectImplemented);
    list.sort((a, b) => (a.nameZh || a.name).localeCompare(b.nameZh || b.name, 'zh'));
    return list;
  }

  function viewMoves() {
    const list = filteredMoves();
    const rows = list.map(m => `<tr data-move-link="${m.id}">
      <td><div class="move-cell"><b>${esc(isZh() ? m.nameZh : m.name)}</b><small>${esc(isZh() ? m.name : m.nameZh)}</small>${m.effectZh ? `<span class="effect-badge mobile-effect">${esc(m.effectZh)}</span>` : ''}</div></td>
      <td>${typeChip(m.type)}</td>
      <td class="hide-sm">${esc(catZh(m.category))}</td>
      <td class="num">${m.power || '—'}</td>
      <td class="num">${m.accuracy}</td>
      <td class="num hide-sm">${m.pp}</td>
      <td class="hide-sm">${m.effectZh ? `<span class="effect-badge">${esc(m.effectZh)}</span>` : '<span class="mono">—</span>'}</td>
    </tr>`).join('');

    return `<section class="view">
      ${pagerHead(isZh() ? '招式' : 'Moves', 'Moves', isZh()
        ? `${DATA.meta.moveCount} 个招式 · ${DATA.meta.stats.movesWithImplementedEffect} 个带已实现效果`
        : `${DATA.meta.moveCount} moves · ${DATA.meta.stats.movesWithImplementedEffect} with implemented effects`)}
      <div class="toolbar">
        <span class="toolbar-label">${tx('type')}</span>
        <select class="select" id="move-type" aria-label="${tx('type')}">
          <option value="all">${tx('all')}</option>
          ${Object.keys(DATA.types).map(t => `<option value="${t}" ${state.moveType === t ? 'selected' : ''}>${esc(isZh() ? typeInfo(t).zh : t)}</option>`).join('')}
        </select>
        <span class="toolbar-label">${tx('category')}</span>
        <div class="chip-row">
          <button class="chip ${state.moveCat === 'all' ? 'active' : ''}" data-move-cat="all">${tx('all')}</button>
          <button class="chip ${state.moveCat === 'physical' ? 'active' : ''}" data-move-cat="physical">${tx('physical')}</button>
          <button class="chip ${state.moveCat === 'special' ? 'active' : ''}" data-move-cat="special">${tx('special')}</button>
          <button class="chip ${state.moveCat === 'status' ? 'active' : ''}" data-move-cat="status">${tx('status')}</button>
        </div>
        <button class="chip ${state.moveEffect ? 'active' : ''}" data-move-effect="1">${tx('onlyEffect')}</button>
        <span class="count-note">${list.length} ${tx('result')}</span>
      </div>
      <div class="panel flush">
        <div class="table-wrap"><table class="data-table moves-table">
          <thead><tr><th>${tx('moveName')}</th><th>${tx('type')}</th><th>${tx('category')}</th><th>${tx('power')}</th><th>${tx('accuracy')}</th><th class="hide-sm">${tx('pp')}</th><th class="hide-sm">${tx('effect')}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="7">${tx('noResult')}</td></tr>`}</tbody>
        </table></div>
      </div>
    </section>`;
  }

  function viewMove(id) {
    const m = moveGet(id);
    if (!m) return `<div class="empty"><p>${tx('notFound')}</p><a class="back-link" href="#/moves">← ${tx('backMoves')}</a></div>`;
    const learners = (idx.learners.get(m.id) || [])
      .map(k => idx.speciesByKey.get(k)).filter(Boolean).sort((a, b) => a.dex - b.dex);
    const tmEntries = DATA.tms.filter(t => t.moveId === m.id);

    const facts = [
      [tx('power'), m.power || '—'],
      [tx('accuracy'), m.accuracy],
      [tx('pp'), m.pp],
      [tx('priority'), m.priority > 0 ? '+' + m.priority : m.priority],
      [tx('crit'), m.critRatio],
      [tx('category'), catZh(m.category)],
    ].map(([k, v]) => `<div class="move-fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

    const learnerCards = learners.slice(0, 120).map(s => `<a class="chip" href="#/pokemon/${s.key}">${esc(isZh() ? s.nameZh : s.name)}<small>${esc(isZh() ? s.name : s.nameZh)}</small></a>`).join('');

    return `<section class="view">
      ${backLink('#/moves', tx('backMoves'))}
      <div class="move-hero" style="--tc:${typeInfo(m.type).color}">
        <div class="eyebrow">${esc(m.type)} · ${esc(catZh(m.category))}</div>
        <h1 class="hero-name">${esc(isZh() ? m.nameZh : m.name)}${enSub(isZh() ? m.name : m.nameZh)}</h1>
        <div class="hero-meta">
          ${typeChip(m.type)}
          ${m.effectImplemented ? `<span class="effect-badge">${tx('effectImplemented')} · ${esc(m.effectZh || '')}</span>` : `<span class="effect-badge plain">${tx('effectPlain')}</span>`}
          ${tmEntries.map(t => `<span class="chip">${t.label}<small>${t.kind === 'hm' ? '秘传机' : '招式机'}</small></span>`).join('')}
        </div>
        <div class="move-facts">${facts}</div>
        ${moveDesc(m)}
      </div>

      <div class="detail-layout">
        <div class="detail-col">
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('desc')}${enSub('Details')}</h2></div>
            <div class="fact-grid">
              <div class="fact"><dt>${tx('type')}</dt><dd>${esc(isZh() ? m.typeZh : m.type)}${enSub(isZh() ? m.type : m.typeZh)}</dd></div>
              <div class="fact"><dt>${tx('category')}</dt><dd>${esc(catZh(m.category))}</dd></div>
              <div class="fact"><dt>TM / HM</dt><dd>${tmEntries.length ? tmEntries.map(t => t.label).join(' · ') : '—'}</dd></div>
              <div class="fact"><dt>${tx('effect')}</dt><dd>${esc(m.effectZh || tx('effectPlain'))}</dd></div>
            </div>
            ${moveDesc(m, true)}
          </div>
          ${tmEntries.length ? `<div class="panel"><div class="panel-head"><h2 class="section-title">${tx('machine')}</h2></div>${tmEntries.map(t => `<div class="ability-item"><span>${t.label} · ${esc(isZh() ? t.moveNameZh : t.moveName)}</span><small>${t.price == null ? tx('tmFree') : '$' + t.price.toLocaleString()}</small></div>`).join('')}</div>` : ''}
        </div>
        <div class="detail-col">
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('learners')}${enSub('Learners')}</h2><span class="count-note">${learners.length}</span></div>
            ${learners.length ? `<div class="chip-row learner-list">${learnerCards}${learners.length > 120 ? `<span class="chip">+${learners.length - 120}</span>` : ''}</div>` : `<p class="page-sub" style="margin:0">${tx('noMoveLearners')}</p>`}
          </div>
        </div>
      </div>
    </section>`;
  }

  // ---------------- locations ----------------
  function regionById(id) {
    return DATA.regions.find(r => r.id === id) || DATA.regions[0];
  }
  function regionTabs(active, kind) {
    return `<div class="chip-row region-tabs" role="group" aria-label="Region">${DATA.regions.map(r =>
      `<a class="chip ${r.id === active ? 'active' : ''}" href="#/${kind}/${r.id}">${esc(isZh() ? r.nameZh : r.name)}<small>${esc(isZh() ? r.name : r.nameZh)}</small></a>`
    ).join('')}</div>`;
  }
  function viewSwitch(active, regionId) {
    return `<div class="view-toggle">
      <a class="${active === 'locations' ? 'active' : ''}" href="#/locations/${regionId}">${isZh() ? '列表' : 'List'}</a>
      <a class="${active === 'map' ? 'active' : ''}" href="#/map/${regionId}">${isZh() ? '地图' : 'Map'}</a>
    </div>`;
  }
  function regionUnlockText(region) {
    const u = region.unlock;
    if (!u) return '';
    if (u.championDefeatedIn) {
      const prev = regionById(u.championDefeatedIn);
      return isZh() ? `击败${prev.nameZh}冠军后解锁` : `Unlocked after defeating the ${prev.name} Champion`;
    }
    return '';
  }

  function viewLocations(regionId) {
    const region = regionById(regionId);
    state.locRegion = region.id;
    const list = DATA.locations.filter(l => l.region === region.id)
      .sort((a, b) => (a.unlockOrder ?? 999) - (b.unlockOrder ?? 999));
    const cards = list.map(l => {
      const route = idx.routeById.get(l.id);
      const n = route ? route.encounters.length : 0;
      return `<a class="loc-card ${l.kind || l.type}" href="#/location/${l.id}">
        <div class="mon-no">${esc(l.typeZh)} · ${esc(l.kind || l.type)}</div>
        <div class="loc-name">${esc(isZh() ? l.nameZh : l.name)}${enSub(isZh() ? l.name : l.nameZh)}</div>
        <div class="loc-desc">${esc((isZh() ? l.descriptionZh : l.description) || '')}</div>
        <div class="loc-foot"><span>${n} ${tx('species')}</span><span>${l.connections.length} ${tx('connections')}</span></div>
      </a>`;
    }).join('');
    const unlock = regionUnlockText(region);
    return `<section class="view">
      ${pagerHead(isZh() ? `${region.nameZh}地点` : `${region.name} Locations`, `${region.name} Locations`,
        isZh()
          ? `${list.length} 个地点 · ${region.routeCount} 条野外路线${unlock ? ' · ' + unlock : ''}`
          : `${list.length} locations · ${region.routeCount} wild routes${unlock ? ' · ' + unlock : ''}`,
        viewSwitch('locations', region.id))}
      <div class="toolbar">${regionTabs(region.id, 'locations')}<span class="count-note">${list.length} ${tx('result')}</span></div>
      ${list.length ? `<div class="loc-grid">${cards}</div>` : `<div class="empty"><p>${tx('noResult')}</p></div>`}
    </section>`;
  }

  function layoutMap(locs, regionId) {
    const pos = new Map(locs.map(l => [l.id, l.mapPosition || { x: 50, y: 50 }]));
    const xs = [...pos.values()].map(p => p.x);
    const ys = [...pos.values()].map(p => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    return { pos, ratio: (maxX - minX) / (maxY - minY || 1) };
  }

  function roundPolygon(d, r = 2.5) {
    const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ x: nums[i], y: nums[i + 1] });
    if (pts.length < 3) return d;
    if (pts[0].x === pts[pts.length - 1].x && pts[0].y === pts[pts.length - 1].y) pts.pop();
    let out = '';
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[(i - 1 + pts.length) % pts.length];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const v1 = { x: p0.x - p1.x, y: p0.y - p1.y };
      const v2 = { x: p2.x - p1.x, y: p2.y - p1.y };
      const l1 = Math.hypot(v1.x, v1.y) || 1;
      const l2 = Math.hypot(v2.x, v2.y) || 1;
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const a = { x: p1.x + v1.x / l1 * rr, y: p1.y + v1.y / l1 * rr };
      const b = { x: p1.x + v2.x / l2 * rr, y: p1.y + v2.y / l2 * rr };
      out += (i === 0 ? `M ${a.x.toFixed(2)} ${a.y.toFixed(2)}` : `L ${a.x.toFixed(2)} ${a.y.toFixed(2)}`);
      out += ` Q ${p1.x} ${p1.y} ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
    }
    return out + ' Z';
  }

  const MAP_SHAPES = {
    johto: {
      land: [
        'M 30 96 L 24 88 L 26 80 L 22 72 L 24 64 L 20 56 L 24 48 L 22 40 L 26 32 L 34 27 L 42 28 L 50 22 L 58 24 L 66 18 L 74 16 L 82 18 L 88 24 L 86 32 L 90 40 L 88 48 L 92 56 L 88 64 L 84 72 L 78 76 L 70 72 L 62 76 L 54 74 L 46 80 L 40 86 L 34 92 Z'
      ],
      islands: [
        'M 14 62 L 18 58 L 23 61 L 25 67 L 20 70 L 14 69 Z',
        'M 26 55 L 30 52 L 34 56 L 33 61 L 28 61 Z'
      ],
      details: [
        '<path class="map-mountain" d="M 73 19 L 78 12 L 83 19 Z"/>',
        '<path class="map-mountain" d="M 80 21 L 84 16 L 88 22 Z"/>',
        '<ellipse class="map-lake" cx="72" cy="22" rx="4" ry="2.4"/>',
        '<circle class="map-forest" cx="48" cy="74" r="4"/>',
        '<circle class="map-forest" cx="54" cy="52" r="3"/>'
      ]
    },
    hoenn: {
      land: [
        'M 12 86 L 8 74 L 12 64 L 8 52 L 12 44 L 10 34 L 16 26 L 26 20 L 36 22 L 44 30 L 52 26 L 60 30 L 68 26 L 76 30 L 84 28 L 92 34 L 90 44 L 94 52 L 90 60 L 84 64 L 78 58 L 70 60 L 64 58 L 58 62 L 52 66 L 46 64 L 40 70 L 34 76 L 26 80 L 18 84 Z'
      ],
      islands: [
        'M 12 84 L 18 81 L 22 86 L 23 93 L 17 95 L 11 92 Z',
        'M 82 37 L 88 35 L 92 40 L 93 47 L 87 49 Z',
        'M 70 76 L 75 72 L 81 76 L 84 82 L 78 87 L 71 84 Z',
        'M 84 82 L 90 79 L 94 84 L 94 90 L 88 92 Z'
      ],
      details: [
        '<path class="map-mountain" d="M 46 36 L 51 27 L 57 36 Z"/>',
        '<circle class="map-water" cx="23" cy="23" r="2.5"/>',
        '<circle class="map-forest" cx="20" cy="52" r="3.5"/>',
        '<path class="map-desert" d="M 30 40 L 38 38 L 40 46 L 32 48 Z"/>'
      ]
    }
  };

  function placeLabels(locs, pos, ratio) {
    const W = 900;
    const H = 900 / (ratio || 1);
    const placed = [];
    const dirs = new Map();
    const items = locs
      .filter(l => l.kind === 'town')
      .sort((a, b) => pos.get(a.id).y - pos.get(b.id).y);
    for (const l of items) {
      const p = pos.get(l.id);
      const name = isZh() ? l.nameZh : l.name;
      const w = (name.length * 10 + 12) / W * 100;
      const h = 15 / H * 100;
      const cands = [
        ['right', 'down', p.x + 1.2, p.y + 0.8],
        ['right', 'up', p.x + 1.2, p.y - 0.8 - h],
        ['left', 'down', p.x - 1.2 - w, p.y + 0.8],
        ['left', 'up', p.x - 1.2 - w, p.y - 0.8 - h],
      ];
      let pick = cands[0];
      for (const c of cands) {
        const [, , x, y] = c;
        if (x < 0 || y < 0 || x + w > 100 || y + h > 100) continue;
        const hit = placed.some(r => !(x + w < r.x || x > r.x + r.w || y + h < r.y || y > r.y + r.h));
        if (!hit) { pick = c; break; }
      }
      dirs.set(l.id, { side: pick[0], v: pick[1] });
      placed.push({ x: pick[2], y: pick[3], w, h });
    }
    return dirs;
  }

  function viewMap(regionId) {
    const region = regionById(regionId);
    state.locRegion = region.id;
    const locs = DATA.locations.filter(l => l.region === region.id && l.position);
    const { pos, ratio } = layoutMap(locs, region.id);
    const seen = new Set();
    const lines = [];
    for (const l of locs) {
      for (const c of l.connections) {
        if (!pos.has(c)) continue;
        const key = [l.id, c].sort().join('|');
        if (seen.has(key)) continue;
        seen.add(key);
        const a = pos.get(l.id), b = pos.get(c);
        lines.push(`<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" data-a="${l.id}" data-b="${c}"></line>`);
      }
    }
    const labelPos = placeLabels(locs, pos, ratio);
    const nodes = locs.map(l => {
      const p = pos.get(l.id);
      const routeNum = /^route(\d+)$/.exec(l.id);
      const kind = l.kind === 'landmark' ? 'other' : (l.kind || (routeNum ? 'route' : 'other'));
      const label = l.kind === 'town' ? `<span class="map-label">${esc(isZh() ? l.nameZh : l.name)}</span>` : '';
      const dot = `<span class="map-dot">${routeNum ? routeNum[1] : ''}</span>`;
      const lp = labelPos.get(l.id) || { side: 'right', v: 'down' };
      const side = routeNum ? 'right' : lp.side;
      const vpos = routeNum ? 'down' : lp.v;
      return `<a class="map-node ${kind} ${side} label-${vpos}" href="#/location/${l.id}" style="left:${p.x.toFixed(2)}%;top:${p.y.toFixed(2)}%" data-id="${l.id}" title="${esc(l.nameZh + ' · ' + l.name)}" aria-label="${esc(l.nameZh + ' ' + l.name)}">${dot}${label}</a>`;
    }).join('');
    const unlock = regionUnlockText(region);
    return `<section class="view">
      ${pagerHead(isZh() ? `${region.nameZh}地图` : `${region.name} Map`, `${region.name} Map`,
        isZh()
          ? `${locs.length} 个地点 · 点击节点查看详情${unlock ? ' · ' + unlock : ''}`
          : `${locs.length} locations · click a node${unlock ? ' · ' + unlock : ''}`,
        viewSwitch('map', region.id))}
      <div class="toolbar">${regionTabs(region.id, 'map')}<span class="count-note">${locs.length} ${tx('result')}</span></div>
      <div class="map-frame">
        <div class="map-canvas" style="aspect-ratio:${ratio.toFixed(2)}/1;width:min(900px, 100%, calc(74vh * ${ratio.toFixed(2)}))">
          ${MAP_SHAPES[region.id] ? `<svg class="map-terrain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <rect x="0" y="0" width="100" height="100" class="map-sea"></rect>
            ${(MAP_SHAPES[region.id].land || []).map(d => `<path class="map-land" d="${roundPolygon(d, 3)}"></path>`).join('')}
            ${(MAP_SHAPES[region.id].islands || []).map(d => `<path class="map-island" d="${roundPolygon(d, 2)}"></path>`).join('')}
            ${(MAP_SHAPES[region.id].details || []).join('')}
          </svg>` : ''}
          <svg class="map-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>
          ${nodes}
        </div>
      </div>
      <div class="map-legend">
        <span><i class="lg town"></i>${isZh() ? '城镇' : 'Town'}</span>
        <span><i class="lg route"></i>${isZh() ? '道路' : 'Route'}</span>
        <span><i class="lg other"></i>${isZh() ? '其他' : 'Other'}</span>
        ${region.id === 'kanto' ? `<span><i class="lg raid"></i>${isZh() ? '团体战' : 'Raid'}</span>` : ''}
      </div>
    </section>`;
  }

  function unlockText(l) {
    const u = l.unlock || {};
    const zh = isZh();
    const parts = [];
    if (u.badgesRequired) parts.push(zh ? `需要 ${u.badgesRequired} 枚徽章` : `${u.badgesRequired} badges`);
    if (u.championDefeated) parts.push(zh ? '击败冠军后' : 'After defeating the Champion');
    if (Array.isArray(u.battlesAtLocation)) {
      for (const b of u.battlesAtLocation) {
        const loc = idx.locById.get(b.locationId);
        const name = zh ? (loc ? loc.nameZh : b.locationId) : (loc ? loc.name : b.locationId);
        parts.push(zh ? `在 ${name} 战斗 ${b.count} 次` : `Battle ${b.count} times at ${name}`);
      }
    }
    if (u.unlockBadges) parts.push(zh ? `${u.unlockBadges} 枚徽章` : `${u.unlockBadges} badges`);
    if (u.unlockChampionId) parts.push(zh ? `击败 ${u.unlockChampionId}` : `Defeat ${u.unlockChampionId}`);
    if (u.championDefeatedIn) {
      const prev = regionById(u.championDefeatedIn);
      parts.push(zh ? `击败${prev.nameZh}冠军后` : `After defeating the ${prev.name} Champion`);
    }
    return parts.length ? parts.join(' · ') : tx('noUnlock');
  }

  function viewLocation(id) {
    const l = idx.locById.get(id);
    if (!l) return `<div class="empty"><p>${tx('notFound')}</p><a class="back-link" href="#/locations">← ${tx('backLocations')}</a></div>`;
    const route = idx.routeById.get(id);
    const rows = (route ? route.encounters : []).map(e => {
      const s = idx.speciesByKey.get(e.speciesKey);
      if (!s) return '';
      return `<tr>
        <td><a href="#/pokemon/${s.key}"><div class="move-cell"><b>${esc(isZh() ? s.nameZh : s.name)}</b><small>${esc(isZh() ? s.name : s.nameZh)}</small></div></a></td>
        <td>${s.types.map(t => typeChip(t)).join(' ')}</td>
        <td class="num">${e.minLevel}–${e.maxLevel}</td>
        <td class="num hide-sm">${e.weight}</td>
        <td><div style="display:flex;align-items:center;gap:7px"><div class="enc-bar"><i style="width:${Math.min(100, e.chance * 2.4)}%"></i></div><span class="num">${e.chance}%</span></div></td>
      </tr>`;
    }).join('');

    return `<section class="view">
      ${backLink('#/locations/' + l.region, tx('backLocations'))}
      <div class="detail-hero" style="--tc:var(--accent)">
        <div class="hero-main">
          <div class="eyebrow">${esc(l.typeZh)} · ${esc((l.kind || l.type).toUpperCase())}</div>
          <h1 class="hero-name">${esc(isZh() ? l.nameZh : l.name)}${enSub(isZh() ? l.name : l.nameZh)}</h1>
          <div class="hero-meta"><span class="chip">${esc(isZh() ? regionById(l.region).nameZh : regionById(l.region).name)}<small>${esc(isZh() ? regionById(l.region).name : regionById(l.region).nameZh)}</small></span><span class="chip">${route ? route.encounters.length : 0} ${tx('species')}</span></div>
        </div>
        <div class="hero-side"></div>
      </div>

      <div class="detail-layout">
        <div class="detail-col">
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('unlock')}${enSub('Unlock')}</h2></div>
            <p class="page-sub" style="margin:0">${esc(unlockText(l))}</p>
            ${(isZh() ? l.descriptionZh : l.description) ? `<p class="move-desc" style="border-left-color:var(--line)">${esc(isZh() ? l.descriptionZh : l.description)}${isZh() && l.description ? `<span class="en-sub">${esc(l.description)}</span>` : ''}</p>` : ''}
          </div>
          <div class="panel">
            <div class="panel-head"><h2 class="section-title">${tx('connections')}${enSub('Connections')}</h2></div>
            <div class="chip-row">${l.connections.map(c => {
              const t = idx.locById.get(c);
              return t ? `<a class="chip" href="#/location/${c}">${esc(isZh() ? t.nameZh : t.name)}<small>${esc(isZh() ? t.name : t.nameZh)}</small></a>` : '';
            }).join('') || '—'}</div>
          </div>
        </div>
        <div class="detail-col">
          <div class="panel flush">
            <div class="panel-head" style="padding:16px 16px 0;margin-bottom:10px"><h2 class="section-title">${tx('encounterSpecies')}${enSub('Wild encounters')}</h2><span class="count-note">${route ? route.encounters.length : 0}</span></div>
            ${rows ? `<div class="table-wrap"><table class="data-table enc-table">
              <thead><tr><th>${tx('species')}</th><th>${tx('type')}</th><th>${tx('level')}</th><th class="hide-sm">${tx('weight2')}</th><th>${tx('chance')}</th></tr></thead>
              <tbody>${rows}</tbody></table></div>` : `<p class="page-sub" style="padding:0 16px 16px;margin:0">${tx('noEncounterHere')}</p>`}
          </div>
        </div>
      </div>
    </section>`;
  }

  // ---------------- about ----------------
  function viewAbout() {
    const zh = isZh();
    const intro = zh
      ? `这是一个非官方的 <a href="https://pokeidle.com" target="_blank" rel="noopener">pokeidle.com</a> 图鉴，收录游戏内可玩的 ${DATA.meta.speciesCount} 只宝可梦、${DATA.meta.moveCount} 个招式、${DATA.meta.tmCount} 个 TM/HM、${DATA.meta.routeCount} 条野外路线和 ${DATA.meta.locationCount} 个地点。`
      : `An unofficial Pokédex for <a href="https://pokeidle.com" target="_blank" rel="noopener">pokeidle.com</a>, covering ${DATA.meta.speciesCount} playable species, ${DATA.meta.moveCount} moves, ${DATA.meta.tmCount} TMs/HMs, ${DATA.meta.routeCount} wild routes and ${DATA.meta.locationCount} locations.`;
    const note = zh
      ? `<strong>中文版说明</strong><br>中文界面中，英文小字是名称/术语对照。招式与特性描述保留英文原文，避免翻译误差。`
      : `<strong>Language note</strong><br>English mode is the primary view. Switch to 中文 to see English terms in small type as a reference. Move and ability descriptions are kept in English.`;
    const sources = zh
      ? `<ul>
          <li>宝可梦、招式、升级学招、TM 兼容、进化、遭遇与地点数据：从 pokeidle.com 前端 bundle 提取。</li>
          <li>中文译名：PokeAPI 的官方简体中文名称（species / moves / abilities / types）。</li>
          <li>中文招式说明：pokemon-dataset-zh（MIT 许可），整理自神奇宝贝百科。</li>
          <li>游戏本体使用 Pokémon Showdown 的 Gen 9 dex 数据，再叠加作者自己的精简表。</li>
        </ul>`
      : `<ul>
          <li>Species, moves, level-up lists, TM compatibility, evolutions, encounters and locations: extracted from the pokeidle.com front-end bundle.</li>
          <li>Chinese names: official Simplified Chinese names from PokeAPI (species / moves / abilities / types).</li>
          <li>Chinese move descriptions: pokemon-dataset-zh (MIT), compiled from the 52poke Wiki.</li>
          <li>The game itself uses Pokémon Showdown's Gen 9 dex data plus the author's own trimmed tables.</li>
        </ul>`;
    const limits = zh
      ? `<ul>
          <li>只收录游戏内可玩的 413 只（Gen 1–3 + 27 只 Gen 4/5 传说），不是全国图鉴。</li>
          <li>招式表有 954 条，但只有 ${DATA.meta.stats.movesWithImplementedEffect} 条带真正实现的附加效果；其余在游戏中基本只有伤害。</li>
          <li>TM 兼容表只覆盖 279 只宝可梦；未列出的物种不代表正作中不能学。</li>
          <li>升级学招与正作不完全一致，以游戏数据为准。</li>
          <li>页面不使用图片；所有视觉元素均为 CSS 排版。</li>
        </ul>`
      : `<ul>
          <li>Only the 413 species playable in the game (Gen 1–3 plus 27 Gen 4/5 legendaries), not the National Dex.</li>
          <li>The move table has 954 entries, but only ${DATA.meta.stats.movesWithImplementedEffect} have a real secondary effect implemented; the rest are damage-only in game.</li>
          <li>TM compatibility covers 279 species; a missing entry does not necessarily mean the species cannot learn it in the mainline games.</li>
          <li>Level-up lists are the game's own data and may differ from the mainline games.</li>
          <li>No images are used; all visuals are CSS typography.</li>
        </ul>`;
    return `<section class="view prose">
      ${pagerHead(zh ? '关于这个 Wiki' : 'About this Wiki', 'About')}
      <p>${intro}</p>
      <div class="note-box">${note}</div>
      <h2>${zh ? '数据来源' : 'Data sources'}</h2>
      ${sources}
      <h2>${zh ? '已知限制' : 'Known limitations'}</h2>
      ${limits}
      <h2>${zh ? '统计' : 'Statistics'}</h2>
      <div class="fact-grid">
        <div class="fact"><dt>${tx('speciesCount')}</dt><dd>${DATA.meta.speciesCount}</dd></div>
        <div class="fact"><dt>${tx('moveCount')}</dt><dd>${DATA.meta.moveCount}</dd></div>
        <div class="fact"><dt>TM / HM</dt><dd>${DATA.meta.tmCount}</dd></div>
        <div class="fact"><dt>${tx('locations')}</dt><dd>${DATA.meta.locationCount}</dd></div>
      </div>
      <h2>${zh ? '免责声明' : 'Disclaimer'}</h2>
      <p>${zh
        ? '非官方粉丝项目。Pokémon 及相关名称归 Nintendo / Creatures Inc. / GAME FREAK inc. / The Pokémon Company 所有。本站与 pokeidle.com 无隶属关系。'
        : 'Unofficial fan project. Pokémon and related names are trademarks of Nintendo / Creatures Inc. / GAME FREAK inc. / The Pokémon Company. This site is not affiliated with pokeidle.com.'}</p>
      <p class="eyebrow">${tx('generated')} ${esc(DATA.meta.generated)}</p>
    </section>`;
  }

  // ---------------- global search ----------------
  function score(text, q) {
    if (!text) return 0;
    if (text === q) return 120;
    if (text.startsWith(q)) return 90;
    const i = text.indexOf(q);
    if (i === 0) return 90;
    if (i > 0) return 60 - Math.min(20, i);
    return 0;
  }

  function runSearch(raw) {
    const q = raw.trim().toLowerCase();
    if (!q) return [];
    const qn = q.replace(/^#/, '').replace(/^0+/, '') || '0';
    const out = [];

    for (const s of DATA.species) {
      const nameScore = Math.max(
        score(s.name.toLowerCase(), q),
        score(s.nameZh.toLowerCase(), q),
        score(String(s.dex), qn),
        score(pad(s.dex), qn),
      );
      let sc = 0;
      if (nameScore) sc = nameScore + 100;
      else if (s.types.some(t => t.toLowerCase() === q || typeInfo(t).zh === q)) sc = 90;
      else if (s.abilities.some(a => norm(a.en) === norm(q) || a.zh === q)) sc = 80;
      else if ((idx.speciesSearch.get(s.key) || '').includes(q)) sc = 60;
      if (sc) out.push({ kind: 'species', id: s.key, score: sc, s });
    }

    for (const m of DATA.moves) {
      const nameScore = Math.max(score(m.name.toLowerCase(), q), score(m.nameZh.toLowerCase(), q));
      let sc = 0;
      if (nameScore) sc = nameScore + 95;
      else if (m.type.toLowerCase() === q || m.typeZh === q) sc = 70;
      else if ((idx.moveSearch.get(m.id) || '').includes(q)) sc = 50;
      if (sc) out.push({ kind: 'move', id: m.id, score: sc, m });
    }

    for (const l of DATA.locations) {
      const nameScore = Math.max(score(l.name.toLowerCase(), q), score(l.nameZh.toLowerCase(), q));
      let sc = 0;
      if (nameScore) sc = nameScore + 85;
      else if ((idx.locSearch.get(l.id) || '').includes(q)) sc = 40;
      if (sc) out.push({ kind: 'location', id: l.id, score: sc, l });
    }

    out.sort((a, b) => b.score - a.score);
    return out;
  }

  function renderSearchResults(items) {
    const box = $('#search-results');
    const input = $('#global-search');
    if (!items.length) {
      box.innerHTML = `<div class="sr-empty">${tx('noResult')}</div>`;
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      state.searchItems = [];
      return;
    }
    const groups = [
      ['species', tx('species'), items.filter(x => x.kind === 'species').slice(0, 8)],
      ['move', tx('move'), items.filter(x => x.kind === 'move').slice(0, 6)],
      ['location', tx('location'), items.filter(x => x.kind === 'location').slice(0, 4)],
    ].sort((a, b) => ((b[2][0] && b[2][0].score) || 0) - ((a[2][0] && a[2][0].score) || 0));
    let i = 0;
    const html = groups.map(([kind, title, list]) => {
      if (!list.length) return '';
      return `<div class="sr-group"><div class="sr-group-title">${esc(title)}</div>${list.map(x => {
        const key = x.kind === 'species' ? x.s.key : x.kind === 'move' ? x.m.id : x.l.id;
        const name = x.kind === 'species' ? (isZh() ? x.s.nameZh : x.s.name)
          : x.kind === 'move' ? (isZh() ? x.m.nameZh : x.m.name)
          : (isZh() ? x.l.nameZh : x.l.name);
        const sub = x.kind === 'species' ? (isZh() ? x.s.name : x.s.nameZh)
          : x.kind === 'move' ? `${isZh() ? x.m.typeZh : x.m.type} · ${catZh(x.m.category)}`
          : `${isZh() ? regionById(x.l.region).nameZh : regionById(x.l.region).name} · ${isZh() ? x.l.typeZh : x.l.type}`;
        const badge = x.kind === 'species' ? dexNo(x.s.dex) : x.kind === 'move' ? (isZh() ? '招式' : 'MV') : (isZh() ? '地点' : 'LOC');
        const href = urlFor(x.kind, key);
        const idxn = i++;
        return `<a class="sr-item" role="option" href="${href}" data-sr="${idxn}"><span class="sr-badge">${esc(badge)}</span><span class="sr-main"><span class="sr-name">${esc(name)}</span><span class="sr-sub">${esc(sub)}</span></span></a>`;
      }).join('')}</div>`;
    }).join('');
    box.innerHTML = html;
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    state.searchItems = $$('.sr-item', box);
    state.searchIndex = 0;
    highlightSearch(0);
  }

  function highlightSearch(i) {
    const items = state.searchItems;
    if (!items.length) return;
    state.searchIndex = (i + items.length) % items.length;
    items.forEach((el, j) => el.setAttribute('aria-selected', j === state.searchIndex ? 'true' : 'false'));
    items[state.searchIndex].scrollIntoView({ block: 'nearest' });
  }

  function closeSearch() {
    const box = $('#search-results');
    const input = $('#global-search');
    if (box) box.hidden = true;
    if (input) input.setAttribute('aria-expanded', 'false');
    state.searchItems = [];
  }

  let searchTimer = null;
  function initSearch() {
    const input = $('#global-search');
    const box = $('#search-results');
    if (!input) return;

    input.addEventListener('input', () => {
      clearTimeout(searchTimer);
      const v = input.value;
      searchTimer = setTimeout(() => {
        if (!v.trim()) { closeSearch(); return; }
        renderSearchResults(runSearch(v));
      }, 130);
    });
    input.addEventListener('keydown', (e) => {
      const items = state.searchItems;
      if (e.key === 'Escape') { input.value = ''; closeSearch(); input.blur(); return; }
      if (!items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); highlightSearch(state.searchIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); highlightSearch(state.searchIndex - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const el = items[state.searchIndex];
        if (el) { location.hash = el.getAttribute('href'); input.value = ''; closeSearch(); input.blur(); }
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) closeSearch();
      const sr = e.target.closest('.sr-item');
      if (sr) { const input2 = $('#global-search'); if (input2) input2.value = ''; closeSearch(); }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  // ---------------- map link highlight ----------------
  document.addEventListener('mouseover', (e) => {
    const n = e.target.closest('.map-node');
    if (!n) return;
    const id = n.dataset.id;
    $$('.map-links line').forEach(line => {
      line.classList.toggle('active', line.dataset.a === id || line.dataset.b === id);
    });
  });
  document.addEventListener('mouseout', (e) => {
    const n = e.target.closest('.map-node');
    if (!n || n.contains(e.relatedTarget)) return;
    $$('.map-links line').forEach(line => line.classList.remove('active'));
  });

  // ---------------- events ----------------
  document.addEventListener('click', (e) => {
    const t = e.target;

    if (t.closest('#theme-toggle')) {
      state.theme = state.theme === 'auto' ? 'light' : state.theme === 'light' ? 'dark' : 'auto';
      localStorage.setItem(LS.theme, state.theme);
      applyTheme();
      return;
    }
    if (t.closest('#lang-toggle')) {
      state.lang = isZh() ? 'en' : 'zh';
      localStorage.setItem(LS.lang, state.lang);
      applyLang();
      render();
      return;
    }

    const typeBtn = t.closest('[data-dex-type]');
    if (typeBtn) { state.dexType = typeBtn.dataset.dexType; render(); return; }
    const genBtn = t.closest('[data-dex-gen]');
    if (genBtn) { state.dexGen = genBtn.dataset.dexGen; render(); return; }
    if (t.closest('[data-clear-dex]')) { state.dexType = 'all'; state.dexGen = 'all'; render(); return; }
    const catBtn = t.closest('[data-move-cat]');
    if (catBtn) { state.moveCat = catBtn.dataset.moveCat; render(); return; }
    const effBtn = t.closest('[data-move-effect]');
    if (effBtn) { state.moveEffect = !state.moveEffect; render(); return; }

    const moveRow = t.closest('[data-move-link]');
    if (moveRow) { location.hash = `#/move/${moveRow.dataset.moveLink}`; return; }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'dex-sort') { state.dexSort = e.target.value; render(); }
    if (e.target.id === 'move-type') { state.moveType = e.target.value; render(); }
  });

  // ---------------- boot ----------------
  applyTheme();
  applyLang();
  initSearch();
  window.addEventListener('resize', applyLang);
  load();
})();
