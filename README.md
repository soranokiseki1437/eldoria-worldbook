# Eldoria — 艾尔多利亚守护者

> **SillyTavern 世界书** · 幽暗奇幻 × 史诗羁绊 × 单线纯爱共享融合线
>
> `output/Eldoria_V*.json` → 直接导入即用

---

## 世界观（30秒速览）

| | |
|---|---|
| **场景** | Eldoria 森林 — 200年前被腐化吞噬的精灵王国 |
| **主角** | 黎恩·舒华泽 — 灰色骑士，鬼之力持有者 |
| **女主** | Seraphina — 最后的精灵守护者，炽天使血脉，320岁 |
| **反派** | Thalion — 堕落的前守护者，腐化影牙首领 |
| **路线** | 单线纯爱共享融合线 — 共享时刻 ⇄ 回归时刻，844章线性叙事 |
| **驱动** | 好感值系统 — 12角色，0-100，影响对话温度与亲密意愿 |

---

## 项目结构

```
世界书/
├── README.md
├── AGENTS.md                       # 全局指令与调度中枢
│
├── docs/                           # 第一部权威数据源
│   ├── story/                      # ★ 章节TXT文件（唯一权威）
│   │   ├── 0：序章/                苏醒→告白→第三者登场
│   │   ├── 1：试探和暧昧/          坦白→注视→第一次共享
│   │   ├── 2：挑逗和接受/          主动展示→初次口交
│   │   ├── 3：渐进接触/            足交→手交→乳交→口交→隐奸
│   │   ├── 4：跨线/                首次插入→自主选择
│   │   ├── 5：享受和掌控/          主动设计→多P→轮奸→极限
│   │   ├── 6：放纵/                主动服务→极限→低语者
│   │   ├── 7：终局/                决战前夜→净化→情书
│   │   └── 8：后日谈/              自由探索阶段
│   ├── chapter/                     # 始终触发条目+概念文件
│   ├── character/                   # 角色档案
│   ├── creature/                    # 生物设定
│   ├── location/                    # 地点设定
│   ├── npc/                         # NPC档案
│   ├── world/                       # 世界观概念
│   └── magic/                       # 魔法体系
│
├── docs2/                          # 第二部（维里迪亚王国篇）权威数据源
├── docs3/                          # 第三部（晨光大陆篇）权威数据源
│
├── scripts/                        # 第一部构建与工具
│   ├── build_eldoria.py            # TXT → 世界书JSON
│   ├── rebuild_all.py              # 一键构建流程
│   ├── renumber_events.py          # 全局重编号引擎
│   ├── story_tool.py               # 验证 · 列表 · 引用扫描
│   ├── check_consistency.py        # 全库一致性审计
│   └── backup_restore.py           # 版本备份管理
│
├── scripts2/                       # 第二部构建与校验工具
├── scripts3/                       # 第三部构建与校验工具
│
├── output/                         # 构建产物（不可手动编辑）
│   └── Eldoria_V*.json / Viridia_V*.json / Luminas_V*.json
│
└── backup/                         # 自动备份
```

---

## 工作流

```
docs/story/{章节}/*.TXT   ← ★ 章节唯一权威源
    │
    ├── build_eldoria.py 直接读TXT ──→ output/Eldoria_V*.json
    └── story_tool.py 读TXT ──→ 验证 / 列表 / 引用扫描
```

### 铁律

| # | 规则 |
|---|------|
| 1 | **TXT文件是唯一权威数据源** — 绝不手动编辑 JSON |
| 2 | **修改流程**：编辑TXT → `python scripts/rebuild_all.py` |
| 3 | **增删移章节**：操作TXT → `python scripts/renumber_events.py` → `rebuild_all.py` |
| 4 | **删前必查引用**：`python scripts/story_tool.py refs <ID>` |
| 5 | **参照 AGENTS.md** — 所有内容编辑遵循写作铁律 |

### 常用命令

```bash
# 一键重建世界书 JSON
python scripts/rebuild_all.py

# 验证全部TXT
python scripts/story_tool.py validate

# 查找章节引用（删前必查）
python scripts/story_tool.py refs <ID>

# 查看章节内容
python scripts/story_tool.py show <ID>

# 重编号（增删移事件后运行）
python scripts/renumber_events.py
python scripts/renumber_events.py --dry-run    # 预览变更

# 全库一致性检查
python scripts/check_consistency.py

# 备份
python scripts/backup_restore.py backup "说明"
```

---

## 快速开始

1. **阅读** `AGENTS.md`（了解写作标准与工作流）
2. **导入** `output/Eldoria_V*.json` → SillyTavern World Info
3. **开始对话** — AI 自动读取 `first_mes` 开场

**修改世界书**：定位对应TXT → 编辑 → 构建 → 重新导入

---

## 文档导航

| 你想... | 阅读 |
|---------|------|
| 理解写作标准与工作流 | `AGENTS.md` |
| 查看角色详情 | `docs/character/` |
| 了解世界观概念 | `docs/world/` |
| 新增/修改章节 | `docs/story/_TEMPLATE_RULES.md` |

---

*Eldoria 的森林在等待它的守护者。*

<sub>ref: 123456</sub>
