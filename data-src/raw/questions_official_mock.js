// HCIA-Datacom V2.0 (H12-811) 华为官方模拟考试全真原卷（60题：OM01 - OM60）
// 题型与分值完全还原官方模拟考试：判断题 20题×10分(200分) + 单选题 20题×20分(400分) + 多选题 20题×20分(400分) = 1000分
// 模块配比严格对应官方 V2.0 权重：M1(6/10%) M2(12/20%) M3(15/25%) M4(9/15%) M5(3/5%) M6(6/10%) M7(6/10%) M8(3/5%)
window.HCIA_QUESTIONS_OFFICIAL_MOCK = [
  // ==================== 一、判断题（OM01 - OM20，每题 10 分） ====================
  {
    id: "OM01",
    officialNo: 1,
    isOfficialMock: true,
    module: "M1",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第1题)",
    stem: "交换机是网络安全设备，用于控制网络之间的安全通信，一般将其部署在网络出口区域，用于隔离内外网络。",
    answer: false,
    explanation: "交换机（Switch）的核心功能是在局域网内部实现数据帧的二层高速转发与多终端接入，属于**网络转发/接入设备**；而控制网络之间安全通信、部署在网络出口用于隔离内外网络的设备是**防火墙（Firewall）**。"
  },
  {
    id: "OM02",
    officialNo: 2,
    isOfficialMock: true,
    module: "M1",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第2题)",
    stem: "管理员通过 FTP 将最新的系统软件上传至某交换机，即完成了交换机的软件版本升级。",
    answer: false,
    explanation: "通过 FTP/TFTP/SFTP 将新的系统软件（`.cc` 文件）上传至交换机存储介质后，还必须执行 `startup system-software <文件名>` 指定下次启动加载的系统软件，并执行 `reboot` **重启设备**，才能真正完成版本升级。"
  },
  {
    id: "OM03",
    officialNo: 3,
    isOfficialMock: true,
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第3题)",
    stem: "MAC 地址的作用是唯一标识网络中的一个节点，可以通过 MAC 地址进行不同网段的数据访问。",
    answer: false,
    explanation: "MAC 地址是数据链路层（二层）的物理地址，**仅在同一个广播域（同一网段）内有效**。当数据跨越不同网段通信时，必须依赖网络层（三层）的 **IP 地址** 进行路由寻址，数据帧每经过一台三层设备，其源/目的 MAC 地址都会重新封装改变。"
  },
  {
    id: "OM04",
    officialNo: 4,
    isOfficialMock: true,
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第4题)",
    stem: "某交换机的接口为 Hybrid 接口，则该接口只能接收和发送 Untagged 数据帧，且该数据帧的 VID 与接口的 PVID 保持一致。",
    answer: false,
    explanation: "Hybrid（混杂）接口既可以接收和发送 **Tagged（带标签）** 数据帧，也可以接收和发送 **Untagged（不带标签）** 数据帧，且允许通过 `port hybrid tagged/untagged vlan` 指定多个 VLAN 的帧在发送时保留或剥离 VLAN Tag，灵活性最高。"
  },
  {
    id: "OM05",
    officialNo: 5,
    isOfficialMock: true,
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第5题)",
    stem: "某网络中有三台路由器两两互联，管理员通过部署 STP 实现三层防环，以此来避免引发路由环路问题。",
    answer: false,
    explanation: "**STP（生成树协议）工作在数据链路层（二层）**，用于消除交换机之间的二层广播风暴与 MAC 地址表震荡；路由器互联属于三层网络，三层防环依靠的是路由协议自身的防环机制（如 OSPF 的 SPF 无环算法）以及 IP 报文的 **TTL 字段**。"
  },
  {
    id: "OM06",
    officialNo: 6,
    isOfficialMock: true,
    module: "M2",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第6题)",
    stem: "手工模式下的链路聚合组中的链路都是活动链路，所有链路都参与数据的转发，并且某条活动链路故障时，链路聚合组自动在剩余的链路中平均分担流量。",
    answer: true,
    explanation: "手工负载分担（Manual Load-Balance）模式下不运行 LACP 协议，所有加入 Eth-Trunk 的成员接口默认均为活动状态并参与数据转发；当其中某条成员链路发生物理故障时，剩余正常链路会自动接管并继续按负载分担算法转发流量。"
  },
  {
    id: "OM07",
    officialNo: 7,
    isOfficialMock: true,
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第7题)",
    stem: "当 IP 报文头部的 TTL 字段取值为 1 时，代表数据包的载荷为 ICMP 报文。",
    answer: false,
    explanation: "本题混淆了两个字段：**TTL（生存时间）**用于防止三层环路，每经过一跳路由器减 1，`TTL=1` 仅代表最多还能经过 1 跳；用来标识上层协议类型的是 **Protocol（协议）字段**，当 `Protocol=1` 时才代表载荷为 **ICMP** 报文（TCP 为 `6`，UDP 为 `17`）。"
  },
  {
    id: "OM08",
    officialNo: 8,
    isOfficialMock: true,
    module: "M3",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第8题)",
    stem: "某一台主机的 IP 地址是 192.168.100.100/27，该主机的网络地址为 192.168.100.96。",
    answer: true,
    explanation: "子网掩码 `/27` 对应的第四字节为 `224`（二进制 `11100000`），块大小（步长）为 `256 - 224 = 32`。子网网段依次为 `.0`、`.32`、`.64`、`.96`、`.128`。`100` 落在 `[96, 127]` 区间内，因此其网络地址为 **`192.168.100.96`**（广播地址为 `192.168.100.127`）。"
  },
  {
    id: "OM09",
    officialNo: 9,
    isOfficialMock: true,
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第9题)",
    stem: "当路由器的某一个接口接收到 IP 数据包后，路由器会根据该数据包的源 IP 地址查找 IP 路由表，如果找到匹配的路由条目，则会将数据包转发给路由条目中的下一跳。否则，丢弃该数据包。",
    answer: false,
    explanation: "传统路由转发是**基于目的 IP 地址（Destination IP）** 查找 IP 路由表，并遵循**最长前缀匹配原则**进行转发，而不是根据源 IP 地址查路由表（源 IP 仅在策略路由 PBR 或防火墙安全策略中才会作为匹配条件）。"
  },
  {
    id: "OM10",
    officialNo: 10,
    isOfficialMock: true,
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第10题)",
    stem: "OSPF 是链路状态路由协议，不同区域的 OSPF 路由器拥有完全相同的 LSDB。",
    answer: false,
    explanation: "OSPF 划分区域（Area）的核心目的就是减小 LSDB（链路状态数据库）规模。**同一个区域（Area）内**的所有 OSPF 路由器拥有完全相同的 LSDB；而**不同区域**之间的 LSDB 是相互独立、不完全相同的（ABR 仅在区域间传递汇总后的路由摘要信息）。"
  },
  {
    id: "OM11",
    officialNo: 11,
    isOfficialMock: true,
    module: "M3",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第11题)",
    stem: "IPv6 的地址类型包括组播地址、单播地址、任播地址，不包括广播地址。",
    answer: true,
    explanation: "IPv6 彻底取消了 IPv4 中的广播（Broadcast）机制，只定义了三种地址类型：**单播（Unicast）**、**组播（Multicast）** 和 **任播（Anycast）**。原本 IPv4 依赖广播实现的功能（如 ARP、DHCP）在 IPv6 中全部改由组播完成。"
  },
  {
    id: "OM12",
    officialNo: 12,
    isOfficialMock: true,
    module: "M4",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第12题)",
    stem: "基本 ACL 根据源 IPv4 地址、分片信息和生效时间段等信息来定义规则，对 IPv4 报文进行过滤。",
    answer: true,
    explanation: "华为设备中，**基本 ACL（编号范围 2000–2999）** 仅基于**源 IPv4 地址**、分片标志（Fragment）以及生效时间段（Time-range）来定义规则并匹配过滤数据包。"
  },
  {
    id: "OM13",
    officialNo: 13,
    isOfficialMock: true,
    module: "M4",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第13题)",
    stem: "与基本 ACL 相比，高级 ACL 提供了更准确、丰富、灵活的规则定义方法。比如根据源 IPv4 地址、目的 IPv4 地址、IP 协议类型、TCP 源/目的端口、UDP 源/目的端口号、分片信息和生效时间段等信息来定义规则，对 IPv4 报文进行过滤。",
    answer: true,
    explanation: "**高级 ACL（编号范围 3000–3999）** 支持五元组及更多字段精细匹配，包括源/目的 IP 地址、协议号（TCP/UDP/ICMP 等）、TCP/UDP 源和目的端口号、ICMP 类型/代码、分片信息及生效时间段。"
  },
  {
    id: "OM14",
    officialNo: 14,
    isOfficialMock: true,
    module: "M4",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第14题)",
    stem: "RADIUS 客户端和 RADIUS 服务器之间通过共享密钥完成认证消息的交互。共享密钥是一个带外传输的、客户端和服务器都知道的字符串。",
    answer: true,
    explanation: "RADIUS 协议采用客户端/服务器模型，NAS（如交换机、WAC）作为 RADIUS 客户端，与 RADIUS 服务器之间通过预先手工配置（带外方式约定）的**共享密钥（Shared Secret）**对报文进行完整性校验（Authenticator）及用户密码加密。"
  },
  {
    id: "OM15",
    officialNo: 15,
    isOfficialMock: true,
    module: "M5",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第15题)",
    stem: "智能计算数据中心网络可以采用 Dragonfly 架构或 Spine-Leaf 架构保证智算集群中的 AI 训练任务稳定、高效地运行。",
    answer: true,
    explanation: "在 AI 大模型训练等智能计算（智算）数据中心场景下，节点间存在高并发集合通信（如 AllReduce），通常采用高带宽、低收敛比、低跳数的 **Spine-Leaf（叶脊）架构** 或超大规模直连拓扑 **Dragonfly 架构** 来保障稳定高效的算力互联。"
  },
  {
    id: "OM16",
    officialNo: 16,
    isOfficialMock: true,
    module: "M6",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第16题)",
    stem: "随着 Wi-Fi 7 发布，无线网络传输速率进一步提升。Wi-Fi 7 在 6 GHz 频段上最大理论速率可达 23 Gbps。",
    answer: true,
    explanation: "Wi-Fi 7（IEEE 802.11be）引入了 **320 MHz 超大频宽**、**4096-QAM（4K-QAM）** 高阶调制以及 **MLO（多链路操作）** 等特性，华为 HCIA-Datacom V2.0 官方教材标准表述其在 6 GHz 频段上最大理论速率可达 **23 Gbps**。"
  },
  {
    id: "OM17",
    officialNo: 17,
    isOfficialMock: true,
    module: "M6",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第17题)",
    stem: "WAC+FIT AP 组网架构中，AP 需要与 WAC 间建立 CAPWAP 隧道，包括数据隧道和控制隧道，其中数据隧道仅在数据转发方式为直接转发时生效。",
    answer: false,
    explanation: "CAPWAP 数据隧道仅在**隧道转发（集中转发）**模式下生效，此时无线业务数据必须经 CAPWAP 数据隧道发往 WAC 集中处理后再转发；而在**直接转发（本地转发）**模式下，无线业务数据由 AP 直接在本地转为以太网帧转发，**不经过 CAPWAP 数据隧道**。"
  },
  {
    id: "OM18",
    officialNo: 18,
    isOfficialMock: true,
    module: "M7",
    type: "boolean",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第18题)",
    stem: "解释型语言的程序不需要在运行前编译，在运行程序的时候才逐行翻译。例如 Java 和 Python 都属于解释型语言。",
    answer: true,
    explanation: "华为 HCIA-Datacom V2.0 官方题库将 Python（纯解释执行）与 Java（依赖 JVM 解释执行字节码、不提前编译为特定机器原生二进制文件）均归类为解释型语言，因此本题官方标准答案为**正确（TRUE）**。",
    errataNote: "考场口径提醒：按严格计算机科学定义，Java 属于「先编译成字节码、再由 JVM 解释/JIT 执行」的混合型语言；但华为 H12-811 V2.0 官方模拟原卷明确判定本题为 **正确（TRUE）**，实考遇到原题务必按官方口径作答。"
  },
  {
    id: "OM19",
    officialNo: 19,
    isOfficialMock: true,
    module: "M7",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第19题)",
    stem: "SNMP 共有三个版本 SNMPv1、SNMPv2c 和 SNMPv3，同一台网络设备只能启用其中一个版本。",
    answer: false,
    explanation: "华为网络设备支持同时开启多个 SNMP 版本（例如执行 `snmp-agent sys-info version all` 或同时启用 `v2c` 与 `v3`），以便兼容不同网管系统的采集需求。"
  },
  {
    id: "OM20",
    officialNo: 20,
    isOfficialMock: true,
    module: "M8",
    type: "boolean",
    difficulty: "基础",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第20题)",
    stem: "某交换网络中虽无冗余链路，但管理员仍在二层交换机上开启了 STP，以防止因误接而形成二层环路。",
    answer: true,
    explanation: "即使园区拓扑设计没有冗余物理链路，日常运维中仍可能因人员误将一根网线两端插在同一台（或两台）交换机上引发严重广播风暴。因此园区网最佳实践是在接入/汇聚交换机上默认开启 STP/RSTP 作为防环兜底。"
  },

  // ==================== 二、单选题（OM21 - OM40，每题 20 分） ====================
  {
    id: "OM21",
    officialNo: 21,
    isOfficialMock: true,
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第21题)",
    stem: "在 OSI 参考模型中，以下哪一个层次可用于提供面向连接的端到端的可靠数据传输服务？",
    options: [
      { key: "A", text: "传输层" },
      { key: "B", text: "会话层" },
      { key: "C", text: "数据链路层" },
      { key: "D", text: "网络层" }
    ],
    answer: "A",
    explanation: "**传输层（Transport Layer）** 负责端到端（进程到进程）的数据通信，其中 **TCP** 协议通过三次握手、序列号、确认应答（ACK）、超时重传和滑动窗口机制提供面向连接的可靠传输服务。"
  },
  {
    id: "OM22",
    officialNo: 22,
    isOfficialMock: true,
    module: "M1",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第22题)",
    stem: "当管理员希望删除某个接口的 IP 地址时，可以通过在接口视图下配置以下哪一个命令实现？",
    options: [
      { key: "A", text: "undo ip address" },
      { key: "B", text: "remove ip address" },
      { key: "C", text: "delete ip address" },
      { key: "D", text: "reset ip address" }
    ],
    answer: "A",
    explanation: "华为设备操作系统（VRP / YunShan OS）中，取消或删除某项配置统一使用 **`undo`** 关键字，因此删除接口 IP 地址的命令为 `undo ip address`。"
  },
  {
    id: "OM23",
    officialNo: 23,
    isOfficialMock: true,
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第23题)",
    stem: "二层交换机收到数据帧后，通过查询以下哪一个表项进行数据转发？",
    options: [
      { key: "A", text: "MAC地址表" },
      { key: "B", text: "IP路由表" },
      { key: "C", text: "FIB转发表" },
      { key: "D", text: "ARP缓存表" }
    ],
    answer: "A",
    explanation: "二层交换机工作在数据链路层，根据数据帧的**目的 MAC 地址 + VLAN ID** 查询本地 **MAC 地址表（CAM 表）** 决定转发接口；若表中无对应条目，则在同一 VLAN 内除入接口外泛洪。"
  },
  {
    id: "OM24",
    officialNo: 24,
    isOfficialMock: true,
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第24题)",
    stem: "某交换机的 Trunk 接口接收到了一个 Tagged 数据帧，该交换机会进行以下哪一项处理？",
    options: [
      { key: "A", text: "比较该Tagged帧的VID是否在允许列表中，如果在列表中则剥离标签后接收" },
      { key: "B", text: "比较该Tagged帧的VID与接口的PVID是否一致，如果一致则直接接收" },
      { key: "C", text: "比较该Tagged帧的VID与接口的PVID是否一致，如果一致则剥离标签后接收" },
      { key: "D", text: "比较该Tagged帧的VID是否在允许列表中，如果在列表中则直接接收" }
    ],
    answer: "D",
    explanation: "Trunk 接口**接收** Tagged 帧时，直接检查该帧携带的 **VID 是否在接口允许通过的 VLAN 列表中**；若在列表中则**保留标签直接接收**，否则丢弃。（注意：Trunk 仅在**发送**数据帧且 VID 等于 PVID 时才会剥离标签）。"
  },
  {
    id: "OM25",
    officialNo: 25,
    isOfficialMock: true,
    module: "M2",
    type: "single",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第25题)",
    stem: "在二层交换机组网中部署 STP 后，每个交换机互联链路端口中都需要选举一个指定端口，那么在选举过程中，首先要比较的配置 BPDU 的参数是以下哪一项？",
    options: [
      { key: "A", text: "RPC" },
      { key: "B", text: "对端设备BID" },
      { key: "C", text: "本设备BID" },
      { key: "D", text: "本设备接口PID" }
    ],
    answer: "A",
    explanation: "STP 选举根端口（RP）和指定端口（DP）时，在全网根桥 ID（Root BID）一致的前提下，端口层面依次比较的四步顺序（越小越优）为：1. **最小根路径开销（RPC）** → 2. 最小发送者网桥 ID（Sender BID） → 3. 最小发送者端口 ID（Sender PID）。因此首先比较的是 **RPC**。"
  },
  {
    id: "OM26",
    officialNo: 26,
    isOfficialMock: true,
    module: "M2",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第26题)",
    stem: "管理员在两台交换机上配置 LACP 模式的链路聚合，聚合组两端设备首先会根据以下哪一个参数确定 LACP 主动端？",
    options: [
      { key: "A", text: "MAC地址" },
      { key: "B", text: "系统LACP优先级" },
      { key: "C", text: "接口号" },
      { key: "D", text: "接口LACP优先级" }
    ],
    answer: "B",
    explanation: "LACP 模式下选举主动端（Actor）的规则为：首先比较两台设备的**系统 LACP 优先级**（默认 32768，值越小越优）；若系统优先级相同，再比较设备的**桥 MAC 地址**（越小越优）。"
  },
  {
    id: "OM27",
    officialNo: 27,
    isOfficialMock: true,
    module: "M3",
    type: "single",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第27题)",
    stem: "某一台主机的 IP 地址是 192.168.100.100/26，该主机的广播地址为以下哪一项？",
    options: [
      { key: "A", text: "192.168.100.127" },
      { key: "B", text: "192.168.100.126" },
      { key: "C", text: "192.168.100.65" },
      { key: "D", text: "192.168.100.64" }
    ],
    answer: "A",
    explanation: "`/26` 掩码第四字节为 `192`，子网块大小为 `256 - 192 = 64`。划分出的子网依次为 `0~63`、`64~127`、`128~191`、`192~255`。`100` 位于第二个子网 `192.168.100.64/26` 中，网络地址为 `.64`，可用范围 `.65~.126`，**广播地址为 `192.168.100.127`**。"
  },
  {
    id: "OM28",
    officialNo: 28,
    isOfficialMock: true,
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第28题)",
    stem: "以下哪一个 IP 地址不是私网地址？",
    options: [
      { key: "A", text: "10.255.255.254/8" },
      { key: "B", text: "172.32.32.32/16" },
      { key: "C", text: "192.168.254.254/24" },
      { key: "D", text: "172.16.1.1/16" }
    ],
    answer: "B",
    explanation: "RFC 1918 定义的三段 IPv4 私网地址为：A 类 `10.0.0.0/8`、B 类 `172.16.0.0 ~ 172.31.255.255`（`/12`）、C 类 `192.168.0.0/16`。**`172.32.32.32`** 超出了 `172.31.255.255` 的上限，属于公网地址。"
  },
  {
    id: "OM29",
    officialNo: 29,
    isOfficialMock: true,
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第29题)",
    stem: "DHCP 客户端第一次接入网络时会发送 DHCP DISCOVER 报文，该报文的源 IP 地址为以下哪一项？",
    options: [
      { key: "A", text: "169.254.0.1" },
      { key: "B", text: "0.0.0.0" },
      { key: "C", text: "127.0.0.1" },
      { key: "D", text: "255.255.255.255" }
    ],
    answer: "B",
    explanation: "DHCP 客户端首次接入网络时尚未获得合法 IP 地址，发送 `DHCP DISCOVER` 广播报文时，其三层报文头的**源 IP 地址填 `0.0.0.0`**，**目的 IP 地址填 `255.255.255.255`**。"
  },
  {
    id: "OM30",
    officialNo: 30,
    isOfficialMock: true,
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第30题)",
    stem: "以下哪一个 IPv6 地址是链路本地地址？",
    options: [
      { key: "A", text: "FE80::22DF:7300:2F5:44E2" },
      { key: "B", text: "2000:23::2" },
      { key: "C", text: "FF02::1" },
      { key: "D", text: "FF02::1:FFF5:44E2" }
    ],
    answer: "A",
    explanation: "IPv6 **链路本地地址（Link-Local Address）** 前缀为 **`FE80::/10`**（A 正确）；B（`2000::/3`）为全球单播地址 GUA；C（`FF02::1`）为链路本地所有节点组播地址；D（`FF02::1:FFxx:xxxx`）为请求节点组播地址。"
  },
  {
    id: "OM31",
    officialNo: 31,
    isOfficialMock: true,
    module: "M3",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第31题)",
    stem: "Router ID 用于在一个 OSPF 域中唯一地标识一台路由器。Router ID 不能设置为以下哪一项？",
    options: [
      { key: "A", text: "0.0.0.256" },
      { key: "B", text: "127.0.0.1" },
      { key: "C", text: "169.254.0.1" },
      { key: "D", text: "255.255.255.255" }
    ],
    answer: "A",
    explanation: "OSPF 的 Router ID 是一个 32 比特的无符号整数，以点分十进制表示，每个字节合法取值范围为 **`0 ~ 255`**。选项 A（`0.0.0.256`）第四字节超出 255，格式非法，无法配置。"
  },
  {
    id: "OM32",
    officialNo: 32,
    isOfficialMock: true,
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第32题)",
    stem: "R1 配置了如下 ACL 规则，以下哪一个 IP 地址不能匹配 rule 10？",
    codeBlock: "[R1-acl4-advance-3000] rule 10 deny ip source 10.1.1.0 0.0.0.255",
    options: [
      { key: "A", text: "10.1.0.1" },
      { key: "B", text: "10.1.1.1" },
      { key: "C", text: "10.1.1.255" },
      { key: "D", text: "10.1.1.254" }
    ],
    answer: "A",
    explanation: "ACL 通配符掩码（反掩码）`0.0.0.255` 表示**前 24 位（`10.1.1`）必须严格匹配**，最后 8 位任意。选项 A（`10.1.0.1`）第三字节为 `0`，与 `10.1.1` 不符，无法匹配 rule 10。"
  },
  {
    id: "OM33",
    officialNo: 33,
    isOfficialMock: true,
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第33题)",
    stem: "R1 配置了如下内容，则同一时间最多有多少个用户可以 Telnet 登录 R1？",
    codeBlock: "[R1] user-interface vty 0 4\n[R1-ui-vty0-4] authentication-mode aaa\n[R1-ui-vty0-4] protocol inbound telnet\n[R1-ui-vty0-4] quit",
    options: [
      { key: "A", text: "4" },
      { key: "B", text: "5" },
      { key: "C", text: "0" },
      { key: "D", text: "3" }
    ],
    answer: "B",
    explanation: "`user-interface vty 0 4` 开启了编号为 `0、1、2、3、4` 的虚拟终端线路，共 **5 个**并发会话通道，因此同一时间最多允许 **5** 个用户通过 Telnet 登录。"
  },
  {
    id: "OM34",
    officialNo: 34,
    isOfficialMock: true,
    module: "M4",
    type: "single",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第34题)",
    stem: "以下哪一种地址转换方式利用出接口的公网 IP 地址作为 NAT 转换后的地址？",
    options: [
      { key: "A", text: "NAT Server" },
      { key: "B", text: "源NAT+NAT Server" },
      { key: "C", text: "Easy IP" },
      { key: "D", text: "NAPT" }
    ],
    answer: "C",
    explanation: "**Easy IP** 直接利用路由器/防火墙**公网出接口自身的 IP 地址**作为转换后的源地址，并结合端口号区分不同内网会话，无需额外配置 NAT 地址池，非常适合拨号或动态公网 IP 场景。"
  },
  {
    id: "OM35",
    officialNo: 35,
    isOfficialMock: true,
    module: "M5",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第35题)",
    stem: "智能计算数据中心网络通过部署以下哪一项技术进一步降低网络中的时延？",
    options: [
      { key: "A", text: "M-LAG" },
      { key: "B", text: "PFC" },
      { key: "C", text: "RDMA" },
      { key: "D", text: "ECN" }
    ],
    answer: "C",
    explanation: "**RDMA（Remote Direct Memory Access，远程直接内存访问，如 RoCEv2）** 允许服务器网卡直接读写远端服务器内存，绕过操作系统内核协议栈与多次内存拷贝，极大降低通信时延与 CPU 开销。（PFC 和 ECN 用于实现无损以太网防丢包与拥塞通知，M-LAG 用于设备/链路级高可靠）。"
  },
  {
    id: "OM36",
    officialNo: 36,
    isOfficialMock: true,
    module: "M6",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第36题)",
    stem: "某工程师正在华为无线控制器上配置无线业务，要求配置的安全策略为 WPA，那么以下配置正确的是哪一项？",
    options: [
      { key: "A", text: "[WAC-wlan-sec-prof-name] security open" },
      { key: "B", text: "[WAC-wlan-sec-prof-name] security wpa psk pass-phrase a12345678 aes" },
      { key: "C", text: "[WAC-wlan-sec-prof-name] security wpa sae pass-phrase a12345678" },
      { key: "D", text: "[WAC-wlan-sec-prof-name] security wpa certificate" }
    ],
    answer: "B",
    explanation: "华为 WLAN 安全模板中配置 WPA 预共享密钥（PSK）与 AES 加密的标准命令格式为 `security wpa psk pass-phrase <密码> aes`（A 为开放认证；C 中 `sae` 用于 WPA3；D 语法错误，企业级认证关键字为 `dot1x`）。"
  },
  {
    id: "OM37",
    officialNo: 37,
    isOfficialMock: true,
    module: "M6",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第37题)",
    stem: "WLAN 网络架构中，主要涉及工作站 STA、接入点 AP、无线控制器 WAC 等角色。那么以下关于几种角色的描述，错误的是哪一项？",
    options: [
      { key: "A", text: "STA：支持802.11标准的终端设备，例如带无线网卡的电脑、支持WLAN的手机等" },
      { key: "B", text: "FIT AP：在集中式网络架构中提供无线连接功能，同时支持配置增强功能，如攻击防御等" },
      { key: "C", text: "WAC：在集中式网络架构中，WAC对无线局域网中的所有FIT AP进行控制和管理" },
      { key: "D", text: "Leader AP：在Leader组网架构中，Leader AP使用CAPWAP协议对其余的FIT AP进行统一管理和配置" }
    ],
    answer: "B",
    explanation: "**FIT AP（瘦 AP）** 是零配置、功能精简的射频收发单元，**不支持独立配置及高级业务/安全增强功能**，所有射频调优、漫游控制、攻击防御及配置下发均依赖 **WAC** 集中完成（独立配置及增强功能属于 FAT AP 胖 AP）。"
  },
  {
    id: "OM38",
    officialNo: 38,
    isOfficialMock: true,
    module: "M7",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第38题)",
    stem: "某工程师已在华为无线控制器上完成无线业务配置，同时 FIT AP 也已完成上线，放出无线信号，但终端却无法连接该无线信号。无线控制器上 VAP 模板下的配置如下所示，那么终端关联失败的原因可能是以下哪一项？",
    codeBlock: "[WAC-wlan-view] vap-profile name employee\n[WAC-wlan-vap-prof-employee] forward-mode tunnel\n[WAC-wlan-vap-prof-employee] security-profile employee\n[WAC-wlan-vap-prof-employee] ssid-profile employee\n[WAC-wlan-vap-prof-employee] quit",
    options: [
      { key: "A", text: "VAP模板下未配置终端白名单" },
      { key: "B", text: "VAP模板下未配置终端射频模式" },
      { key: "C", text: "VAP模板下未配置安全模板" },
      { key: "D", text: "VAP模板下未配置业务VLAN" }
    ],
    answer: "D",
    explanation: "一个可用的 VAP（虚拟接入点）模板除转发模式（`forward-mode`）、安全模板（`security-profile`）和 SSID 模板（`ssid-profile`）外，还**必须配置业务 VLAN（`service-vlan vlan-id <id>`）**，否则终端关联时无法分配业务 VLAN 转发流量，导致连接失败。"
  },
  {
    id: "OM39",
    officialNo: 39,
    isOfficialMock: true,
    module: "M7",
    type: "single",
    difficulty: "基础",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第39题)",
    stem: "Python 标识符用于表示常量、变量、函数以及其他对象的名称。以下哪一个标识符不符合 Python 语法？",
    options: [
      { key: "A", text: "User_ID" },
      { key: "B", text: "4_R1" },
      { key: "C", text: "user_id" },
      { key: "D", text: "sysname" }
    ],
    answer: "B",
    explanation: "Python 标识符命名规则：只能由字母、数字和下划线组成，且**不能以数字开头**，也不能是 Python 保留关键字。选项 **B（`4_R1`）** 以数字 `4` 开头，不符合 Python 语法。"
  },
  {
    id: "OM40",
    officialNo: 40,
    isOfficialMock: true,
    module: "M8",
    type: "single",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第40题)",
    stem: "某小型园区无线网络采用 WAC+FIT AP 组网架构，WAC 和 FIT AP 处于同一个二层网络，且管理员希望无线流量通过 WAC 进行集中管控。那么管理员应该选择以下哪一项 WLAN 组网方案？",
    options: [
      { key: "A", text: "旁挂三层组网+直接转发" },
      { key: "B", text: "旁挂二层组网+直接转发" },
      { key: "C", text: "旁挂二层组网+隧道转发" },
      { key: "D", text: "旁挂三层组网+隧道转发" }
    ],
    answer: "C",
    explanation: "拆解题目两个核心条件：①「WAC 和 FIT AP 处于同一个二层网络」→ **旁挂二层组网**；②「无线流量通过 WAC 进行集中管控」→ 业务数据需经 CAPWAP 数据隧道回注到 WAC 统一处理，即**隧道转发（集中转发）**。"
  },

  // ==================== 三、多选题（OM41 - OM60，每题 20 分） ====================
  {
    id: "OM41",
    officialNo: 41,
    isOfficialMock: true,
    module: "M1",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第41题)",
    stem: "以下哪些通信类型不属于网络通信？",
    options: [
      { key: "A", text: "烽火传信" },
      { key: "B", text: "在网页下载文件" },
      { key: "C", text: "发送电子邮件" },
      { key: "D", text: "飞鸽传书" }
    ],
    answer: ["A", "D"],
    explanation: "网络通信是指终端设备之间通过计算机网络协议与通信链路进行的数据交换（如网页下载、电子邮件）；**烽火传信（A）** 和 **飞鸽传书（D）** 属于古代物理/生物通信方式，不属于计算机网络通信。"
  },
  {
    id: "OM42",
    officialNo: 42,
    isOfficialMock: true,
    module: "M1",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第42题)",
    stem: "当用户在浏览器输入域名访问某个网站时，可能会触发以下哪些协议的运行？",
    options: [
      { key: "A", text: "HTTP" },
      { key: "B", text: "IP" },
      { key: "C", text: "DNS" },
      { key: "D", text: "TCP" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "完整访问流程涉及自上而下多层协议协同：① **DNS** 将域名解析为服务器 IP；② **TCP** 与服务器建立三次握手可靠连接；③ **HTTP** 发送网页请求获取内容；④ **IP** 在网络层负责整个过程的数据包路由寻址与转发。"
  },
  {
    id: "OM43",
    officialNo: 43,
    isOfficialMock: true,
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第43题)",
    stem: "交换机的 MAC 地址表中包含以下哪些关键信息？",
    options: [
      { key: "A", text: "MAC地址" },
      { key: "B", text: "端口号" },
      { key: "C", text: "VLAN ID" },
      { key: "D", text: "IP地址" }
    ],
    answer: ["A", "B", "C"],
    explanation: "二层交换机 MAC 地址表的核心三要素为：**MAC 地址**、**所属 VLAN ID** 以及 **对应的物理/逻辑端口号**（此外还有动态/静态类型及老化时间），不包含三层的 IP 地址。"
  },
  {
    id: "OM44",
    officialNo: 44,
    isOfficialMock: true,
    module: "M2",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第44题)",
    stem: "管理员给某交换机的 Access 口配置缺省 VLAN 时，以下哪些参数值可以作为该接口的缺省 VLAN？",
    options: [
      { key: "A", text: "4096" },
      { key: "B", text: "4094" },
      { key: "C", text: "2" },
      { key: "D", text: "0" }
    ],
    answer: ["B", "C"],
    explanation: "IEEE 802.1Q 定义的 VLAN ID 占 12 比特（`0~4095`），其中 `0` 和 `4095` 为协议保留值，`4096` 超出 12 比特上限，可配置的合法 VLAN ID 范围是 **`1 ~ 4094`**，因此 **B（`4094`）** 和 **C（`2`）** 正确。"
  },
  {
    id: "OM45",
    officialNo: 45,
    isOfficialMock: true,
    module: "M2",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第45题)",
    stem: "在 STP 的接口状态迁移过程中，处于以下哪些状态的 STP 接口可以转发 BPDU 报文？",
    options: [
      { key: "A", text: "Blocking" },
      { key: "B", text: "Listening" },
      { key: "C", text: "Disabled" },
      { key: "D", text: "Learning" }
    ],
    answer: ["B", "D"],
    explanation: "STP 端口五态对比：**Disabled** 不收发 BPDU；**Blocking** 只接收不发送/转发 BPDU；**Listening（B）**、**Learning（D）** 和 **Forwarding** 状态均可以收发/转发 BPDU 报文。"
  },
  {
    id: "OM46",
    officialNo: 46,
    isOfficialMock: true,
    module: "M2",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第46题)",
    stem: "两台交换机间有 5 条物理链路，管理员在这两台交换机间配置 LACP 模式的链路聚合，要求当 2 条活动链路故障时，不影响 Eth-Trunk 接口状态。那么管理员配置的最小活动接口数可以为以下哪些项？",
    options: [
      { key: "A", text: "4" },
      { key: "B", text: "2" },
      { key: "C", text: "5" },
      { key: "D", text: "3" }
    ],
    answer: ["B", "D"],
    explanation: "共有 5 条物理链路，允许 2 条故障后 Eth-Trunk 仍保持 UP 状态，说明**剩余 `5 - 2 = 3` 条活动链路**即可满足下限阈值。因此 `least active-linknumber` 只要 **小于或等于 3**（即 `1`、`2` 或 `3`）均符合要求，故选 **B（`2`）** 和 **D（`3`）**。"
  },
  {
    id: "OM47",
    officialNo: 47,
    isOfficialMock: true,
    module: "M3",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第47题)",
    stem: "R1 GE0/0/0 接口的 IP 地址是 192.168.1.1/24，以下哪些命令可以使能该接口的 OSPF 功能？",
    options: [
      { key: "A", text: "[R1-ospf-1-area-0.0.0.0] network 0.0.0.0 255.255.255.255" },
      { key: "B", text: "[R1-ospf-1-area-0.0.0.0] network 192.168.1.0 0.0.0.255" },
      { key: "C", text: "[R1-ospf-1-area-0.0.0.0] network 192.168.1.1 0.0.0.0" },
      { key: "D", text: "[R1-ospf-1-area-0.0.0.0] network 192.168.0.0 0.0.255.255" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "OSPF `network <IP> <通配符掩码>` 中 `0` 表示严格匹配、`255` 表示任意：A 匹配全部接口；B 匹配 `192.168.1.0/24`；C 精准匹配 `192.168.1.1` 单地址；D 匹配 `192.168.0.0/16`，四条命令均覆盖 `192.168.1.1`，故全选 **ABCD**。"
  },
  {
    id: "OM48",
    officialNo: 48,
    isOfficialMock: true,
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第48题)",
    stem: "IPv6 地址解析用到了以下哪些报文？",
    options: [
      { key: "A", text: "NA" },
      { key: "B", text: "NS" },
      { key: "C", text: "RS" },
      { key: "D", text: "RA" }
    ],
    answer: ["A", "B"],
    explanation: "IPv6 使用 NDP（邻居发现协议）替代 IPv4 的 ARP 进行地址解析：请求方发送 **NS（Neighbor Solicitation，ICMPv6 Type 135）**，目标主机回复 **NA（Neighbor Advertisement，ICMPv6 Type 136）** 告知链路层 MAC 地址。（RS 和 RA 用于路由器发现与无状态自动配置 SLAAC）。"
  },
  {
    id: "OM49",
    officialNo: 49,
    isOfficialMock: true,
    module: "M3",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第49题)",
    stem: "与 IPv4 报文头相比，IPv6 报文头删除了哪些字段？",
    options: [
      { key: "A", text: "Options" },
      { key: "B", text: "Fragment Offset" },
      { key: "C", text: "IHL" },
      { key: "D", text: "Destination Address" }
    ],
    answer: ["A", "B", "C"],
    explanation: "IPv6 将基本报头固定为 **40 字节**，删除了 IPv4 报头中的 **IHL（首部长度）**、**分片相关字段（Identification / Flags / Fragment Offset，移至扩展报头）**、**Header Checksum（首部校验和）** 以及 **Options（可选项，移至扩展报头）**；目的地址保留并扩展为 128 位。"
  },
  {
    id: "OM50",
    officialNo: 50,
    isOfficialMock: true,
    module: "M3",
    type: "multiple",
    difficulty: "困难",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第50题)",
    stem: "R1 GE0/0/0 接口的 IPv6 全球单播地址是 2001:DB8::12:1/64，链路本地地址是 FE80::FA7B:CDFF:FE85:10/10，该接口默认会加入以下哪些组播组？",
    options: [
      { key: "A", text: "FF02::1:FF12:1" },
      { key: "B", text: "FF02::1" },
      { key: "C", text: "FF02::1:FF85:10" },
      { key: "D", text: "FF02::2" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "① **B（`FF02::1`）**：所有 IPv6 节点默认加入的链路本地所有节点组播组；② **D（`FF02::2`）**：R1 是路由器，接口启用 IPv6 默认加入所有路由器组播组；③ **A（`FF02::1:FF12:1`）**：对应 `2001:DB8::12:1` 后 24 位（`12:0001`）的请求节点组播组；④ **C（`FF02::1:FF85:10`）**：对应 `FE80::FA7B:CDFF:FE85:10` 后 24 位（`85:0010`）的请求节点组播组。"
  },
  {
    id: "OM51",
    officialNo: 51,
    isOfficialMock: true,
    module: "M3",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第51题)",
    stem: "R1 是 OSPF 网络中的 ABR，以下描述正确的有哪些项？",
    options: [
      { key: "A", text: "R1有两个接口属于不同的区域即可，对区域ID没有要求" },
      { key: "B", text: "R1至少有一个接口属于区域0" },
      { key: "C", text: "R1所有接口必须属于区域0" },
      { key: "D", text: "R1至少有一个接口不属于区域0" }
    ],
    answer: ["B", "D"],
    explanation: "**ABR（Area Border Router，区域边界路由器）** 负责连接骨干区域（Area 0）与非骨干区域，必须同时满足：**至少有一个接口属于 Area 0（B）**，且**至少有一个接口不属于 Area 0（D）**。"
  },
  {
    id: "OM52",
    officialNo: 52,
    isOfficialMock: true,
    module: "M4",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第52题)",
    stem: "以下哪些 AAA 协议不支持计费？",
    options: [
      { key: "A", text: "LDAP" },
      { key: "B", text: "AD" },
      { key: "C", text: "RADIUS" },
      { key: "D", text: "HWTACACS" }
    ],
    answer: ["A", "B"],
    explanation: "**RADIUS** 和 **HWTACACS** 是完整的 AAA 协议，均支持认证、授权和计费；而 **LDAP**（轻量级目录访问协议）和 **AD**（微软活动目录）主要用于身份目录查询与认证，**不支持计费（Accounting）功能**。"
  },
  {
    id: "OM53",
    officialNo: 53,
    isOfficialMock: true,
    module: "M4",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第53题)",
    stem: "R1 配置了如下 ACL 规则，以下哪些 IP 地址能匹配 rule 10？",
    codeBlock: "[R1-acl4-advance-3000] rule 10 deny ip source 0.0.0.0 255.255.255.255",
    options: [
      { key: "A", text: "10.1.1.1" },
      { key: "B", text: "10.1.1.255" },
      { key: "C", text: "10.1.0.1" },
      { key: "D", text: "10.1.1.254" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "通配符掩码 `255.255.255.255`（全 1）表示所有 32 个比特位均无需严格匹配（等同于关键字 `any`），因此**任意 IPv4 地址**都能匹配该规则，全选 **ABCD**。"
  },
  {
    id: "OM54",
    officialNo: 54,
    isOfficialMock: true,
    module: "M4",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第54题)",
    stem: "以下哪些应用依赖 SSH 保障通信安全？",
    options: [
      { key: "A", text: "SFTP" },
      { key: "B", text: "STelnet" },
      { key: "C", text: "FTP" },
      { key: "D", text: "Telnet" }
    ],
    answer: ["A", "B"],
    explanation: "**STelnet（Secure Telnet）** 和 **SFTP（SSH File Transfer Protocol）** 均建立在 **SSH（Secure Shell）** 加密通道之上，默认使用 TCP `22` 端口；而传统 FTP 和 Telnet 采用明文传输，不依赖 SSH。"
  },
  {
    id: "OM55",
    officialNo: 55,
    isOfficialMock: true,
    module: "M5",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第55题)",
    stem: "通用计算数据中心网络通过部署 VXLAN 可以满足以下哪些业务需求？",
    options: [
      { key: "A", text: "扩大虚拟机迁移范围" },
      { key: "B", text: "用户隔离" },
      { key: "C", text: "高聚合带宽" },
      { key: "D", text: "高可用性" }
    ],
    answer: ["A", "B"],
    explanation: "VXLAN 通过 **MAC in UDP** 隧道构建大二层网络，两大核心价值是：① 打破物理三层边界，**扩大虚拟机热迁移范围（A）**；② 采用 **24 比特 VNI** 支持多达 16M 租户，突破 VLAN 4096 上限实现**用户隔离（B）**。（高带宽与高可用由 Spine-Leaf、M-LAG、ECMP 等保障）。"
  },
  {
    id: "OM56",
    officialNo: 56,
    isOfficialMock: true,
    module: "M6",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第56题)",
    stem: "WLAN 网络中，AP 默认情况下工作在 20 MHz 频宽的信道，为了提升传输速率，可将信道进行绑定。那么针对 6G 频段，可以将信道绑定成以下哪些频宽？",
    options: [
      { key: "A", text: "320 MHz" },
      { key: "B", text: "160 MHz" },
      { key: "C", text: "40 MHz" },
      { key: "D", text: "80 MHz" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "6 GHz 频段拥有连续丰富的频谱资源（最高可达 1200 MHz 带宽），在 Wi-Fi 6E / Wi-Fi 7 标准下支持将基础 20 MHz 信道绑定为 **40 MHz、80 MHz、160 MHz 以及 320 MHz**，四项全选。"
  },
  {
    id: "OM57",
    officialNo: 57,
    isOfficialMock: true,
    module: "M6",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "官网模拟真题",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第57题)",
    stem: "WAC+FIT AP 组网架构中，AP 需要与 WAC 间建立 CAPWAP 隧道。那么以下关于 CAPWAP 隧道的描述，正确的是哪些项？",
    options: [
      { key: "A", text: "通过CAPWAP隧道进行AP与WAC间的状态维护" },
      { key: "B", text: "通过CAPWAP控制隧道实现AP与WAC之间控制报文的交互" },
      { key: "C", text: "WAC通过CAPWAP隧道对AP进行管控" },
      { key: "D", text: "WAC通过CAPWAP隧道对AP下发业务配置" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "在 WAC + FIT AP 集中式架构中，CAPWAP 协议负责 FIT AP 的发现、认证、版本升级、业务配置下发（D）、状态保活维护（A）以及控制报文交互（B），使 WAC 能够集中管控全网 AP（C）。"
  },
  {
    id: "OM58",
    officialNo: 58,
    isOfficialMock: true,
    module: "M7",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第58题)",
    stem: "网管可以通过以下哪些协议修改网络设备的配置？",
    options: [
      { key: "A", text: "NETCONF" },
      { key: "B", text: "RESTCONF" },
      { key: "C", text: "SYSLOG" },
      { key: "D", text: "SNMP" }
    ],
    answer: ["A", "B", "D"],
    explanation: "**NETCONF（A）** 与 **RESTCONF（B）** 是基于 YANG 数据模型的现代网络配置协议；**SNMP（D）** 除 `Get` 监控外，也可通过 `Set` 操作修改设备 MIB 参数配置；而 **SYSLOG（C）** 是单向日志上报协议，不能修改设备配置。"
  },
  {
    id: "OM59",
    officialNo: 59,
    isOfficialMock: true,
    module: "M7",
    type: "multiple",
    difficulty: "中等",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第59题)",
    stem: "NETCONF 支持以下哪些数据库？",
    options: [
      { key: "A", text: "<startup/>" },
      { key: "B", text: "<rollback/>" },
      { key: "C", text: "<candidate/>" },
      { key: "D", text: "<running/>" }
    ],
    answer: ["A", "C", "D"],
    explanation: "NETCONF 标准定义的核心配置数据库（Configuration Datastore）共有三种：**`<running/>`**（当前运行生效配置）、**`<candidate/>`**（候选配置库，可验证后 `<commit/>`）和 **`<startup/>`**（下次启动加载配置）。不存在 `<rollback/>` 数据库。"
  },
  {
    id: "OM60",
    officialNo: 60,
    isOfficialMock: true,
    module: "M8",
    type: "multiple",
    difficulty: "基础",
    v2Tag: "V2.0新增·官网模拟",
    sourceTrust: "华为人才在线 V2.0 官方模拟考试原卷 (第60题)",
    stem: "某园区网络中，需要限制仅有特定的用户账号和 IP 地址可以远程登录其他设备进行配置调测，那么网络管理员可以借助以下哪些技术实现访问控制？",
    options: [
      { key: "A", text: "NAT" },
      { key: "B", text: "AAA" },
      { key: "C", text: "ACL" },
      { key: "D", text: "FTP" }
    ],
    answer: ["B", "C"],
    explanation: "限制**特定用户账号**远程登录需使用 **AAA（B）** 进行身份认证与授权；限制**特定源 IP 地址**访问 VTY 界面需配置 **ACL（C）** 并在 VTY 视图下调用 `acl <编号> inbound`。"
  }
];
