#!/usr/bin/env python3
"""构建华为认证（数通/安全/云计算 × HCIA/HCIP/HCIE）题库池与考试索引。

数据来源见 SOURCES.md。运行：python3 tools/build_huawei.py
"""
import csv
import hashlib
import json
import os
import random
import re
import subprocess
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "data-src")
RAW = os.path.join(SRC, "raw")
OUT = os.path.join(ROOT, "questions", "generated")
LETTERS = "ABCDEFGH"

DIFF_MAP = {"基础": "easy", "高频易错": "medium", "困难": "hard",
            "easy": "easy", "medium": "medium", "hard": "hard"}


def letter(i):
    return LETTERS[i]


def opt_texts(options):
    """['xxx'] -> ['A. xxx', ...]"""
    return [f"{letter(i)}. {o}" for i, o in enumerate(options)]


def clean_explain(explain):
    if not explain:
        return ""
    return str(explain).replace("**", "").replace("__", "").strip()


def qobj(qid, concept, domain, qtype, text, options, answer, explain, source, tags, difficulty="medium", syllabus=""):
    explain = clean_explain(explain)
    text = clean_explain(text)
    options = [clean_explain(o) for o in (options or [])]
    return {
        "id": qid,
        "conceptId": "c-" + qid,
        "concept": concept,
        "domain": domain,
        "difficulty": difficulty,
        "source": source,
        "tags": tags,
        "type": qtype,
        "text": text,
        "options": options,
        "answer": answer,
        "explanation": explain,
        "syllabusRef": syllabus,
    }


def write_pool(fname, meta, questions):
    data = {"_meta": meta, "questions": questions}
    path = os.path.join(OUT, fname)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    return path


def load_json(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


# ---------------------------------------------------------------------------
# 1. HCIA-Datacom V2.0 (GitHub: nanayadove/HCIA-Datacom-Practice)
# ---------------------------------------------------------------------------
DOMAIN_M1 = {
    "M1": "数据通信网络基础", "M2": "以太网技术基础", "M3": "IP技术基础",
    "M4": "网络安全与服务", "M5": "数据中心网络基础", "M6": "WLAN技术基础",
    "M7": "网络运维与排障", "M8": "园区网络典型组网方案",
}


def build_hcia_datacom():
    code = (
        "global.window={};"
        "require('%s/questions_part1.js');require('%s/questions_part2.js');"
        "require('%s/questions_official_mock.js');"
        "console.log(JSON.stringify([...window.HCIA_QUESTIONS_PART1,"
        "...window.HCIA_QUESTIONS_PART2,...window.HCIA_QUESTIONS_OFFICIAL_MOCK]));"
    ) % (RAW, RAW, RAW)
    raw = json.loads(subprocess.check_output(["node", "-e", code], text=True))
    qs, skipped = [], []
    for q in raw:
        qid = "dcv2-" + q["id"]
        domain = DOMAIN_M1[q["module"]]
        t = q["type"]
        src = "GitHub: nanayadove/HCIA-Datacom-Practice (H12-811 V2.0)"
        tags = [q["module"], q.get("v2Tag", ""), t]
        if t in ("single", "multiple"):
            ans = q["answer"]
            if isinstance(ans, list):
                ans = ",".join(sorted(ans))
            qs.append(qobj(qid, q.get("v2Tag") or q["stem"][:18], domain, t, q["stem"],
                           opt_texts([o["text"] for o in q["options"]]), str(ans).replace(",", ","),
                           q["explanation"], src, tags,
                           DIFF_MAP.get(q.get("difficulty"), "medium"), q["module"]))
        elif t == "boolean":
            ans = "对" if q["answer"] is True else "错"
            qs.append(qobj(qid, q.get("v2Tag") or "判断题", domain, "boolean", q["stem"],
                           ["对", "错"], ans, q["explanation"], src, tags,
                           DIFF_MAP.get(q.get("difficulty"), "easy"), q["module"]))
        elif t == "fill":
            accepted = q.get("acceptedAnswers") or [q.get("displayAnswer", "")]
            item = qobj(qid, q.get("v2Tag") or "填空题", domain, "fill", q["stem"],
                        [], accepted[0], q["explanation"], src, tags,
                        DIFF_MAP.get(q.get("difficulty"), "medium"), q["module"])
            item["accepted"] = accepted
            item["placeholder"] = q.get("placeholder", "")
            qs.append(item)
        elif t == "drag" and q.get("dragMode") == "order":
            items = q["items"]
            rng = random.Random(int(hashlib.md5(qid.encode()).hexdigest()[:8], 16))
            shuffled = [{"label": it["label"], "orig": it["id"]} for it in items]
            rng.shuffle(shuffled)
            index_by_orig = {it["orig"]: i for i, it in enumerate(shuffled)}
            answer = ",".join(str(index_by_orig[oid]) for oid in q["correctOrder"])
            qs.append(qobj(qid, q.get("v2Tag") or "排序拖拽", domain, "drag", q["stem"],
                           [it["label"] for it in shuffled], answer, q["explanation"], src,
                           tags + ["dragOrder"], DIFF_MAP.get(q.get("difficulty"), "medium"),
                           q["module"]))
        elif t == "drag" and q.get("dragMode") == "match":
            left = [c["label"] for c in q["cards"]]
            right = [s["prompt"] for s in q["slots"]]
            card_idx = {c["id"]: i for i, c in enumerate(q["cards"])}
            answer = ",".join(str(card_idx[q["correctMap"][s["id"]]]) for s in q["slots"])
            qs.append(qobj(qid, q.get("v2Tag") or "匹配拖拽", domain, "match", q["stem"],
                           [], answer, q["explanation"], src, tags + ["dragMatch"],
                           DIFF_MAP.get(q.get("difficulty"), "medium"), q["module"]))
            qs[-1]["leftItems"] = left
            qs[-1]["rightItems"] = right
        else:
            skipped.append(q["id"])
    meta = {"target": "HCIA-Datacom", "vendor": "huawei", "track": "datacom", "level": "HCIA",
            "type": "pool", "syllabusVersion": "H12-811 V2.0", "totalQuestions": len(qs),
            "lastUpdated": "2026-12-14", "source": "GitHub: nanayadove/HCIA-Datacom-Practice"}
    return write_pool("hcia-datacom-pool.json", meta, qs), qs, skipped


# ---------------------------------------------------------------------------
# 2. HCIA-Security (GitHub: stilla1ex/hcia-security, English) + 自编中文
# ---------------------------------------------------------------------------
SEC_IA_MAP = {
    "信息安全与安全概述": "Cybersecurity & Threat Management",
    "常见网络安全威胁": "Cybersecurity & Threat Management",
    "常见网络安全威胁及防范": "Cybersecurity & Threat Management",
    "安全运营与分析": "Cybersecurity & Threat Management",
    "防火墙安全策略": "Enterprise Security Solutions",
    "防火墙 NAT": "Enterprise Security Solutions",
    "防火墙双机热备": "Enterprise Security Solutions",
    "防火墙用户管理": "Enterprise Security Solutions",
    "防火墙入侵防御": "Advanced Security Technologies",
    "加解密技术原理": "Network Security & Protocols",
    "加密技术应用": "Network Security & Protocols",
    "PKI 证书体系": "Network Security & Protocols",
}


def build_hcia_security():
    raw = load_json(os.path.join(RAW, "hcia-security-mock-questions.json"))
    qs, seen = [], set()
    for k, exam in raw["mockExams"].items():
        title = exam["title"]
        for i, q in enumerate(exam["questions"], 1):
            opts = list(q["options"])
            key = re.sub(r"\s+", " ", (q["question"] + "|" + "|".join(opts)).lower()).strip()
            if key in seen:
                continue
            seen.add(key)
            ca = q["correctAnswer"]
            if isinstance(ca, list):
                ans = ",".join(letter(int(x)) for x in sorted(ca))
                typ = "multiple"
            else:
                ans = letter(int(ca))
                typ = "single"
            qid = f"sec-en-{k}-{i:03d}"
            qs.append(qobj(qid, title, title, typ, q["question"], opt_texts(opts), ans,
                           q.get("explanation") or "正确答案：" + ans + "。",
                           "GitHub: stilla1ex/hcia-security", ["security", "en"], "medium"))
    # 自编中文
    drafts = load_json(os.path.join(RAW, "self_draft_security.json"))["questions"]
    for q in drafts:
        if q["level"] != "HCIA":
            continue
        ans = ",".join(letter(i) for i in sorted(q["answer"]))
        qs.append(qobj("sec-cn-" + q["id"], q["chapter"], SEC_IA_MAP.get(q["chapter"], "Enterprise Security Solutions"),
                       q["type"], q["stem"], opt_texts(q["options"]), ans, q["explain"],
                       "自编·基于华为 HCIA-Security V4.0 官方大纲", ["security", "zh"], "medium"))
    meta = {"target": "HCIA-Security", "vendor": "huawei", "track": "security", "level": "HCIA",
            "type": "pool", "syllabusVersion": "H12-711 V4.0", "totalQuestions": len(qs),
            "lastUpdated": "2026-12-14",
            "source": "GitHub: stilla1ex/hcia-security (360 English) + 自编中文"}
    return write_pool("hcia-security-pool.json", meta, qs), qs


# ---------------------------------------------------------------------------
# 3. HCIA-Cloud Computing (GitHub: p1ggy929/HCIA-CloudComputingAssistant, CSV)
# ---------------------------------------------------------------------------
CLOUD_DOMAINS = ["云计算简介", "计算虚拟化", "云计算网络基础", "存储虚拟化基础", "虚拟化特性", "云计算趋势"]
CLOUD_RULES = [
    ("云计算趋势", ["容器", "Docker", "Kubernetes", "微服务", "Serverless", "边缘计算", "大数据", "人工智能", "物联网", "区块链", "云原生", "5G"]),
    ("虚拟化特性", ["HA", "热迁移", "迁移", "DRS", "集群", "快照", "模板", "克隆", "容错", "备份", "资源调度", "电源管理", "亲和", "负载均衡"]),
    ("存储虚拟化基础", ["存储", "磁盘", "RAID", "LUN", "SAN", "NAS", "精简", "厚置备", "卷", "IOPS", "SCSI", "iSCSI", "FC", "数据存储", "硬盘"]),
    ("云计算网络基础", ["网络", "交换机", "OVS", "Open vSwitch", "VLAN", "路由", "网卡", "vNIC", "tun", "tap", "Bridge", "DHCP", "防火墙", "安全组", "端口", "隧道", "Linux bridge"]),
    ("计算虚拟化", ["虚拟化", "KVM", "QEMU", "Libvirt", "CPU", "内存", "vCPU", "虚拟机", "FusionCompute", "CNA", "VRM", "Hypervisor", "Guest", "Host", "NUMA", "指令", "内核", "操作系统", "裸金属"]),
    ("云计算简介", ["云计算", "云服务", "公有云", "私有云", "混合云", "社区云", "IaaS", "PaaS", "SaaS", "部署模式", "特征", "优势", "定义"]),
]


def classify_cloud(stem, options):
    text = stem + " " + " ".join(options)
    best, best_score = "计算虚拟化", 0
    for dom, kws in CLOUD_RULES:
        score = sum(text.count(kw) for kw in kws)
        if score > best_score:
            best, best_score = dom, score
    return best


def cloud_explain(stem, opts_map, ans, domain, qtype):
    correct = [opts_map[x] for x in ans if x in opts_map]
    if qtype == "multiple":
        joined = "；".join(correct)
        if any(k in stem for k in ("错误", "不属于", "不包括", "不正确", "不是")):
            return f"正确答案：{ans}。符合题意的选项为：{joined}（这些说法不正确或不符合题意）；其余选项表述正确。"
        return f"正确答案：{ans}。符合题意的选项为：{joined}。多选题需全部选对，漏选、错选均不得分。"
    c = correct[0] if correct else ""
    if c.strip().upper() in ("TRUE", "正确", "对", "T"):
        return f"正确答案：{ans}。该说法正确，符合「{domain}」中的相关概念。"
    if c.strip().upper() in ("FALSE", "错误", "错", "F"):
        return f"正确答案：{ans}。该说法错误，不符合「{domain}」中的相关定义或机制。"
    if any(k in stem for k in ("错误", "不属于", "不包括", "不正确", "不是")):
        return f"正确答案：{ans}。「{c}」即题干要求选出的错误或不符合项；其余选项的表述正确。"
    return f"正确答案：{ans}。「{c}」符合「{domain}」中的相关概念；其余选项与题意不符。"


def build_hcia_cloud():
    rows = list(csv.DictReader(open(os.path.join(RAW, "hcia-cloud-questions.csv"), encoding="utf-8-sig")))
    qs = []
    for r in rows:
        no = int(r["题号"])
        typ = "multiple" if "多选" in r["题型"] else "single"
        opts = [r.get("选项A", ""), r.get("选项B", ""), r.get("选项C", ""), r.get("选项D", "")]
        opts = [o for o in opts if o != ""]
        ans_raw = re.sub(r"[^A-D]", "", (r.get("正确答案") or "").upper())
        ans = ",".join(sorted(ans_raw))
        opts_map = {letter(i): o for i, o in enumerate(opts)}
        domain = classify_cloud(r["题干"], opts)
        qid = f"ccl-{no:03d}"
        expl = (r.get("解析") or "").strip() or cloud_explain(r["题干"], opts_map, ans, domain, typ)
        qs.append(qobj(qid, domain, domain, typ, r["题干"], opt_texts(opts), ans, expl,
                       "GitHub: p1ggy929/HCIA-CloudComputingAssistant", ["cloud"], "medium", domain))
    # 自编 HCIA 云（真解析）
    extras = load_json(os.path.join(SRC, "extra.json"))
    for i, q in enumerate([x for x in extras if x["track"] == "cloud" and x["level"] == "HCIA"], 1):
        qs.append(qobj(f"ccl-cn-{i:02d}", q["domain"], q["domain"], q["type"], q["stem"],
                       opt_texts(q["options"]), q["answer"], q["explain"],
                       "自编·基于华为 HCIA-Cloud Computing V4.0 官方大纲", ["cloud", "zh"], "medium"))
    meta = {"target": "HCIA-Cloud Computing", "vendor": "huawei", "track": "cloud", "level": "HCIA",
            "type": "pool", "syllabusVersion": "H13-511 V4.0", "totalQuestions": len(qs),
            "lastUpdated": "2026-12-14",
            "source": "GitHub: p1ggy929/HCIA-CloudComputingAssistant (560 题) + 自编中文"}
    return write_pool("hcia-cloud-pool.json", meta, qs), qs


# ---------------------------------------------------------------------------
# 4. 自编题（HCIE-Datacom / HCIP-Security / HCIE-Security / HCIP-Cloud / HCIE-Cloud）
# ---------------------------------------------------------------------------
def build_self_pools():
    extras = load_json(os.path.join(SRC, "extra.json"))
    dc_draft = load_json(os.path.join(RAW, "self_draft_datacom.json"))["questions"]
    sec_draft = load_json(os.path.join(RAW, "self_draft_security.json"))["questions"]
    cloud_hcip = load_json(os.path.join(SRC, "self_cloud_hcip.json"))

    def add(qs, qid, domain, q, source):
        ans = q["answer"]
        if isinstance(ans, list):
            ans = ",".join(letter(i) for i in sorted(ans))
        item = qobj(qid, domain, domain, q["type"], q["stem"], opt_texts(q["options"]), ans,
                    q["explain"], source, ["self"], "medium")
        qs.append(item)

    # HCIE-Datacom
    dom_map = {
        "VXLAN 园区网": "园区网络", "园区网络": "园区网络", "VXLAN 排障": "园区网络",
        "SRv6": "广域网络", "MPLS VPN 跨域": "广域网络", "SD-WAN": "广域网络", "IPv6 过渡": "广域网络",
        "BGP": "路由与组播", "组播": "路由与组播", "QoS": "路由与组播",
        "网络自动化": "网络自动化与智能运维", "智能运维": "网络自动化与智能运维",
        "IPsec VPN": "网络安全与可靠性", "网络高可用": "网络安全与可靠性",
    }
    qs = []
    for q in dc_draft:
        if q["level"] != "HCIE":
            continue
        add(qs, "self-" + q["id"], dom_map.get(q["chapter"], "广域网络"), q,
            "自编·基于华为 HCIE-Datacom V2.0 官方大纲")
    for i, q in enumerate([x for x in extras if x["track"] == "datacom" and x["level"] == "HCIE"], 1):
        add(qs, f"self-dcie-x{i:02d}", q["domain"], q, "自编·基于华为 HCIE-Datacom V2.0 官方大纲")
    write_pool("hcie-datacom-pool.json", {"target": "HCIE-Datacom", "vendor": "huawei", "track": "datacom",
              "level": "HCIE", "type": "pool", "syllabusVersion": "H12-891 V2.0", "totalQuestions": len(qs),
              "lastUpdated": "2026-12-14", "source": "自编（官方大纲）"}, qs)

    # Security HCIP / HCIE
    sec_hcip_map = {
        "防火墙高可靠": "防火墙高可靠", "防火墙虚拟系统": "防火墙虚拟系统", "防火墙流量管理": "防火墙流量管理",
        "防火墙智能选路": "防火墙智能选路", "IPsec VPN": "IPsec VPN", "SSL VPN": "SSL VPN",
        "攻击与防御": "网络安全攻击与防御", "漏洞防御与渗透测试": "漏洞防御与渗透测试",
        "内容安全过滤": "内容安全过滤", "应急响应": "应急响应", "网络准入控制": "网络准入控制",
        "加密技术应用": "IPsec VPN",
    }
    sec_hcie_doms = {"信息安全管理技术", "网络安全攻击与防御技术", "安全组网规划部署", "云安全", "安全运维与分析"}
    for lv, fname, ver in (("HCIP", "hcip-security-pool.json", "H12-725 V4.0"), ("HCIE", "hcie-security-pool.json", "H12-731 V2.0")):
        qs = []
        for q in sec_draft:
            if q["level"] != lv:
                continue
            dom = sec_hcip_map.get(q["chapter"], q["chapter"]) if lv == "HCIP" else q["chapter"]
            if lv == "HCIE" and dom not in sec_hcie_doms:
                dom = "网络安全攻击与防御技术"
            add(qs, "self-" + q["id"], dom, q, f"自编·基于华为 {lv}-Security {ver} 官方大纲")
        for i, q in enumerate([x for x in extras if x["track"] == "security" and x["level"] == lv], 1):
            add(qs, f"self-{'scip' if lv=='HCIP' else 'scie'}-x{i:02d}", q["domain"], q,
                f"自编·基于华为 {lv}-Security {ver} 官方大纲")
        write_pool(fname, {"target": f"{lv}-Security", "vendor": "huawei", "track": "security", "level": lv,
                  "type": "pool", "syllabusVersion": ver, "totalQuestions": len(qs),
                  "lastUpdated": "2026-12-14", "source": "自编（官方大纲）"}, qs)

    # Cloud HCIP / HCIE
    for lv in ("HCIP", "HCIE"):
        qs = []
        if lv == "HCIP":
            for i, q in enumerate(cloud_hcip, 1):
                add(qs, f"self-ccip-{i:02d}", q["domain"], q, "自编·基于华为 HCIP-Cloud Computing V4.0 官方大纲")
            for i, q in enumerate([x for x in extras if x["track"] == "cloud" and x["level"] == "HCIP"], 1):
                add(qs, f"self-ccip-x{i:02d}", q["domain"], q, "自编·基于华为 HCIP-Cloud Computing V4.0 官方大纲")
            write_pool("hcip-cloud-pool.json", {"target": "HCIP-Cloud Computing", "vendor": "huawei", "track": "cloud",
                      "level": "HCIP", "type": "pool", "syllabusVersion": "H13-527 V4.0", "totalQuestions": len(qs),
                      "lastUpdated": "2026-12-14", "source": "自编（官方大纲）"}, qs)
        else:
            for i, q in enumerate([x for x in extras if x["track"] == "cloud" and x["level"] == "HCIE"], 1):
                dom = q["domain"] if q["domain"] in WEIGHTS["HCIE-Cloud Computing"] else "云计算规划与最佳实践"
                add(qs, f"self-ccie-{i:02d}", dom, q, "自编·基于华为 HCIE-Cloud Computing V2.0 官方大纲")
            write_pool("hcie-cloud-pool.json", {"target": "HCIE-Cloud Computing", "vendor": "huawei", "track": "cloud",
                      "level": "HCIE", "type": "pool", "syllabusVersion": "H13-531 V2.0", "totalQuestions": len(qs),
                      "lastUpdated": "2026-12-14", "source": "自编（官方大纲）"}, qs)


# ---------------------------------------------------------------------------
# 5. index.json
# ---------------------------------------------------------------------------
WEIGHTS = {
    "HCIA-Datacom": {"数据通信网络基础": 0.10, "以太网技术基础": 0.20, "IP技术基础": 0.25, "网络安全与服务": 0.15,
                     "数据中心网络基础": 0.05, "WLAN技术基础": 0.10, "网络运维与排障": 0.10, "园区网络典型组网方案": 0.05},
    "HCIP-Datacom": {"BGP": 0.17, "OSPF": 0.16, "Route Control": 0.10, "Multicast": 0.09, "Network Security": 0.09,
                     "Network Reliability": 0.08, "IS-IS": 0.08, "Switching": 0.07, "WLAN": 0.06, "IPv6": 0.04,
                     "Routing Basics": 0.03, "Network Services": 0.03},
    "HCIE-Datacom": {"园区网络": 0.32, "广域网络": 0.30, "路由与组播": 0.16, "网络自动化与智能运维": 0.12, "网络安全与可靠性": 0.10},
    "HCIA-Security": {"Huawei Security Fundamentals": 0.17, "Network Security & Protocols": 0.17,
                      "Advanced Security Technologies": 0.17, "Cybersecurity & Threat Management": 0.17,
                      "Enterprise Security Solutions": 0.16, "Security Architecture & Implementation": 0.16},
    "HCIP-Security": {"防火墙高可靠": 0.07, "防火墙流量管理": 0.05, "防火墙虚拟系统": 0.06, "防火墙智能选路": 0.06,
                      "IPsec VPN": 0.13, "SSL VPN": 0.09, "网络安全攻击与防御": 0.12, "漏洞防御与渗透测试": 0.10,
                      "内容安全过滤": 0.12, "应急响应": 0.05, "网络准入控制": 0.15},
    "HCIE-Security": {"信息安全管理技术": 0.10, "网络安全攻击与防御技术": 0.40, "安全组网规划部署": 0.23,
                      "云安全": 0.10, "安全运维与分析": 0.17},
    "HCIA-Cloud Computing": {"云计算简介": 0.07, "计算虚拟化": 0.22, "云计算网络基础": 0.22,
                             "存储虚拟化基础": 0.22, "虚拟化特性": 0.22, "云计算趋势": 0.05},
    "HCIP-Cloud Computing": {"FusionCompute 计算虚拟化": 0.15, "FusionCompute 存储虚拟化": 0.10,
                             "FusionCompute 网络虚拟化": 0.10, "FusionCompute 虚拟化特性": 0.05,
                             "FusionAccess 架构与组件": 0.20, "FusionAccess 桌面与策略": 0.20,
                             "FusionAccess 运维排障": 0.20},
    "HCIE-Cloud Computing": {"云计算运营": 0.35, "云计算运维": 0.15, "云计算灾备": 0.15, "云计算迁移": 0.15,
                             "云计算故障处理": 0.05, "云计算规划与最佳实践": 0.15},
}

META = {
    "HCIA-Datacom": ("HCIA-Datacom (H12-811 V2.0)", "datacom", "HCIA", "hcia-datacom-pool"),
    "HCIP-Datacom": ("HCIP-Datacom (H12-821)", "datacom", "HCIP", "hcip-pool"),
    "HCIE-Datacom": ("HCIE-Datacom (H12-891)", "datacom", "HCIE", "hcie-datacom-pool"),
    "HCIA-Security": ("HCIA-Security (H12-711 V4.0)", "security", "HCIA", "hcia-security-pool"),
    "HCIP-Security": ("HCIP-Security (H12-725 V4.0)", "security", "HCIP", "hcip-security-pool"),
    "HCIE-Security": ("HCIE-Security (H12-731 V2.0)", "security", "HCIE", "hcie-security-pool"),
    "HCIA-Cloud Computing": ("HCIA-Cloud Computing (H13-511 V4.0)", "cloud", "HCIA", "hcia-cloud-pool"),
    "HCIP-Cloud Computing": ("HCIP-Cloud Computing (H13-527 V4.0)", "cloud", "HCIP", "hcip-cloud-pool"),
    "HCIE-Cloud Computing": ("HCIE-Cloud Computing (H13-531 V2.0)", "cloud", "HCIE", "hcie-cloud-pool"),
}


def build_index():
    exams = []
    for target, (title, track, level, pool_file) in META.items():
        pool = load_json(os.path.join(OUT, f"{pool_file}.json"))
        qs = pool["questions"]
        w = dict(WEIGHTS[target])
        # 防御：若权重键与实际 domain 不一致，按实际分布重建
        domains = Counter(q["domain"] for q in qs)
        missing = [d for d in w if d not in domains]
        extra_domains = [d for d in domains if d not in w]
        if missing or extra_domains:
            total = sum(domains.values())
            w = {d: round(c / total, 4) for d, c in domains.items()}
        n = len(qs)
        mock_n = 60 if n >= 60 else n
        slug = target.lower().replace(" ", "-")
        exams.append({
            "id": f"{slug}-level", "title": f"{title} 水平测试 · 20题", "type": "level-test",
            "target": target, "track": track, "level": level, "vendor": "huawei",
            "poolFile": pool_file, "poolCount": n, "questionCount": 20, "timeLimit": 0, "weightings": w,
        })
        exams.append({
            "id": f"{slug}-mock", "title": f"{title} 模拟考试 · {mock_n}题", "type": "mock-exam",
            "target": target, "track": track, "level": level, "vendor": "huawei",
            "poolFile": pool_file, "poolCount": n, "questionCount": mock_n,
            "timeLimit": 90 if mock_n >= 60 else 60, "weightings": w,
        })
    with open(os.path.join(ROOT, "questions", "index.json"), "w", encoding="utf-8") as f:
        json.dump({"version": 4, "lastUpdated": "2026-12-14", "exams": exams}, f, ensure_ascii=False, indent=1)
    return exams


if __name__ == "__main__":
    p, dc, skipped = build_hcia_datacom()
    print("HCIA-Datacom:", len(dc), "skipped", skipped)
    p2, sc = build_hcia_security()
    print("HCIA-Security:", len(sc))
    p3, cc = build_hcia_cloud()
    print("HCIA-Cloud:", len(cc), Counter(q["domain"] for q in cc))
    build_self_pools()
    for f in ["hcie-datacom-pool.json", "hcip-security-pool.json", "hcie-security-pool.json",
              "hcip-cloud-pool.json", "hcie-cloud-pool.json"]:
        d = load_json(os.path.join(OUT, f))
        print(f, d["_meta"]["totalQuestions"], Counter(q["domain"] for q in d["questions"]))
    ex = build_index()
    print("index exams:", len(ex))
