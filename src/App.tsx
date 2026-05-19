/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Hash, 
  Sparkles, 
  TrendingUp, 
  Flame, 
  ThumbsUp, 
  MessageCircle,
  ChevronLeft, 
  Cpu, 
  CheckCircle, 
  PenLine,
  Plus, 
  Mic, 
  Play,
  Pause,
  Loader2,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Topic {
  id: number;
  title: string;
  tag: string;
  author: string;
  likes: number;
  desc: string;
  time: string;
  consensusProb: number;
}

enum View {
  HOME = 'home',
  DETAIL = 'detail',
  CREATE_TOPIC = 'create_topic'
}

// --- Seed Data ---

const SEED_DATA: Topic[] = [
  { id: 1, title: "2024 年底 SpaceX 星舰能实现月球轨道回收吗？", tag: "SpaceX 星舰试飞", author: "每日洞见官方", likes: 4210, desc: "随着第六次试飞成功，专家的辩论焦点已转向年底的月球轨道模拟回收测试。这不仅是工程奇迹，更是商业航天的分水岭。SpaceX 的进度表往往激进，但其实际执行力一次次打破质疑。", time: "2分钟前", consensusProb: 74.2 },
  { id: 2, title: "美联储是否会在 2025 年初累计降息超过 100 个基点？", tag: "证券焦点", author: "金融先驱", likes: 892, desc: "目前的就业报告显示出复杂的信号。市场正在博弈：美联储会选择激进的宽松政策，还是维持高利率以彻底消灭通胀？", time: "15分钟前", consensusProb: 42.0 },
  { id: 3, title: "2024 全球平均气温是否会打破最高纪录？", tag: "气象预警", author: "地球观察者", likes: 1560, desc: "厄尔尼诺现象的影响正在显现。多国气象部门预警，这对人类历史上意味着什么？这将是人类历史上最炎热的一年吗？", time: "1小时前", consensusProb: 88.5 },
  { id: 4, title: "下一代 AI 架构是否会在 2024 年内取代 Transformer？", tag: "AI 全球开发者大会", author: "极客评论员", likes: 678, desc: "Mamba 和 RWKV 等架构正受到挑战 Transformer 的统治地位。开发者大会是否会发布基于全新非注意机制架构的智能模型？", time: "3小时前", consensusProb: 31.4 },
  { id: 5, title: "某知名巨头是否会在今年 Q3 前发布首款折叠屏手机？", tag: "产业风向", author: "产业雷达", likes: 456, desc: "供应链传闻沸沸扬扬。这款备受瞩目的设备是否真的存在？它将如何重新定义移动办公的效率？", time: "12小时前", consensusProb: 65.0 }
];

const CREATION_TOPICS_SEED = [
  { tag: "AGI全面超越人类智慧", question: "你认为人工智能（AGI）会在 2030 年前全面超越人类最高智慧吗？" },
  { tag: "脑机接口主流化取代手机", question: "未来 10 年内，脑机接口等侵入/非侵入终端会彻底取代智能手机吗？" },
  { tag: "无人驾驶出租车普及", question: "到 2028 年，全无人驾驶出行（Robotaxi）会成为一二线都市交通的主流吗？" },
  { tag: "虚拟现实生活时长超越物理", question: "2035 年前，人类每天在虚拟现实（Metaverse）中的平均时长会超过物理世界吗？" },
  { tag: "癌症被彻底攻克治愈", question: "基于 mRNA 与纳米机器人等技术，人类能在 2032 年前彻底征服大部分恶性肿瘤吗？" },
  { tag: "常温超导大规模商用", question: "未来 8 年内，常温超导材料能够真正走出实验室，实现无损耗电网供电吗？" },
  { tag: "法定每周三日工作制", question: "随着人工智能极大解放生产力，每周 3 天工作制会在 2030 年前全面普及吗？" },
  { tag: "平民火星移民首航", question: "人类会在 2035 年前成功将第一批商业自费平民（非宇航员）送上火星定居吗？" },
  { tag: "传统高等学府实体消亡", question: "2030 年后，传统实体大学会因为拟真 AI 超级导师的普及而消亡过半吗？" },
  { tag: "人类意识云端上传", question: "你认为 2040 年前，人类可以完美将大脑意识上传云端，实现首例“数字永生”吗？" },
  { tag: "沿海大都市气候性迁移", question: "本世纪中叶前，由于海平面上升 and 灾害，至少一个国际一线沿海都市会整体内迁吗？" },
  { tag: "人型机器人进入千万家", question: "到 2030 年，像洗碗扫地一样全能的“保姆型”人形机器会像冰箱一样普及吗？" },
  { tag: "顶流超级明星被AI包揽", question: "未来 5 年内，全球最顶流偶像/歌手的粉丝量与商业估值将被 AI 虚拟人彻底碾压吗？" },
  { tag: "人类首次官方宣布地外生命", question: "基于深空探测，科学界会在 2030 年前正式宣布在太阳系或系外发现生命存在证据吗？" },
  { tag: "生物特征完全消灭实体证件", question: "10 年内，视网膜及手掌静脉识别是否会彻底消除物理身份证和传统数字密码？" },
  { tag: "核聚变电网点亮首个城市", question: "2035 年前，世界上会出现第一个完全由商业受控核聚变电网支撑供电的城市吗？" },
  { tag: "立法赋予AI基本生存权", question: "未来 5 年内，主要国家会通过立法强制赋予拥有深度思维的高级 AI 某种基本人权吗？" },
  { tag: "人造培植肉市占超越天然", question: "到 2030 年，超市里销售的实验室培植肉（非屠宰肉）市场占有率会超越天然肉类吗？" }
];

const PROB_LEVELS = [
  { val: "10%", desc: "极其渺茫 (Highly Unlikely)" },
  { val: "30%", desc: "概率较低 (Unlikely)" },
  { val: "50%", desc: "对半开 / 难料 (Even Chance)" },
  { val: "70%", desc: "大概率发生 (Highly Likely)" },
  { val: "90%", desc: "势在必行 (Almost Certain)" }
];

const HOT_SPOTS_HOME = [
  { text: "SpaceX 星舰试飞", color: "from-blue-500 to-indigo-600" },
  { text: "AI 开发者大会", color: "from-purple-500 to-pink-600" },
  { text: "冬季露营趋势", color: "from-emerald-500 to-teal-600" }
];

// --- Sub Views for Composer ---
enum ComposerStep {
  TOPIC_PICKER,
  CUSTOM_INPUT,
  PROB_PICKER,
  RECORDING,
  RESULT
}

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [probValue, setProbValue] = useState(50);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activePodcastIndex, setActivePodcastIndex] = useState<number | null>(null);
  const [isPodcastPlaying, setIsPodcastPlaying] = useState(false);

  // --- Composer States ---
  const [composerStep, setComposerStep] = useState<ComposerStep>(ComposerStep.TOPIC_PICKER);
  const [composerTopics, setComposerTopics] = useState<typeof CREATION_TOPICS_SEED>([]);
  const [isRefreshingTopics, setIsRefreshingTopics] = useState(false);
  const [compSelectedTopic, setCompSelectedTopic] = useState<{ tag: string; question: string } | null>(null);
  const [compProbIndex, setCompProbIndex] = useState(2);
  const [compCustomText, setCompCustomText] = useState("");
  const [compRecordingTime, setCompRecordingTime] = useState(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    refreshTopics();
  }, []);

  const refreshTopics = () => {
    setIsRefreshingTopics(true);
    setTimeout(() => {
      const shuffled = [...CREATION_TOPICS_SEED].sort(() => 0.5 - Math.random());
      setComposerTopics(shuffled.slice(0, 10));
      setIsRefreshingTopics(false);
    }, 500);
  };

  const startComposerTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCompRecordingTime(60);
    timerRef.current = setInterval(() => {
      setCompRecordingTime(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setComposerStep(ComposerStep.RESULT);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopComposerTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (activePodcastIndex !== null && currentView === View.HOME) {
      const timer = setTimeout(() => {
        const slider = document.getElementById('podcast-slider');
        if (slider) {
          slider.scrollTo({
            left: activePodcastIndex * slider.offsetWidth,
            behavior: 'smooth'
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [activePodcastIndex, currentView]);

  const pageVariants = {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.02 },
  };

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
    setProbValue(50);
    setCurrentView(View.DETAIL);
  };

  const playPodcast = (index: number) => {
    if (activePodcastIndex === index) {
      if (isPodcastPlaying) {
        speechSynthesis.pause();
        setIsPodcastPlaying(false);
      } else {
        if (speechSynthesis.paused) {
          speechSynthesis.resume();
          setIsPodcastPlaying(true);
        } else {
          startSpeech(index);
        }
      }
    } else {
      startSpeech(index);
    }
  };

  const startSpeech = (index: number) => {
    speechSynthesis.cancel();
    setActivePodcastIndex(index);
    const utterance = new SpeechSynthesisUtterance(HOT_SPOTS_HOME[index].text);
    utterance.lang = 'zh-CN';
    utterance.onend = () => {
      setIsPodcastPlaying(false);
      // Removed auto-retrigger for stability, but kept the flag handling
    };
    speechSynthesis.speak(utterance);
    setIsPodcastPlaying(true);
  };

  const submitPrediction = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 800);
  };

  const VoiceWave = () => (
    <div className="flex items-center gap-0.5 h-3">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ height: [2, 12, 2] }}
          transition={{ duration: 0.4 + i * 0.05, repeat: Infinity, ease: "easeInOut" }}
          className="w-0.5 bg-white rounded-full opacity-60"
        />
      ))}
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-screen font-sans">
      <div className="w-[375px] h-[812px] bg-[#111] border-[12px] border-[#1c1c1c] rounded-[50px] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-1/2 -translateX-1/2 w-[150px] h-[30px] bg-[#1c1c1c] rounded-b-[18px] z-50"></div>
        <div className="relative w-full h-full bg-[#f8fafc] rounded-[38px] overflow-hidden">
          
          <AnimatePresence mode="wait">
            {currentView === View.HOME && (
              <motion.div 
                key="home"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="absolute inset-0 no-scrollbar overflow-y-auto"
              >
                <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-5 pt-8 pb-3 flex items-center justify-between">
                  <div className="w-8" />
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
                    <h1 className="text-lg font-black tracking-tighter text-slate-800">预测</h1>
                  </div>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => { setComposerStep(ComposerStep.TOPIC_PICKER); setCurrentView(View.CREATE_TOPIC); }}
                    className="text-slate-800 p-1 active:scale-95"
                  >
                    <PenLine className="w-5 h-5" />
                  </motion.button>
                </header>

                <main className="p-4 space-y-6">
                  {/* Banner Area */}
                  <div className="relative h-32 mb-6">
                    <AnimatePresence mode="wait">
                      {activePodcastIndex === null ? (
                        <motion.div 
                          key="default-banner"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white overflow-hidden shadow-lg shadow-blue-100"
                        >
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="w-4 h-4 text-yellow-300" />
                              <span className="text-[10px] font-bold tracking-widest uppercase opacity-80">预测</span>
                            </div>
                            <h2 className="text-xl font-black mb-1 leading-tight">洞见价值，预见未来。</h2>
                            <p className="text-blue-100 text-[10px] leading-relaxed opacity-90">你的观点将塑造未来。</p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="podcast-banner"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute inset-0 bg-slate-900 rounded-3xl overflow-hidden shadow-xl"
                        >
                          <div className="flex h-full overflow-x-auto no-scrollbar snap-x snap-mandatory" id="podcast-slider">
                            {HOT_SPOTS_HOME.map((hot, idx) => (
                              <div key={idx} className="flex-shrink-0 w-full h-full snap-center p-6 text-white flex flex-col justify-between relative">
                                <div className="absolute top-0 right-0 p-4 opacity-20"><Hash className="w-20 h-20" /></div>
                                <div className="relative z-10">
                                  <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                      <div className="bg-indigo-600 p-1 rounded-md cursor-pointer" onClick={() => playPodcast(idx)}>
                                        {isPodcastPlaying && activePodcastIndex === idx ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                                      </div>
                                      <span className="text-[10px] font-black tracking-widest uppercase opacity-60">播客精选：博弈时空</span>
                                    </div>
                                    <button onClick={(e) => { e.stopPropagation(); speechSynthesis.cancel(); setActivePodcastIndex(null); setIsPodcastPlaying(false); }} className="p-1 hover:bg-white/10 rounded-full transition-colors"><X className="w-3 h-3" /></button>
                                  </div>
                                  <h2 className="text-lg font-black leading-tight mb-1 truncate">{hot.text}</h2>
                                  <p className="text-[9px] text-indigo-300 font-bold">第 42 期 · 2024年5月 · 播主：深空观察员</p>
                                </div>
                                <div className="relative z-10 flex items-center justify-between mt-auto">
                                  <VoiceWave />
                                  <div className="flex items-center gap-2">
                                    <span className="text-[9px] font-black opacity-40">左右滑动切换频道</span>
                                    <div className="flex gap-1">
                                      {HOT_SPOTS_HOME.map((_, i) => <div key={i} className={`w-1 h-1 rounded-full transition-colors ${idx === i ? 'bg-white' : 'bg-white/20'}`} />)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <section className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                      <TrendingUp className="text-indigo-600 w-4 h-4" />
                      <h2 className="text-sm font-black text-slate-800">今日热点精选</h2>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                      {HOT_SPOTS_HOME.map((hot, idx) => (
                        <motion.div key={idx} whileTap={{ scale: 0.95 }} onClick={() => playPodcast(idx)} className={`flex-shrink-0 w-32 aspect-square rounded-3xl bg-gradient-to-br ${hot.color} p-4 flex flex-col justify-between shadow-md cursor-pointer`}>
                          <h3 className="text-white font-black text-[10px] leading-tight">{hot.text}</h3>
                          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white">
                            {isPodcastPlaying && activePodcastIndex === idx ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4 pb-12">
                    <div className="flex items-center gap-2 px-1">
                      <Flame className="text-orange-500 w-4 h-4 fill-orange-500" />
                      <h2 className="text-sm font-black text-slate-800">正在进行的预测</h2>
                    </div>
                    <div className="space-y-3">
                      {SEED_DATA.map(topic => (
                        <div key={topic.id} onClick={() => handleTopicClick(topic)} className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm active:scale-[0.98] transition-transform cursor-pointer group relative">
                          <span className="text-[9px] text-slate-300 font-bold absolute top-5 right-6">{topic.time}</span>
                          <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-2">
                               <span className="px-2.5 py-0.5 text-[9px] font-black rounded-full uppercase bg-amber-100 text-amber-800 border border-amber-200"># {topic.tag}</span>
                             </div>
                          </div>
                          <h3 className="text-sm font-black text-slate-800 mb-1 leading-snug group-hover:text-indigo-600 transition-colors pr-12">{topic.title}</h3>
                          
                          <div className="mb-3 flex items-center gap-1.5 px-0.5">
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">综合概率</span>
                            <span className={`text-[10px] font-black ${topic.consensusProb > 60 ? 'text-emerald-600' : topic.consensusProb < 40 ? 'text-rose-600' : 'text-indigo-600'}`}>{topic.consensusProb}%</span>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-1.5">
                              <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[8px] font-black text-slate-400">{topic.author[0]}</div>
                              <span className="text-[9px] font-bold text-slate-600">{topic.author}</span>
                            </div>
                            <div className="flex items-center gap-3 text-[9px] font-black text-slate-400">
                              <div className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {topic.likes}</div>
                              <div className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {Math.floor(topic.likes / 10)}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </main>
              </motion.div>
            )}

            {currentView === View.DETAIL && selectedTopic && (
              <motion.div 
                key="detail"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-white no-scrollbar overflow-y-auto"
              >
                <div className="p-5 pt-10 border-b border-slate-50 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-50">
                  <button onClick={() => setCurrentView(View.HOME)} className="flex items-center gap-1 text-xs font-bold text-slate-500 active:scale-95"><ChevronLeft className="w-4 h-4" />返回社区</button>
                  <div className="bg-indigo-600 p-1.5 rounded-lg shadow-sm">
                    <Hash className="text-white w-3 h-3" />
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full">
                    <TrendingUp className="w-3 h-3 text-amber-600" />
                    <span className="text-[9px] font-black text-amber-700 uppercase tracking-widest">关联热点：{selectedTopic.tag}</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 mb-4 leading-tight">{selectedTopic.title}</h2>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium mb-8">{selectedTopic.desc}</p>

                  {/* AI Consensus Probability Block */}
                  <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden mb-8 shadow-2xl">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Cpu className="w-32 h-32" />
                    </div>
                    <div className="relative z-10 text-center">
                      <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/10 rounded-full border border-white/10">
                        <Sparkles className="w-3 h-3 text-yellow-400" />
                        <span className="text-[9px] font-black tracking-widest uppercase opacity-80">AI 综合预测共识</span>
                      </div>
                      <div className="flex items-center justify-center gap-4 mb-6">
                        <span className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 to-purple-500">
                          {selectedTopic.consensusProb}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedTopic.consensusProb}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        />
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">
                        Consensus Stability: <span className="text-emerald-400">High</span>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="px-6 py-8 space-y-8 bg-slate-50/50 border-y border-slate-100">
                   <div className="space-y-4">
                     <div className="flex items-center justify-between">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">主流模型推演概率</h5>
                       <span className="text-[8px] font-black text-slate-300 uppercase">Real-time Inference</span>
                     </div>
                     <div className="grid grid-cols-4 gap-2">
                       {[
                         { name: "GPT-4o", prob: 78 },
                         { name: "Claude 3.5", prob: 82 },
                         { name: "Gemini 1.5", prob: 75 },
                         { name: "Llama 3", prob: 64 },
                         { name: "Mistral", prob: 61 },
                         { name: "Kimi", prob: 72 },
                         { name: "Yi-Large", prob: 69 },
                         { name: "DeepSeek", prob: 70 }
                       ].map((model, idx) => (
                         <div key={idx} className="bg-white border border-slate-100 rounded-xl p-2 flex flex-col items-center justify-center shadow-sm">
                           <span className="text-[7px] font-black text-slate-400 uppercase mb-1 truncate w-full text-center">{model.name}</span>
                           <span className="text-[10px] font-black text-indigo-600">{model.prob}%</span>
                         </div>
                       ))}
                     </div>
                   </div>

                   <div className="show-more-ai-opinion space-y-4 pt-6 border-t border-slate-100">
                     <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI 观点综述</h5>
                     <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm">
                        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                          基于全网主流 AI 架构的并行推演：当前技术乐观主义占据主导。预测趋势与社区高频讨论点呈现 92% 的强相关性。历史数据表明，此类工程奇迹的商业落地往往存在“非线性跳跃”。
                        </p>
                     </div>
                   </div>

                   <div className="space-y-4 pt-6 border-t border-slate-100">
                      <div className="flex justify-between items-end">
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">设定您的预测概率</h5>
                        <div className="flex items-center gap-2">
                           <span className="text-xs font-black text-slate-300">YOUR CALL:</span>
                           <span className="text-4xl font-black tracking-tighter text-indigo-600">{probValue}%</span>
                        </div>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={probValue} 
                        onChange={(e) => setProbValue(parseInt(e.target.value))} 
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
                      />
                      <button 
                        onClick={submitPrediction} 
                        className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-100 active:scale-95 transition-transform flex items-center justify-center gap-2 text-sm"
                      >
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : '确认预测数据并同步'}
                      </button>

                      <div className="pt-4 space-y-3">
                        <div className="flex items-center justify-between px-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">发表见解理由</label>
                        </div>
                        <div className="relative group">
                          <textarea 
                            placeholder="分享您的独到洞见..."
                            rows={3}
                            className="w-full bg-white border border-slate-100 rounded-2xl p-4 text-[11px] font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none shadow-sm pr-12"
                          />
                          <div className="absolute right-3 bottom-3 flex items-center gap-2">
                            <motion.button 
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-indigo-600 transition-colors"
                            >
                              <Mic className="w-4 h-4" />
                            </motion.button>
                            <motion.button 
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-indigo-600 rounded-full text-white shadow-md shadow-indigo-100"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                   </div>
                </div>

                <div className="p-6 bg-white pb-12">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-50 pb-2">
                    社区深度互动 ({Math.floor(selectedTopic.likes / 5)})
                  </h4>
                  <div className="space-y-6">
                    {[
                      { user: "SpaceTechX", val: "85%", text: "核心在于液氧甲烷发动机的循环利用率，目前的遥测数据非常乐观。" },
                      { user: "金融猎手", val: "42%", text: "估值已经透支了未来五年的预期，短期内工程挑战依然巨大。" },
                      { user: "前沿观察", val: "78%", text: "政策面大开绿灯，这是商业航天有史以来最好的外部环境。" }
                    ].map((comment, idx) => (
                      <div key={idx} className="flex gap-4 group">
                        <div className="w-10 h-10 rounded-2xl bg-slate-50 flex-shrink-0 flex items-center justify-center text-[10px] font-black text-slate-400 border border-slate-100 shadow-sm relative overflow-hidden">
                          {comment.user[0]}
                        </div>
                        <div className="flex-1 bg-slate-50/50 p-4 rounded-3xl rounded-tl-none border border-slate-100 group-hover:bg-slate-50 transition-colors">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight">{comment.user}</span>
                            <span className={`px-2 py-0.5 text-[9px] font-black rounded-md ${parseInt(comment.val) > 60 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                              POS: {comment.val}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{comment.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {currentView === View.CREATE_TOPIC && (
              <motion.div 
                key="create_topic"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0 bg-white z-[60] flex flex-col pt-4 overflow-hidden"
              >
                {/* Topic Picker */}
                {composerStep === ComposerStep.TOPIC_PICKER && (
                  <div className="flex flex-col h-full">
                    <div className="w-full h-1 flex justify-center mb-4 cursor-pointer" onClick={() => setCurrentView(View.HOME)}><div className="w-12 h-1 bg-slate-100 rounded-full" /></div>
                    <div className="px-8 pt-4 pb-3 flex-shrink-0 relative">
                      <h2 className="text-2xl font-black text-slate-800 mb-1">发表洞见</h2>
                      <p className="text-slate-400 text-[10px] font-bold italic">选择一个热门预测问题，发表你的观点</p>
                      <button onClick={() => setComposerStep(ComposerStep.CUSTOM_INPUT)} className="absolute top-4 right-8 px-3.5 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-black active:scale-95">+新话题</button>
                    </div>
                    <div className="flex-1 px-6 overflow-y-auto space-y-3 pb-24 no-scrollbar">
                      {composerTopics.map((item, idx) => (
                        <motion.button key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} onClick={() => { setCompSelectedTopic(item); setComposerStep(ComposerStep.PROB_PICKER); }} className="w-full bg-slate-50 p-4 border border-slate-100 rounded-3xl text-left active:scale-[0.98]">
                          <span className="text-[9px] font-black text-indigo-500 tracking-wider"># {item.tag}</span>
                          <p className="text-[12px] font-bold text-slate-700 leading-relaxed mt-1">{item.question}</p>
                        </motion.button>
                      ))}
                      <button onClick={refreshTopics} className="w-full p-3 bg-white border border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2"><Loader2 className={`w-3 h-3 text-slate-400 ${isRefreshingTopics ? 'animate-spin' : ''}`} /><span className="text-[10px] text-slate-400 font-bold uppercase">换一批预测</span></button>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-white p-6 pt-2"><button onClick={() => setCurrentView(View.HOME)} className="w-full p-4 rounded-2xl bg-slate-100 text-slate-600 font-bold active:scale-95 text-sm">取消</button></div>
                  </div>
                )}

                {/* Custom Input */}
                {composerStep === ComposerStep.CUSTOM_INPUT && (
                  <div className="flex flex-col h-full px-8 pt-12">
                     <button onClick={() => setComposerStep(ComposerStep.TOPIC_PICKER)} className="text-slate-400 font-bold text-sm flex items-center gap-1 mb-8"><ChevronLeft className="w-4 h-4" /> 返回</button>
                     <div className="text-center mb-8"><h3 className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mb-2">您的未来主题</h3><p className="text-xs text-slate-400">请输入您想要发表见解的预测话题</p></div>
                     <textarea value={compCustomText} onChange={(e) => setCompCustomText(e.target.value)} maxLength={100} placeholder="例如：2028年前，商业化太空旅行将实现吗？" className="w-full p-5 rounded-[2rem] border-2 border-slate-100 bg-slate-50 text-slate-700 text-sm font-bold resize-none h-40 outline-none focus:border-indigo-300" />
                     <div className="text-right mt-2 text-[10px] text-slate-300 font-bold">{compCustomText.length}/100</div>
                     <button disabled={!compCustomText.trim()} onClick={() => { setCompSelectedTopic({ tag: "自定义话题", question: compCustomText }); setComposerStep(ComposerStep.PROB_PICKER); }} className="mt-auto mb-8 w-full py-4 rounded-2xl bg-slate-900 text-white font-bold active:scale-95 flex items-center justify-center gap-2">下一步：设定预测概率 <Plus className="w-4 h-4" /></button>
                  </div>
                )}

                {/* Probability Picker */}
                {composerStep === ComposerStep.PROB_PICKER && (
                  <div className="flex flex-col h-full bg-white px-8 pt-12">
                    <button onClick={() => setComposerStep(ComposerStep.TOPIC_PICKER)} className="text-slate-400 font-bold text-sm flex items-center gap-1 mb-8"><ChevronLeft className="w-4 h-4" /> 返回话题</button>
                    <div className="bg-indigo-50/60 p-6 rounded-[2rem] text-center mb-8"><p className="text-sm font-black text-slate-800 leading-relaxed">{compSelectedTopic?.question}</p></div>
                    <div className="text-center py-8 bg-slate-50 rounded-[2.5rem] mb-8"><span className="text-4xl font-black text-indigo-600">{PROB_LEVELS[compProbIndex].val}</span><p className="text-[11px] font-bold text-slate-400 mt-2">{PROB_LEVELS[compProbIndex].desc}</p></div>
                    <div className="relative mb-12 flex flex-col items-center">
                       <input type="range" min="0" max="4" step="1" value={compProbIndex} onChange={(e) => setCompProbIndex(parseInt(e.target.value))} className="w-full h-1 bg-slate-100 appearance-none cursor-pointer accent-indigo-500 mb-6" />
                       <div className="w-full flex justify-between px-1">
                         {PROB_LEVELS.map((level, i) => <div key={i} className={`w-2 h-2 rounded-full ${i === compProbIndex ? 'bg-indigo-500 scale-125' : 'bg-slate-300'}`} />)}
                       </div>
                    </div>
                    <button onClick={() => { setComposerStep(ComposerStep.RECORDING); startComposerTimer(); }} className="mt-auto mb-8 w-full py-4 rounded-2xl bg-slate-900 text-white font-black active:scale-95 flex items-center justify-center gap-2">确认并开启语音记录 <CheckCircle className="w-4 h-4" /></button>
                  </div>
                )}

                {/* Recording */}
                {composerStep === ComposerStep.RECORDING && (
                  <div className="flex flex-col h-full bg-white px-10 pt-16">
                    <div className="flex justify-between items-center mb-12"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /><span className="text-slate-400 text-[10px] font-black uppercase">Recording</span></div><button onClick={() => { stopComposerTimer(); setComposerStep(ComposerStep.TOPIC_PICKER); }} className="text-slate-400 font-bold text-xs px-4 py-1.5 bg-slate-50 rounded-full">取消</button></div>
                    <div className="text-center mb-12"><p className="text-slate-300 text-[10px] font-black uppercase mb-3">洞见发表中</p><h3 className="text-lg font-black text-slate-800">{compSelectedTopic?.question}</h3></div>
                    <div className="text-6xl font-black text-slate-900 text-center mb-12 tabular-nums">{formatTime(compRecordingTime)}</div>
                    <div className="flex items-center justify-center gap-1 h-12 mb-20">{[...Array(12)].map((_, i) => <motion.div key={i} animate={{ height: [8, 40, 8] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.05 }} className="w-1 bg-indigo-300 rounded-full" />)}</div>
                    <button onClick={() => { stopComposerTimer(); setComposerStep(ComposerStep.RESULT); }} className="mx-auto w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-transform"><div className="w-8 h-8 bg-white rounded-lg" /></button>
                  </div>
                )}

                {/* Result */}
                {composerStep === ComposerStep.RESULT && (
                  <div className="flex flex-col h-full bg-slate-50/50 p-8 items-center justify-center">
                    <div className="w-full bg-white rounded-[2.5rem] p-8 shadow-2xl text-center mb-12">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-xl mx-auto mb-6">🎙️</div>
                      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-indigo-50 rounded-full border border-indigo-100 text-[11px] font-black text-indigo-600 mb-6">🔮 预测概率：{PROB_LEVELS[compProbIndex].val}</div>
                      <p className="text-sm font-black text-slate-800 leading-snug">{compSelectedTopic?.question}</p>
                    </div>
                    <div className="w-full space-y-3">
                       <button onClick={() => { setCurrentView(View.HOME); setComposerStep(ComposerStep.TOPIC_PICKER); setShowSuccess(true); }} className="w-full py-5 rounded-2xl bg-slate-900 text-white font-black active:scale-95">保存并分享 🚀</button>
                       <button onClick={() => { setCurrentView(View.HOME); setComposerStep(ComposerStep.TOPIC_PICKER); }} className="w-full py-5 rounded-2xl bg-white border border-slate-200 text-slate-700 font-black active:scale-95">仅保存</button>
                       <button onClick={() => setComposerStep(ComposerStep.TOPIC_PICKER)} className="w-full py-3 text-slate-400 text-xs font-bold">取消</button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showSuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[100] bg-indigo-600/95 backdrop-blur-sm flex flex-col items-center justify-center text-white text-center p-10">
                <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}><CheckCircle className="w-16 h-16 mb-4" /></motion.div>
                <h2 className="text-2xl font-black mb-2">预测已同步！</h2>
                <p className="text-sm opacity-80 mb-8">您的数值已被纳入社区共识。</p>
                <button onClick={() => setShowSuccess(false)} className="bg-white text-indigo-600 px-8 py-3 rounded-full text-sm font-black active:scale-95 shadow-xl">继续浏览社区</button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
