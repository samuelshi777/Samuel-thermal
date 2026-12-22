---
title: 案例05-电动压缩机失效触发 HVAC 失效保护导致除霜失效（丰田 bZ4X/雷克萨斯 RZ/斯巴鲁 Solterra）
category: 失效案例
tags: [丰田, 电动压缩机, 除霜, failsafe, 软件, 召回]
source_type: 召回公告
reliability: A
updated: 2026-12-22
contributor: WorkBuddy
status: 定稿
---

## 摘要

2023–2025 年款的丰田 bZ4X、雷克萨斯 RZ、斯巴鲁 Solterra（同平台三车）因空调电驱动压缩机进入特定失效模式时，空调控制软件进入失效保护（failsafe）暂停加热器运行，导致除霜/除雾失效。NHTSA 25V-577 召回约 94,320 辆，修复方式为空调 ECU 软件更新 + 检查并按需免费更换电动压缩机。

## 事实（可公开验证）

- **NHTSA 25V-577（2025）**：涉及 2023-2025 Toyota bZ4X（41,499 辆）、Lexus RZ、Subaru Solterra，合计约 94,320 辆。生产区间（据 Consumer Reports）：Solterra 2022-03-29~2025-06-03；Lexus RZ 2023-01-23~2025-06-12；bZ4X 2022-03-30~2025-06-12。
- **失效条件**：空调电驱动压缩机进入某一特定失效模式时，空调控制软件进入 failsafe 状态 → 暂停加热器运行 → 除霜/除雾能力受影响；低温下挡风玻璃可能无法有效除霜/除冰。
- **修复**：经销商免费更新空调 ECU 软件 + 检查并在必要时免费更换电动压缩机。
- 厂商编号：Toyota 25TB07 / 25TA07；Lexus 25LB04 / 25LA04；Subaru WRD-25。
- 发现路径：丰田从低温条件测试开始调查 → 进一步调查发现压缩机失效可导致系统进入安全模式。

## 失效链条（推断）

```
事实：电动压缩机进入特定失效模式 → 软件进入 failsafe 暂停加热器
推断：压缩机故障（机械/电气/驱动）→ 系统为保护自身切断加热
      → 本应作为安全功能的除霜被一并"保护"掉
      → 低温结霜/起雾 → 视野受限
```

## 根本原因分类

- [x] 硬件（电驱动压缩机特定失效模式）
- [x] 软件 / 控制策略（failsafe 策略直接暂停加热而非降级保除霜）
- [ ] 设计 / 工艺（待厂家公布细节）

## 复现与验证

- 低温条件下触发压缩机失效模式，观察 HVAC 是否进入 failsafe、除霜是否停止。
- 检查空调 ECU 软件版本与压缩机故障码。

## 纠正措施（CAPA）

- 软件：更新空调 ECU 软件（除霜优先/降级策略），并增加失效检测。
- 硬件：检查并免费更换电动压缩机。
- 这是「软硬件同查」的召回：说明仅改软件仍可能不够（压缩机仍被更换）。

## 经验教训（可迁移）

1. **failsafe 的优先级排序**：当压缩机故障时，除霜是法规安全项（FMVSS 103），保护策略必须保证「除霜不可停」——例如切 PTC/加热器全开、限制功率而非停机。
2. **单一热源依赖风险**：热泵为唯一热源的车，压缩机故障 = 制热为零；设计需保留电加热兜底并能在故障时自动接管。
3. **故障诊断要能预警**：压缩机失效模式应可被识别并提前降级，而不是直接进 failsafe。
4. **平台共用风险的扩散**：三品牌同平台，一次失效波及 9.4 万辆——共用件 FMEA 必须做平台级评估。
5. **测试要从「低温条件」开始**：发现路径与案例01（-10℃ 显性化）类似，低温是除霜类问题的关键暴露窗口。

## 来源

- Consumer Reports（召回详情、NHTSA 编号、生产区间）：https://www.consumerreports.org/cars/car-recalls-defects/lexus-subaru-toyota-evs-recalled-for-foggy-windows-a1049163657
- KBB 报道（94,320 辆、涉事车型）：https://www.kbb.com/car-news/toyota-subaru-recall-evs-over-defrosters
- Autoblog 报道（failsafe 描述）：https://www.autoblog.com/news/stop-sale-issued-as-100k-toyota-subaru-lexus-evs-recalled-over-defroster-glitch

## 待验证问题

- [ ] NHTSA 25V-577 Part 573 报告原文（压缩机具体失效模式）
- [ ] 国内对应车型（bZ4X/RZ）是否有同样召回
- [ ] 软件修复后的实际降级策略（是否切 PTC）

## 变更记录

| 日期 | 贡献者 | 改动 |
|---|---|---|
| 2026-12-22 | WorkBuddy | 新建，依据 NHTSA 25V-577 媒体报道 |
