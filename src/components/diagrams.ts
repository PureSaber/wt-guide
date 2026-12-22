/**
 * High-contrast tactical SVG diagrams (Front + Side views) for the 6 tank archetypes.
 * Colors:
 *  - Kill / One-shot zone: #ef4444 (Crimson)
 *  - Disable / Fallback zone: #f59e0b (Amber)
 *  - Heavy armor / Avoid zone: #475569 (Slate)
 */

const DIAGRAM_LEGEND = `
  <div class="diagram-legend">
    <span class="legend-item"><i class="dot dot-kill"></i>必杀 / 一发入魂</span>
    <span class="legend-item"><i class="dot dot-disable"></i>瘫痪 / 废炮兜底</span>
    <span class="legend-item"><i class="dot dot-avoid"></i>厚甲 / 易跳弹 / 内衬</span>
  </div>
`;

const SVGS: Record<string, string> = {
  soviet_dome: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="苏系锅盖头正侧面弱点示意图">
      <defs>
        <pattern id="grid-sd" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-sd)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">FRONT 正面</text>
      <text x="282" y="24" class="svg-view-title">SIDE 侧面</text>

      <!-- FRONT VIEW -->
      <rect x="42" y="102" width="30" height="54" rx="4" class="svg-track"/>
      <rect x="192" y="102" width="30" height="54" rx="4" class="svg-track"/>
      <!-- UFP (Avoid) -->
      <polygon points="72,96 192,96 196,126 68,126" class="zone-avoid"/>
      <!-- LFP (Kill) -->
      <polygon points="72,126 192,126 184,152 80,152" class="zone-kill"/>
      <!-- Driver port (Kill) -->
      <rect x="120" y="96" width="24" height="15" rx="2" class="zone-kill-strong"/>
      <!-- Dome Turret (Avoid) -->
      <path d="M 78,94 C 82,56 112,48 132,48 C 152,48 182,56 186,94 Z" class="zone-avoid"/>
      <!-- Turret Ring / Breech (Disable) -->
      <rect x="108" y="87" width="48" height="9" rx="2" class="zone-disable"/>
      <rect x="122" y="68" width="20" height="18" rx="3" class="zone-disable"/>
      <circle cx="132" cy="77" r="5" class="svg-gun"/>
      <!-- Labels -->
      <text x="132" y="143" text-anchor="middle" class="svg-label-kill">首下 LFP</text>
      <text x="132" y="107" text-anchor="middle" class="svg-label-mini">驾驶窗</text>
      <text x="132" y="42" text-anchor="middle" class="svg-label-avoid">锅盖弧面(慎打)</text>
      <text x="225" y="78" class="svg-label-disable">炮闩</text>
      <line x1="145" y1="77" x2="221" y2="75" class="svg-pointer-disable"/>

      <!-- SIDE VIEW -->
      <rect x="302" y="124" width="224" height="32" rx="14" class="svg-track"/>
      <circle cx="326" cy="140" r="10" class="svg-wheel"/><circle cx="362" cy="140" r="10" class="svg-wheel"/>
      <circle cx="398" cy="140" r="10" class="svg-wheel"/><circle cx="434" cy="140" r="10" class="svg-wheel"/>
      <circle cx="470" cy="140" r="10" class="svg-wheel"/><circle cx="504" cy="140" r="10" class="svg-wheel"/>
      <!-- Hull side -->
      <polygon points="302,124 326,96 520,96 526,124" class="svg-hull"/>
      <!-- Carousel Ammo Rack (Kill) -->
      <rect x="372" y="102" width="76" height="26" rx="3" class="zone-kill-strong"/>
      <!-- Dome Turret Side -->
      <path d="M 362,96 C 368,62 396,56 420,56 C 442,56 458,68 462,96 Z" class="zone-avoid"/>
      <!-- Gun barrel -->
      <rect x="282" y="71" width="84" height="6" rx="2" class="svg-gun"/>
      <!-- Labels -->
      <text x="410" y="119" text-anchor="middle" class="svg-label-kill">转盘弹药架</text>
      <text x="410" y="172" text-anchor="middle" class="svg-label-muted">瞄负重轮上方中下部一发殉爆</text>
    </svg>
  `,

  patton_magach: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="巴顿与马加奇系正侧面弱点示意图">
      <defs>
        <pattern id="grid-pm" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-pm)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">FRONT 正面</text>
      <text x="282" y="24" class="svg-view-title">SIDE 侧面</text>

      <!-- FRONT VIEW -->
      <rect x="44" y="100" width="28" height="56" rx="4" class="svg-track"/>
      <rect x="192" y="100" width="28" height="56" rx="4" class="svg-track"/>
      <!-- Boat hull UFP (Avoid) -->
      <path d="M 72,96 Q 132,88 192,96 L 192,126 L 72,126 Z" class="zone-avoid"/>
      <!-- LFP (Kill) -->
      <polygon points="74,126 190,126 182,154 82,154" class="zone-kill"/>
      <!-- Tall rounded turret -->
      <path d="M 86,94 C 86,52 108,44 132,44 C 156,44 178,52 178,94 Z" class="zone-avoid"/>
      <!-- Mantlet sides (Disable) -->
      <rect x="94" y="64" width="18" height="22" rx="2" class="zone-disable"/>
      <rect x="152" y="64" width="18" height="22" rx="2" class="zone-disable"/>
      <rect x="115" y="63" width="34" height="24" rx="4" class="svg-hull"/>
      <circle cx="132" cy="75" r="5" class="svg-gun"/>
      <!-- Giant Cupola (Kill) -->
      <rect x="142" y="28" width="26" height="18" rx="4" class="zone-kill-strong"/>
      <text x="215" y="38" class="svg-label-kill">大头包</text>
      <line x1="168" y1="36" x2="195" y2="36" class="svg-pointer-kill"/>
      <text x="132" y="144" text-anchor="middle" class="svg-label-kill">首下平直区</text>
      <text x="58" y="74" text-anchor="middle" class="svg-label-disable">炮盾两侧</text>
      <line x1="78" y1="73" x2="94" y2="73" class="svg-pointer-disable"/>

      <!-- SIDE VIEW -->
      <rect x="304" y="124" width="222" height="32" rx="14" class="svg-track"/>
      <circle cx="326" cy="140" r="9" class="svg-wheel"/><circle cx="362" cy="140" r="9" class="svg-wheel"/>
      <circle cx="398" cy="140" r="9" class="svg-wheel"/><circle cx="434" cy="140" r="9" class="svg-wheel"/>
      <circle cx="470" cy="140" r="9" class="svg-wheel"/><circle cx="504" cy="140" r="9" class="svg-wheel"/>
      <polygon points="304,124 324,94 520,94 526,124" class="svg-hull"/>
      <!-- Crew compartment (Kill) -->
      <rect x="358" y="96" width="84" height="28" rx="3" class="zone-kill-strong"/>
      <!-- Turret side + cupola -->
      <path d="M 358,94 C 362,54 390,48 426,48 C 454,48 470,62 474,94 Z" class="zone-avoid"/>
      <rect x="414" y="32" width="24" height="16" rx="3" class="zone-kill-strong"/>
      <rect x="280" y="67" width="82" height="6" rx="2" class="svg-gun"/>
      <text x="400" y="114" text-anchor="middle" class="svg-label-kill">战斗室中央</text>
      <text x="412" y="172" text-anchor="middle" class="svg-label-muted">打炮塔下方偏前清乘员+前弹药</text>
    </svg>
  `,

  leopard1_family: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="豹1系正侧面弱点示意图">
      <defs>
        <pattern id="grid-l1" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-l1)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">FRONT 正面</text>
      <text x="282" y="24" class="svg-view-title">SIDE 侧面</text>

      <!-- FRONT VIEW -->
      <rect x="42" y="102" width="28" height="54" rx="4" class="svg-track"/>
      <rect x="194" y="102" width="28" height="54" rx="4" class="svg-track"/>
      <!-- Thin UFP (Kill) -->
      <polygon points="70,96 194,96 196,128 68,128" class="zone-kill"/>
      <!-- Primary ammo rack side (Strong kill) -->
      <rect x="74" y="98" width="52" height="28" rx="2" class="zone-kill-strong"/>
      <polygon points="74,128 190,128 184,152 80,152" class="zone-disable"/>
      <!-- Narrow turret (Kill cheeks) -->
      <polygon points="84,94 96,54 168,54 180,94" class="zone-kill"/>
      <rect x="116" y="64" width="32" height="22" rx="3" class="zone-disable"/>
      <circle cx="132" cy="75" r="5" class="svg-gun"/>
      <text x="100" y="116" text-anchor="middle" class="svg-label-kill">主弹药</text>
      <text x="162" y="116" text-anchor="middle" class="svg-label-mini">薄首上</text>
      <text x="132" y="45" text-anchor="middle" class="svg-label-kill">炮塔正面均可穿</text>

      <!-- SIDE VIEW -->
      <rect x="300" y="126" width="228" height="30" rx="13" class="svg-track"/>
      <circle cx="322" cy="141" r="9" class="svg-wheel"/><circle cx="354" cy="141" r="9" class="svg-wheel"/>
      <circle cx="386" cy="141" r="9" class="svg-wheel"/><circle cx="418" cy="141" r="9" class="svg-wheel"/>
      <circle cx="450" cy="141" r="9" class="svg-wheel"/><circle cx="482" cy="141" r="9" class="svg-wheel"/>
      <circle cx="510" cy="141" r="9" class="svg-wheel"/>
      <polygon points="300,126 322,96 522,96 528,126" class="svg-hull"/>
      <!-- Front + Center Kill -->
      <rect x="326" y="98" width="116" height="28" rx="3" class="zone-kill-strong"/>
      <polygon points="354,96 376,58 456,62 468,96" class="zone-kill"/>
      <rect x="276" y="72" width="90" height="5" rx="2" class="svg-gun"/>
      <text x="384" y="116" text-anchor="middle" class="svg-label-kill">前弹药 + 战斗室</text>
      <text x="412" y="172" text-anchor="middle" class="svg-label-muted">全向纸皮，避开打空尾部引擎即可</text>
    </svg>
  `,

  british_mbt: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="英系主战正侧面弱点示意图">
      <defs>
        <pattern id="grid-uk" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-uk)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">FRONT 正面</text>
      <text x="282" y="24" class="svg-view-title">SIDE 侧面</text>

      <!-- FRONT VIEW -->
      <rect x="40" y="98" width="30" height="58" rx="4" class="svg-track"/>
      <rect x="194" y="98" width="30" height="58" rx="4" class="svg-track"/>
      <!-- UFP (Avoid) -->
      <polygon points="70,96 194,96 196,120 68,120" class="zone-avoid"/>
      <!-- Huge LFP (Strong Kill) -->
      <polygon points="70,120 194,120 186,154 78,154" class="zone-kill-strong"/>
      <!-- Heavy Chobham Turret (Avoid) -->
      <polygon points="74,94 86,48 178,48 190,94" class="zone-avoid"/>
      <!-- Gun Mantlet + Turret Ring (Disable) -->
      <rect x="114" y="60" width="36" height="26" rx="3" class="zone-disable"/>
      <rect x="102" y="88" width="60" height="8" rx="2" class="zone-disable"/>
      <circle cx="132" cy="73" r="5" class="svg-gun"/>
      <text x="132" y="142" text-anchor="middle" class="svg-label-kill">祖传大首下 (弹药区)</text>
      <text x="132" y="42" text-anchor="middle" class="svg-label-avoid">铁头脸颊(别打)</text>
      <text x="228" y="75" class="svg-label-disable">炮闩</text>
      <line x1="150" y1="73" x2="215" y2="73" class="svg-pointer-disable"/>

      <!-- SIDE VIEW -->
      <rect x="300" y="124" width="228" height="32" rx="14" class="svg-track"/>
      <circle cx="324" cy="140" r="9" class="svg-wheel"/><circle cx="360" cy="140" r="9" class="svg-wheel"/>
      <circle cx="396" cy="140" r="9" class="svg-wheel"/><circle cx="432" cy="140" r="9" class="svg-wheel"/>
      <circle cx="468" cy="140" r="9" class="svg-wheel"/><circle cx="504" cy="140" r="9" class="svg-wheel"/>
      <polygon points="300,124 322,94 522,94 528,124" class="svg-hull"/>
      <rect x="360" y="98" width="84" height="26" rx="3" class="zone-kill-strong"/>
      <polygon points="348,94 374,54 472,58 482,94" class="zone-avoid"/>
      <rect x="276" y="70" width="86" height="5" rx="2" class="svg-gun"/>
      <text x="402" y="115" text-anchor="middle" class="svg-label-kill">中部装药区</text>
      <text x="412" y="172" text-anchor="middle" class="svg-label-muted">打炮塔正下方战斗室极易殉爆</text>
    </svg>
  `,

  nato_gen3_mbt: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="三代北约主战正侧面弱点示意图">
      <defs>
        <pattern id="grid-n3" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-n3)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">FRONT 正面</text>
      <text x="282" y="24" class="svg-view-title">SIDE 侧面</text>

      <!-- FRONT VIEW -->
      <rect x="38" y="100" width="30" height="56" rx="4" class="svg-track"/>
      <rect x="196" y="100" width="30" height="56" rx="4" class="svg-track"/>
      <!-- UFP (Avoid) -->
      <polygon points="68,96 196,96 198,124 66,124" class="zone-avoid"/>
      <!-- LFP (Kill) -->
      <polygon points="70,124 194,124 186,154 78,154" class="zone-kill"/>
      <!-- Wedge Composite Turret (Avoid) -->
      <polygon points="66,90 82,48 182,48 198,90" class="zone-avoid"/>
      <!-- Turret Ring (Strong Kill) -->
      <rect x="86" y="88" width="92" height="9" rx="2" class="zone-kill-strong"/>
      <!-- Gun Mantlet (Disable) -->
      <rect x="116" y="58" width="32" height="28" rx="3" class="zone-disable"/>
      <circle cx="132" cy="72" r="5" class="svg-gun"/>
      <text x="132" y="143" text-anchor="middle" class="svg-label-kill">首下纵轴 LFP</text>
      <text x="234" y="96" text-anchor="middle" class="svg-label-kill">窝弹区</text>
      <line x1="178" y1="93" x2="212" y2="93" class="svg-pointer-kill"/>
      <text x="234" y="72" text-anchor="middle" class="svg-label-disable">炮闩</text>
      <line x1="148" y1="71" x2="215" y2="71" class="svg-pointer-disable"/>
      <text x="132" y="42" text-anchor="middle" class="svg-label-avoid">楔形复合甲/内衬</text>

      <!-- SIDE VIEW -->
      <rect x="298" y="126" width="232" height="30" rx="13" class="svg-track"/>
      <circle cx="320" cy="141" r="9" class="svg-wheel"/><circle cx="352" cy="141" r="9" class="svg-wheel"/>
      <circle cx="384" cy="141" r="9" class="svg-wheel"/><circle cx="416" cy="141" r="9" class="svg-wheel"/>
      <circle cx="448" cy="141" r="9" class="svg-wheel"/><circle cx="480" cy="141" r="9" class="svg-wheel"/>
      <circle cx="510" cy="141" r="9" class="svg-wheel"/>
      <polygon points="298,126 320,96 524,96 530,126" class="svg-hull"/>
      <!-- Crew Center (Kill) -->
      <rect x="358" y="98" width="76" height="28" rx="3" class="zone-kill-strong"/>
      <!-- Turret with blowout bustle (Avoid/Disable) -->
      <polygon points="342,96 376,56 496,56 496,90 434,96" class="zone-avoid"/>
      <rect x="442" y="60" width="50" height="26" rx="2" class="zone-disable"/>
      <rect x="274" y="70" width="84" height="5" rx="2" class="svg-gun"/>
      <text x="396" y="116" text-anchor="middle" class="svg-label-kill">战斗室中央</text>
      <text x="467" y="77" text-anchor="middle" class="svg-label-mini">泄压尾舱</text>
      <text x="414" y="172" text-anchor="middle" class="svg-label-muted">别只打尾舱！打炮塔下方清乘员</text>
    </svg>
  `,

  special_exotic: `
    <svg viewBox="0 0 560 190" class="tactical-svg" role="img" aria-label="特殊异形车兜底连招示意图">
      <defs>
        <pattern id="grid-ex" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="560" height="190" fill="url(#grid-ex)" rx="8"/>
      <line x1="265" y1="14" x2="265" y2="176" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
      <text x="16" y="24" class="svg-view-title">EXOTIC 专属缝隙</text>
      <text x="282" y="24" class="svg-view-title">UNIVERSAL 兜底连招</text>

      <!-- FRONT EXOTIC CALLOUT -->
      <rect x="46" y="102" width="28" height="54" rx="4" class="zone-disable"/>
      <rect x="190" y="102" width="28" height="54" rx="4" class="zone-disable"/>
      <polygon points="74,94 190,94 192,150 72,150" class="zone-avoid"/>
      <polygon points="86,94 96,52 168,52 178,94" class="zone-avoid"/>
      <!-- Specific micro weakspots -->
      <rect x="142" y="34" width="22" height="18" rx="3" class="zone-kill-strong"/>
      <circle cx="96" cy="124" r="9" class="zone-kill-strong"/>
      <rect x="118" y="64" width="28" height="22" rx="3" class="zone-disable"/>
      <circle cx="132" cy="75" r="6" class="svg-gun"/>
      <text x="216" y="46" class="svg-label-kill">头包</text>
      <line x1="164" y1="43" x2="196" y2="43" class="svg-pointer-kill"/>
      <text x="48" y="170" class="svg-label-kill">机枪口/斜肩</text>
      <line x1="88" y1="130" x2="72" y2="158" class="svg-pointer-kill"/>
      <text x="132" y="114" text-anchor="middle" class="svg-label-avoid">主甲极硬</text>

      <!-- 3-STEP COMBO FLOW -->
      <rect x="288" y="46" width="76" height="84" rx="6" class="combo-box combo-1"/>
      <text x="326" y="72" text-anchor="middle" class="svg-step-num">STEP 1</text>
      <text x="326" y="96" text-anchor="middle" class="svg-label-disable">废炮管/闩</text>
      <text x="326" y="114" text-anchor="middle" class="svg-label-muted">解除威胁</text>

      <path d="M 368 88 L 382 88" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrow)"/>

      <rect x="384" y="46" width="76" height="84" rx="6" class="combo-box combo-2"/>
      <text x="422" y="72" text-anchor="middle" class="svg-step-num">STEP 2</text>
      <text x="422" y="96" text-anchor="middle" class="svg-label-disable">断履带</text>
      <text x="422" y="114" text-anchor="middle" class="svg-label-muted">锁死转向</text>

      <path d="M 464 88 L 478 88" stroke="#ef4444" stroke-width="2"/>

      <rect x="480" y="46" width="66" height="84" rx="6" class="combo-box combo-3"/>
      <text x="513" y="72" text-anchor="middle" class="svg-step-num">STEP 3</text>
      <text x="513" y="96" text-anchor="middle" class="svg-label-kill">绕侧秒杀</text>
      <text x="513" y="114" text-anchor="middle" class="svg-label-muted">避开引擎</text>

      <text x="417" y="160" text-anchor="middle" class="svg-label-muted">鼠式 / T95 / 279 / S坦 / 梅卡瓦 必点下方单车卡</text>
    </svg>
  `,
};

export function renderArchetypeDiagram(diagramId: string): string {
  const svg = SVGS[diagramId] ?? SVGS.special_exotic;
  return `<div class="diagram-wrap">${svg}${DIAGRAM_LEGEND}</div>`;
}
