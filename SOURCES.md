# 题库来源声明（SOURCES）

本工具题库由**公开渠道整理**与**自编题**两部分组成。所有题目仅用于个人学习与备考练习，版权归各原作者所有。

## 一、题库来源清单

| 科目 | 来源 | 说明 |
|------|------|------|
| HCIA-Datacom (H12-811 V2.0) | GitHub `nanayadove/HCIA-Datacom-Practice` | 198 题，含单选/多选/判断/填空/拖拽/匹配，附解析；`data-src/raw/questions_part1.js`、`questions_part2.js`、`questions_official_mock.js` |
| HCIA-Security (H12-711 V4.0) | GitHub `stilla1ex/hcia-security` + 自编中文题 | 英文模拟题去重后 214 题（单选/多选，带解析），自编中文题 21 题，共 235 题；`data-src/raw/hcia-security-mock-questions.json` |
| HCIA-Cloud Computing (H13-511 V4.0) | GitHub `p1ggy929/HCIA-CloudComputingAssistant` + 自编题 | 原 CSV 560 题（无解析），按知识域分类并自动生成“基础解答”，另补自编题 21 题，共 581 题；`data-src/raw/hcia-cloud-questions.csv` |
| HCIP-Datacom (H12-821) | 原 NetLearner 项目 `hcip-pool` | 521 题，原项目内置的 HCIP 数通题库（概念+变体结构） |
| HCIP-Security (H12-725 V4.0) | 自编题 | 31 题，覆盖防火墙高可靠、虚拟系统、智能选路、IPsec/SSL VPN、内容安全、准入等域 |
| HCIE-Security (H12-731 V2.0) | 自编题 | 27 题，覆盖安全组网规划、攻击防御、安全管理、安全运维、云安全等域 |
| HCIE-Datacom (H12-891) | 自编题 | 30 题，覆盖广域网络、园区网络、路由与组播、网络安全与可靠性、网络自动化等域 |
| HCIP-Cloud Computing (H13-527 V4.0) | 自编题 | 28 题，覆盖 FusionCompute 计算/存储/网络/特性、FusionAccess 架构/桌面策略/排障 |
| HCIE-Cloud Computing (H13-531 V2.0) | 自编题 | 22 题，覆盖云计算运营、灾备、迁移、规划、运维、故障处理 |

原始数据副本保存在 `data-src/` 目录，构建脚本 `tools/build_huawei.py` 负责统一字段、去重、分域与生成基础解答。

## 二、整理规则

1. **统一字段**：题干 `text`、选项 `options`（`"A. ..."` 格式）、答案 `answer`、解析 `explanation`、知识域 `domain`、题型 `type`、来源 `source`、标签 `tags`。
2. **去重**：HCIA-Security 英文题按题干 + 选项去重（360 → 214）。
3. **基础解答**：无解析的题目（HCIA-Cloud CSV）由脚本根据题型、正确答案与知识域自动生成“正确答案 + 简要说明”的基础解答；有原解析的题目保留原解析并清理 Markdown 标记。
4. **考纲权重**：`questions/index.json` 中各 target 的 `weightings` 为官方考试知识域占比，缺失知识域时在构建阶段归并，权重和归一化为 1.0。
5. **自编题**：均标注 `"source": "self"` / `"self-cloud"` 等，可在题目对象的 `source` 字段区分。

## 三、官方学习资源来源

“学习资源”页（`assets/js/resources.js`）中的外部链接全部来自华为官方站点，2026-12-14 逐条核对可访问：

- **华为人才在线**：`https://e.huawei.com/cn/talent`
- **华为职业认证全景**：`https://e.huawei.com/cn/talent/cert/#/careerCert`
- **在线学习（课程搜索）**：`https://e.huawei.com/cn/talent/#/search?navType=learningNavKey`
- **华为 ICT 学院**：`https://e.huawei.com/cn/talent/ict-academy/#/home`
- **华为 ICT 系列书籍官方书单**：`https://e.huawei.com/cn/talent/news/#/details?consultationId=2571`（各单书详情页为 `consultationId` 不同的同域名页面）
- **官方认证详情页**：HCIA-Datacom V2.0（`certifiedProductId=1307`）、HCIA-Security V4.0（`certifiedProductId=603`）
- **华为人才在线公开课**：`https://appwoyaa7bo9825.h5.xiaoeknow.com/`（官方小鹅通店铺，含 Datacom 系列公开课、HCIA-Security、HCIA-Cloud Computing 在线课程）

书籍的书名、出版社、ISBN 与出版时间摘自官方书单页及各书官网详情页；官方课程可能对应旧版本（如 HCIA-Security V3.0、HCIA-Cloud Computing V4.0），仅作辅助学习，请以官网最新考纲为准。

## 四、免责声明

- 本工具为非商业性的个人学习辅助工具，与华为技术有限公司无任何关联，华为、HCIA、HCIP、HCIE 等名称与商标归华为技术有限公司所有。
- 第三方题库来自公开 GitHub 仓库，其版权归各仓库作者所有；本工具仅做格式转换与整理，未用于任何商业用途。
- 题库内容可能存在错漏或考纲过期，**请以华为官方最新考试大纲与教材为准**。发现错误欢迎自行修改 `data-src/` 并重新构建。
- 如原作者认为本工具中的整理内容侵犯其权益，请联系删除相关内容。

## 四、参考链接

- NetLearner 原项目：https://github.com/StevenJoe619/NetLearner
- HCIA-Datacom 题库：https://github.com/nanayadove/HCIA-Datacom-Practice
- HCIA-Security 题库：https://github.com/stilla1ex/hcia-security
- HCIA-CloudComputingAssistant：https://github.com/p1ggy929/HCIA-CloudComputingAssistant
- 华为认证官网：https://e.huawei.com/cn/talent/certificates
