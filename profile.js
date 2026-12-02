// 唯一的个人资料入口：修改这里，主页与在线 CV 会一起更新。
// About Me：只改下方 about 的两端反引号之间的整段文字，空一行分段。
// 其它字段：只改引号内文字；多条记录用英文逗号分隔。详细说明见 README.md。
// 此文件会公开，请勿填写密码、身份证号、家庭住址等私密信息。
window.ACADEMIC_PROFILE = {
  // 所有占位内容换成真实资料后改为 false，隐藏模板提示。
  templatePreview: false,
  lastUpdated: "Nov 2026",

  name: "Zhaoxu Liu",
  role: "Undergraduate Student · Researcher",
  cvHeadline: "Undergraduate at Jilin University", // CV 姓名下方的身份介绍。
  department: "School of Artificial Intelligence",
  institution: "Jilin University",
  location: "Changchun, China",
  email: "zhaoxvliu@gmail.com",
  homepage: "https://zhaoxuliu.github.io/", // CV 顶部的个人主页链接。
  photo: "assets/zhaoxu-liu-portrait.jpg", // 更换照片时，先上传图片，再更新这里的路径。

  // 空字符串表示尚未填写；正式模式下会自动隐藏没有地址的链接。
  links: {
    scholar: "https://scholar.google.com/citations?user=Ot1NMrsAAAAJ",
    github: "https://github.com/ZhaoxuLiu",
    orcid: "https://orcid.org/0009-0002-6983-2510",
    linkedin: "https://www.linkedin.com/in/zhaoxv-liu-629556390/",
    x: "https://x.com/zhaoxvliu",
  },

  // ==================== About Me 整段编辑区 ====================
  // 在两端反引号之间直接写完整介绍，可以粘贴多行文字，空一行分段。
  // 这块文字完全由你控制；姓名、身份、学校、研究方向、邮箱不会自动拼接进来。
  // 正文里写出的邮箱会自动变成可点击链接。不需要写 HTML。
  about: `
I am currently an Undergraduate Student · Researcher in School of Artificial Intelligence at Jilin University.

Currently, my research interests focus on self-evolving agent,recursive self-improvement, and multi-agent systems. 

I am always glad to exchange ideas about research and potential collaborations. Contact me at zhaoxvliu@gmail.com.
`,
  // ==================== About Me 编辑区结束 ====================

  researchStatement: "My research interests lie in self-evolving agents, recursive self-improvement, and multi-agent systems. I am particularly interested in how agents can learn from experience and feedback to improve their capabilities, both individually and through collaboration. These interests span adaptation within individual agents and coordination across multiple agents, connecting individual improvement with system-level intelligence.", // CV 研究概述；仅展开已确认的研究兴趣，不描述尚未确认的工作或成果。
  researchInterests: ["Self-evolving Agent", "Recursive Self-Improvement", "Multi-Agent Systems"],

  // 新闻只在主页展示，不会加入 CV。没有新闻时填写 []。
  news: [
    { date: "2026-11", text: "Our survey on reliable RSI is now available online."},
    { date: "2026-08", text: "Our survey on graph engineering is now available online." },
    { date: "2026-05", text: "We are awarded Finalist(Top 1-2%) at MCM/ICM." },
  ],

  // 论文顺序和作者顺序均按下面填写的顺序展示，不会自动调整。
  publications: [
    {
      title: "What Improves, Who Drives It: A Roadmap Towards Reliable Recursive Self-Improvement",
      // 按 arXiv:2611.37168 首页核对；coFirst: true 以 † 标记共同一作。
      authors: [
        { name: "Zhaoxu Liu", me: true, coFirst: true },
        { name: "Yuyuan Feng", coFirst: true },
        { name: "Sihan Huang" },
        { name: "Haocong Niu" },
        { name: "Chaobin Yang" },
        { name: "Yujing Zhang" },
        { name: "Chang Yang" },
        { name: "Wei Chen" },
        { name: "Jiwei Zheng" },
        { name: "Jiao Li" },
        { name: "Zhihong Zhang" },
        { name: "Xiao Huang" },
        { name: "Xin Wang" },
        { name: "Qinggang Zhang" },
        { name: "Yi Chang" },
      ],
      year: "2026",
      venue: "arXiv:2611.37168",
      submission: "Submitted to ACM TIST",
      image: "",
      paperUrl: "https://arxiv.org/abs/2611.37168",
      projectUrl: "https://github.com/DEEP-JLU/Awesome-RSI",
    },
    {
      title: "Graph Engineering in the Era of LLM Agents: From Individual Intelligence to System Intelligence",
      // 按论文首页核对：前四位为共同一作，以 coFirst: true 统一标为 †。
      // 本人加 me: true；主页和 CV 保留所有共同一作、本人及首尾作者；主页可展开全部，复制引用保留完整名单。
      authors: [
        { name: "Yuyuan Feng", coFirst: true },
        { name: "Zhishang Xiang", coFirst: true },
        { name: "Chaobin Yang", coFirst: true },
        { name: "Qichao Ma", coFirst: true },
        { name: "Zerui Chen" },
        { name: "Yujing Zhang" },
        { name: "Ke Huang" },
        { name: "Chuanjie Wu" },
        { name: "Zhaoxu Liu", me: true },
        { name: "Yili Wang" },
        { name: "Xin He" },
        { name: "Jiapu Wang" },
        { name: "Zijin Hong" },
        { name: "Hao Chen" },
        { name: "Yuanchen Bei" },
        { name: "Kun Wang" },
        { name: "Shengyuan Chen" },
        { name: "Ningyu Zhang" },
        { name: "Enyan Dai" },
        { name: "Linhao Luo" },
        { name: "Qingyi Pan" },
        { name: "Qi Wang" },
        { name: "Wenqi Fan" },
        { name: "Guangjing Wang" },
        { name: "Na Zou" },
        { name: "Yangqiu Song" },
        { name: "Xin Wang" },
        { name: "Zechao Li" },
        { name: "Xia Hu" },
        { name: "Qing Li" },
        { name: "Xiao Huang" },
        { name: "Zhihong Zhang" },
        { name: "Jinsong Su" },
        { name: "Qinggang Zhang" },
        { name: "Yi Chang" },
      ],
      year: "2026",
      venue: "arXiv:2608.21156",
      submission: "Submitted to ACM CSUR",
      image: "", // 可选：assets/paper-figure.png
      paperUrl: "https://arxiv.org/abs/2608.21156",
      projectUrl: "https://github.com/DEEP-JLU/Awesome-Graph-Engineering",
    },
  ],

  // CV 的独立开源项目模块。描述项目本身；个人身份只写已确认的事实。
  // stars 是核查时的仓库总数，starsAsOf 记录核查日期，不代表个人贡献数量。
  openSourceProjects: [
    {
      name: "Awesome-Graph-Engineering",
      url: "https://github.com/DEEP-JLU/Awesome-Graph-Engineering",
      stars: 423,
      starsAsOf: "2026-11-29",
      role: "Co-author of the associated survey",
      description: "Companion resource collection for the Graph Engineering survey, covering research papers, benchmarks, and open-source projects on LLM agents.",
    },
  ],

  // 教育经历同步到主页和 CV。请按最近的经历在前排序。
  education: [
    {
      period: "2024 — 2028(expected)",
      title: "Bachelor of Engineering in Artificial Intelligence",
      organization: "Jilin University",
      department: "School of Artificial Intelligence",
      logo: "assets/jilin-university.gif", // 可选：校徽图片路径；留空则不显示校徽。
      location: "Changchun,China",
    },
  ],

  // CV 中的科研经历；showOnHomepage 改 true 也会出现在主页经历区。
  // 没有科研经历请填写 []，整个标题也会隐藏。
  researchExperience: [
    {
      period: "2026 — Present",
      title: "Research Assistant",
      organization: "DEEP Lab,Jilin University",
      location: "Changchun,China",
      showOnHomepage: true,
      details: ["Advisor: Prof. [Qinggang Zhang](https://qing145.github.io/)"],
    },
  ],

  // 技能仅用于 CV；没有内容时填写 []。
  skills: [], // 已清空模板技能；以后只填写希望在 CV 中展示的真实技能。
  // 获奖记录只维护这一处，同时更新主页与 CV。
  awards: [
    {
      competition: "MCM/ICM",
      role: "Team Captain",
      result: "Finalist (Top 1-2%)",
      year: "2026",
      details: [
        "Mathematical Contest in Modeling / Interdisciplinary Contest in Modeling",
        "Organizer: [COMAP](https://www.contest.comap.com/undergraduate/contests/mcm/contests/2026/results/)",
      ],
    },
  ],
};
