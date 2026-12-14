/**
 * resources.js — 华为官方学习资源（书籍 / 视频课程 / 认证页）
 * 所有链接均来自华为官方站点（华为人才在线 e.huawei.com、华为 ICT 学院、
 * 华为人才在线公开课），最后核对时间见 updated 字段。
 */
window.HW_RESOURCES = {
  updated: '2026-12-14',
  official: [
    {
      t: '华为人才在线',
      d: '华为认证、在线学习、ICT 学院官方总入口',
      u: 'https://e.huawei.com/cn/talent',
      tag: '官网'
    },
    {
      t: '华为职业认证全景',
      d: '认证方向、等级（HCIA / HCIP / HCIE）与考试流程',
      u: 'https://e.huawei.com/cn/talent/cert/#/careerCert',
      tag: '认证'
    },
    {
      t: '在线学习 · 课程搜索',
      d: '官方慕课 MOOC 与在线课程，可按 Datacom / Security / Cloud Computing 检索',
      u: 'https://e.huawei.com/cn/talent/#/search?navType=learningNavKey',
      tag: '视频'
    },
    {
      t: '华为 ICT 学院',
      d: '课程目录与院校版课程资源（含《数据通信与网络技术》等数通课程）',
      u: 'https://e.huawei.com/cn/talent/ict-academy/#/home',
      tag: '视频'
    },
    {
      t: '华为 ICT 系列书籍 · 官方书单',
      d: '《华为 ICT 认证系列丛书》全部书目与单书详情页',
      u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2571',
      tag: '书籍'
    },
    {
      t: '华为人才在线公开课',
      d: '官方直播公开课与专栏：Datacom 系列公开课、HCIA-Security、HCIA-Cloud Computing 在线课程',
      u: 'https://appwoyaa7bo9825.h5.xiaoeknow.com/',
      tag: '视频'
    }
  ],
  tracks: {
    datacom: {
      name: '数通 Datacom',
      sub: 'HCIA-Datacom · HCIP-Datacom · HCIE-Datacom',
      certs: [
        {
          t: 'HCIA-Datacom V2.0 · 官方认证页',
          d: '考试代码 H12-811 · 官方考纲、培训目标与考试信息',
          u: 'https://e.huawei.com/cn/talent/#/cert/product-details?certifiedProductId=1307&authenticationLevel=CTYPE_CARE_HCIA&technicalField=IIC&version=2.0'
        },
        {
          t: '华为职业认证全景 · 查询 HCIP / HCIE-Datacom',
          d: '官网认证目录，选择 Datacom 方向查看各级别认证与考试科目',
          u: 'https://e.huawei.com/cn/talent/cert/#/careerCert'
        }
      ],
      books: [
        { t: 'HCIA-Datacom 网络技术学习指南', m: '官方学习指南（理论）· HCIA-Datacom', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2895' },
        { t: 'HCIA-Datacom 网络技术实验指南', m: '配套实验手册 · eNSP 实操', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2889' },
        { t: '数据通信与网络技术', m: '华为 ICT 学院数通教材 · 入门', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2817' },
        { t: '网络基础', m: '数通基础教材', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2893' },
        { t: '网络系统建设与运维（初级）', m: 'ICT 学院 / 1+X 教材', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2805' },
        { t: '网络系统建设与运维（中级）', m: 'ICT 学院 / 1+X 教材', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2807' },
        { t: '网络系统建设与运维（高级）', m: 'ICT 学院 / 1+X 教材', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2809' },
        { t: '高级网络技术', m: '华为 ICT 学院路由交换官方教材 · HCIP / HCIE 进阶', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2903' },
        { t: '路由与交换技术', m: '路由交换技术教程', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2905' },
        { t: '华为交换机学习指南（第二版）', m: '交换机技术专题', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2567' },
        { t: '华为路由器学习指南（第二版）', m: '路由器技术专题', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2877' },
        { t: 'HCNP 路由交换学习指南', m: 'HCIP 路由交换理论', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2881' },
        { t: 'HCNP 路由交换实验指南', m: 'HCIP 路由交换实验', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2879' },
        { t: '华为 VPN 学习指南', m: 'VPN 技术专题', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2883' },
        { t: '华为 MPLS 技术学习指南', m: 'MPLS 技术专题', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2885' },
        { t: '华为 MPLS VPN 学习指南', m: 'MPLS VPN 技术专题', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2887' }
      ],
      videos: [
        { t: '在线学习 · 课程搜索', d: '官方慕课与在线课程，进入后搜索 HCIA-Datacom / HCIP-Datacom 查看最新课程', u: 'https://e.huawei.com/cn/talent/#/search?navType=learningNavKey' },
        { t: '华为 ICT 学院 · 课程目录', d: '数通方向课程：《计算机网络》《数据通信基础》《数据通信与网络技术》等', u: 'https://e.huawei.com/cn/talent/ict-academy/#/home' },
        { t: '华为人才在线公开课 · Datacom 系列', d: '官方 Datacom 系列直播公开课与专栏（手机端可直接观看）', u: 'https://appwoyaa7bo9825.h5.xiaoeknow.com/' }
      ]
    },
    security: {
      name: '安全 Security',
      sub: 'HCIA-Security · HCIP-Security · HCIE-Security',
      certs: [
        {
          t: 'HCIA-Security V4.0 · 官方认证页',
          d: '考试代码 H12-711 · 官方考纲、培训目标与考试信息',
          u: 'https://e.huawei.com/cn/talent/#/cert/product-details?certifiedProductId=603&authenticationLevel=CTYPE_CARE_HCIA&technicalField=IIC&version=4.0'
        },
        {
          t: '华为职业认证全景 · 查询 HCIP / HCIE-Security',
          d: '官网认证目录，选择 Security 方向查看各级别认证与考试科目',
          u: 'https://e.huawei.com/cn/talent/cert/#/careerCert'
        }
      ],
      books: [
        {
          t: 'HCIA-Security 学习指南',
          m: '华为技术有限公司 主编 · 人民邮电出版社 · 2025.03 · ISBN 978-7-115-65715-2（华为 ICT 认证系列丛书，官网书单页暂未单独收录）'
        },
        {
          t: '华为 ICT 认证系列丛书 · 官方书单',
          m: '安全方向教材与实验手册以官方书单页为准',
          u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2571'
        }
      ],
      videos: [
        { t: '在线学习 · 课程搜索', d: '进入后搜索 HCIA-Security / HCIP-Security / HCIE-Security 查看官方课程', u: 'https://e.huawei.com/cn/talent/#/search?navType=learningNavKey' },
        { t: '华为 ICT 学院 · 课程目录', d: '安全方向课程与实验资源', u: 'https://e.huawei.com/cn/talent/ict-academy/#/home' },
        { t: '华为人才在线公开课 · HCIA-Security', d: '《HCIA-Security 华为认证安全工程师在线课程》官方免费专栏（对应 V3.0，学习时请对照最新 V4.0 考纲）', u: 'https://appwoyaa7bo9825.h5.xiaoeknow.com/' }
      ]
    },
    cloud: {
      name: '云计算 Cloud Computing',
      sub: 'HCIA-Cloud Computing · HCIP-Cloud Computing · HCIE-Cloud Computing',
      certs: [
        {
          t: '华为职业认证全景 · 云计算方向',
          d: '进入官网认证目录，选择 Cloud Computing 方向查看 HCIA / HCIP / HCIE 各级别认证与考纲',
          u: 'https://e.huawei.com/cn/talent/cert/#/careerCert'
        }
      ],
      books: [
        { t: '云计算技术', m: '华为 HCIA-Cloud Computing 认证指定教材 · 虚拟化 / 网络 / 存储', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2819' },
        { t: '云计算原理与实践', m: '云计算知识框架与开源实践（KVM / OpenStack / Docker / Kubernetes 等）', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2831' },
        { t: '数据存储技术', m: '存储基础与存储虚拟化', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2901' },
        { t: '云计算技术（华为 ICT 认证教材）', m: '云计算技术入门教材', u: 'https://e.huawei.com/cn/talent/news/#/details?consultationId=2897' }
      ],
      videos: [
        { t: '在线学习 · 课程搜索', d: '进入后搜索 HCIA-Cloud Computing / HCIP / HCIE 查看官方课程', u: 'https://e.huawei.com/cn/talent/#/search?navType=learningNavKey' },
        { t: '华为 ICT 学院 · 课程目录', d: '云计算方向课程与实验资源', u: 'https://e.huawei.com/cn/talent/ict-academy/#/home' },
        { t: '华为人才在线公开课 · HCIA-Cloud Computing', d: '《HCIA-Cloud Computing 华为认证云计算工程师在线课程》官方免费专栏（对应 V4.0，学习时请对照最新考纲）', u: 'https://appwoyaa7bo9825.h5.xiaoeknow.com/' }
      ]
    }
  }
};
