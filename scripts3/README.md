# scripts3/ — 第三部（晨光大陆篇）专属构建、校验与双轨状态机工具区

> **物理隔离原则**：完全独立于第一部（`scripts/`）与第二部（`scripts2/`），仅读写 `docs3/`、`方案/第三部/` 与 `output/Luminas_*`。

---

## 核心脚本清单

| 脚本文件 | 核心职责 |
| :--- | :--- |
| `luminas_config.py` | 第三部路径配置与八幕五十四章圣光历（`12×30`）双轨时间表权威源，导出 `docs3/story/_chapter_timeline.json` |
| `luminas_state_machine.js` | 第三部双轨切章前端状态机引擎（`chapter_done` 提前达成轨道 + `deadline_time` 超时兜底两步安全门锁 + 三态自由探索阀门 + 新老角色插入时间枚举锁 + 全历史动态调权随机玩法池 + 划卡/删楼精准回退） |
| `pack_luminas_state_machine.py` | 将 54 章时间表与 NSFW 玩法池嵌入 `luminas_state_machine.js` 并打包为酒馆助手 JSON `output/酒馆助手脚本-Luminas_StateMachine_v1.0.0.json` |
| `build_luminas.py` | 将 `docs3/` 全部独立卡片与 `docs3/story/` 单章构建为标准 13 字段 SillyTavern 世界书 `output/Luminas_V1.0.0.json` |
| `check_luminas_consistency.py` | 全库 99 份卡片唯一性与第四面墙泄漏检查、54 章舞台地点卡 100% 触发命中率校验、Node.js 状态机实机单元测试 |

---

## 标准构建与验证流水线

```powershell
# 1. 导出时间表并打包酒馆助手双轨状态机
python scripts3/pack_luminas_state_machine.py

# 2. 构建第三部独立世界书 JSON
python scripts3/build_luminas.py

# 3. 运行全库一致性、触发覆盖率与 Node.js 状态机实机单元测试
python scripts3/check_luminas_consistency.py
```
