// HCIA-Datacom V2.0 (H12-811) 交叉验证题库 Part 1：M1 ~ M4（Q001 - Q074）
window.HCIA_QUESTIONS_PART1 = [
  // ==================== M1: 数据通信网络基础 (10%) ====================
  {
    id: "Q001",
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "路由器工作在 OSI 参考模型的哪一层？",
    options: [
      { key: "A", text: "数据链路层" },
      { key: "B", text: "传输层" },
      { key: "C", text: "网络层" },
      { key: "D", text: "应用层" }
    ],
    answer: "C",
    explanation: "路由器工作在 OSI 七层模型的第 3 层（网络层），依据 IP 地址与路由表实现跨网段的数据包寻址与转发，同时隔离广播域。"
  },
  {
    id: "Q002",
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "如果应用层协议为 Telnet，那么其对应的 IPv4 首部中 Protocol（协议）字段取值为多少？",
    options: [
      { key: "A", text: "23" },
      { key: "B", text: "17" },
      { key: "C", text: "6" },
      { key: "D", text: "1" }
    ],
    answer: "C",
    explanation: "Telnet 基于传输层 TCP 协议（知名端口 23），而 IPv4 首部 Protocol 字段标识的是上层传输层协议：TCP = 6，UDP = 17，ICMP = 1，OSPF = 89。切勿将端口号 23 与 IP 协议号 6 混淆。"
  },
  {
    id: "Q003",
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 791核验",
    stem: "一个 IPv4 数据包首部长度字段表示 20B，总长度字段为 1500B，则此数据包携带的有效载荷（数据部分）长度为多少？",
    options: [
      { key: "A", text: "20B" },
      { key: "B", text: "1520B" },
      { key: "C", text: "1480B" },
      { key: "D", text: "1500B" }
    ],
    answer: "C",
    explanation: "IPv4 总长度（Total Length）= 首部长度（Header Length）+ 有效载荷长度（Payload）。因此有效载荷 = 1500B - 20B = 1480B。"
  },
  {
    id: "Q004",
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 791核验",
    stem: "下列哪一个数值不可能是合法的 IPv4 数据包首部长度？",
    options: [
      { key: "A", text: "20B" },
      { key: "B", text: "32B" },
      { key: "C", text: "60B" },
      { key: "D", text: "64B" }
    ],
    answer: "D",
    explanation: "IPv4 首部 IHL 字段占 4 bit，最大值为 15（二进制 1111），单位为 4 字节，因此首部长度最小 20B（无选项）、最大 15×4 = 60B，且必为 4B 的整数倍。64B 超出上限，不可能出现。"
  },
  {
    id: "Q005",
    module: "M1",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "华为云山OS官方文档核验",
    stem: "在华为新一代 YunShan OS（云山操作系统）默认的两阶段配置生效模式下，管理员在系统视图修改配置但尚未执行 commit 时，命令行提示符会发生什么变化？",
    options: [
      { key: "A", text: "由 <HUAWEI> 变为 [HUAWEI]" },
      { key: "B", text: "提示符中的波浪号 ~ 变为星号 *（如 [*HUAWEI]）" },
      { key: "C", text: "提示符中的 # 变为 $" },
      { key: "D", text: "提示符保持不变，配置回车立即写入运行库" }
    ],
    answer: "B",
    explanation: "云山 OS 默认采用两阶段生效模式：进入系统视图后提示符为 [~HUAWEI]；执行修改命令后配置暂存于候选数据库，提示符变为 [*HUAWEI] 提醒管理员存在未提交配置；执行 commit 后配置下发至运行数据库，提示符恢复为 [~HUAWEI]。"
  },
  {
    id: "Q006",
    module: "M1",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "华为云山OS官方文档核验",
    stem: "在支持两阶段提交的华为网络设备上，如果管理员希望像传统设备一样每敲入一条配置命令回车后就立即生效，应当在用户视图执行哪条命令进入系统视图？",
    options: [
      { key: "A", text: "system-view commit" },
      { key: "B", text: "system-view immediately" },
      { key: "C", text: "configure terminal" },
      { key: "D", text: "system-view fast" }
    ],
    answer: "B",
    explanation: "执行 system-view 默认进入两阶段生效模式（需手动 commit）；执行 system-view immediately 则进入立即生效模式，命令通过语法检查后回车即刻生效。"
  },
  {
    id: "Q007",
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "某网络工程师在华为设备命令行输入命令时，终端提示如下报错信息，该提示说明出现了什么问题？",
    codeBlock: "Error: Unrecognized command found at '^' position.",
    options: [
      { key: "A", text: "输入命令不完整" },
      { key: "B", text: "没有查找到该关键字（命令拼写错误或当前视图无此命令）" },
      { key: "C", text: "输入命令缩写不明确" },
      { key: "D", text: "参数取值范围错误" }
    ],
    answer: "B",
    explanation: "Unrecognized command 表示在 '^' 指示的位置未识别到合法关键字（常见于拼错单词或在错误视图下输入命令）；命令不完整提示 Incomplete command；缩写有歧义提示 Ambiguous command。"
  },
  {
    id: "Q008",
    module: "M1",
    type: "multiple",
    difficulty: "高频易错",
    v2Tag: "勘误修正",
    sourceTrust: "多源交叉勘误+IEEE 802.3/RFC 826核验",
    stem: "如果一个以太网数据帧的 Length/Type 字段取值为 0x0806，则下列说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "此数据帧的源 MAC 地址一定不是 FFFF-FFFF-FFFF" },
      { key: "B", text: "此数据帧为 IEEE 802.3 帧" },
      { key: "C", text: "此数据帧为 Ethernet II 帧" },
      { key: "D", text: "此数据帧的目的 MAC 地址有可能是 FFFF-FFFF-FFFF" }
    ],
    answer: ["A", "C", "D"],
    explanation: "Type=0x0806（大于 0x0600 即 1536）表示 Ethernet II 帧且上层载荷为 ARP 协议（C 对，B 错）。任何数据帧的源 MAC 只能是发送网卡的单播 MAC，绝不可能是广播 MAC（A 对）。ARP 请求帧采用二层广播发送，其目的 MAC 正是 FFFF-FFFF-FFFF，ARP 应答为单播，因此目的 MAC“有可能”是 FFFF-FFFF-FFFF（D 对）。",
    errataNote: "公开博客（如某 2026 新版题库帖）曾漏抄选项 D 仅标 AC，经 RFC 826 与华为教材交叉核验，正确答案为 ACD。"
  },
  {
    id: "Q009",
    module: "M1",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "关于传输层协议 TCP 和 UDP，以下说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "UDP 适合传输对时延敏感的流量，并依据首部序列号字段进行报文重组" },
      { key: "B", text: "知名端口号（Well-known Ports）范围为 0~1023" },
      { key: "C", text: "UDP 使用 SYN 和 ACK 标志位建立可靠连接" },
      { key: "D", text: "TCP 连接的建立需要三次握手，连接终止通常需要四次挥手" }
    ],
    answer: ["B", "D"],
    explanation: "UDP 首部仅 8 字节（源端口、目的端口、长度、校验和），没有序列号字段，也没有 SYN/ACK 标志位，A、C 错误；知名端口范围确为 0~1023，TCP 采用三次握手建连与四次挥手断连，B、D 正确。"
  },
  {
    id: "Q010",
    module: "M1",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 5227核验",
    stem: "关于免费 ARP（Gratuitous ARP），下面说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "免费 ARP 报文的格式与普通 ARP 应答报文的格式相同" },
      { key: "B", text: "免费 ARP 可以用于检测局域网内是否存在 IP 地址冲突" },
      { key: "C", text: "免费 ARP 可以用于通告新 MAC 地址，刷新其他设备的 ARP 缓存" },
      { key: "D", text: "免费 ARP 报文使用 ARP 请求格式，且源 IP 与目的 IP 均为本机 IP" }
    ],
    answer: ["B", "C", "D"],
    explanation: "免费 ARP 本质上是特殊的 ARP Request（请求报文），其 Sender IP 和 Target IP 均填写本机 IP 地址，广播发送以探测地址冲突并更新局域网内其他主机的 ARP 表。"
  },
  {
    id: "Q011",
    module: "M1",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "网络管理员在主机上使用 ping 命令测试远程网络连通性时，过程中可能会使用到下列哪些协议？（多选）",
    options: [
      { key: "A", text: "ICMP" },
      { key: "B", text: "UDP" },
      { key: "C", text: "TCP" },
      { key: "D", text: "ARP" }
    ],
    answer: ["A", "D"],
    explanation: "Ping 命令基于网络层 ICMP（Echo Request / Echo Reply）工作；在封装以太网帧发往同网段目标或默认网关时，若本地 ARP 表无记录，会先触发 ARP 解析下一跳 MAC 地址。整个过程不涉及传输层 TCP/UDP。"
  },
  {
    id: "Q012",
    module: "M1",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "如果传输层协议为 UDP，则 IPv4 网络层首部中的 Protocol 字段取值为 6。",
    answer: false,
    explanation: "错误。IPv4 首部 Protocol 字段中，6 表示 TCP，17 才表示 UDP。"
  },
  {
    id: "Q013",
    module: "M1",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+华为教材核验",
    stem: "路由器在正常进行三层数据包转发（不开启 NAT）时，需要修改数据包中的目的 IP 地址。",
    answer: false,
    explanation: "错误。路由器逐跳转发时只重新封装数据链路层的源 MAC 和目的 MAC，并将 IPv4 首部 TTL 减 1 重算校验和，不会修改源 IP 与目的 IP（除非配置了 NAT）。"
  },
  {
    id: "Q014",
    module: "M1",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "V2.0新增",
    sourceTrust: "华为云山OS官方文档核验",
    stem: "在华为云山 OS（YunShan OS）两阶段生效模式下，执行 display interface brief 等查询类命令同样需要先输入 commit 才能看到输出结果。",
    answer: false,
    explanation: "错误。在两阶段生效模式下，查询类命令（display）、维护类命令及进入已存在的物理接口视图都不需要执行 commit，直接生效或返回结果。"
  },

  // ==================== M2: 以太网技术基础 (20%) ====================
  {
    id: "Q015",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "以太网光接口只能工作在以下哪种双工模式？",
    options: [
      { key: "A", text: "全双工" },
      { key: "B", text: "半双工" },
      { key: "C", text: "单工" },
      { key: "D", text: "仅支持 CSMA/CD 冲突检测模式" }
    ],
    answer: "A",
    explanation: "光纤接口收发使用独立光路（双纤或波分复用），不存在电信号碰撞，因此以太网光接口只能工作在全双工模式。"
  },
  {
    id: "Q016",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "当二层交换机收到一个目的 MAC 地址在自身 MAC 地址表中查询不到的单播数据帧时，交换机将如何处理该帧？",
    options: [
      { key: "A", text: "向除接收端口外、属于同一 VLAN 的所有其他端口泛洪该帧" },
      { key: "B", text: "向源设备发送目标不可达 ICMP 消息" },
      { key: "C", text: "直接丢弃该未知单播帧" },
      { key: "D", text: "先发送 ARP 请求学习该 MAC 地址" }
    ],
    answer: "A",
    explanation: "交换机对未知单播帧的标准转发动作是泛洪（Flooding）：向同 VLAN 内除入接口之外的所有处于转发状态的端口复制发送。"
  },
  {
    id: "Q017",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802.1w核验",
    stem: "在 RSTP 协议中，当非根交换机的根端口（Root Port）失效时，以下哪种端口可以快速转换为新的根端口并立即进入转发状态？",
    options: [
      { key: "A", text: "Backup 端口" },
      { key: "B", text: "Edge 端口" },
      { key: "C", text: "Designated 端口" },
      { key: "D", text: "Alternate 端口" }
    ],
    answer: "D",
    explanation: "RSTP 定义了两种替代堵塞角色：Alternate 端口是根端口（RP）的备份，RP 故障时可秒级切换为新 RP；Backup 端口是指定端口（DP）的备份，不能替代根端口。"
  },
  {
    id: "Q018",
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802.1D核验",
    stem: "四台交换机运行传统 STP 协议且所有定时器均为默认值。当根交换机某条直连链路出现非直连故障（间接故障，导致上游不再发送配置 BPDU）时，下游被阻塞的端口大约需要多久才能重新收敛进入 Forwarding 状态？",
    options: [
      { key: "A", text: "约 15 秒" },
      { key: "B", text: "约 30 秒" },
      { key: "C", text: "约 50 秒" },
      { key: "D", text: "约 2 秒" }
    ],
    answer: "C",
    explanation: "间接故障时，阻塞端口需先等待旧 BPDU 老化超时（Max Age = 20s），随后经历 Listening（15s）和 Learning（15s）两个转发延迟阶段，总耗时约 20 + 15 + 15 = 50 秒。"
  },
  {
    id: "Q019",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "传统 STP 协议中，下游交换机在感知到网络拓扑发生变化后，向上游设备发送哪种报文以逐跳通知根桥？",
    options: [
      { key: "A", text: "TCA 报文" },
      { key: "B", text: "TC 报文" },
      { key: "C", text: "配置 BPDU" },
      { key: "D", text: "TCN BPDU" }
    ],
    answer: "D",
    explanation: "下游交换机向根端口上游发送 TCN BPDU（拓扑变更通知）；上游收到后回送 TCA 置位的配置 BPDU 确认，并继续向根桥转发 TCN；根桥收到后向全网泛洪 TC 置位的配置 BPDU，将 MAC 地址表老化时间缩短为 15s。"
  },
  {
    id: "Q020",
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "交换机 SWA 运行 RSTP，管理员将连接主机的 G0/0/3 端口配置为 Edge Port（边缘端口）。随后有人拔掉主机并将一台交换机接入 G0/0/3，以下描述正确的是？",
    options: [
      { key: "A", text: "SWA 的 G0/0/3 端口收到 BPDU 后，会丧失边缘端口属性并参与 RSTP 运算" },
      { key: "B", text: "SWA 的 G0/0/3 端口会自动进入 Error-Down 并永久关闭" },
      { key: "C", text: "SWA 的 G0/0/3 端口会静默丢弃 BPDU 并保持边缘端口状态" },
      { key: "D", text: "整个网络将立刻发生广播风暴，RSTP 无法处理" }
    ],
    answer: "A",
    explanation: "缺省未开启 BPDU 保护（stp bpdu-protection）时，边缘端口一旦收到 BPDU，立即退化为普通 RSTP 端口并重新参与生成树计算，防止接错交换机引入环路。只有显式配置了 BPDU 保护后才会自动关闭端口。"
  },
  {
    id: "Q021",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "以下关于华为交换机 Hybrid 类型端口的说法中，正确的是哪一项？",
    options: [
      { key: "A", text: "Hybrid 端口不需要配置 PVID" },
      { key: "B", text: "Hybrid 端口只能接收携带 VLAN Tag 的数据帧" },
      { key: "C", text: "Hybrid 端口发送数据帧时必须携带 VLAN Tag" },
      { key: "D", text: "Hybrid 端口可以在出方向灵活指定多个 VLAN 的帧剥离 Tag 发送" }
    ],
    answer: "D",
    explanation: "Hybrid 是华为交换机默认端口类型，有默认 PVID=1，通过 port hybrid untagged vlan 可让多个 VLAN 的帧出端口时剥离标签，既可连主机也可连交换机。"
  },
  {
    id: "Q022",
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "关于 LACP（链路聚合控制协议）模式的以太网链路聚合，以下说法正确的是？",
    options: [
      { key: "A", text: "LACP 模式下不能手工限制最大活动端口数量" },
      { key: "B", text: "LACP 模式下最多只能配置 4 个活动端口" },
      { key: "C", text: "LACP 模式下两端设备通过交互 LACPDU 报文动态协商活动链路" },
      { key: "D", text: "LACP 模式下所有加入聚合组的物理接口无论数量多少都必然同时转发业务流量" }
    ],
    answer: "C",
    explanation: "LACP 模式下两端互发 LACPDU 报文选举主动端（系统优先级越小越优）并协商活动接口与备份接口；支持 max active-linknumber 设置活动口上限，允许 M:N 链路冗余备份。"
  },
  {
    id: "Q023",
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "两台主机分别位于 VLAN 10（主机 A）和 VLAN 20（主机 B），通过单臂路由实现互通。路由器 RTA 的子接口 G0/0/1.1 终结 VLAN 10，G0/0/1.2 终结 VLAN 20。当 G0/0/1.2 收到主机 B 发往主机 A 的数据帧时，RTA 将如何处理 VLAN 标签？",
    options: [
      { key: "A", text: "RTA 丢弃该数据帧" },
      { key: "B", text: "保留 VLAN 20 标签，直接从 G0/0/1.1 转发出去" },
      { key: "C", text: "删除 VLAN 20 标签后，以不带标签的形式从 G0/0/1.1 发送出去" },
      { key: "D", text: "先剥离 VLAN 20 标签，三层查路由后重新打上 VLAN 10 标签从 G0/0/1.1 发出" }
    ],
    answer: "D",
    explanation: "单臂路由子接口配置了 dot1q termination vid：入方向剥离 VLAN 20 标签进行三层 IP 路由查找，命中直连路由 G0/0/1.1 后，出方向重新封装 VLAN 10 的 802.1Q 标签送回交换机 Trunk 口。"
  },
  {
    id: "Q024",
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "某台交换机查看 MAC 地址表输出如下，关于该表项说法正确的是哪一项？",
    codeBlock: "MAC Address      VLAN/VSI   Learned-From   Type\n5489-9811-0b49   10         GE0/0/1        static\n5489-9885-18a8   10         -              blackhole\n5489-989d-1d30   10         GE0/0/2        dynamic",
    options: [
      { key: "A", text: "5489-9885-18a8 缺少端口信息，说明交换机出现硬件故障" },
      { key: "B", text: "MAC 地址表中的所有条目都是交换机自动动态学习得到的" },
      { key: "C", text: "交换机保存配置并重启后，5489-9811-0b49 必须重新动态学习" },
      { key: "D", text: "交换机收到源 MAC 或目的 MAC 为 5489-9885-18a8 的数据帧都会将其丢弃" }
    ],
    answer: "D",
    explanation: "blackhole 为手工配置的黑洞 MAC 表项，不关联出接口，交换机收到源 MAC 或目的 MAC 命中黑洞表项的报文均直接丢弃；static 静态表项保存重启后不丢失。"
  },
  {
    id: "Q025",
    module: "M2",
    type: "multiple",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802规范核验",
    stem: "以下哪些 MAC 地址不能作为主机网卡的单播 MAC 地址使用？（多选）",
    options: [
      { key: "A", text: "00-02-03-04-05-06" },
      { key: "B", text: "02-03-04-05-06-07" },
      { key: "C", text: "01-02-03-04-05-06" },
      { key: "D", text: "03-04-05-06-07-08" }
    ],
    answer: ["C", "D"],
    explanation: "MAC 地址第 1 字节最低有效位（I/G 位，即第 8 bit）为 0 表示单播，为 1 表示组播。判断速算：看第一个字节的第二个十六进制数——偶数（0,2,4,6,8,A,C,E）为单播；奇数（1,3,5,7,9,B,D,F）为组播。01 和 03 为奇数，属组播 MAC，不能做主机网卡地址。"
  },
  {
    id: "Q026",
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "关于华为交换机上的黑洞（Blackhole）MAC 地址表项，以下说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "保存配置后，系统复位或接口板重启不会丢失该表项" },
      { key: "B", text: "由管理员手工配置，表项不会老化" },
      { key: "C", text: "源 MAC 或目的 MAC 命中黑洞 MAC 的数据帧都会被丢弃" },
      { key: "D", text: "可用于防止非法用户接入或过滤指定攻击主机流量" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "黑洞 MAC 由手工配置且不老化，保存配置后重启依然生效，可丢弃源或目的为该 MAC 的报文，常用于防 MAC 泛洪与非法主机拦截。"
  },
  {
    id: "Q027",
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "在两台交换机相连且存在物理冗余环路的拓扑中，若均禁用了 STP 协议，当主机发送一个广播 ARP Request 帧后，网络中将会产生哪些严重问题？（多选）",
    options: [
      { key: "A", text: "两台交换机自动实现二层链路负载均衡" },
      { key: "B", text: "广播风暴导致交换机 CPU 利用率急剧飙升" },
      { key: "C", text: "网络中出现大量重复数据帧" },
      { key: "D", text: "交换机的 MAC 地址表发生频繁漂移（抖动）" }
    ],
    answer: ["B", "C", "D"],
    explanation: "二层无环路防护（禁用 STP）时，广播帧会无限循环泛洪，引发三大经典二层环路症状：广播风暴（耗尽带宽与 CPU）、MAC 地址表震荡漂移、重复数据帧。"
  },
  {
    id: "Q028",
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "关于以太网链路聚合（Eth-Trunk）配置规范，下列说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "Eth-Trunk 接口不能嵌套（不能把一个 Eth-Trunk 加入另一个 Eth-Trunk）" },
      { key: "B", text: "两台对接设备上的链路聚合模式（手工或 LACP）必须保持一致" },
      { key: "C", text: "GE（千兆）接口和 FE（百兆）接口不能加入同一个 Eth-Trunk" },
      { key: "D", text: "GE 电接口和 GE 光接口不能加入同一个 Eth-Trunk" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "加入同一 Eth-Trunk 的成员接口要求速率、双工模式、物理介质（光/电）完全一致，不可嵌套，且两端聚合模式需保持一致。"
  },
  {
    id: "Q029",
    module: "M2",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802.1w核验",
    stem: "RSTP 协议配置 BPDU 中的 Flags 字段利用了传统 STP 协议保留未使用的哪些关键标志位以实现快速收敛？（多选）",
    options: [
      { key: "A", text: "Proposal" },
      { key: "B", text: "TCA" },
      { key: "C", text: "TC" },
      { key: "D", text: "Agreement" }
    ],
    answer: ["A", "D"],
    explanation: "传统 STP 仅使用了 Flags 字段的最低位（TC）和最高位（TCA）；RSTP 启用了中间 6 位，其中 Proposal（bit 1）和 Agreement（bit 6）用于点对点链路的 P/A 快速握手收敛。"
  },
  {
    id: "Q030",
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "关于单臂路由（Router-on-a-Stick）实现 VLAN 间通信，下列说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "每个 VLAN 必须与路由器之间拉一条独立物理网线" },
      { key: "B", text: "交换机连接路由器的端口需配置为 Trunk 类型并放行相关 VLAN" },
      { key: "C", text: "路由器物理接口下需创建对应的逻辑子接口并配置 dot1q 终结" },
      { key: "D", text: "交换机与路由器之间仅需一条物理链路即可承载多个 VLAN 互通" }
    ],
    answer: ["B", "C", "D"],
    explanation: "单臂路由的核心价值正是通过一条物理 Trunk 链路搭配路由器多个逻辑子接口实现多 VLAN 间三层转发，无需每个 VLAN 一条物理线。"
  },
  {
    id: "Q031",
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "Trunk 类型的交换机端口既能发送携带 VLAN Tag 的数据帧，也能发送不带 VLAN Tag 的数据帧。",
    answer: true,
    explanation: "正确。Trunk 端口在出方向发送属于允许列表的帧时：如果该帧的 VLAN ID 等于端口 PVID，则剥离 Tag 发送（不带标签）；如果不等于 PVID，则保留 Tag 发送（带标签）。"
  },
  {
    id: "Q032",
    module: "M2",
    type: "boolean",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "交换机收到一个单播数据帧后，只要该帧的目的 MAC 地址在 MAC 地址表中能够查到，交换机就一定会把该帧从对应端口转发出去。",
    answer: false,
    explanation: "错误！存在两种例外情况：① 查到的出端口正好就是接收该帧的入端口（同一冲突域内通信，交换机直接丢弃以防回环）；② 该 MAC 匹配到了黑洞（Blackhole）表项，直接丢弃。"
  },
  {
    id: "Q033",
    module: "M2",
    type: "boolean",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "在 RSTP 协议中，Backup 端口可以在根端口失效时快速替换根端口进入转发状态。",
    answer: false,
    explanation: "错误。Backup 端口是指定端口（DP）的备份，Alternate 端口才是根端口（RP）的备份。"
  },
  {
    id: "Q034",
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "RSTP 中，Alternate 端口和 Backup 端口均处于 Discarding 状态，不能转发用户业务流量，但仍可接收和处理 BPDU 报文。",
    answer: true,
    explanation: "正确。Discarding 状态的端口不学习 MAC、不转发用户数据帧，但持续接收监听 BPDU 以感知拓扑变化。"
  },
  {
    id: "Q035",
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+IEEE 802.1D核验",
    stem: "缺省情况下，传统 STP 协议中的端口从 Disabled 状态迁移到 Forwarding 状态至少需要 30 秒。",
    answer: true,
    explanation: "正确。端口启动后从 Listening（15s）到 Learning（15s）再进入 Forwarding，需要经历 2 倍 Forward Delay = 30 秒。"
  },

  // ==================== M3: IP 技术基础 (25%) ====================
  {
    id: "Q036",
    module: "M3",
    type: "single",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+RFC 4632验算",
    stem: "网络管理员给某台主机分配的 IPv4 地址为 192.168.1.1/28，则该主机所在的子网中**还可以增加**多少台主机？",
    options: [
      { key: "A", text: "12" },
      { key: "B", text: "13" },
      { key: "C", text: "14" },
      { key: "D", text: "15" }
    ],
    answer: "B",
    explanation: "/28 的主机位为 32-28=4 位，总地址数 2^4 = 16，减去全 0 网络地址（192.168.1.0）和全 1 广播地址（192.168.1.15），可用主机地址共 14 个（.1 ~ .14）。题干问“还可以增加”多少台，减去已分配的 192.168.1.1，还剩 14 - 1 = 13 台！审题务必留心“还可以增加”。"
  },
  {
    id: "Q037",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+RFC 1918核验",
    stem: "主机配置以下哪个 IPv4 地址后，无法不经 NAT 直接在公网 Internet 上路由通信？",
    options: [
      { key: "A", text: "100.1.1.1" },
      { key: "B", text: "50.1.1.1" },
      { key: "C", text: "10.1.1.1" },
      { key: "D", text: "200.1.1.1" }
    ],
    answer: "C",
    explanation: "10.0.0.0/8 属于 RFC 1918 规定的 A 类私有地址，不能直接在公网路由，必须通过 NAT 转换为公网 IP 才能访问 Internet。"
  },
  {
    id: "Q038",
    module: "M3",
    type: "single",
    difficulty: "中等",
    v2Tag: "勘误修正",
    sourceTrust: "多源交叉勘误+CIDR验算",
    stem: "现有 10.24.0.0/24、10.24.1.0/24、10.24.2.0/24、10.24.3.0/24 四个连续子网，对它们进行**最精确（最长前缀）**的路由汇总，结果应为哪一个网段？",
    options: [
      { key: "A", text: "10.24.0.0/23" },
      { key: "B", text: "10.24.1.0/23" },
      { key: "C", text: "10.24.0.0/22" },
      { key: "D", text: "10.24.0.0/21" }
    ],
    answer: "C",
    explanation: "第 3 字节 0~3 的二进制分别是 00000000、00000001、00000010、00000011，前 6 位完全相同，加上前两字节 16 位共 22 位，故精确汇总为 10.24.0.0/22。/21 会多包含 10.24.4.0~7.0 四个无关网段，不精确。",
    errataNote: "SPOTO 历史题库 #95 将本题设为多选 CD，但工程及新版考纲考察“精确汇总”时唯一最优解为 10.24.0.0/22。"
  },
  {
    id: "Q039",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题核验",
    stem: "一台 Windows 主机开机后设置为自动获取 IP，但网络中找不到任何可用的 DHCP 服务器，那么该主机网卡可能会自动配置以下哪个 APIPA 地址？",
    options: [
      { key: "A", text: "127.0.0.1" },
      { key: "B", text: "169.254.2.33" },
      { key: "C", text: "255.255.255.255" },
      { key: "D", text: "0.0.0.0" }
    ],
    answer: "B",
    explanation: "当 Windows/macOS 客户端无法从 DHCP 获取地址时，会启用自动专用 IP 寻址（APIPA），从 169.254.0.0/16 网段随机选取一个链路本地 IP 地址。"
  },
  {
    id: "Q040",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "在华为设备的路由表中，存在多条去往同一目的网络、协议优先级和开销（Cost）均相同的路由，这些路由被称为什么？",
    options: [
      { key: "A", text: "等价路由（ECMP）" },
      { key: "B", text: "默认路由" },
      { key: "C", text: "浮动路由" },
      { key: "D", text: "次优路由" }
    ],
    answer: "A",
    explanation: "到达同一目的网段且 Preference 和 Cost 均相同的多条路由称为等价路由（Equal-Cost Multi-Path），路由器可基于流或包实现负载分担。"
  },
  {
    id: "Q041",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "关于直连路由（Direct Route），以下说法正确的是哪一项？",
    options: [
      { key: "A", text: "直连路由优先级低于 OSPF 动态路由" },
      { key: "B", text: "直连路由需要管理员手工指定目的网络和下一跳" },
      { key: "C", text: "直连路由默认优先级为 0，在所有路由协议中最高" },
      { key: "D", text: "直连路由优先级低于静态路由" }
    ],
    answer: "C",
    explanation: "只要三层接口配置了 IP 且物理/协议状态双 UP，路由器会自动生成直连路由，其默认优先级为 0（数值越小优先级越高），高于 OSPF(10) 和静态路由(60)。"
  },
  {
    id: "Q042",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+华为HedEx核验",
    stem: "在华为设备命令行界面中，以下哪条命令可以**仅查看**路由表中的静态路由条目？",
    options: [
      { key: "A", text: "display ip routing-table statistics" },
      { key: "B", text: "display ip routing-table verbose" },
      { key: "C", text: "display ip routing-table" },
      { key: "D", text: "display ip routing-table protocol static" }
    ],
    answer: "D",
    explanation: "display ip routing-table protocol <protocol-name> 可按路由协议过滤路由表，指定 static 即可仅显示静态路由。"
  },
  {
    id: "Q043",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "在华为设备上启用 OSPF 协议时，如果直接输入命令 ospf 而不指定进程号，系统默认创建的进程号是多少？",
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "1" },
      { key: "C", text: "10" },
      { key: "D", text: "100" }
    ],
    answer: "B",
    explanation: "华为设备支持 OSPF 多进程，进程号本地有效，默认缺省进程号为 1。"
  },
  {
    id: "Q044",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "OSPF 协议中，路由器收到对端发来的 LSU 报文后，使用哪种报文进行确认？",
    options: [
      { key: "A", text: "LSU" },
      { key: "B", text: "LSR" },
      { key: "C", text: "LSAck" },
      { key: "D", text: "DD" }
    ],
    answer: "C",
    explanation: "OSPF 5 种报文中，LSR 请求缺失 LSA，LSU 携带具体 LSA 泛洪更新，LSAck 专门用于对接收到的 LSU 报文进行可靠确认。"
  },
  {
    id: "Q045",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 2328核验",
    stem: "OSPF 协议在哪个邻居状态阶段交换空 DD 报文以选举主从（Master/Slave）关系？",
    options: [
      { key: "A", text: "2-Way" },
      { key: "B", text: "ExStart" },
      { key: "C", text: "Exchange" },
      { key: "D", text: "Loading" }
    ],
    answer: "B",
    explanation: "在 ExStart 状态下，两端路由器互相发送不含 LSA 摘要的空 DD 报文，比较 Router ID（越大越优）选举 Master 和 Slave，由 Master 控制后续 DD 序列号。"
  },
  {
    id: "Q046",
    module: "M3",
    type: "single",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+RFC 2328核验",
    stem: "在一个以太网广播网段中，三台路由器 RA、RB、RC 运行 OSPF（均在 Area 0）。其中 RA 接口优先级为 1，RB 和 RC 的接口优先级均手工配置为 0。当全网 OSPF 收敛稳定后，RB 和 RC 之间的邻居状态是什么？",
    options: [
      { key: "A", text: "Attempt" },
      { key: "B", text: "2-Way" },
      { key: "C", text: "Full" },
      { key: "D", text: "Init" }
    ],
    answer: "B",
    explanation: "接口优先级为 0 表示放弃参与 DR/BDR 选举，因此 RB 和 RC 均为 DRother。在广播型网络中，DRother 之间仅建立邻居关系，状态永久停留在 2-Way，不交换 LSDB（仅与 DR/BDR 建立 Full 邻接）。"
  },
  {
    id: "Q047",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 2328核验",
    stem: "缺省情况下，以太网广播网络中 OSPF 协议发送 Hello 报文的周期和 Dead 超时时间分别是多少？",
    options: [
      { key: "A", text: "10s / 40s" },
      { key: "B", text: "30s / 120s" },
      { key: "C", text: "5s / 20s" },
      { key: "D", text: "2s / 20s" }
    ],
    answer: "A",
    explanation: "广播（Broadcast）和点到点（P2P）网络默认 Hello = 10s、Dead = 40s（4 倍 Hello）；NBMA 和 P2MP 网络默认 Hello = 30s、Dead = 120s。"
  },
  {
    id: "Q048",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "以下哪个版本的 OSPF 协议专门用于支持 IPv6 网络？",
    options: [
      { key: "A", text: "OSPFv1" },
      { key: "B", text: "OSPFv2" },
      { key: "C", text: "OSPFv3" },
      { key: "D", text: "OSPFv4" }
    ],
    answer: "C",
    explanation: "OSPFv2（RFC 2328）用于 IPv4，OSPFv3（RFC 5340）用于 IPv6。"
  },
  {
    id: "Q049",
    module: "M3",
    type: "single",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 4291核验",
    stem: "IPv6 单播地址 2019::8:AB 对应的被请求节点组播地址（Solicited-Node Multicast Address）是什么？",
    options: [
      { key: "A", text: "FF02::1:FF08:AB" },
      { key: "B", text: "FF02::FF08:AB" },
      { key: "C", text: "FF02::1:FE08:AB" },
      { key: "D", text: "FF02::1:FF20:19" }
    ],
    answer: "A",
    explanation: "Solicited-Node 组播地址由固定 104 bit 前缀 FF02::1:FF00:0/104 拼接单播地址后 24 bit 构成。2019::0008:00AB 的最后 24 bit 为 08:00AB，拼接后省略前导零即 FF02::1:FF08:AB。"
  },
  {
    id: "Q050",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 8415核验",
    stem: "DHCPv6 客户端向 DHCPv6 服务器发送请求报文时，使用的目的 UDP 端口号是多少？",
    options: [
      { key: "A", text: "546" },
      { key: "B", text: "547" },
      { key: "C", text: "67" },
      { key: "D", text: "68" }
    ],
    answer: "B",
    explanation: "DHCPv6 服务器监听 UDP 547 端口，客户端监听 UDP 546 端口（记忆技巧：与 IPv4 的 Server 67 / Client 68 尾号规律完全一致！）。"
  },
  {
    id: "Q051",
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 8200核验",
    stem: "相比于 IPv4 基本报头，IPv6 基本报头新增了以下哪个字段？",
    options: [
      { key: "A", text: "Version（版本）" },
      { key: "B", text: "Flow Label（流标签）" },
      { key: "C", text: "Destination Address（目的地址）" },
      { key: "D", text: "Header Checksum（首部校验和）" }
    ],
    answer: "B",
    explanation: "IPv6 固定 40 字节报头中新增了 20 bit 的 Flow Label（流标签）用于标识实时数据流 QoS 处理，同时删除了 IPv4 中的首部校验和与分片字段以加速转发。"
  },
  {
    id: "Q052",
    module: "M3",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+CIDR验算",
    stem: "路由条目 10.0.0.24/29 可能由以下哪几条子网路由精确汇聚而来？（多选）",
    options: [
      { key: "A", text: "10.0.0.24/30" },
      { key: "B", text: "10.0.0.26/30" },
      { key: "C", text: "10.0.0.28/30" },
      { key: "D", text: "10.0.0.23/30" }
    ],
    answer: ["A", "C"],
    explanation: "10.0.0.24/29 覆盖 10.0.0.24 ~ 10.0.0.31 共 8 个地址，拆分为两个 /30（块大小为 4）的合法网络地址分别是 10.0.0.24/30（24~27）和 10.0.0.28/30（28~31）。.26 和 .23 都不是 4 的倍数，不是合法 /30 网络号。"
  },
  {
    id: "Q053",
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 2328核验",
    stem: "OSPF 协议在以下哪些网络类型中需要选举 DR 和 BDR？（多选）",
    options: [
      { key: "A", text: "P2P（点到点）" },
      { key: "B", text: "Broadcast（广播）" },
      { key: "C", text: "NBMA（非广播多路访问）" },
      { key: "D", text: "P2MP（点到多点）" }
    ],
    answer: ["B", "C"],
    explanation: "只有在多路访问网络（Broadcast 和 NBMA）中才需要选举 DR/BDR 以将邻接关系从 O(n²) 降为 O(n)；P2P 和 P2MP 均不选举 DR/BDR。"
  },
  {
    id: "Q054",
    module: "M3",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "在路由器 RouterA 上存在如下两条静态路由配置（G0/0/1 连 10.0.12.2，G0/0/2 连 10.0.21.2），则下列说法正确的有哪些？（多选）",
    codeBlock: "ip route-static 10.0.2.2 255.255.255.255 10.0.12.2\nip route-static 10.0.2.2 255.255.255.255 10.0.21.2 preference 40",
    options: [
      { key: "A", text: "如果 G0/0/2 端口 Down，路由表中到达 10.0.2.2 的出接口会切换为 G0/0/1" },
      { key: "B", text: "如果 G0/0/1 端口 Down，路由表中到达 10.0.2.2 的出接口会切换为 G0/0/2" },
      { key: "C", text: "正常情况下，到达 10.0.2.2 的优选出接口为 G0/0/1" },
      { key: "D", text: "正常情况下，到达 10.0.2.2 的优选出接口为 G0/0/2" }
    ],
    answer: ["A", "D"],
    explanation: "第一条静态路由未指定优先级，默认 60；第二条指定 preference 40。华为设备优先级数值越小越优，因此正常时优选第二条（出接口 G0/0/2，D 对）；当 G0/0/2 Down 后，第一条浮动备份生效（切换为 G0/0/1，A 对）。"
  },
  {
    id: "Q055",
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "关于 OSPF 广播网络中 DR 和 BDR 的选举机制，以下说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "如果一个接口的 OSPF 优先级设为 0，该接口不参与 DR/BDR 选举" },
      { key: "B", text: "正常运行 OSPF 的广播网络（至少有一台优先级>0）中一定存在 DR" },
      { key: "C", text: "当接口优先级相同时，比较 Router ID，值越大越优先当选 DR" },
      { key: "D", text: "广播型网络中一定同时存在 DR 和 BDR" }
    ],
    answer: ["A", "B", "C"],
    explanation: "若广播网段只有一台路由器接口优先级大于 0，则仅选出 DR 而不存在 BDR，故 D 错误；A、B、C 均符合 RFC 2328 规范。"
  },
  {
    id: "Q056",
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "在华为设备中，进入 OSPF 进程 1 的骨干区域（Area 0）视图，以下哪些命令写法都是合法的？（多选）",
    options: [
      { key: "A", text: "[Huawei-ospf-1] area 0" },
      { key: "B", text: "[Huawei] ospf area 0" },
      { key: "C", text: "[Huawei-ospf-1] area 0 enable" },
      { key: "D", text: "[Huawei-ospf-1] area 0.0.0.0" }
    ],
    answer: ["A", "D"],
    explanation: "华为设备 OSPF 区域 ID 既支持十进制整数格式（area 0），也支持点分十进制 IP 格式（area 0.0.0.0），两者完全等价。"
  },
  {
    id: "Q057",
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 4862/8415核验",
    stem: "关于 IPv6 无状态地址自动配置（SLAAC）和 DHCPv6，下列说法正确的有哪些？（多选）",
    options: [
      { key: "A", text: "IPv6 无状态自动配置依赖 ICMPv6 的 RS 和 RA 报文获取前缀" },
      { key: "B", text: "有状态 DHCPv6 相比 SLAAC 具有更强的地址记录与集中可管理性" },
      { key: "C", text: "DHCPv6 分为有状态（分配 IP+DNS 等）和无状态（仅分配 DNS 等附加参数）两种模式" },
      { key: "D", text: "客户端和路由器通过 RA 报文中的 M 位和 O 位协同判断采用哪种配置方式" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "RA 报文 M=1 启用有状态 DHCPv6；M=0 且 O=1 表示地址用 SLAAC 生成、DNS 等其他参数由无状态 DHCPv6 下发；M=0 且 O=0 则纯 SLAAC。"
  },
  {
    id: "Q058",
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "动态主机配置协议 DHCP 除了为主机分配 IPv4 地址外，还可以下发以下哪些网络参数？（多选）",
    options: [
      { key: "A", text: "主机操作系统版本" },
      { key: "B", text: "DNS 服务器地址" },
      { key: "C", text: "子网掩码" },
      { key: "D", text: "默认网关地址" }
    ],
    answer: ["B", "C", "D"],
    explanation: "DHCP 可自动分配 IP 地址、子网掩码、默认网关、DNS 服务器、租期及 Option 43（WLAN WAC 地址）等网络参数，但无法分配操作系统。"
  },
  {
    id: "Q059",
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "修改运行中 OSPF 进程的 Router ID 后，新的 Router ID 会立即自动生效。",
    answer: false,
    explanation: "错误。为了保证 OSPF 邻接关系与拓扑稳定，修改 Router ID 后不会立即生效，必须手动执行 reset ospf process 重启 OSPF 进程才会生效。"
  },
  {
    id: "Q060",
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO+技术栈双源核验",
    stem: "运行 OSPF 协议的同一台路由器上，所有使能 OSPF 的接口必须属于同一个区域。",
    answer: false,
    explanation: "错误。OSPF 是基于接口划分区域的，同一台路由器的不同接口可以属于不同区域（例如连接骨干区域和普通区域的 ABR 边界路由器）。"
  },
  {
    id: "Q061",
    module: "M3",
    type: "boolean",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "在华为设备上配置如下两条静态路由，可以实现去往 10.1.1.0/24 的主备链路自动切换。",
    codeBlock: "[RTA] ip route-static 10.1.1.0 24 12.1.1.1 permanent\n[RTA] ip route-static 10.1.1.0 24 13.1.1.1",
    answer: false,
    explanation: "错误！这里有两个问题：① 两条静态路由优先级都是默认 60（会形成等价路由而非主备）；② 第一条加了 permanent 参数，即使对应接口 Down 了该路由依然驻留路由表不会撤销，导致流量黑洞无法切换。"
  },
  {
    id: "Q062",
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 5340核验",
    stem: "OSPFv3 的 Router-ID 可以像 OSPFv2 一样，在未手工配置时由系统自动从接口 IPv6 地址中选举产生。",
    answer: false,
    explanation: "错误。OSPFv3 的 Router ID 仍然是 32 bit 格式，在纯 IPv6 设备上没有 IPv4 地址可供自动选取，因此必须手工配置 Router ID，不能由系统自动产生。"
  },
  {
    id: "Q063",
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "华为设备上同时配置了 DHCP 接口地址池和全局地址池时，接口地址池的分配优先级高于全局地址池。",
    answer: true,
    explanation: "正确。当接口同时关联两种配置时，优先从接口地址池分配 IP 地址。"
  },
  {
    id: "Q064",
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "技术栈真题+RFC 2328核验",
    stem: "在广播型 OSPF 网络中，DR 和 BDR 都监听组播地址 224.0.0.6 以接收 DRother 发来的链路状态更新报文。",
    answer: true,
    explanation: "正确。224.0.0.6（AllDRouters）供 DR/BDR 监听接收 DRother 更新；224.0.0.5（AllSPFRouters）供所有 OSPF 路由器监听。"
  },

  // ==================== M4: 网络安全与服务 (15%) ====================
  {
    id: "Q065",
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "在华为网络设备上，关于 ACL（访问控制列表）编号与类型的对应关系，下列描述正确的是哪一项？",
    options: [
      { key: "A", text: "基本 ACL 编号范围是 1000~2999" },
      { key: "B", text: "二层 ACL 编号范围是 4000~4999" },
      { key: "C", text: "高级 ACL 编号范围是 3000~4000" },
      { key: "D", text: "基本 ACL 可以匹配源 IP、目的 IP 和 TCP 端口号" }
    ],
    answer: "B",
    explanation: "华为 ACL 编号规范：基本 ACL 2000~2999（仅源 IP/分片/时间段）、高级 ACL 3000~3999（五元组）、二层 ACL 4000~4999（MAC/VLAN/协议类型）。因此只有 B 完全准确。"
  },
  {
    id: "Q066",
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0核心",
    sourceTrust: "SPOTO真题+V2.0大纲核验",
    stem: "以下哪种远程登录管理网络设备的方式安全性最高？",
    options: [
      { key: "A", text: "Telnet" },
      { key: "B", text: "STelnet v1" },
      { key: "C", text: "STelnet v2（SSHv2）" },
      { key: "D", text: "HTTP 明文 Web 网管" }
    ],
    answer: "C",
    explanation: "Telnet 和 HTTP 均明文传输密码与配置，STelnet v1（SSHv1）存在已知协议漏洞，STelnet v2（SSHv2，TCP 22）提供强加密与身份认证，是 V2.0 主推的最安全远程登录方式。"
  },
  {
    id: "Q067",
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "NAPT（网络地址端口转换）允许多个私网主机共享同一个公网 IP 访问外网，关于 NAPT 中转换后端口号的描述正确的是？",
    options: [
      { key: "A", text: "管理员必须手工配置每个私网 IP 与端口号的静态对应表" },
      { key: "B", text: "管理员只需手工配置允许使用的端口号范围" },
      { key: "C", text: "需要通过高级 ACL 规则为报文分配转换后的端口号" },
      { key: "D", text: "不需要做任何关于端口号的手工配置，由设备动态分配维护映射表" }
    ],
    answer: "D",
    explanation: "NAPT 在路由器转发报文时自动动态分配空闲公网端口号并写入 NAT 会话表，无需管理员手工配置端口映射。"
  },
  {
    id: "Q068",
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "在企业内网有一台 Web 服务器（私网 IP 192.168.10.100，端口 80），需要允许公网外部用户主动访问该网站服务，应当在出口路由器上配置以下哪种 NAT 技术？",
    options: [
      { key: "A", text: "Easy IP" },
      { key: "B", text: "动态 NAT 地址池" },
      { key: "C", text: "NAT Server" },
      { key: "D", text: "NAPT Outbound" }
    ],
    answer: "C",
    explanation: "NAT Server（内部服务器映射）可将公网 IP + 公网端口静态映射到私网服务器的私网 IP + 端口，专用于外部公网用户主动访问内网服务器。"
  },
  {
    id: "Q069",
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "技术栈V2.0笔记+RFC 959核验",
    stem: "FTP 协议采用双连接机制传输文件，在主动模式（PORT）下，服务器端用于建立控制连接和数据连接的知名 TCP 端口号分别是多少？",
    options: [
      { key: "A", text: "控制连接 20，数据连接 21" },
      { key: "B", text: "控制连接 21，数据连接 20" },
      { key: "C", text: "控制连接 22，数据连接 23" },
      { key: "D", text: "控制连接 80，数据连接 443" }
    ],
    answer: "B",
    explanation: "FTP 服务器使用 TCP 21 端口接收客户端控制命令；主动模式下，服务器主动从 TCP 20 端口向客户端发起数据连接。"
  },
  {
    id: "Q070",
    module: "M4",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "AAA 是网络安全管理的核心框架，它由以下哪三个独立的安全功能组成？（多选）",
    options: [
      { key: "A", text: "Authentication（认证）" },
      { key: "B", text: "Authorization（授权）" },
      { key: "C", text: "Accounting（计费）" },
      { key: "D", text: "Auditing（加密传输）" }
    ],
    answer: ["A", "B", "C"],
    explanation: "AAA 即 Authentication（认证，确认身份）、Authorization（授权，分配权限）、Accounting（计费，记录资源使用与操作日志）。"
  },
  {
    id: "Q071",
    module: "M4",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为HedEx核验",
    stem: "某路由器上配置了如下 RADIUS 服务器模板，下列说法正确的有哪些？（多选）",
    codeBlock: "radius-server template rd1\n radius-server shared-key cipher Huawei@123\n radius-server authentication 200.0.12.1 1812\n radius-server accounting 200.0.12.1 1813\n radius-server source-ip 200.0.12.2",
    options: [
      { key: "A", text: "计费服务器的 IP 地址为 200.0.12.1，端口为 1813" },
      { key: "B", text: "配置了独立的授权服务器 IP 地址 200.0.12.1" },
      { key: "C", text: "路由器发送 RADIUS 报文的源 IP 地址为 200.0.12.2" },
      { key: "D", text: "认证服务器的 IP 地址为 200.0.12.1，端口为 1812" }
    ],
    answer: ["A", "C", "D"],
    explanation: "RADIUS 协议将认证与授权合并在一起，不设独立的授权服务器命令（HWTACACS 才区分独立授权）；由配置可见认证服务器 200.0.12.1:1812、计费服务器 200.0.12.1:1813、源地址 200.0.12.2。"
  },
  {
    id: "Q072",
    module: "M4",
    type: "boolean",
    difficulty: "高频易错",
    v2Tag: "勘误修正",
    sourceTrust: "多源交叉勘误+华为HedEx核验",
    stem: "只要数据包在匹配某条 ACL 规则时结果为 deny，该数据包就一定会被路由器直接丢弃。",
    answer: false,
    explanation: "错误！ACL 仅负责“匹配并分类流量”，最终是否丢弃由调用它的业务决定：在接口包过滤（traffic-filter）中 deny 表示丢弃；但在 NAT outbound 中 deny 仅表示“不对该流量执行 NAT 转换”，报文仍照常路由转发！",
    errataNote: "高频易错判断题，部分非官方整理文档易误判为对。"
  },
  {
    id: "Q073",
    module: "M4",
    type: "boolean",
    difficulty: "高频易错",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+RFC 3022核验",
    stem: "因为 ICMP 报文不包含传输层端口号，所以 ICMP 报文无法通过 NAPT 进行地址转换。",
    answer: false,
    explanation: "错误。NAPT 设备会提取 ICMP 报文首部中的 Identifier（查询标识符）字段充当“端口号”建立映射表，因此内网主机完全可以通过 NAPT / Easy IP 正常 ping 通公网地址。"
  },
  {
    id: "Q074",
    module: "M4",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "经典真题",
    sourceTrust: "SPOTO真题+华为教材核验",
    stem: "AAA 协议就是 RADIUS 协议，两者完全等同。",
    answer: false,
    explanation: "错误。AAA 是一种安全管理架构（理念/框架），而非具体协议；RADIUS 和 HWTACACS 是实现 AAA 架构的具体协议。"
  }
];
