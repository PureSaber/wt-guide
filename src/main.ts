import './style.css';
import archetypesRaw from './data/archetypes.json';
import vehiclesRaw from './data/vehicles.json';
import { renderArchetypeDiagram } from './components/diagrams';
import type { Archetype, Vehicle, VehiclesDataset } from './types';

const archetypes = archetypesRaw as Archetype[];
const dataset = vehiclesRaw as VehiclesDataset;
const vehicles = dataset.vehicles;

const ARCHETYPE_MAP = new Map<string, Archetype>(archetypes.map((a) => [a.id, a]));
const VEHICLE_MAP = new Map<string, Vehicle>(vehicles.map((v) => [v.id, v]));

const NATION_LABELS: Record<string, string> = {
  ALL: '全车系',
  USSR: '苏系',
  Germany: '德系',
  USA: '美系',
  UK: '英系',
  China: '中系',
  Sweden: '瑞系',
  Israel: '以系',
};

const WT_BR_STEPS = [
  4.7, 5.0, 5.3, 5.7, 6.0, 6.3, 6.7, 7.0, 7.3, 7.7, 8.0, 8.3, 8.7, 9.0,
  9.3, 9.7, 10.0, 10.3, 10.7, 11.0, 11.3, 11.7, 12.0, 12.3, 12.7, 13.0, 13.3,
];

const BR_PRESETS = [5.3, 5.7, 6.7, 7.7, 8.7, 10.3, 12.0, 13.3];

interface AppState {
  mode: 'lookup' | 'quiz';
  query: string;
  myBr: number | null;
  nation: string;
  archetypeFilter: string | null;
  onlySpallLiner: boolean;
  onlyHighThreat: boolean;
  activeArchetypeId: string;
  highlightVehicleId: string | null;
  // Quiz state
  quizPool: Vehicle[];
  quizIndex: number;
  quizRevealed: boolean;
  quizKnown: number;
  quizTotal: number;
}

const state: AppState = {
  mode: 'lookup',
  query: '',
  myBr: null,
  nation: 'ALL',
  archetypeFilter: null,
  onlySpallLiner: false,
  onlyHighThreat: false,
  activeArchetypeId: archetypes[0].id,
  highlightVehicleId: null,
  quizPool: [],
  quizIndex: 0,
  quizRevealed: false,
  quizKnown: 0,
  quizTotal: 0,
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getFilteredVehicles(): Vehicle[] {
  const q = state.query.trim().toLowerCase();
  return vehicles
    .filter((v) => {
      if (state.myBr !== null) {
        if (Math.abs(v.br_rb - state.myBr) > 1.01) return false;
      }
      if (state.nation !== 'ALL' && v.nation !== state.nation) return false;
      if (state.archetypeFilter && v.archetype_id !== state.archetypeFilter) return false;
      if (state.onlySpallLiner && !v.has_spall_liner) return false;
      if (state.onlyHighThreat && v.threat_level < 3) return false;
      if (q) {
        const hay = [
          v.name_zh,
          v.name_en,
          ...v.aliases,
          NATION_LABELS[v.nation] ?? v.nation,
          v.nation,
          ARCHETYPE_MAP.get(v.archetype_id)?.name ?? '',
          v.frontal_primary,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (b.threat_level !== a.threat_level) return b.threat_level - a.threat_level;
      return a.br_rb - b.br_rb;
    });
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz(): void {
  const filtered = getFilteredVehicles();
  const base = filtered.length > 0 ? filtered : vehicles;
  state.quizPool = shuffle(base);
  state.quizIndex = 0;
  state.quizRevealed = false;
  state.quizKnown = 0;
  state.quizTotal = 0;
  state.mode = 'quiz';
  render();
}

function renderStars(level: 1 | 2 | 3): string {
  return '★'.repeat(level) + '☆'.repeat(3 - level);
}

function renderControlPanel(matchCount: number): string {
  const brMin = state.myBr !== null ? Math.max(1.0, +(state.myBr - 1.0).toFixed(1)) : null;
  const brMax = state.myBr !== null ? +(state.myBr + 1.0).toFixed(1) : null;

  return `
    <section class="control-panel" aria-label="检索与分房筛选">
      <div class="search-row">
        <div class="search-wrap">
          <input
            id="search-input"
            class="search-input"
            type="text"
            value="${escapeHtml(state.query)}"
            placeholder="输入车名或俗称秒查：巨无霸、虎王、锅盖头、279、鼠式、内衬豹、Strv 122..."
            autocomplete="off"
          />
          ${
            state.query
              ? `<button class="clear-btn" data-action="clear-search">清空</button>`
              : `<span class="search-kbd">按 / 聚焦</span>`
          }
        </div>
      </div>

      <div class="br-bar">
        <span class="bar-label">我的队列 BR</span>
        <div class="chip-group">
          <button class="chip ${state.myBr === null ? 'active' : ''}" data-br="all">全部权重</button>
          ${BR_PRESETS.map(
            (br) =>
              `<button class="chip ${state.myBr === br ? 'active' : ''}" data-br="${br}">${br.toFixed(1)}</button>`
          ).join('')}
          ${
            state.myBr !== null
              ? `
                <div class="br-stepper" aria-label="微调权重">
                  <button data-action="br-dec" title="降低一档权重">−</button>
                  <span>${state.myBr.toFixed(1)}</span>
                  <button data-action="br-inc" title="提高一档权重">+</button>
                </div>
                <span class="br-range-pill">分房区间 ${brMin?.toFixed(1)} – ${brMax?.toFixed(1)}</span>
              `
              : ''
          }
        </div>
      </div>

      <div class="br-bar">
        <span class="bar-label">敌方车系与标签</span>
        <div class="chip-group">
          ${Object.entries(NATION_LABELS)
            .map(
              ([code, label]) =>
                `<button class="chip chip-accent ${state.nation === code ? 'active' : ''}" data-nation="${code}">${label}</button>`
            )
            .join('')}
          <button class="chip chip-kill ${state.onlySpallLiner ? 'active' : ''}" data-action="toggle-spall">仅看防崩落内衬</button>
          <button class="chip ${state.onlyHighThreat ? 'active' : ''}" data-action="toggle-threat">仅看高威胁 ★★★</button>
          ${
            state.archetypeFilter
              ? `<button class="chip chip-accent active" data-action="clear-arch-filter">母型：${escapeHtml(
                  ARCHETYPE_MAP.get(state.archetypeFilter)?.short_label ?? ''
                )} ×</button>`
              : ''
          }
        </div>
      </div>

      <div class="section-meta">
        当前命中 <strong>${matchCount}</strong> / ${vehicles.length} 辆高频硬车
        ${state.myBr !== null ? `（已按 ${state.myBr.toFixed(1)} ± 1.0 分房过滤）` : ''}
      </div>
    </section>
  `;
}

function renderArchetypesSection(): string {
  const active = ARCHETYPE_MAP.get(state.activeArchetypeId) ?? archetypes[0];
  const zoneLabelMap = { kill: '首选', disable: '兜底', avoid: '避开' };

  return `
    <section id="archetypes-section" aria-label="六大母型总纲">
      <div class="section-head">
        <h2>第一层：六大「母型」通用规律</h2>
        <span class="section-meta">先靠外观归类，覆盖 80% 常规对手</span>
      </div>

      <div class="archetype-tabs">
        ${archetypes
          .map(
            (a) => `
            <button class="arch-tab ${a.id === active.id ? 'active' : ''}" data-arch-tab="${a.id}">
              <span class="arch-tab-title">${escapeHtml(a.short_label)}</span>
              <span class="arch-tab-nations">${a.nations.map((n) => NATION_LABELS[n] ?? n).join(' · ')}</span>
            </button>
          `
          )
          .join('')}
      </div>

      <div class="arch-detail">
        <div>
          <p class="arch-tagline">${escapeHtml(active.tagline)}</p>
          <ul class="arch-cues">
            ${active.visual_cues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
          <div class="zone-list">
            ${active.frontal_zones
              .map(
                (z) => `
                <div class="zone-row">
                  <span class="zone-pill zone-pill-${z.priority}">${zoneLabelMap[z.priority]}</span>
                  <div><strong>${escapeHtml(z.zone)}</strong>：${escapeHtml(z.note)}</div>
                </div>
              `
              )
              .join('')}
          </div>
          <div class="side-rule-box">
            <strong>侧面一击必杀：</strong>${escapeHtml(active.side_kill_rule)}
          </div>
          <div class="exception-links">
            <span>重点单车 / 特例直达：</span>
            ${active.exceptions
              .map((vid) => {
                const v = VEHICLE_MAP.get(vid);
                if (!v) return '';
                return `<button class="exception-btn" data-jump-vehicle="${v.id}">${escapeHtml(v.name_zh)} (${v.br_rb.toFixed(1)})</button>`;
              })
              .join('')}
            <button class="exception-btn" data-filter-arch="${active.id}">只看本母型全部单车</button>
          </div>
        </div>
        <div>
          ${renderArchetypeDiagram(active.svg_diagram)}
        </div>
      </div>
    </section>
  `;
}

function renderVehicleCard(v: Vehicle): string {
  const arch = ARCHETYPE_MAP.get(v.archetype_id);
  const nationZh = NATION_LABELS[v.nation] ?? v.nation;
  const isHighlighted = state.highlightVehicleId === v.id;

  return `
    <article id="vehicle-${v.id}" class="vcard ${isHighlighted ? 'highlight-flash' : ''}">
      <div class="vcard-head">
        <div>
          <h3 class="vcard-title">${escapeHtml(v.name_zh)}</h3>
          <div class="vcard-en">${escapeHtml(v.name_en)}</div>
        </div>
        <span class="br-badge">BR ${v.br_rb.toFixed(1)}</span>
      </div>

      <div class="vcard-meta">
        <span class="tag">${escapeHtml(nationZh)}</span>
        <span class="threat-stars" title="威胁度 ${v.threat_level}/3">${renderStars(v.threat_level)}</span>
        ${
          arch
            ? `<button class="tag tag-arch" data-jump-arch="${arch.id}" title="查看所属母型图解">${escapeHtml(arch.short_label)}</button>`
            : ''
        }
        ${v.has_spall_liner ? `<span class="tag tag-spall">防崩落内衬</span>` : ''}
      </div>

      <div class="combat-rows">
        <div class="combat-row row-primary">
          <span class="combat-label">正对首选</span>${escapeHtml(v.frontal_primary)}
        </div>
        <div class="combat-row row-angled">
          <span class="combat-label">卖头/摆角</span>${escapeHtml(v.hulldown_or_angled)}
        </div>
        <div class="combat-row row-side">
          <span class="combat-label">侧面一发</span>${escapeHtml(v.side_oneshot)}
        </div>
        <div class="combat-row row-fallback">
          <span class="combat-label">兜底连招</span>${escapeHtml(v.fallback_combo)}
        </div>
      </div>

      <div class="ammo-note"><strong>内构注意：</strong>${escapeHtml(v.ammo_notes)}</div>
      <div class="alias-line">俗称检索：${v.aliases.map(escapeHtml).join(' / ')}</div>
    </article>
  `;
}

function renderQuizView(): string {
  const current = state.quizPool[state.quizIndex];
  if (!current) {
    return `
      <section class="quiz-shell">
        <div class="quiz-card-front">
          <p class="brand-sub">本轮排队自测已完成</p>
          <h2>记住 ${state.quizKnown} / ${state.quizTotal} 辆</h2>
          <p class="section-meta">你可以重新洗牌再刷一轮，或切回速查面板调整 BR 区间。</p>
          <div class="quiz-actions">
            <button class="btn btn-primary" data-action="quiz-restart">再来一轮</button>
            <button class="btn" data-mode="lookup">返回速查</button>
          </div>
        </div>
      </section>
    `;
  }

  const arch = ARCHETYPE_MAP.get(current.archetype_id);
  const nationZh = NATION_LABELS[current.nation] ?? current.nation;

  return `
    <section class="quiz-shell" aria-label="排队 30 秒闪卡自测">
      <div class="quiz-stats">
        <span>进度 ${state.quizIndex + 1} / ${state.quizPool.length}</span>
        <span>已记住 ${state.quizKnown} · ${state.myBr !== null ? `BR ${state.myBr.toFixed(1)} ±1.0` : '全权重题库'}</span>
      </div>

      <div class="quiz-card-front">
        <div class="vcard-meta" style="justify-content:center;">
          <span class="br-badge">BR ${current.br_rb.toFixed(1)}</span>
          <span class="tag">${escapeHtml(nationZh)}</span>
          ${current.has_spall_liner ? `<span class="tag tag-spall">防崩落内衬</span>` : ''}
        </div>
        <h2>${escapeHtml(current.name_zh)}</h2>
        <div class="vcard-en">${escapeHtml(current.name_en)}</div>
        <p class="section-meta" style="margin-top:10px;">
          正对遭遇 / 对面卖头 / 绕到侧面——你的第一枪瞄哪里？
        </p>

        ${
          !state.quizRevealed
            ? `
              <div class="quiz-actions">
                <button class="btn btn-primary" data-action="quiz-reveal">翻面看答案</button>
              </div>
            `
            : `
              <div class="combat-rows" style="text-align:left; margin-top:16px;">
                <div class="combat-row row-primary"><span class="combat-label">正对首选</span>${escapeHtml(current.frontal_primary)}</div>
                <div class="combat-row row-angled"><span class="combat-label">卖头/摆角</span>${escapeHtml(current.hulldown_or_angled)}</div>
                <div class="combat-row row-side"><span class="combat-label">侧面一发</span>${escapeHtml(current.side_oneshot)}</div>
                <div class="combat-row row-fallback"><span class="combat-label">兜底连招</span>${escapeHtml(current.fallback_combo)}</div>
              </div>
              <div class="ammo-note" style="text-align:left; margin-top:8px;">
                <strong>所属母型：</strong>${escapeHtml(arch?.name ?? '')} · ${escapeHtml(current.ammo_notes)}
              </div>
              <div class="quiz-actions">
                <button class="btn btn-retry" data-action="quiz-miss">没记住（放回队列）</button>
                <button class="btn btn-ok" data-action="quiz-hit">稳了，下一辆 →</button>
              </div>
            `
        }
      </div>
    </section>
  `;
}

function render(): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) return;

  const activeEl = document.activeElement as HTMLElement | null;
  const wasSearchFocused = activeEl?.id === 'search-input';
  const cursorPos = wasSearchFocused ? (activeEl as HTMLInputElement).selectionStart : null;

  const filtered = getFilteredVehicles();

  app.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <span class="brand-badge">WT-GUIDE</span>
          <div>
            <h1>战雷陆战弱点速查</h1>
            <div class="brand-sub">六大母型 + 38 辆高频硬车 · ${escapeHtml(dataset.meta.mode)}</div>
          </div>
        </div>
        <nav class="mode-tabs" aria-label="功能模式切换">
          <button class="mode-tab ${state.mode === 'lookup' ? 'active' : ''}" data-mode="lookup">3 秒速查</button>
          <button class="mode-tab ${state.mode === 'quiz' ? 'active' : ''}" data-mode="quiz">排队闪卡自测</button>
        </nav>
      </div>
    </header>

    <main class="container">
      ${
        state.mode === 'lookup'
          ? `
            ${renderControlPanel(filtered.length)}
            ${renderArchetypesSection()}
            <section aria-label="高频硬骨头单车卡">
              <div class="section-head">
                <h2>第二层：高频硬骨头单车卡</h2>
                <span class="section-meta">按威胁度与权重排序 · 固定 4 栏一屏看完</span>
              </div>
              ${
                filtered.length > 0
                  ? `<div class="vehicle-grid">${filtered.map(renderVehicleCard).join('')}</div>`
                  : `
                    <div class="empty-state">
                      <p>当前筛选条件下没有匹配的车型。</p>
                      <button class="btn" data-action="reset-all">重置所有筛选</button>
                    </div>
                  `
              }
            </section>
          `
          : renderQuizView()
      }

      <footer class="footer-note">
        <span>数据版本：v${escapeHtml(dataset.meta.schema_version)} · 权重同步：${escapeHtml(dataset.meta.last_br_sync)}（${escapeHtml(dataset.meta.mode)}）</span>
        <span>${escapeHtml(dataset.meta.note)}</span>
      </footer>
    </main>
  `;

  if (wasSearchFocused) {
    const input = document.getElementById('search-input') as HTMLInputElement | null;
    if (input) {
      input.focus();
      if (cursorPos !== null) input.setSelectionRange(cursorPos, cursorPos);
    }
  }
}

function bindEvents(): void {
  document.addEventListener('input', (e) => {
    const target = e.target as HTMLElement;
    if (target.id === 'search-input') {
      state.query = (target as HTMLInputElement).value;
      render();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && state.mode === 'lookup') {
      const active = document.activeElement;
      if (active?.tagName !== 'INPUT' && active?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-mode],[data-br],[data-nation],[data-arch-tab],[data-jump-vehicle],[data-jump-arch],[data-filter-arch],[data-action]');
    if (!btn) return;

    const mode = btn.dataset.mode;
    if (mode === 'lookup') {
      state.mode = 'lookup';
      render();
      return;
    }
    if (mode === 'quiz') {
      startQuiz();
      return;
    }

    const brAttr = btn.dataset.br;
    if (brAttr !== undefined) {
      state.myBr = brAttr === 'all' ? null : Number(brAttr);
      render();
      return;
    }

    const nation = btn.dataset.nation;
    if (nation !== undefined) {
      state.nation = nation;
      render();
      return;
    }

    const archTab = btn.dataset.archTab;
    if (archTab) {
      state.activeArchetypeId = archTab;
      render();
      return;
    }

    const filterArch = btn.dataset.filterArch;
    if (filterArch) {
      state.archetypeFilter = state.archetypeFilter === filterArch ? null : filterArch;
      render();
      return;
    }

    const jumpArch = btn.dataset.jumpArch;
    if (jumpArch) {
      state.activeArchetypeId = jumpArch;
      render();
      document.getElementById('archetypes-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const jumpVehicle = btn.dataset.jumpVehicle;
    if (jumpVehicle) {
      // Clear blocking filters so the target vehicle is guaranteed visible
      state.query = '';
      state.myBr = null;
      state.nation = 'ALL';
      state.archetypeFilter = null;
      state.onlySpallLiner = false;
      state.onlyHighThreat = false;
      state.highlightVehicleId = jumpVehicle;
      render();
      const el = document.getElementById(`vehicle-${jumpVehicle}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        if (state.highlightVehicleId === jumpVehicle) {
          state.highlightVehicleId = null;
          el?.classList.remove('highlight-flash');
        }
      }, 2200);
      return;
    }

    const action = btn.dataset.action;
    if (action === 'clear-search') {
      state.query = '';
      render();
    } else if (action === 'toggle-spall') {
      state.onlySpallLiner = !state.onlySpallLiner;
      render();
    } else if (action === 'toggle-threat') {
      state.onlyHighThreat = !state.onlyHighThreat;
      render();
    } else if (action === 'clear-arch-filter') {
      state.archetypeFilter = null;
      render();
    } else if (action === 'reset-all') {
      state.query = '';
      state.myBr = null;
      state.nation = 'ALL';
      state.archetypeFilter = null;
      state.onlySpallLiner = false;
      state.onlyHighThreat = false;
      render();
    } else if (action === 'br-dec' && state.myBr !== null) {
      const idx = WT_BR_STEPS.indexOf(state.myBr);
      if (idx > 0) state.myBr = WT_BR_STEPS[idx - 1];
      render();
    } else if (action === 'br-inc' && state.myBr !== null) {
      const idx = WT_BR_STEPS.indexOf(state.myBr);
      if (idx !== -1 && idx < WT_BR_STEPS.length - 1) state.myBr = WT_BR_STEPS[idx + 1];
      render();
    } else if (action === 'quiz-reveal') {
      state.quizRevealed = true;
      render();
    } else if (action === 'quiz-hit') {
      state.quizKnown += 1;
      state.quizTotal += 1;
      state.quizIndex += 1;
      state.quizRevealed = false;
      render();
    } else if (action === 'quiz-miss') {
      const missed = state.quizPool[state.quizIndex];
      if (missed) state.quizPool.push(missed);
      state.quizTotal += 1;
      state.quizIndex += 1;
      state.quizRevealed = false;
      render();
    } else if (action === 'quiz-restart') {
      startQuiz();
    }
  });
}

bindEvents();
render();
