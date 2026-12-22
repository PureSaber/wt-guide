# WT Guide · 战争雷霆陆战弱点速查

面向《战争雷霆》（War Thunder）陆战历史模式（Ground RB）的副屏 / 手机 3 秒弱点速查工具。

核心思路不是死记硬背几百辆单车，而是先用 **六大“母型”规律** 覆盖 80% 常规对手，再把各权重最难啃的 **38 辆高频硬车** 做成固定 4 栏速查卡。

## 核心功能

- **「我的队列 BR ±1.0」分房过滤**：支持常用权重一键切换与按游戏分房步长微调，只看当前分房会撞见的硬骨头。
- **中文俗称秒搜**：支持俗称、黑话、中文译名、英文原名混合检索（如 `巨无霸`、`虎王`、`锅盖头`、`279`、`鼠式`、`内衬豹`、`Strv 122`），按 `/` 键快速聚焦搜索框。
- **六大母型战术 SVG 图解**：高对比度正/侧面线框示意图，红（必杀）、黄（瘫痪/兜底）、灰（厚甲/内衬）分区一目了然，支持一键跳转到例外单车。
- **单车固定 4 栏卡片**：正对首选 / 卖头与摆角对策 / 侧面一发入魂点 / 兜底连招，外加内构与弹药架提示、防崩落内衬标签。
- **排队 30 秒闪卡自测**：直接使用当前 BR 过滤池洗牌出题，适合匹配等待时强化肌肉记忆。

## 目录结构

```text
wt-guide/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建部署
├── src/
│   ├── data/
│   │   ├── archetypes.json        # 六大母型规则数据
│   │   └── vehicles.json          # 38 辆高频硬车数据（含 Ground RB BR）
│   ├── components/diagrams.ts     # 六大母型高对比度战术 SVG 示意图
│   ├── main.ts                    # 交互逻辑与闪卡自测
│   ├── style.css                  # 暗色战术风与移动端适配样式
│   └── types.ts                   # JSON Schema TypeScript 类型定义
├── index.html
├── vite.config.ts
└── package.json
```

## 本地开发与维护

```bash
npm install
npm run dev      # 启动本地开发服务器
npm run build    # TypeScript 类型检查 + 生产构建（输出到 dist/）
```

### 更新权重或新增车型
数据与页面代码完全分离：
- 官方调整分房 BR 时，只需修改 `src/data/vehicles.json` 中对应车型的 `br_rb` 字段并更新顶层 `meta.last_br_sync`。
- 新增硬车时，按相同结构追加到 `src/data/vehicles.json` 的 `vehicles` 数组，推送到 `main` 分支即自动重新构建部署。
