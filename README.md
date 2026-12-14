# NetLearner · 华为认证题库版

> **数通 Datacom / 安全 Security / 云计算 Cloud Computing · HCIA / HCIP / HCIE**
> 基于开源项目 [StevenJoe619/NetLearner](https://github.com/StevenJoe619/NetLearner) 改造 · 纯前端 · 数据本地私有

---

## 一、项目简介

本工具在原 NetLearner 的题库引擎基础上，扩展为**华为认证三方向三级别**刷题平台：

| 方向 | HCIA | HCIP | HCIE |
|------|------|------|------|
| 数通 Datacom | H12-811 V2.0（198 题） | H12-821（521 题） | H12-891（30 题） |
| 安全 Security | H12-711 V4.0（235 题） | H12-725 V4.0（31 题） | H12-731 V2.0（27 题） |
| 云计算 Cloud Computing | H13-511 V4.0（581 题） | H13-527 V4.0（28 题） | H13-531 V2.0（22 题） |

合计 **9 个科目、1673 道题**，每题均附**基础解答**。

### 核心功能

1. **题库练习**（新增）
   按 方向 → 级别 → 章节/知识域 → 题型 筛选，支持顺序/随机、20/50/100/全部题量、背题模式（直接显示答案与解析）。逐题作答即时判分，错题自动收入错题本。
2. **水平测试**
   每个科目 20 题，按官方考纲知识域加权抽题（单选 + 多选），提交后生成等级评定、域得分与学习计划。
3. **模拟考试**
   按真实考试题量与 90/60 分钟限时组卷，覆盖单选、多选、判断、填空、拖拽排序、拖拽匹配全部题型。
4. **逐题解析**
   成绩页提供逐题回顾：你的答案 / 正确答案 / 基础解答，可切换“全部 / 只看错题”。
5. **错题本 / 学习计划**
   错题按需复习、基本掌握、已掌握三档管理；学习计划依据水平测试薄弱域生成。
6. **数据本地私有**
   全部学习记录保存在浏览器 localStorage，支持导出/导入 JSON。

### 题型支持

- 单选题、多选题、判断题、填空题（支持多个可接受答案）
- 拖拽排序题（点击选中 + 上移/下移 + 浏览器拖拽）
- 拖拽匹配题（下拉选择配对）

---

## 二、快速开始

### 前置条件

- 已安装 [Node.js](https://nodejs.org/)（验证：`node --version`）

### 启动

```bash
cd NetLearner
node server.js
# 浏览器打开 http://localhost:8080
```

> 必须通过 `node server.js` 启动（页面需要 fetch 本地 JSON 题库），不能直接双击 `index.html`。

### 目录结构

```
NetLearner/
├── index.html                 页面骨架（导航 / 首页 / 题库练习 / 水平测试 / 模考 / 结果 / 错题本 / 计划 / 设置）
├── server.js                  零依赖静态服务器（端口 8080，禁用缓存）
├── assets/
│   ├── css/main.css           样式（深/浅主题）
│   └── js/
│       ├── exam-engine.js     判分引擎（多题型）+ 按考纲权重抽题
│       ├── app.js             页面逻辑（练习 / 测试 / 模考 / 解析 / 错题本）
│       ├── router.js          哈希路由
│       ├── storage.js         localStorage 封装
│       ├── wrong-answer-service.js  错题本服务
│       └── planner-generator.js     学习计划生成
├── questions/
│   ├── index.json             考试清单、知识域权重、题库池映射
│   └── generated/             题库池与试卷 JSON
├── tools/build_huawei.py      题库构建脚本（合并来源、分域、生成 index）
├── data-src/                  原始题库数据（自编题 + 第三方副本）
├── SOURCES.md                 题库来源与免责声明
└── 使用教程.md                 图文步骤教程
```

---

## 三、题库构建

修改 `data-src/` 下的原始题目后，重新生成题库：

```bash
python3 tools/build_huawei.py
```

脚本会输出各题库池统计、检查域权重归一化并重写 `questions/index.json`。

---

## 四、技术栈

- 纯前端：HTML5 + CSS3 + JavaScript (ES6)，无第三方依赖
- 存储：localStorage
- 题库：JSON（知识域 / 题型 / 来源标记）
- 服务器：Node.js 内置 `http` 模块

---

## 五、来源与声明

题目来源清单、整理方式与免责声明见 [SOURCES.md](SOURCES.md)。

原项目 NetLearner 采用 MIT License，版权归 StevenJoe619 所有。

---

## 六、版本

- `v5.0-huawei`：扩展为华为数通/安全/云计算三方向 HCIA/HCIP/HCIE 题库；新增题库练习、逐题解析、判断题与多答案填空支持；接入多来源公开题库并自动生成基础解答。
