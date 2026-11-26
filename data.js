// ============================================================
//  All homepage content lives here. Edit this file to update.
// ============================================================
const SITE = {
  name: "Xuanyu Zheng",
  nameZh: "郑轩宇",
  title: "Tech Lead, Video Understanding",
  org: "Kling-Keye Video Team, KlingAI",
  city: "Beijing, China",
  email: "zxy827@gmail.com",
  links: {
    scholar: "https://scholar.google.com/citations?user=mPDQgQIAAAAJ&hl=en",
    github: "https://github.com/NEUXuanyuZheng",
  },
  lastUpdated: "Nov 2026",
};

const BIO = `I am the Tech Lead of the Video Understanding Group in the
<b>Kling-Keye Video Team</b> at <a href="https://klingai.com/" target="_blank" rel="noopener">KlingAI</a>.
My work centers on <b>multimodal foundation models</b>, with a particular focus on
building models and agents that can truly perceive, reason about, and act on video.
I am a contributor to the <a href="https://huggingface.co/Kwai-Keye" target="_blank" rel="noopener">Keye-VL</a> model series,
and I lead research spanning general-purpose video understanding, agentic video reasoning,
and code-driven video generation (Code2Video).`;

const INTERESTS = [
  ["General Video Understanding", "long-video perception, temporal reasoning, and hallucination mitigation in video MLLMs"],
  ["Video Agents", "agentic video reasoning with tools, memory, and reinforcement learning"],
  ["Code2Video", "code-driven video generation with closed-loop multimodal feedback"],
  ["Multimodal Foundation Models", "pre-training and post-training of large vision-language models"],
];

const HIRING = {
  title: "We're hiring research interns!",
  text: `The Kling-Keye Video Understanding Group is looking for self-motivated research interns
working on <b>video understanding</b> and <b>video agents</b>.`,
  points: [
    "<b>Directions:</b> general video understanding, video agents, Code2Video",
    "<b>Location:</b> Beijing, China",
    "<b>Requirements:</b> prior internship experience in a foundation-model team at a major tech company or AI lab; your own insights into video understanding and a strong drive to innovate",
  ],
  contact: `Interested? Send your CV to <a href="mailto:zxy827@gmail.com">zxy827@gmail.com</a>
(subject: <code>[Intern] Name - School - Direction</code>).`,
};

const NEWS = [
  ["Nov 2026", `<i>VibeVideoAgent</i>, <i>VideoACE</i>, <i>VideoNexus</i> and <i>Rethinking Video Agents</i> are released on arXiv.`],
  ["Oct 2026", `<i>VibeVideoBench</i> for code-driven video generation is released.`],
  ["Jun 2026", `<a href="https://arxiv.org/abs/2606.10651" target="_blank" rel="noopener">Kwai Keye-VL-2.0</a> technical report is released.`],
  ["Feb 2026", `<i>EVA</i> and <i>ELV-Halluc</i> are accepted by <b>CVPR 2026</b>.`],
];

// me: index (0-based) of Xuanyu Zheng in authors, auto-bolded.
// eq: number of leading equal-contribution authors (adds *). venue/highlight optional.
const PUBLICATIONS = [
  { id: "2611.34237", title: "VibeVideoAgent: Closing the Perceptual Loop for Code-Driven Video Generation",
    authors: ["Xuanyu Zheng","Luoyuan Zhang","Yancheng Long","Haoyang Xu","Muxi Diao","Yuzhe Chen","Kaiyu Jiang","Bin Wen","Tingting Gao"],
    venue: "arXiv preprint, 2026", tags: ["Code2Video"] },
  { id: "2611.24184", title: "VideoACE: Benchmarking Agentic Video Understanding through High-Frame-Rate Actions",
    authors: ["Luoyuan Zhang","Xuanyu Zheng","Yancheng Long","Haoyang Xu","Bin Wen","Tingting Gao"],
    venue: "arXiv preprint, 2026", tags: ["Video Agent"] },
  { id: "2611.31883", title: "Rethinking Video Agents: When and Why Video Harnesses Work",
    authors: ["Luoyuan Zhang","Xuanyu Zheng","Yancheng Long","Haoyang Xu","Bin Wen","Tingting Gao"],
    venue: "arXiv preprint, 2026", tags: ["Video Agent"] },
  { id: "2611.21392", title: "VideoNexus: Video Perception Beyond the Reasoning Context",
    authors: ["Yancheng Long","Xuanyu Zheng","Wei Chen","Luoyuan Zhang","Haoyang Xu","Bin Wen","Tingting Gao"],
    venue: "arXiv preprint, 2026", tags: ["Video Understanding"] },
  { id: "2611.15789", title: "VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender",
    authors: ["Xuanyu Zheng", "Luoyuan Zhang", "Yancheng Long", "Haoyang Xu", "Muxi Diao", "Yuzhe Chen", "Kaiyu Jiang", "Bin Wen", "Tingting Gao"], venue: "arXiv preprint, 2026", tags: ["Code2Video"],
    extra: [["project", "https://vibeprevisbench.github.io/"]] },
  { id: "2610.35864", title: "VibeVideoBench: Evaluating Multimodal Agents on Code-Driven Video Generation",
    authors: ["Muxi Diao", "Wenbin Xu", "Lele Yang", "Xuyang Ma", "Yuzhe Chen", "Jiankang Chen", "Kaiyu Jiang", "Changyi Liu", "Haoyu Zhang", "Hongyi Fu", "Jianxiong Wang", "Tianke Zhang", "Haonan Fan", "Yingxin Li", "Bingyi Li", "Xu Wang", "Xuanyu Zheng", "Bin Wen", "Tingting Gao", "Han Li", "Wentao Zhang", "Weiran Xu", "Kongming Liang", "Zhanyu Ma"], venue: "arXiv preprint, 2026", tags: ["Code2Video"] },
  { id: "2609.35497", title: "Sprout: Building Dynamic Memory While Reasoning for Agentic Video Understanding",
    authors: ["Wei Chen","Xuanyu Zheng","Yancheng Long","Haoyang Xu","Kaiyu Jiang","Bin Wen","Tingting Gao","Han Li","Long Chen"],
    venue: "arXiv preprint, 2026", tags: ["Video Agent"] },
  { id: "2609.33465", title: "GSM: Efficient Language Modeling with Shared Global State",
    authors: ["Wei Chen", "Xuanyu Zheng", "Yancheng Long", "Haoyang Xu", "Kaiyu Jiang", "Bin Wen", "Tingting Gao", "Han Li", "Long Chen"], venue: "arXiv preprint, 2026", tags: ["Foundation Model"] },
  { id: "2609.03426", title: "Lngram v2: Latent N-Gram Memory with Interpretable Discrete Representations",
    authors: ["Yunao Zheng", "Bin Wen", "Xiaojie Wang", "Kaiyu Jiang", "Xuanyu Zheng", "Changyi Liu", "Hongyi Fu", "Jianxiong Wang", "Tianke Zhang", "Haonan Fan", "Yingxin Li", "Jiankang Chen", "Xu Wang", "Tingting Gao", "Han Li"], venue: "arXiv preprint, 2026", tags: ["Foundation Model"] },
  { id: "2608.23329", title: "Thinking Beyond Videos: Unifying Video Reasoning and Deep Research for Open-World Video Agents",
    authors: ["Wenqi Liu", "Shijie Ma", "Yunxiao Wang", "Meng Liu", "Qile Su", "Han Liu", "Bohan Hou", "Zeyu Wang", "Xuanyu Zheng", "Changyi Liu", "Tianke Zhang", "Haonan Fan", "Kaiyu Jiang", "Yingxin Li", "Jiankang Chen", "Xu Wang", "Hongyi Fu", "Jianxiong Wang", "Bin Wen", "Tingting Gao", "Han Li", "Jianhua Yin", "Yinwei Wei", "Xuemeng Song"], venue: "arXiv preprint, 2026", tags: ["Video Agent"] },
  { id: "2606.10651", title: "Kwai Keye-VL-2.0 Technical Report",
    authors: ["Kwai Keye Team", "Bin Wen", "Changyi Liu", "Chengru Song", "Chongling Rao", "Guowang Zhang", "Han Li", "Haonan Fan", "Hengrui Ju", "Jiankang Chen", "Jiapeng Chen", "Jiawei Yuan", "Kaixuan Yang", "Kaiyu Jiang", "Kun Gai", "Lingzhi Zhou", "Na Nie", "Sen Na", "Tianke Zhang", "Tingting Gao", "Xuanyu Zheng", "Yulong Chen", "Fan Yang", "Haixuan Gao", "Lele Yang", "Mingqiao Liu", "Muxi Diao", "Qi Zhang", "Qile Su", "Wei Chen", "Wentao Hong", "Xingyu Lu", "Yancheng Long", "Yankai Yang", "Yingxin Li", "Yiyang Fan", "Yu Xia", "Yuzhe Chen", "Ziliang Lai", "Chuan Yi", "Haonan Jia", "Tianming Liang", "Weixin Xu", "Xiaoxiao Ma", "Yang Tian", "Yufei Han", "Feng Han", "Hang Li", "Jing Wang", "Jinghui Jia", "Junmin Chen", "Junyu Shi", "Ruilin Zhang"], venue: "Technical Report, 2026", tags: ["Foundation Model"],
    extra: [["model", "https://huggingface.co/Kwai-Keye"]] },
  { id: "2605.28820", title: "From Pixels to Words — Towards Native One-Vision Models at Scale",
    authors: ["Haiwen Diao", "Jiahao Wang", "Penghao Wu", "Yuhao Dong", "Yuwei Niu", "Yue Zhu", "Zhongang Cai", "Weichen Fan", "Linjun Dai", "Silei Wu", "Xuanyu Zheng", "Mingxuan Li", "Yuanhan Zhang", "Bo Li", "Hanming Deng", "Huchuan Lu", "Quan Wang", "Lei Yang", "Lewei Lu", "Dahua Lin", "Ziwei Liu"], venue: "arXiv preprint, 2026", tags: ["Foundation Model"] },
  { id: "2605.28023", title: "VCap: Hypergeometric Rewards for Weak-to-Strong Visual Captioning",
    authors: ["Xingyu Lu", "Jinpeng Wang", "Yi-Fan Zhang", "Yankai Yang", "Yancheng Long", "Yiyang Fan", "Xuanyu Zheng", "Haonan Fan", "Kaiyu Jiang", "Tianke Zhang", "Changyi Liu", "Bin Wen", "Fan Yang", "Tingting Gao", "Han Li", "Chun Yuan"], venue: "arXiv preprint, 2026", tags: ["Video Understanding"] },
  { id: "2603.22918", title: "EVA: Efficient Reinforcement Learning for End-to-End Video Agent",
    authors: ["Yaolun Zhang", "Ruohui Wang", "Jiahao Wang", "Yepeng Tang", "Xuanyu Zheng", "Haonan Duan", "Hao Lu", "Hanming Deng", "Lewei Lu"], venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (<b>CVPR</b>), 2026", tags: ["Video Agent"], highlight: "CVPR 2026" },
  { id: "2508.21496", title: "ELV-Halluc: Benchmarking Semantic Aggregation Hallucinations in Long Video Understanding",
    authors: ["Hao Lu", "Jiahao Wang", "Yaolun Zhang", "Ruohui Wang", "Xuanyu Zheng", "Yepeng Tang", "Dahua Lin", "Lewei Lu"], venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (<b>CVPR</b>), 2026", tags: ["Video Understanding"], highlight: "CVPR 2026" },
];
