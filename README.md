# WT Guide · 战争雷霆陆战弱点速查

面向《战争雷霆》（War Thunder）陆战历史模式（Ground RB）的副屏 / 手机 3 秒弱点速查工具。

核心思路不是死记硬背几百辆单车，而是先用 **六大“母型”规律与蓝图** 覆盖 80% 常规对手，再把各权重最难啃的 **41 辆高频硬车** 做成固定 4 栏速查卡（其中冷战与顶级核心车型均配正/侧面高清蓝图弱点图）。

## 核心功能

- **「我的队列 BR ±1.0」分房过滤**：支持常用权重一键切换与按游戏分房步长微调，只看当前分房会撞见的硬骨头。
- **中文俗称秒搜**：支持俗称、黑话、中文译名、英文原名混合检索（如 `2S38`、`勒克莱尔`、`10式`、`巨无霸`、`虎王`、`锅盖头`、`279`、`Strv 122`），按 `/` 键快速聚焦搜索框。
- **14 张高清蓝图弱点定稿图 + 全屏灯箱**：6 张母型蓝图 + 8 张冷战/顶级单车蓝图全部转为轻量 WebP（合计仅约 1.3 MB），统一采用 **绿 = 必打高伤 / 黄 = 先废炮或防坑 / 红 = 免疫别打** 色标，支持点击全屏放大与 `ESC` 关闭。
- **单车固定 4 栏卡片**：正对必打 / 卖头与摆角对策 / 侧面一发入魂点 / 兜底连招，外加内构与弹药架提示、防崩落内衬标签与“仅看带蓝图弱点图”快捷过滤。
- **排队 30 秒闪卡自测**：直接使用当前 BR 过滤池洗牌出题，翻面核对答案时也可直接点开对应单车或母型蓝图。

## 目录结构

```text
wt-guide/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建部署
├── public/images/                 # 14 张 WebP 蓝图弱点定稿图（6 母型 + 8 单车）
├── src/
│   ├── data/
│   │   ├── archetypes.json        # 六大母型规则数据
│   │   └── vehicles.json          # 41 辆高频硬车数据（含 Ground RB BR 与蓝图索引）
│   ├── main.ts                    # 交互逻辑、灯箱与闪卡自测
│   ├── style.css                  # 暗色战术风与绿黄红色标样式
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
- 新增带蓝图的硬车时，将 WebP 图片放入 `public/images/` 并在 `src/data/vehicles.json` 中填写 `image_url: "./images/<filename>.webp"`，推送到 `main` 分支即自动重新构建部署。
