# Eldoria 森林静默危险状态机方案

> **适用范围**：第一部《Eldoria 大本营篇》酒馆前端状态机（`scripts/eldoria_state_machine.js` v1.8.1）与世界书锚点（`docs/chapter/_章节引信与状态锚点.TXT`）  
> **核心定位**：纯本地静默运行的森林事件状态机。在不引入外界势力、不暴露内部计数的前提下，按概率与两层无放回配额牌堆机制，在合适回合向世界书注入极简突发事件提示。

---

## 一、 核心设计原则

1. **本地静默闭环**：
   * 回合计数、非线性概率骰点、两层牌堆轮转与楼层快照回退均在前端 JS 内静默完成。
   * 不弹 `toastr` 通知，不在按钮栏或状态查询面板显示计数与预告。
   * 不要求 AI 在 `json:mvu` 中输出任何危险字段。
   * 未触发回合，`forest_danger_hint` 为空字符串 `""`，不占用上下文。
2. **森林内部生态闭环**：
   * 不包含任何外界势力。
   * 全部危险均来源于 Eldoria 森林本土生态、天气地形、腐化异变与极北入侵生物。
3. **章节自然解禁**：
   * 事件池及括号子池条目绑定 `min_chapter`，对齐各生物与角色在第一部的正式登场章节。中途解禁的新条目会自动加入当前轮次的待抽集合。
4. **双轨二次方加速与单向覆盖**：
   * 小危险与大危险均采用“冷却期 + 二次方加速”模型。
   * **小危险触发**：仅重置 `minor_turns = 0`，不影响 `major_turns`。
   * **大危险触发**：若同回合小危险同时命中，由大危险覆盖；且大危险触发后，同步将 `minor_turns` 归零。
5. **两层无放回配额牌堆（纯循环驱动）**：
   * **外层大类按配额轮转**：通过每周期份数精确控制各大类占比，并严格杜绝同大类连续出现。
   * **内层小类无放回循环**：每个大类内部维护独立的已抽集合，全部已解禁条目完整轮过一遍后才重置重洗，且跨轮首尾不重复。

---

## 二、 双二次方加速数学模型

设距离上次同类危险发生（或开局初始化）已推进的有效回合数为 $t$（$t = 1, 2, 3, \dots$）：

### 1. 概率公式

* **小危险**
  * 冷却期：$t \le 6$ 时，$P_{\text{minor}}(t) = 0\%$
  * 加速期：$t > 6$ 时，
    $$P_{\text{minor}}(t) = \min\Big(100\%,\ 0.5\% \times (t - 6)^2\Big)$$
  * 触发后：仅重置 `minor_turns = 0`。

* **大危险**
  * 冷却期：$t \le 20$ 时，$P_{\text{major}}(t) = 0\%$
  * 加速期：$t > 20$ 时，
    $$P_{\text{major}}(t) = \min\Big(100\%,\ 0.1\% \times (t - 20)^2\Big)$$
  * 触发后：同时重置 `major_turns = 0` 与 `minor_turns = 0`（同回合双命中时覆盖小危险）。

---

### 2. 逐回合概率表

#### （1）小危险：$0.5\% \times (t - 6)^2$

| 距上次危险回合 $t$ | 单回合概率 | 累计已触发概率 |
| :---: | :---: | :---: |
| **T1 ~ T6** | 0.0% | 0.0% |
| **T7** | 0.5% | 0.5% |
| **T8** | 2.0% | 2.5% |
| **T9** | 4.5% | 6.9% |
| **T10** | 8.0% | 14.3% |
| **T11** | 12.5% | 25.0% |
| **T12** | 18.0% | 38.5% |
| **T13** | 24.5% | 53.6% |
| **T14** | 32.0% | 68.4% |
| **T15** | 40.5% | 81.2% |
| **T16** | 50.0% | 90.6% |
| **T17** | 60.5% | 96.3% |
| **T18** | 72.0% | 99.0% |
| **T19 ~ T21** | 84.5% → 100% | 99.8% → 100% |

#### （2）大危险：$0.1\% \times (t - 20)^2$

| 距上次大危险回合 $t$ | 单回合概率 | 累计已触发概率 |
| :---: | :---: | :---: |
| **T1 ~ T20** | 0.0% | 0.0% |
| **T21 ~ T23** | 0.1% → 0.9% | 1.4% |
| **T24 ~ T26** | 1.6% → 3.6% | 8.8% |
| **T28** | 6.4% | 18.8% |
| **T30** | 10.0% | 32.9% |
| **T32** | 14.4% | 49.5% |
| **T33** | 16.9% | 58.0% |
| **T36** | 25.6% | 80.5% |
| **T38** | 32.4% | 90.6% |
| **T40** | 40.0% | 96.4% |
| **T42** | 48.4% | 99.0% |
| **T45 ~ T52** | 62.5% → 100% | 99.9% → 100% |

---

### 3. 蒙特卡洛模拟结果（50,000 局）

| 维度 | 指标 | 实测结果 |
| :--- | :--- | :--- |
| **稳态综合频率** | 相邻两次任意危险平均间隔 | **11.03 回合** |
| **稳态百回合密度** | 每 100 回合总计触发次数 | **8.89 次**（小危险 5.93 次 + 大危险 2.95 次，比例 2.01 : 1） |
| **稳态间隔分位** | 10% / 25% / 中位 / 75% / 90% | **4 / 9 / 12 / 14 / 16 回合** |
| **前 100 回合** | 总次数 / 小危险 / 大危险 | 总计 **8.46 次**（6~12）= 小 **5.82 次**（3~9）+ 大 **2.64 次**（2~4） |
| **单轨特征** | 小危险单独均值 / 众数 / 25%~75% | 均值 **13.23** / 众数 **T13** / **T11 ~ T15** |
| **单轨特征** | 大危险单独均值 / 众数 / 25%~75% | 均值 **32.58**（std 4.40） / 众数 **T33** / **T29 ~ T36** |
| **跨级连击** | 大危险后 5 回合内接小危险 | **0%** |
| **跨级连击** | 100 回合内出现间隔 ≤ 4 回合连击（均为小 → 大） | **62.2%** |

---

## 三、 Eldoria 森林原生危险事件池

独立维护于 `scripts/forest_danger_pool.json`。

### 1. 小危险池（3 大类 × 21 条）

* **外层配额循环（45% 奇幻生态 : 30% 天气 : 25% 地形）**：
  * 每 20 次小危险为一个完整大周期，由 4 个 5 次小轮随机打乱拼接而成：
    * 1 组 `[奇幻×3, 天气×1, 地形×1]`
    * 2 组 `[奇幻×2, 天气×2, 地形×1]`
    * 1 组 `[奇幻×2, 天气×1, 地形×2]`
  * 总计严格 **9 奇幻（45%）+ 6 天气（30%）+ 5 地形（25%）**。
  * 每个小轮及跨轮衔接均约束**任意同大类 0% 相邻**（连续奇幻 = 0%，连续天气 = 0%，连续地形 = 0%）。
* **内层子牌堆（独立无放回轮转）**：
  * 奇幻生态、天气、地形各自维护独立的已抽集合，所有当前章节已解禁的条目必须全部轮过一遍后才会重置重洗，且新轮首抽避开上一轮末尾条目。

#### （1）奇幻生态（`fantasy`，9 条）

| ID | 解禁章 `min_chapter` | 事件名（`title`） |
| :--- | :---: | :--- |
| `min_shadowfang` | 2 | 成群影牙兽 |
| `min_corrupt_mist` | 2 | 腐化紫雾 |
| `min_wild_beast` | 2 | 原生猛兽领地摩擦 |
| `min_magic_turbulence` | 2 | 严重魔力乱流 |
| `min_holy_pollen` | 16 | 圣光花花粉泛滥 |
| `min_corrupt_slime` | 100 | 成群腐化史莱姆 |
| `min_whisperer` | 112 | 低语者围困 |
| `min_corrupt_vine` | 154 | 腐化藤蔓突袭 |
| `min_mirage_ape` | 504 | 幻猿 |

#### （2）天气（`weather`，6 条）

| ID | 解禁章 `min_chapter` | 事件名（`title`） |
| :--- | :---: | :--- |
| `min_heavy_rain` | 2 | 大雨 |
| `min_thunderstorm` | 2 | 雷暴 |
| `min_gale` | 2 | 狂风 |
| `min_unnatural_cold` | 2 | 异寒 |
| `min_dense_fog` | 2 | 浓雾 |
| `min_hail` | 2 | 冰雹 |

#### （3）地形（`terrain`，6 条）

| ID | 解禁章 `min_chapter` | 事件名（`title`） |
| :--- | :---: | :--- |
| `min_landslide` | 2 | 滑坡 |
| `min_cave_in` | 2 | 塌方 |
| `min_rockfall` | 2 | 落石 |
| `min_mire_pit` | 2 | 泥潭陷坑 |
| `min_tree_fall` | 2 | 古木倒塌 |
| `min_stream_swell` | 2 | 溪流涨水 |

---

### 2. 大危险池（5 大类 × 2 轮大周期 × 括号子牌堆）

* **外层大类循环（2 轮共 9 次为一个完整周期）**：
  * `巡逻同伴失联/求援`、`营地结界缺口`、`腐化黑雾封林`、`极北之地入侵`：每轮固定各出 **1 次**（每 2 轮共 2 次，各占 **22.2%**）。
  * `伙伴水源中毒`：每 **2 轮**固定只出 **1 次**（随机落入 2 轮中的某一轮，占 **11.1%**）。
  * 跨轮与跨周期衔接避开上一轮末尾大类，杜绝同一大类连续触发。
* **内层括号子牌堆（独占 ID 无放回轮转）**：
  * 每个括号变体拥有独占 ID，所属大类独立维护已抽集合，所有当前章节已解禁变体全部轮过一遍后才重置重洗，且跨轮首尾不重复。

#### （1）大危险主类型总表（5 组）

| 组 ID | 每 2 轮次数 | 长期占比 | 输出格式（`森林突发事件：{title}`） | 括号内子池机制 |
| :--- | :---: | :---: | :--- | :--- |
| `maj_patrol_mia` | 2 | 22.2% | `巡逻同伴失联/求援（{variant}）` | 营地 14 位主角团成员（不含异族伙伴），按入营章解禁，无放回轮转 |
| `maj_barrier_breach` | 2 | 22.2% | `营地结界缺口（{variant}）` | 森林本土 7 种侵入体，按登场章解禁，一视同仁无放回轮转 |
| `maj_black_miasma` | 2 | 22.2% | `腐化黑雾封林` | 独立事件 |
| `maj_north_invasion` | 2 | 22.2% | `极北之地（{variant}）入侵` | 极北 7 种奇幻生物（均已建档于 `docs/creature/`），无放回轮转 |
| `maj_water_poison` | 1 | 11.1% | `伙伴水源中毒` | 独立事件（每 2 轮出现 1 次） |

#### （2）括号子池细则

* **A. `巡逻同伴失联/求援（人名）` 子池（14 人，不含异族伙伴）**：
  * 第 2 章起：`黎恩`、`菲娜`
  * 第 5 章起：`亚莉莎`、`爱丽榭`
  * 第 6 章起：`劳拉`、`乔治`
  * 第 7 章起：`艾玛`、`菲`
  * 第 36 章起：`玲`
  * 第 42 章起：`亚尔缇娜`
  * 第 46 章起：`奥蕾莉亚`
  * 第 49 章起：`艾德里安`
  * 第 52 章起：`雷恩`
  * 第 53 章起：`凯尔`

* **B. `营地结界缺口（侵入体）` 子池（7 种，均等无放回轮转）**：

| 独占变体 ID | 显示名 | 解禁章 `min_chapter` |
| :--- | :--- | :---: |
| `maj_barrier_breach:shadowfang` | `影牙兽` | 2 |
| `maj_barrier_breach:corrupt_slime` | `腐化史莱姆` | 100 |
| `maj_barrier_breach:whisperer` | `低语者` | 112 |
| `maj_barrier_breach:corrupt_vine` | `腐化藤蔓` | 154 |
| `maj_barrier_breach:corrupt_python` | `腐化巨蟒` | 160 |
| `maj_barrier_breach:shadowfang_alpha` | `影牙兽首领` | 200 |
| `maj_barrier_breach:mirage_ape` | `幻猿` | 504 |

* **C. `极北之地（奇幻生物）入侵` 子池（7 种，已全部建档于 `docs/creature/`）**：

| 独占变体 ID | 显示名 | 生物档案 ID | 解禁章 `min_chapter` |
| :--- | :--- | :---: | :---: |
| `maj_north_invasion:white_walker` | `异鬼` | `CRT25` | 2 |
| `maj_north_invasion:frost_giant` | `霜巨人` | `CRT26` | 2 |
| `maj_north_invasion:cryo_golem` | `冰晶魔像` | `CRT27` | 2 |
| `maj_north_invasion:frost_siren` | `霜妖` | `CRT28` | 2 |
| `maj_north_invasion:frost_wyvern` | `冰霜亚龙` | `CRT29` | 2 |
| `maj_north_invasion:frost_scarab` | `噬寒虫群` | `CRT30` | 2 |
| `maj_north_invasion:ice_wolf` | `白鳞冰狼` | `CRT22` | 2 |

---

## 四、 触发边界与极简 Prompt 注入

### 1. 触发与计数边界

* **计数规则**：每次 AI 正式推进 1 轮有效回复，静默计时器各 `+1`（主线与自由探索均计入）。
* **两道保护闸**：
  1. **序章豁免（`chapter <= 1`）**：第 1 章不计数也不触发，第 2 章起自动静默激活。
  2. **章末余韵冻结（`in_afterglow === true`）**：章末最后一条情境收束期间暂停递增且不引爆，切入下一章自动恢复。

### 2. Prompt 注入格式

复用 `docs/chapter/_章节引信与状态锚点.TXT`（深度 0、始终触发），在 `{{getvar::nsfw_play_hint}}` 下方追加一行：

```text
<chapter_anchor>
当前主线章节：第{{getvar::chapter}}章
当前大纲情境步进阶段：第{{getvar::step}}条 / 共{{getvar::max_step}}条
当前自由探索模式状态：{{getvar::free_explore_status}}
当前菲娜独处：{{getvar::fina_alone_status}}
当前固有沙盒章节（is_sandbox_chapter）：{{getvar::is_sandbox_chapter}}
下一章：{{getvar::next_chapter_anchor}}
{{getvar::intimacy_ledger}}
{{getvar::nsfw_play_hint}}
{{getvar::forest_danger_hint}}
</chapter_anchor>
```

* **未触发回合**：`""`（空字符串，0 Token）
* **触发回合**：`森林突发事件：{title}`
  * 小危险示例：`森林突发事件：腐化紫雾`
  * 大危险示例：`森林突发事件：营地结界缺口（腐化史莱姆）` / `森林突发事件：巡逻同伴失联/求援（劳拉）` / `森林突发事件：极北之地（异鬼）入侵`

---

## 五、 工程实现与全生命周期回退规范

### 1. 隐藏持久化

内部计数与两层牌堆状态静默挂载在 `context.chatMetadata._eldoria_danger_snapshots` 中，按 AI 楼层下标 `msgIdx` 存储每楼结算后的完整快照（自动裁剪保留最近 60 楼）：

```js
// context.chatMetadata._eldoria_danger_snapshots[msgIdx]
{
  minor_turns: 8,
  major_turns: 24,
  minor_cat_queue: ['weather', 'fantasy', 'terrain', '...'],
  last_minor_category: 'fantasy',
  minor_used_by_group: { fantasy: ['min_corrupt_mist'], weather: ['min_gale'], terrain: [] },
  minor_last_id_by_group: { fantasy: 'min_corrupt_mist', weather: 'min_gale', terrain: '' },
  major_group_queue: ['maj_patrol_mia', 'maj_black_miasma', '...'],
  last_major_group: 'maj_barrier_breach',
  major_used_by_group: { maj_barrier_breach: ['maj_barrier_breach:corrupt_slime'] },
  major_last_id_by_group: { maj_barrier_breach: 'maj_barrier_breach:corrupt_slime' },
  triggered: null,          // null | 'minor' | 'major'
  triggered_id: null,       // 命中的事件 ID
  forest_danger_hint: ''    // 本楼结算后产出、供下一楼生成的提示文本
}
```

### 2. 各生命周期钩子行为

| 酒馆生命周期事件 | 危险状态机执行动作 |
| :--- | :--- |
| **正常生成新回复** (`onEldoriaMessageRendered`) | 在幂等指纹锁后，读取 `< msgIdx` 最近快照；若 `chapter >= 2 && !in_afterglow`，各自 `+1` 并按双二次方公式骰点；写入 `snapshots[msgIdx]` 并同步 `forest_danger_hint` |
| **重生成 / 划卡生成** (`GENERATION_STARTED`) | 读取 `<= rollbackUpTo` 最近快照并原样恢复 `forest_danger_hint`（不重新骰点，保持本回合结果稳定） |
| **翻看旧卡** (`MESSAGE_SWIPED`) | 读取 `<= lastIdx` 最近快照并同步 `forest_danger_hint` |
| **删楼回退** (`MESSAGE_DELETED`) | 清理 `> lastIdx` 的孤儿快照，读取 `<= lastIdx` 最近快照并恢复 `forest_danger_hint` |
| **切聊天 / 重载 / 老存档冷启** (`CHAT_CHANGED / CHAT_LOADED`) | 读取最新楼层快照；老存档无记录时静默初始化空快照与 `forest_danger_hint: ''` |
| **偶发漏写 `json:mvu` 的 AI 楼层** | 主状态不变，危险状态机复用上楼 `chapter / in_afterglow` 完成一次幂等推进，防止上一轮提示卡死不清空 |
