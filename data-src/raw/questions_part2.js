// HCIA-Datacom V2.0 (H12-811) 交叉验证题库 Part 2：M5 ~ M8 + 填空题 + 交互式拖拽题（Q075 - Q138）
window.HCIA_QUESTIONS_PART2 = [
  // ==================== M5: 数据中心网络基础 (5%, V2.0 全新模块) ====================
  {
    id: "Q075",
    module: "M5",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为DCN教材核验",
    stem: "在通算数据中心网络架构的三代演进（DCN 1.0 → DCN 2.0 → DCN 3.0）中，目前主流的 DCN 3.0 架构核心采用以下哪种组网与虚拟化技术组合？",
    options: [
      { key: "A", text: "传统三层 + STP + VRRP" },
      { key: "B", text: "仅采用二层 M-LAG + TRILL" },
      { key: "C", text: "Spine-Leaf（脊叶架构） + VXLAN" },
      { key: "D", text: "令牌环网 + 静态路由" }
    ],
    answer: "C",
    explanation: "数据中心演进路径为：DCN 1.0（STP+VRRP，链路利用率低）→ DCN 2.0（M-LAG，规模受限）→ DCN 3.0（Spine-Leaf + VXLAN，支持任意东西向等距转发、全链路负载分担与 1600 万级租户隔离）。"
  },
  {
    id: "Q076",
    module: "M5",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+RFC 7348核验",
    stem: "大型云数据中心采用 VXLAN 替代传统 VLAN 实现多租户逻辑隔离，VXLAN 头部中的 VNI（VXLAN Network Identifier）字段长度为多少 bit，最多可支持多少级租户隔离？",
    options: [
      { key: "A", text: "12 bit，最多 4096 个租户" },
      { key: "B", text: "16 bit，最多 65536 个租户" },
      { key: "C", text: "24 bit，最多约 1600 万（2^24）个租户" },
      { key: "D", text: "32 bit，最多约 42 亿个租户" }
    ],
    answer: "C",
    explanation: "传统 802.1Q VLAN ID 仅 12 bit（最多 4096，可用 4094）；VXLAN 采用 24 bit VNI（2^24 = 16,777,216），彻底突破云数据中心多租户隔离上限。"
  },
  {
    id: "Q077",
    module: "M5",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为DCN教材核验",
    stem: "在数据中心机房中，通常部署在每个服务器机柜顶部、直接负责接入本机柜内多台物理服务器的交换机（即 Spine-Leaf 架构中的 Leaf 角色）被称为什么？",
    options: [
      { key: "A", text: "TOR（Top of Rack）交换机" },
      { key: "B", text: "WAC 控制器" },
      { key: "C", text: "BRAS 宽带接入服务器" },
      { key: "D", text: "ASBR 自治系统边界路由器" }
    ],
    answer: "A",
    explanation: "TOR（Top of Rack，机柜顶部交换机）直接连接机柜内服务器，在 Spine-Leaf 架构中承担 Leaf 节点角色。"
  },
  {
    id: "Q078",
    module: "M5",
    type: "multiple",
    difficulty: "高频易错",
    v2Tag: "V2.0新增",
    sourceTrust: "ExamHeist H12-811 V2.0实题+IEEE 802.1Qbb核验",
    stem: "在智能计算（AI）无损以太网数据中心中，关于 PFC（Priority-based Flow Control，基于优先级的流量控制）工作原理，以下说法**错误**的有哪些？（多选，注意选错误的！）",
    options: [
      { key: "A", text: "部署 PFC 后，当接收端某优先级队列缓存达到反压触发阈值时，向上游发送 PFC Pause 帧要求上游停止发送该优先级报文" },
      { key: "B", text: "触发反压后，接收端必须等到该队列缓存完全清空为 0 后，才会允许发送端恢复发包" },
      { key: "C", text: "PFC 支持针对 8 个不同业务优先级分别独立执行反压，避免单一队列拥塞阻塞整条链路" },
      { key: "D", text: "接收端发送 PFC 报文的作用是让上游缓慢降低发包速率，而不是暂停该队列发包" }
    ],
    answer: ["B", "D"],
    explanation: "PFC（IEEE 802.1Qbb）触发 Xoff 阈值时发送 Pause 帧要求上游立即暂停（stop）指定优先级队列发包（并非“缓慢降速”，故 D 错）；当缓存降至恢复阈值 Xon 时即可恢复转发，不需要等到缓存完全清空（故 B 错）。A、C 描述准确，本题问“错误的”，故选 BD。"
  },
  {
    id: "Q079",
    module: "M5",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为DCN文档核验",
    stem: "相比于传统交换机堆叠（iStack/CSS），数据中心普遍采用的 M-LAG（跨设备链路聚合）具备哪些显著优势？（多选）",
    options: [
      { key: "A", text: "两台成员交换机控制平面独立、故障域隔离，可靠性更高" },
      { key: "B", text: "支持两台设备分批独立升级，升级期间业务几乎无中断" },
      { key: "C", text: "无需昂贵的专用堆叠线缆，组网更加灵活" },
      { key: "D", text: "两台设备在逻辑上合并为同一台设备并共享单一控制平面" }
    ],
    answer: ["A", "B", "C"],
    explanation: "D 描述的是传统堆叠（iStack/CSS）的特征——共享单一控制平面；M-LAG 的核心优势恰恰是“控制平面独立、数据面协同双活”，从而实现独立升级、故障隔离与免专用堆叠线。"
  },
  {
    id: "Q080",
    module: "M5",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+技术栈笔记核验",
    stem: "相比通用计算（通算）数据中心，面向大模型并行训练的智能计算（智算 / AI）数据中心网络对底层传输提出了哪些突出需求？（多选）",
    options: [
      { key: "A", text: "极高的单端口与集群聚合带宽（如 400G/800G 以太网）" },
      { key: "B", text: "零丢包无损转发能力（极少丢包也会导致 GPU 集合通信同步效率暴跌）" },
      { key: "C", text: "极低的端到端转发时延与负载均衡能力" },
      { key: "D", text: "仅依赖半双工以太网与传统 STP 即可满足 AI 集群互联" }
    ],
    answer: ["A", "B", "C"],
    explanation: "AI 智算集群参数同步（AllReduce 等）属于高带宽、对丢包极度敏感的大象流集合通信，需要高吞吐、低时延、无损以太网（RoCEv2 + PFC/ECN），绝不能用传统 STP/半双工。"
  },
  {
    id: "Q081",
    module: "M5",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲核验",
    stem: "在 Spine-Leaf（脊叶）数据中心网络架构中，每个 Leaf 交换机都与所有 Spine 交换机全互联，使得任意两台跨机柜服务器之间的东西向流量跳数固定且路径可预测。",
    answer: true,
    explanation: "正确。Spine-Leaf 架构下任意两个 Leaf 节点之间均只需经过“源 Leaf → Spine → 目的 Leaf”两跳转发，消除传统三层树状架构的东西向瓶颈并支持水平弹性扩展。"
  },
  {
    id: "Q082",
    module: "M5",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为DCN教材核验",
    stem: "在数据中心采用 DCN 1.0（STP + VRRP）架构时，由于 STP 会阻塞冗余链路破环，因此能够实现所有互联链路 100% 带宽利用率。",
    answer: false,
    explanation: "错误。STP 通过阻塞冗余端口来消除环路，导致大量物理冗余链路在正常情况下闲置浪费，带宽利用率低，这正是演进到 M-LAG 与 Spine-Leaf 的根本动因。"
  },

  // ==================== M6: WLAN 技术基础 (10%) ====================
  {
    id: "Q083",
    module: "M6",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0核心",
    sourceTrust: "ExamHeist H12-811 V2.0实题+华为HedEx核验",
    stem: "在华为无线接入控制器（WAC）的安全模板视图下，以下哪条命令用于正确配置 WPA2-PSK 认证搭配 AES 加密的安全策略？",
    options: [
      { key: "A", text: "[WAC-wlan-sec-prof-name] security wpa2 dot1x aes" },
      { key: "B", text: "[WAC-wlan-sec-prof-name] security wpa2 certificate" },
      { key: "C", text: "[WAC-wlan-sec-prof-name] security wpa2 psk pass-phrase a1234567 aes" },
      { key: "D", text: "[WAC-wlan-sec-prof-name] security open" }
    ],
    answer: "C",
    explanation: "在华为 WAC 安全模板中，配置预共享密钥（PSK）认证 + AES 加密的完整语法为 security wpa2 psk pass-phrase <密码> aes。dot1x 为 802.1X 企业认证，open 为开放不加密。"
  },
  {
    id: "Q084",
    module: "M6",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802.11标准核验",
    stem: "Wi-Fi 6 对应的 IEEE 802.11 无线局域网标准是哪一个？",
    options: [
      { key: "A", text: "IEEE 802.11n" },
      { key: "B", text: "IEEE 802.11ac" },
      { key: "C", text: "IEEE 802.11ax" },
      { key: "D", text: "IEEE 802.11be" }
    ],
    answer: "C",
    explanation: "Wi-Fi 代际与标准对应：Wi-Fi 4 = 802.11n、Wi-Fi 5 = 802.11ac、Wi-Fi 6 = 802.11ax、Wi-Fi 7 = 802.11be。"
  },
  {
    id: "Q085",
    module: "M6",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "在 2.4GHz 频段部署企业室内无线 AP 时，为了避免相邻 AP 产生严重的同频/邻频信道干扰，通常规划哪三个互不重叠的信道？",
    options: [
      { key: "A", text: "1、2、3" },
      { key: "B", text: "1、5、9" },
      { key: "C", text: "1、6、11" },
      { key: "D", text: "3、6、12" }
    ],
    answer: "C",
    explanation: "2.4GHz 每个 20MHz 信道间隔 5MHz，需间隔至少 5 个信道号才完全不重叠，因此经典黄金信道组合是 1、6、11。"
  },
  {
    id: "Q086",
    module: "M6",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 5415核验",
    stem: "在 WAC + FIT AP 架构中，CAPWAP 协议用于建立控制隧道和数据隧道的 UDP 目的端口号分别是多少？",
    options: [
      { key: "A", text: "控制隧道 UDP 5246，数据隧道 UDP 5247" },
      { key: "B", text: "控制隧道 UDP 5247，数据隧道 UDP 5246" },
      { key: "C", text: "控制隧道 TCP 5246，数据隧道 TCP 5247" },
      { key: "D", text: "控制隧道 UDP 161，数据隧道 UDP 162" }
    ],
    answer: "A",
    explanation: "CAPWAP 基于 UDP 传输：控制隧道使用 UDP 5246（传输 AP 管理与配置下发报文），数据隧道使用 UDP 5247（隧道转发模式下传输用户业务数据）。"
  },
  {
    id: "Q087",
    module: "M6",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0核心",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "某企业采用“旁挂式三层组网”部署 WAC 与 FIT AP（AP 位于 VLAN 100 网段，WAC 位于 VLAN 200 网段）。现场发现 AP 已获取到 IP 地址但始终无法发现并上线到 WAC，最可能遗漏了哪一项关键配置？",
    options: [
      { key: "A", text: "未在 AP 的 DHCP 地址池中配置 Option 43 字段指向 WAC 的源 IP 地址" },
      { key: "B", text: "未在交换机上禁用 STP 生成树协议" },
      { key: "C", text: "未将所有 AP 改为 FAT AP 胖模式" },
      { key: "D", text: "未在出口路由器上配置 NAT Server" }
    ],
    answer: "A",
    explanation: "AP 默认发送广播 Discovery Request 发现 WAC，在三层组网下广播无法跨网段到达 WAC，必须在给 AP 分配地址的 DHCP 服务器上配置 Option 43 告知 AP 对应的 WAC 管理 IP（或配置 DNS 域名解析）。"
  },
  {
    id: "Q088",
    module: "M6",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "关于 WLAN 数据转发模式中的“直接转发（本地转发）”与“隧道转发（集中转发）”，以下说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "直接转发模式下，用户业务数据不封装 CAPWAP 数据隧道，由 AP 直接发给本地汇聚交换机转发" },
      { key: "B", text: "隧道转发模式下，所有用户业务数据需先经 CAPWAP 数据隧道送达 WAC 统一处理后再转发" },
      { key: "C", text: "直接转发模式可以大幅减轻 WAC 的数据转发性能瓶颈，适合大带宽园区" },
      { key: "D", text: "直接转发模式下，AP 与 WAC 之间不再需要建立 CAPWAP 控制隧道" }
    ],
    answer: ["A", "B", "C"],
    explanation: "无论直接转发还是隧道转发，AP 与 WAC 之间都必须建立并维持 CAPWAP 控制隧道（UDP 5246）以完成配置下发、射频调优与状态保活，故 D 错误。"
  },
  {
    id: "Q089",
    module: "M6",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "相比传统的 FAT AP（胖 AP）独立组网，企业采用 WAC + FIT AP（瘦 AP）集中架构有哪些主要优势？（多选）",
    options: [
      { key: "A", text: "配置集中统一下发，AP 零配置即插即用，运维效率高" },
      { key: "B", text: "支持终端跨 AP 快速漫游与统一射频调优" },
      { key: "C", text: "无需任何交换机或有线网络即可独立工作" },
      { key: "D", text: "适合中大型校园、办公楼、医院等高密度无线覆盖场景" }
    ],
    answer: ["A", "B", "D"],
    explanation: "FIT AP 仍需通过有线交换机（常带 PoE 供电）连入园区网络并与 WAC 建立 CAPWAP 隧道，故 C 错误。"
  },
  {
    id: "Q090",
    module: "M6",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0核心",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "在华为 WAC 上完成基础 WLAN 业务下发时，一个 VAP（虚拟接入点）模板通常需要引用以下哪些基础模板与参数？（多选）",
    options: [
      { key: "A", text: "SSID 模板（定义无线网络名称）" },
      { key: "B", text: "安全模板（定义认证与加密方式如 WPA2-PSK AES）" },
      { key: "C", text: "业务 VLAN（service-vlan）及转发模式（forward-mode）" },
      { key: "D", text: "OSPF 区域模板" }
    ],
    answer: ["A", "B", "C"],
    explanation: "VAP 模板核心包含：引用 SSID 模板、引用安全模板、配置业务 VLAN 和转发模式（直接/隧道），随后将 VAP 模板绑定到 AP 组的射频口生效。"
  },
  {
    id: "Q091",
    module: "M6",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "在旁挂式 WLAN 组网中，WAC 串联部署在汇聚交换机与核心交换机之间的主干链路上，所有有线和无线流量都必须经过 WAC 转发。",
    answer: false,
    explanation: "错误。串联在主干链路的是“直连式组网”；“旁挂式组网”是将 WAC 挂载在核心或汇聚交换机的旁路端口，对现有有线网络改动最小且易于扩容。"
  },
  {
    id: "Q092",
    module: "M6",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "IEEE 802.11ac（Wi-Fi 5）协议仅工作在 5GHz 频段，不工作在 2.4GHz 频段。",
    answer: true,
    explanation: "正确。802.11ac 仅支持 5GHz 频段；而 802.11n（Wi-Fi 4）与 802.11ax（Wi-Fi 6）同时支持 2.4GHz 与 5GHz 双频。"
  },

  // ==================== M7: 网络运维与排障 (10%, V2.0 权重暴涨 3%→10%) ====================
  {
    id: "Q093",
    module: "M7",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 3411核验",
    stem: "在 SNMP（简单网络管理协议）的各个版本中，哪一个版本同时支持严格的身份认证与报文数据加密传输？",
    options: [
      { key: "A", text: "SNMPv1" },
      { key: "B", text: "SNMPv2" },
      { key: "C", text: "SNMPv2c" },
      { key: "D", text: "SNMPv3" }
    ],
    answer: "D",
    explanation: "SNMPv1 和 SNMPv2c 仅使用明文团体名（Community）进行弱校验；只有 SNMPv3 引入了 USM 安全模型，提供认证（Auth）和加密（Priv）保护。"
  },
  {
    id: "Q094",
    module: "M7",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+RFC 6241/6242核验",
    stem: "NETCONF 是一种面向网络自动化配置的现代管理协议，它在传输层默认基于哪种安全协议和端口，并采用哪种数据编码格式？",
    options: [
      { key: "A", text: "基于 UDP 161，采用 ASN.1 BER 编码" },
      { key: "B", text: "基于 SSH（TCP 830），采用 XML 格式编码" },
      { key: "C", text: "基于 Telnet（TCP 23），采用纯文本 CLI 回显" },
      { key: "D", text: "基于 ICMP，采用二进制 TLV 编码" }
    ],
    answer: "B",
    explanation: "NETCONF 默认承载于 SSH 之上（IANA 标准端口 TCP 830），使用结构化的 XML 编码报文，并基于 YANG 模型定义设备配置与状态数据。"
  },
  {
    id: "Q095",
    module: "M7",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+RFC 8040核验",
    stem: "关于 RESTCONF 与 NETCONF 协议的对比，以下说法正确的是哪一项？",
    options: [
      { key: "A", text: "RESTCONF 基于 HTTP/HTTPS 协议传输，支持 JSON 或 XML 格式编码数据" },
      { key: "B", text: "RESTCONF 不支持 YANG 数据模型，只能依赖 SNMP MIB 库" },
      { key: "C", text: "NETCONF 使用 HTTP GET/POST 方法操作设备配置" },
      { key: "D", text: "两者都只能用于查询只读状态，无法下发设备配置" }
    ],
    answer: "A",
    explanation: "NETCONF（SSH + XML）与 RESTCONF（HTTP/HTTPS + JSON/XML）都基于 YANG 数据建模语言，均支持读取状态与下发配置，RESTCONF 更轻量且贴合 RESTful Web API 习惯。"
  },
  {
    id: "Q096",
    module: "M7",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+Paramiko文档核验",
    stem: "在 HCIA-Datacom V2.0 网络编程自动化中，官方淘汰了不安全的 Python telnetlib 库，推荐改用以下哪个 Python 第三方库通过 SSH 协议安全登录华为设备并执行巡检命令？",
    options: [
      { key: "A", text: "telnetlib" },
      { key: "B", text: "paramiko" },
      { key: "C", text: "matplotlib" },
      { key: "D", text: "urllib3" }
    ],
    answer: "B",
    explanation: "V2.0 大纲明确删除 telnetlib，全面转向基于 SSHv2 加密协议的 Paramiko 库（paramiko.SSHClient）实现自动化登录、批量巡检与配置下发。"
  },
  {
    id: "Q097",
    module: "M7",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+Paramiko文档核验",
    stem: "使用 Python 的 paramiko 库首次连接一台未知公钥指纹的华为路由器时，若未提前将设备公钥写入本地 known_hosts 文件，需要在调用 connect() 之前配置哪一项策略以避免触发 SSHException 拒绝连接？",
    codeBlock: "ssh = paramiko.SSHClient()\n# 在此处添加主机密钥策略\nssh.connect('192.168.1.1', port=22, username='admin', password='Huawei@123')",
    options: [
      { key: "A", text: "ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())" },
      { key: "B", text: "ssh.set_missing_host_key_policy(paramiko.RejectPolicy())" },
      { key: "C", text: "ssh.disable_ssh_encryption(True)" },
      { key: "D", text: "ssh.enable_telnet_fallback()" }
    ],
    answer: "A",
    explanation: "Paramiko 默认采用 RejectPolicy（拒绝未知主机公钥），自动化巡检脚本需调用 ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy()) 自动信任并记录首次连接的设备公钥。"
  },
  {
    id: "Q098",
    module: "M7",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0排障实验手册核验",
    stem: "某企业终端 PC1（192.168.10.10/24，网关 192.168.10.1）发现可以 ping 通本地网关 192.168.10.1，但无法 ping 通远端分部服务器 10.10.20.100。按照“自下而上/分而治之”网络排障原则，接下来最优先应该排查什么？",
    options: [
      { key: "A", text: "更换 PC1 的网线和网卡驱动" },
      { key: "B", text: "检查 PC1 所在接入交换机端口的 VLAN 划分是否正确" },
      { key: "C", text: "在网关与沿途路由器上核查去往 10.10.20.0/24 的去程路由、回程路由及中间 ACL 策略" },
      { key: "D", text: "重启 PC1 的本地环回地址 127.0.0.1" }
    ],
    answer: "C",
    explanation: "PC1 能 ping 通同网段网关，已经直接证明了 PC1 的物理层、网卡、二层接入 VLAN 与网关可达性全部正常！问题必然出在网关之外的三层转发环节（去程路由、回程路由或中间防火墙/ACL 拦截）。"
  },
  {
    id: "Q099",
    module: "M7",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+排障大纲核验",
    stem: "关于使用命令行工具检测主机 IP 网络连通性，下列说法**错误**的有哪些？（多选，注意选错误的！）",
    options: [
      { key: "A", text: "ping 127.0.0.1 可以用来检测主机的物理网线是否插好" },
      { key: "B", text: "ipconfig /release 命令可以用来测试主机到本地网关的连通性" },
      { key: "C", text: "ping 127.0.0.2 可以用来检测交换机接口是否处于 UP 状态" },
      { key: "D", text: "ping <网关 IP> 可以用来检测主机到默认网关的三层连通性" }
    ],
    answer: ["A", "B", "C"],
    explanation: "127.0.0.0/8 整个网段都是本地环回测试地址，仅检验本机 TCP/IP 协议栈，流量根本不出网卡，测不了网线或交换机端口（A、C 错）；ipconfig /release 是释放 DHCP 租约，不是测连通性（B 错）。本题选错误的 ABC。"
  },
  {
    id: "Q100",
    module: "M7",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0排障实验手册核验",
    stem: "同一办公区处于相同 VLAN 10 内的 PC1（接在 SW1）和 PC2（接在 SW2）无法相互 ping 通（IP 掩码均配置在同一网段且防火墙已关闭）。可能的原因包括以下哪些？（多选）",
    options: [
      { key: "A", text: "SW1 与 SW2 之间的 Trunk 互联链路漏放行了 VLAN 10" },
      { key: "B", text: "SW1 连接 PC1 的 Access 接口错误划分到了其他 VLAN（如默认 VLAN 1）" },
      { key: "C", text: "中间某条交换机互联链路物理接口处于 Down 状态或被误配黑洞 MAC" },
      { key: "D", text: "PC1 未配置默认网关地址" }
    ],
    answer: ["A", "B", "C"],
    explanation: "同一网段同 VLAN 内部通信属于纯二层转发，完全不需要经过默认网关（故 D 不会导致同网段不通）；A、B、C 均会导致二层转发中断。"
  },
  {
    id: "Q101",
    module: "M7",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为NCE文档核验",
    stem: "关于华为 iMaster NCE 自动驾驶网络管理控制平台，以下描述正确的有哪些？（多选）",
    options: [
      { key: "A", text: "集网络管理、业务控制与智能分析于一体，支持全生命周期自动化运维" },
      { key: "B", text: "南向支持通过 NETCONF、SNMP、Telemetry 等协议纳管网络设备" },
      { key: "C", text: "北向提供标准 RESTful API 供上层云平台或第三方运维系统集成" },
      { key: "D", text: "只能通过串口 Console 线逐台登录配置设备，不支持集中下发" }
    ],
    answer: ["A", "B", "C"],
    explanation: "iMaster NCE 是华为新一代 SDN 管控析合一平台，彻底摆脱逐台 Console/CLI 手工敲配置的传统运维困境，南向支持 NETCONF/Telemetry/SNMP，北向开放 RESTful API。"
  },
  {
    id: "Q102",
    module: "M7",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+Paramiko文档核验",
    stem: "使用 Python Paramiko 库连接华为网络设备批量采集巡检信息时，通常需要用到的核心方法包括哪些？（多选）",
    options: [
      { key: "A", text: "SSHClient() 创建 SSH 客户端实例" },
      { key: "B", text: "connect() 建立与目标设备的 SSH 加密连接" },
      { key: "C", text: "invoke_shell() 打开交互式命令行通道并结合 send() / recv() 收发指令" },
      { key: "D", text: "close() 在操作完成后关闭 SSH 会话释放设备 VTY 资源" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "上述四个方法构成 Paramiko 自动化登录华为设备（交换机/路由器常需 invoke_shell 保持交互视图）的标准生命周期闭环。"
  },
  {
    id: "Q103",
    module: "M7",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 1157核验",
    stem: "SNMPv1 协议定义了 5 种基本协议操作（Get-Request、Get-Next-Request、Set-Request、Get-Response、Trap）。",
    answer: true,
    explanation: "正确。SNMPv1 共 5 种 PDU 操作；SNMPv2c 在此基础上增加了 GetBulk-Request 和 Inform-Request 共 7 种。"
  },
  {
    id: "Q104",
    module: "M7",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲核验",
    stem: "在执行网络故障排除时，“分而治之法”是指直接从网络中段（如核心或汇聚网关节点）切入测试，通过分段缩小范围快速定位故障点。",
    answer: true,
    explanation: "正确。分而治之法（Divide and Conquer）从中间层或路径中点发起测试，一次测试即可排除一半故障域，比盲目从头查到尾更高效。"
  },
  {
    id: "Q105",
    module: "M7",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲核验",
    stem: "与传统基于 CLI 文本回显抓取的自动化脚本相比，NETCONF 协议结合 YANG 数据模型返回的是结构化 XML 数据，不依赖人工文本正则解析且支持配置回滚。",
    answer: true,
    explanation: "正确。消除脆弱的 CLI 屏幕抓取（screen-scraping）、提供强类型结构化数据模型与原子提交/回滚，正是 NETCONF/YANG 的核心优势。"
  },

  // ==================== M8: 园区网络典型组网方案 (5%, V2.0 全新模块) ====================
  {
    id: "Q106",
    module: "M8",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为园区架构指南核验",
    stem: "在典型的中型企业三层分层园区网络架构（核心层—汇聚层—接入层）中，以下哪一层的主要职责是提供极速、高可靠的数据包骨干转发，通常**不应**部署复杂的访问控制策略或 NAT 转换？",
    options: [
      { key: "A", text: "接入层（Access Layer）" },
      { key: "B", text: "汇聚层（Aggregation Layer）" },
      { key: "C", text: "核心层（Core Layer）" },
      { key: "D", text: "出口安全区（DMZ）" }
    ],
    answer: "C",
    explanation: "核心层是全网高速通道，设计原则是“简洁、高速、高冗余”，切忌在核心层做复杂耗时的包过滤策略或 NAT，以免拖慢全网转发性能。"
  },
  {
    id: "Q107",
    module: "M8",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为HedEx核验",
    stem: "某企业园区内网运行 OSPF Area 0，出口路由器 R1 已经配置了指向运营商网关的静态缺省路由（0.0.0.0/0）。为了让园区内所有内部 OSPF 路由器都能自动学习到访问互联网的默认路由，应在 R1 的 OSPF 视图下执行哪条命令？",
    options: [
      { key: "A", text: "network 0.0.0.0 0.0.0.0" },
      { key: "B", text: "default-route-advertise" },
      { key: "C", text: "import-route direct" },
      { key: "D", text: "ospf dr-priority 0" }
    ],
    answer: "B",
    explanation: "OSPF 不能通过 network 命令发布缺省路由，必须使用 default-route-advertise 命令向 OSPF 区域注入缺省路由（当本机路由表已有活动缺省路由时生效；加 always 则无条件强制下发）。"
  },
  {
    id: "Q108",
    module: "M8",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0园区实战大纲核验",
    stem: "在园区网综合项目中，管理员发现员工电脑可以通过 DHCP 获取 IP 地址、也能 ping 通园区内所有服务器，但所有员工均无法访问互联网公网 IP（如 223.5.5.5）。检查出口路由器发现公网接口能直接 ping 通 223.5.5.5，且内网核心有指向出口的默认路由。最可能的故障原因是？",
    options: [
      { key: "A", text: "接入交换机未配置 RSTP 边缘端口" },
      { key: "B", text: "出口路由器公网出接口未正确配置 NAT（如 Easy IP）或 ACL 未匹配内网私网网段" },
      { key: "C", text: "核心与接入之间未启用 LACP 链路聚合" },
      { key: "D", text: "WLAN WAC 控制器离线" }
    ],
    answer: "B",
    explanation: "内网互通正常、出口自身能通公网、去程默认路由存在，说明内网私网数据包发到了出口，但未做 NAT 转换导致私网源 IP 发到公网后运营商丢弃或无法回包。"
  },
  {
    id: "Q109",
    module: "M8",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为园区架构指南核验",
    stem: "在企业园区网三层架构中，接入层交换机通常承担以下哪些关键职责？（多选）",
    options: [
      { key: "A", text: "为终端 PC、IP 电话和无线 AP 提供高密度端口接入与 PoE 供电" },
      { key: "B", text: "按部门/业务划分接入端口所属 VLAN，隔离二层广播域" },
      { key: "C", text: "在连接终端的接口配置 RSTP 边缘端口加快终端上线速度" },
      { key: "D", text: "承担整个企业边界的公网 NAT 地址转换" }
    ],
    answer: ["A", "B", "C"],
    explanation: "公网 NAT 转换属于园区出口边界路由器/防火墙职责，而非接入层交换机职责。"
  },
  {
    id: "Q110",
    module: "M8",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0园区实战大纲核验",
    stem: "规划一个中型企业园区网络（含办公有线、访客无线与服务器区）时，合理的网络设计实践包括哪些？（多选）",
    options: [
      { key: "A", text: "将管理网段、办公有线、无线访客、服务器区划分为独立 VLAN 与子网" },
      { key: "B", text: "在汇聚层与核心层之间部署多条物理链路并配置 Eth-Trunk 链路聚合提升带宽与冗余" },
      { key: "C", text: "利用 ACL 限制无线访客网段直接访问企业内部核心财务服务器网段" },
      { key: "D", text: "为了省事把所有 500 台终端与服务器全部放进默认 VLAN 1 并关闭 STP" }
    ],
    answer: ["A", "B", "C"],
    explanation: "大型园区切忌扁平大广播域（全放 VLAN 1）和关闭防环协议（STP/RSTP），应做好 VLAN 隔离、链路冗余聚合与最小权限 ACL 控制。"
  },
  {
    id: "Q111",
    module: "M8",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0园区实战大纲核验",
    stem: "在采用小型园区扁平二层架构（核心汇聚合一 + 接入层）时，依然可以通过在核心交换机上创建 VLANIF 接口作为各部门终端的默认网关。",
    answer: true,
    explanation: "正确。中小型园区常将核心与汇聚合并为一台/一对三层核心交换机，通过 VLANIF 三层逻辑接口实现各 VLAN 网关与跨 VLAN 线速三层转发。"
  },

  // 额外补充 3 道高频核心单选/多选以确保各模块权重饱满（Q112-Q114）
  {
    id: "Q112",
    module: "M3",
    type: "single",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "某路由器路由表中同时存在 9.0.0.0/8（直连，Preference 0）、9.1.0.0/16（静态，Preference 60）和 0.0.0.0/0（OSPF，Preference 10）三条路由。当收到目的 IP 为 9.1.1.1 的数据包时，路由器将匹配哪一条路由进行转发？",
    options: [
      { key: "A", text: "9.0.0.0/8（因为直连路由优先级 0 最高）" },
      { key: "B", text: "0.0.0.0/0（因为 OSPF 优先级 10 高于静态路由 60）" },
      { key: "C", text: "9.1.0.0/16（依据最长掩码匹配原则，/16 匹配位数最多）" },
      { key: "D", text: "随机负载分担转发" }
    ],
    answer: "C",
    explanation: "转发数据包查路由表时，永远优先遵循**最长掩码匹配原则**！/16 匹配了前 16 位，远长于 /8 和 /0，因此直接匹配 9.1.0.0/16。路由优先级只在目的网络与掩码完全相同时用于决定哪条路由进入路由表。"
  },
  {
    id: "Q113",
    module: "M4",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "在华为设备上配置 Easy IP 实现私网网段 10.0.13.0/24 访问 Internet，以下说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "Easy IP 无需配置公网 NAT 地址池（nat address-group），直接复用公网出接口 IP" },
      { key: "B", text: "需先配置基本 ACL（如 acl 2000）匹配允许转换的源网段 10.0.13.0 0.0.0.255" },
      { key: "C", text: "在公网出接口视图下使用 nat outbound 2000 命令调用该 ACL" },
      { key: "D", text: "Easy IP 每次只能允许内网 1 台主机同时访问互联网" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Easy IP 是 NAPT 的简化特例，通过端口复用允许成百上千台内网主机共享同一个公网出接口 IP 同时上网，故 D 错误。"
  },
  {
    id: "Q114",
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "某台交换机查看 STP 端口参数显示：Hello Time = 2s，Max Age = 20s，Forward Delay = 15s。在默认配置下，如果交换机需要作为网络中的主根桥（Root Bridge），可通过配置其桥优先级为多少（或使用哪条快捷命令）实现？",
    options: [
      { key: "A", text: "stp priority 61440（越大越优）" },
      { key: "B", text: "stp root primary（自动将优先级设为 0）" },
      { key: "C", text: "stp priority 32768（默认值即根桥）" },
      { key: "D", text: "stp disable" }
    ],
    answer: "B",
    explanation: "STP 桥 ID 优先级步长为 4096，默认 32768，越小越优；stp root primary 自动将优先级修改为 0（最高优先级，必成根桥），stp root secondary 将优先级设为 4096。"
  },

  // ==================== 全模块官方题型：填空题 (fill, Q115 - Q128, 共 14 题) ====================
  {
    id: "Q115",
    module: "M1",
    type: "fill",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "华为云山OS官方文档+V2.0大纲核验",
    stem: "在华为新一代 YunShan OS（云山操作系统）默认的两阶段生效模式下，当提示符变为 [*HUAWEI] 表示存在候选配置尚未生效，此时必须输入________命令将候选配置提交至运行数据库使其真正生效。（请填写单个英文命令关键字）",
    placeholder: "输入英文命令，如 save / commit ...",
    displayAnswer: "commit",
    acceptedAnswers: ["commit"],
    explanation: "云山 OS 两阶段提交模式下，所有配置变更先进入候选集（提示符带 *），必须执行 commit 命令才正式提交生效。"
  },
  {
    id: "Q116",
    module: "M1",
    type: "fill",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+华为HedEx核验",
    stem: "在华为网络设备用户视图下，为了防止设备断电重启后当前已生效的配置丢失，应执行________命令将当前运行配置保存到存储介质中的启动配置文件。（填写完整英文单词）",
    placeholder: "输入英文命令",
    displayAnswer: "save",
    acceptedAnswers: ["save"],
    explanation: "用户视图下的 save 命令将内存中当前运行配置（current-configuration）固化保存到 Flash/CF 卡的 saved-configuration 文件中。"
  },
  {
    id: "Q117",
    module: "M2",
    type: "fill",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为HedEx+V2.0大纲核验",
    stem: "在华为交换机接口视图下，若要将连接终端 PC 的接口配置为 RSTP 边缘端口（跳过 30 秒延迟直接进入转发），应输入的完整命令是：stp ________ enable。（请填写中间缺失的单个带连字符关键字）",
    placeholder: "例如：edged-port",
    displayAnswer: "edged-port",
    acceptedAnswers: ["edged-port"],
    explanation: "华为交换机配置 RSTP 边缘端口的接口命令为 stp edged-port enable（注意带字母 d，不是 edge-port！考场填空题极易拼漏 d）。"
  },
  {
    id: "Q118",
    module: "M2",
    type: "fill",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "IEEE 802.1Q标准核验",
    stem: "IEEE 802.1Q 标准在以太网帧中插入 4 字节的 VLAN Tag，其中用于标识 VLAN 编号的 VID 字段长度为________ bit（填写阿拉伯数字），因此最多可表示 4096 个编号（可用 1~4094）。",
    placeholder: "输入阿拉伯数字",
    displayAnswer: "12",
    acceptedAnswers: ["12", "12bit", "12位"],
    explanation: "802.1Q 标签包含 16 bit TPID（0x8100）+ 3 bit PRI + 1 bit CFI + 12 bit VID（2^12 = 4096）。"
  },
  {
    id: "Q119",
    module: "M3",
    type: "fill",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "RFC 2328+华为教材核验",
    stem: "OSPFv2 报文直接封装在 IPv4 数据包中，不经过 TCP/UDP，其对应的 IPv4 首部 Protocol（协议号）字段固定取值为________。（填写阿拉伯数字）",
    placeholder: "输入数字协议号",
    displayAnswer: "89",
    acceptedAnswers: ["89"],
    explanation: "牢记四大高频 IP 协议号：ICMP = 1，TCP = 6，UDP = 17，OSPF = 89。"
  },
  {
    id: "Q120",
    module: "M3",
    type: "fill",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为HedEx核验",
    stem: "在华为路由器上修改 OSPF 进程的 Router ID 后，为了使新的 Router ID 立即生效，必须在用户视图下执行命令：________ ospf process。（填写缺失的单个英文命令动词）",
    placeholder: "输入英文动词",
    displayAnswer: "reset",
    acceptedAnswers: ["reset"],
    explanation: "在用户视图执行 reset ospf process 并输入 Y 确认重启 OSPF 进程，修改后的 Router ID 方可生效。"
  },
  {
    id: "Q121",
    module: "M3",
    type: "fill",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "华为教材核验",
    stem: "在华为设备路由表中，静态路由（Static）默认的协议优先级（Preference）数值为________。（填写阿拉伯数字）",
    placeholder: "输入优先级数字",
    displayAnswer: "60",
    acceptedAnswers: ["60"],
    explanation: "华为默认优先级速记：直连 0、OSPF 内部 10、IS-IS 15、静态 60、RIP 100、OSPF 外部 150、BGP 255。"
  },
  {
    id: "Q122",
    module: "M3",
    type: "fill",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "RFC 4632验算",
    stem: "某企业获得 192.168.10.0/26 子网用于办公终端分配，该子网的直接广播地址是________。（填写完整点分十进制 IP）",
    placeholder: "例如：192.168.10.xxx",
    displayAnswer: "192.168.10.63",
    acceptedAnswers: ["192.168.10.63"],
    explanation: "/26 块大小为 2^(32-26) = 64，网段范围 192.168.10.0 ~ 192.168.10.63，首地址 .0 为网络地址，末地址 192.168.10.63 为广播地址。"
  },
  {
    id: "Q123",
    module: "M4",
    type: "fill",
    difficulty: "基础",
    v2Tag: "V2.0核心",
    sourceTrust: "RFC 4251+V2.0大纲核验",
    stem: "SSH（华为设备称为 STelnet）加密远程登录协议默认使用的服务器端 TCP 知名端口号为________。（填写阿拉伯数字）",
    placeholder: "输入端口号",
    displayAnswer: "22",
    acceptedAnswers: ["22"],
    explanation: "SSH/STelnet 使用 TCP 22 端口，Telnet 使用 TCP 23 端口。"
  },
  {
    id: "Q124",
    module: "M4",
    type: "fill",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "华为HedEx核验",
    stem: "在华为设备配置基本 ACL 规则时，若需要精确匹配单个主机 IP 地址 10.1.1.5，则 source 参数后填写的通配符掩码（反掩码）应为________。（填写点分十进制）",
    placeholder: "例如：0.0.0.x",
    displayAnswer: "0.0.0.0",
    acceptedAnswers: ["0.0.0.0"],
    explanation: "ACL 通配符掩码中 0 代表严格匹配、1 代表任意忽略。精确匹配单个主机 32 位全相同，故通配符掩码为 0.0.0.0。"
  },
  {
    id: "Q125",
    module: "M5",
    type: "fill",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+RFC 7348核验",
    stem: "在数据中心 DCN 3.0 架构中，为了突破传统 VLAN 仅 4096 个租户的限制，普遍采用________大二层网络虚拟化技术，其 24 bit 标识符支持多达 1600 万级逻辑租户隔离。（填写英文大写缩写）",
    placeholder: "输入英文技术缩写",
    displayAnswer: "VXLAN",
    acceptedAnswers: ["vxlan"],
    explanation: "VXLAN（Virtual eXtensible Local Area Network）采用 MAC-in-UDP 封装和 24 bit VNI，是现代云数据中心核心 Overlay 技术。"
  },
  {
    id: "Q126",
    module: "M6",
    type: "fill",
    difficulty: "中等",
    v2Tag: "V2.0核心",
    sourceTrust: "华为WLAN官方教材核验",
    stem: "在 WLAN 三层旁挂组网中，FIT AP 与 WAC 不在同一网段，为使 AP 获取 IP 后能自动获知 WAC 的管理 IP 地址并完成发现，通常需要在 DHCP 服务器地址池中配置 Option ________。（填写阿拉伯数字）",
    placeholder: "输入 Option 编号数字",
    displayAnswer: "43",
    acceptedAnswers: ["43", "option 43", "option43"],
    explanation: "DHCP Option 43（厂商自定义选项）专门用于三层组网场景下向 FIT AP 下发 WAC 控制器 IP 列表。"
  },
  {
    id: "Q127",
    module: "M7",
    type: "fill",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "RFC 6242+V2.0官方大纲核验",
    stem: "新一代网络自动化配置协议 NETCONF 默认运行在 SSH 安全传输通道之上，其 IANA 标准分配的 TCP 端口号为________。（填写阿拉伯数字）",
    placeholder: "输入端口号",
    displayAnswer: "830",
    acceptedAnswers: ["830"],
    explanation: "RFC 6242 规定 NETCONF over SSH 的默认 TCP 端口号为 830。"
  },
  {
    id: "Q128",
    module: "M7",
    type: "fill",
    difficulty: "基础",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为自动化教材核验",
    stem: "HCIA-Datacom V2.0 新增的网络自动化运维实验中，使用 Python 的________第三方库替代已淘汰的 telnetlib，通过 SSH 协议远程登录华为设备并执行巡检命令。（填写英文库名）",
    placeholder: "输入 Python 库名",
    displayAnswer: "paramiko",
    acceptedAnswers: ["paramiko"],
    explanation: "Paramiko 是 Python 中遵循 SSHv2 协议的主流库，用于加密连接网络设备、自动下发指令与采集配置。"
  },

  // ==================== 全模块官方题型：交互式拖拽题 (drag, Q129 - Q138, 共 10 题) ====================
  // --- 流程排序类 (dragMode: "order", 5 题) ---
  {
    id: "Q129",
    module: "M3",
    type: "drag",
    dragMode: "order",
    difficulty: "高频易错",
    v2Tag: "V2.0核心",
    sourceTrust: "RFC 2328+H12-811考场拖拽真题模型",
    stem: "【流程排序拖拽题】请将 OSPF 路由器从初始启动到成功建立完全邻接（LSDB 同步完成）所经历的 7 个状态机，按**从先到后**的正确顺序拖拽排列：",
    items: [
      { id: "s1", label: "Down（初始关闭状态，未收到任何 Hello）" },
      { id: "s2", label: "Init（已收到对端 Hello，但未见本机 Router ID）" },
      { id: "s3", label: "2-Way（双向通信建立，邻居关系达成并选举 DR/BDR）" },
      { id: "s4", label: "ExStart（交换空 DD 报文选举 Master/Slave 主从关系）" },
      { id: "s5", label: "Exchange（互发携带 LSA 摘要的 DD 报文）" },
      { id: "s6", label: "Loading（通过 LSR/LSU/LSAck 请求并同步完整 LSA）" },
      { id: "s7", label: "Full（LSDB 完全同步，邻接关系建立成功）" }
    ],
    correctOrder: ["s1", "s2", "s3", "s4", "s5", "s6", "s7"],
    explanation: "OSPF 状态机铁律：Down → Init → 2-Way → ExStart → Exchange → Loading → Full。特别注意 ExStart（选主从）一定在 Exchange（换摘要）之前！"
  },
  {
    id: "Q130",
    module: "M3",
    type: "drag",
    dragMode: "order",
    difficulty: "基础",
    v2Tag: "V2.0核心",
    sourceTrust: "RFC 2131+H12-811考场拖拽真题模型",
    stem: "【流程排序拖拽题】一台新接入局域网的主机通过 DHCP 动态获取 IPv4 地址（DORA 过程），请按**报文交互的先后顺序**拖拽排列以下四个步骤：",
    items: [
      { id: "d1", label: "客户端广播发送 DHCP Discover（寻找可用服务器）" },
      { id: "d2", label: "服务器回复 DHCP Offer（提供预分配 IP 与网络参数）" },
      { id: "d3", label: "客户端广播发送 DHCP Request（正式请求选用其中一台服务器）" },
      { id: "d4", label: "服务器回复 DHCP ACK（确认分配并下发最终租期配置）" }
    ],
    correctOrder: ["d1", "d2", "d3", "d4"],
    explanation: "经典 DORA 记忆法：Discover（广播）→ Offer → Request（广播，以便通知未中选的其他 DHCP 服务器回收预分配地址）→ ACK。"
  },
  {
    id: "Q131",
    module: "M6",
    type: "drag",
    dragMode: "order",
    difficulty: "中等",
    v2Tag: "V2.0核心",
    sourceTrust: "华为WLAN官方教材+考场拖拽模型",
    stem: "【流程排序拖拽题】请将企业园区网中 FIT AP（瘦 AP）从上电启动到正常发射无线信号提供业务的上线流程，按**正确先后顺序**排列：",
    items: [
      { id: "w1", label: "AP 通过 DHCP 获取管理 IP 地址（三层含 Option 43）" },
      { id: "w2", label: "Discovery 阶段：AP 发送发现请求寻找目标 WAC 控制器" },
      { id: "w3", label: "建立 CAPWAP 隧道并完成 AP 接入认证（MAC/SN 认证）" },
      { id: "w4", label: "软件版本校验与升级（若 AP 版本与 WAC 不一致）" },
      { id: "w5", label: "WAC 下发 VAP 业务配置，AP 发射 SSID 并维持隧道保活" }
    ],
    correctOrder: ["w1", "w2", "w3", "w4", "w5"],
    explanation: "FIT AP 上线五步逻辑环环相扣：先有 IP → 才能发现 WAC → 建 CAPWAP 隧道并认证 → 统一软件版本 → 最后下发业务模板上线放号。"
  },
  {
    id: "Q132",
    module: "M3",
    type: "drag",
    dragMode: "order",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为HedEx路由优先级标准",
    stem: "【优先级排序拖拽题】华为路由器收到去往同一目的网段、掩码长度完全相同的路由，请将以下 5 种路由来源按**默认优先级从最高（最优先）到最低**排列：",
    items: [
      { id: "r1", label: "Direct 直连路由（默认优先级 0）" },
      { id: "r2", label: "OSPF 内部路由（默认优先级 10）" },
      { id: "r3", label: "IS-IS 路由（默认优先级 15）" },
      { id: "r4", label: "Static 静态路由（默认优先级 60）" },
      { id: "r5", label: "OSPF ASE 外部路由（默认优先级 150）" }
    ],
    correctOrder: ["r1", "r2", "r3", "r4", "r5"],
    explanation: "华为设备协议优先级数值越小越优先：Direct(0) > OSPF内部(10) > IS-IS(15) > Static(60) > OSPF外部(150) > BGP(255)。"
  },
  {
    id: "Q133",
    module: "M7",
    type: "drag",
    dragMode: "order",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+Paramiko自动化实验核验",
    stem: "【代码逻辑排序拖拽题】请将使用 Python Paramiko 库自动 SSH 登录华为路由器并采集 `display version` 信息的关键步骤，按**正确执行先后顺序**排列：",
    items: [
      { id: "p1", label: "创建客户端对象：ssh = paramiko.SSHClient()" },
      { id: "p2", label: "设置主机公钥策略：ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())" },
      { id: "p3", label: "建立加密连接：ssh.connect(ip, port=22, username, password)" },
      { id: "p4", label: "打开交互会话并下发指令：shell = ssh.invoke_shell(); shell.send('display version\\n')" },
      { id: "p5", label: "读取回显结果并关闭连接：output = shell.recv(65535); ssh.close()" }
    ],
    correctOrder: ["p1", "p2", "p3", "p4", "p5"],
    explanation: "必须先实例化 SSHClient 并设置 AutoAddPolicy，再 connect() 建连，建连成功后 invoke_shell() 收发指令，最后 close() 释放 VTY 会话。"
  },

  // --- 角色/协议配对类 (dragMode: "match", 5 题) ---
  {
    id: "Q134",
    module: "M1",
    type: "drag",
    dragMode: "match",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "OSI参考模型+H12-811考场拖拽模型",
    stem: "【层级配对拖拽题】请将右侧的典型协议或设备特征卡片，拖拽（或点击）匹配到左侧对应的 TCP/IP 对等模型层级中：",
    slots: [
      { id: "l1", prompt: "应用层（Application Layer）" },
      { id: "l2", prompt: "传输层（Transport Layer）" },
      { id: "l3", prompt: "网络层（Network Layer）" },
      { id: "l4", prompt: "数据链路层（Data Link Layer）" }
    ],
    cards: [
      { id: "c1", label: "HTTP / FTP / SSH / NETCONF / DHCP" },
      { id: "c2", label: "TCP（面向连接可靠）与 UDP（无连接低开销）" },
      { id: "c3", label: "IPv4 / IPv6 / ICMP / OSPF，路由器寻址转发" },
      { id: "c4", label: "Ethernet II / 802.1Q VLAN / MAC 地址，交换机转发帧" }
    ],
    correctMap: { l1: "c1", l2: "c2", l3: "c3", l4: "c4" },
    explanation: "牢记各层 PDU 与代表协议：数据链路层=帧/MAC/VLAN/STP；网络层=包/IP/ICMP/OSPF；传输层=段/TCP/UDP；应用层=HTTP/FTP/SSH/DHCP/SNMP/NETCONF。"
  },
  {
    id: "Q135",
    module: "M4",
    type: "drag",
    dragMode: "match",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "华为HedEx ACL规范",
    stem: "【编号配对拖拽题】请将右侧的华为 ACL 编号范围及典型匹配字段，正确拖拽配对到左侧的 ACL 类型中：",
    slots: [
      { id: "a1", prompt: "基本 ACL（Basic ACL）" },
      { id: "a2", prompt: "高级 ACL（Advanced ACL）" },
      { id: "a3", prompt: "二层 ACL（Layer 2 ACL）" }
    ],
    cards: [
      { id: "ac1", label: "编号 2000~2999，仅基于源 IP、分片信息与时间段匹配" },
      { id: "ac2", label: "编号 3000~3999，可基于源目 IP、协议类型、TCP/UDP 端口五元组匹配" },
      { id: "ac3", label: "编号 4000~4999，基于源目 MAC 地址、VLAN ID、以太帧类型匹配" }
    ],
    correctMap: { a1: "ac1", a2: "ac2", a3: "ac3" },
    explanation: "华为设备 ACL 编号段：2000-2999 基本 ACL，3000-3999 高级 ACL，4000-4999 二层 ACL。"
  },
  {
    id: "Q136",
    module: "M5",
    type: "drag",
    dragMode: "match",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+华为DCN教材核验",
    stem: "【架构演进配对拖拽题】请将右侧的数据中心网络核心技术特征，准确拖拽匹配到左侧对应的数据中心演进阶段或关键技术名称中：",
    slots: [
      { id: "dc1", prompt: "DCN 1.0 传统架构" },
      { id: "dc2", prompt: "DCN 2.0 跨设备聚合架构" },
      { id: "dc3", prompt: "DCN 3.0 现代云数据中心架构" },
      { id: "dc4", prompt: "智算无损流控技术（PFC）" }
    ],
    cards: [
      { id: "dcc1", label: "STP 破环 + VRRP 主备网关，冗余链路阻塞导致带宽利用率低" },
      { id: "dcc2", label: "M-LAG 双归接入，控制面独立可分批升级，但东西向三层扩展受限" },
      { id: "dcc3", label: "Spine-Leaf 全互联 + VXLAN（24 bit VNI），等距低时延与千万级租户隔离" },
      { id: "dcc4", label: "IEEE 802.1Qbb 按 8 个优先级独立逐跳发送 Pause 反压，实现零丢包" }
    ],
    correctMap: { dc1: "dcc1", dc2: "dcc2", dc3: "dcc3", dc4: "dcc4" },
    explanation: "这四项完整概括了 HCIA-Datacom V2.0 第 5 章数据中心网络基础的全部高频核心考点。"
  },
  {
    id: "Q137",
    module: "M7",
    type: "drag",
    dragMode: "match",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "V2.0官方大纲+RFC标准核验",
    stem: "【运维协议配对拖拽题】请将右侧的传输层承载方式与数据编码特征，正确匹配到左侧对应的网络管理与自动化协议中：",
    slots: [
      { id: "m1", prompt: "SNMPv3" },
      { id: "m2", prompt: "NETCONF" },
      { id: "m3", prompt: "RESTCONF" },
      { id: "m4", prompt: "Paramiko（Python）" }
    ],
    cards: [
      { id: "mc1", label: "基于 UDP 161/162，支持身份认证与加密的传统网管协议" },
      { id: "mc2", label: "基于 SSH（TCP 830），使用 XML 编码与 YANG 模型支持事务提交回滚" },
      { id: "mc3", label: "基于 HTTP/HTTPS，使用 RESTful 动词与 JSON/XML 操作 YANG 数据" },
      { id: "mc4", label: "基于 SSHv2（TCP 22）的 Python 库，替代 telnetlib 实现脚本自动巡检" }
    ],
    correctMap: { m1: "mc1", m2: "mc2", m3: "mc3", m4: "mc4" },
    explanation: "准确区分 SNMPv3、NETCONF、RESTCONF 与 Paramiko 的协议栈和数据格式，是 V2.0 第 7 章拿满 10% 分值的关键。"
  },
  {
    id: "Q138",
    module: "M2",
    type: "drag",
    dragMode: "match",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "IEEE 802.1w+华为HedEx核验",
    stem: "【端口角色配对拖拽题】请将右侧 RSTP 协议中各端口角色的准确定义，拖拽匹配到左侧的端口名称中：",
    slots: [
      { id: "p1", prompt: "Root Port（根端口）" },
      { id: "p2", prompt: "Designated Port（指定端口）" },
      { id: "p3", prompt: "Alternate Port（替代端口）" },
      { id: "p4", prompt: "Backup Port（备份端口）" }
    ],
    cards: [
      { id: "pc1", label: "非根桥上到达根桥路径开销最优的唯一转发端口" },
      { id: "pc2", label: "每条链路上负责向下游转发最优配置 BPDU 的端口（根桥所有口均是）" },
      { id: "pc3", label: "根端口的备份，收到其他交换机发来的更优 BPDU，RP 失效可秒切" },
      { id: "pc4", label: "指定端口的备份，收到本交换机自己发出的 BPDU，不能替代根端口" }
    ],
    correctMap: { p1: "pc1", p2: "pc2", p3: "pc3", p4: "pc4" },
    explanation: "区分 Alternate（根端口备份，学习来自其他网桥的更优 BPDU）和 Backup（指定端口备份，学习来自本机另一端口的 BPDU）是 RSTP 必考核心。"
  }
];
