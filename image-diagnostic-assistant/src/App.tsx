import React, { useState, useEffect, useRef } from "react";
import { 
  Mail, 
  Phone, 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  Table, 
  Users, 
  CheckCircle2, 
  Image as ImageIcon, 
  FolderCheck, 
  ArrowRight, 
  Search, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Globe, 
  HelpCircle, 
  Info, 
  Layers, 
  Check, 
  ExternalLink,
  Award,
  MousePointerClick
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// 定义作品项接口
interface WorkItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  metrics: string;
  context: string;
  ownership: string;
  result: string;
  visuals: {
    src: string;
    alt: string;
    placeholderType: "architecture" | "growth" | "spreadsheet" | "ar-twin";
    demoSrc: string;
    subCategory?: string;
  }[];
}

export default function App() {
  // 作品数据
  const worksData: WorkItem[] = [
    {
      id: "architecture",
      category: "SELECTED ARCHITECTURAL WORKS",
      title: "硬核工程表现与顶尖商业制图",
      subtitle: "天津仁爱学院建筑学专业，高精度建模排版",
      metrics: "文件夹内容：大三高分期末作业 × 4 + 完整室内建筑图纸 × 1 + 室内效果图 × 2",
      context: "涵盖大三阶段高强度的建筑设计推演，从5000㎡大型现代主义公共建筑（如贝多芬纪念馆方案）到精细的室内施工级建筑图纸重构。",
      ownership: "独立负责纪念馆立剖面精细化建模、室内施工图绘制，并利用D5/Blender输出极具商业冲击力的空间效果图表现。",
      result: "作品兼具硬核工程制图严谨度与顶尖商业排版美感，向面试官直观呈现出极其扎实的三维建模能力、尺度把控力及高阶视觉渲染水准。",
      visuals: [
        {
          src: "建筑图纸/第一张.jpg",
          alt: "Beethoven纪念馆方案 - 基地分析与前期意向",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        },
        {
          src: "建筑图纸/第二张.jpg",
          alt: "Beethoven纪念馆方案",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        },
        {
          src: "建筑图纸/99a5d7b1b58ca605cf198acaee149979.jpg",
          alt: "大三作业1 - 水泥构图与空间推演",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "建筑图纸/1.jpg",
          alt: "大三作业2 - 现代主义公共空间",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "建筑图纸/微信图片_20260115203837_516_29.jpg",
          alt: "空间效果图1 - 极简光影渲染",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "建筑图纸/微信图片_20260115203838_517_29.jpg",
          alt: "空间效果图2 - 极简商业立面表现",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "建筑图纸/微信图片_20260115203840_518_29.jpg",
          alt: "室内全套施工深化图纸",
          placeholderType: "architecture",
          demoSrc: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "media",
      category: "GROWTH MARKETING & IP SOP",
      title: "垂直自媒体IP全周期孵化 & 增长",
      subtitle: "小红书“@王灯登（景观版）”，从0到1内容增长方法论",
      metrics: "页面内容：垂直IP账号诊断/运营导图 × 3 + 线下沙龙复盘复刻图 × 2 + 公众号爆款运营 × 2",
      context: "基于“@王灯登（景观版）”垂直自媒体IP，实现流量0到1孵化；通过线下沙龙场景闭环及方圆化多渠道矩阵内容重构。",
      ownership: "独立负责全周期深度运营复盘报告、诊断思维导图，策划组织2场线下场景沙龙，并独立负责公众号矩阵内容策划与爆款运营。",
      result: "38篇干货笔记沉淀2.2w赞藏，向面试官完美证明其具备极其强大的用户画像拆解力、爆款内容选题力及跨多平台的数据驱动型决策素养。",
      visuals: [
        {
          src: "新媒体/新1.png",
          alt: "账号诊断思维导图 - 小红书冷启动",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=1200&q=80",
          subCategory: "垂直账号"
        },
        {
          src: "新媒体/新2.png",
          alt: "新媒体运营思路图 - 爆款内容拆解SOP",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=800&q=80",
          subCategory: "垂直账号"
        },
        {
          src: "新媒体/新3.png",
          alt: "赞藏率/粉丝漏斗转化数据分析报告",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
          subCategory: "垂直账号"
        },
        {
          src: "新媒体/1.png",
          alt: "王灯登账号展示1 - 爆款千赞笔记封面配图",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
          subCategory: "垂直账号"
        },
        {
          src: "新媒体/2.png",
          alt: "王灯登账号展示2 - 原创设计手绘教程合集",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
          subCategory: "垂直账号"
        },
        {
          src: "新媒体/微信图片_20260115202844_514_29.png",
          alt: "线下沙龙分享 - 多校联合景观学术沙龙",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
          subCategory: "线下沙龙"
        },
        {
          src: "新媒体/微信图片_20260115202845_515_29.png",
          alt: "线下沙龙照片 - 近百人互动与用户精准沉淀",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80",
          subCategory: "线下沙龙"
        },
        {
          src: "新媒体/微信图片_公众号封面.jpg",
          alt: "微信公众号爆款运营 - 顶尖排版与知识沉淀",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80",
          subCategory: "公众号"
        },
        {
          src: "新媒体/微信图片_公众号文章.jpg",
          alt: "微信公众号文章视觉编排 - 纸面美学排版及流量转化",
          placeholderType: "growth",
          demoSrc: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=800&q=80",
          subCategory: "公众号"
        }
      ]
    },
    {
      id: "spreadsheet",
      category: "PROJECT MANAGEMENT & METRICS",
      title: "高度理性化的敏捷工程项目控制表",
      subtitle: "18道关键施工工序甘特图，精确成本、工时与BOM核算控制",
      metrics: "文件夹内容：全流程施工甘特图统筹表格 × 1 + BOM物料成本、工时控制、交付节点、抗压成绩治理体系表格 × 4",
      context: "面对多线项目重叠并行、施工工艺节点（踢脚线、石膏线打磨等18道工序）繁复的痛点，建立严密的数据统筹逻辑体系。",
      ownership: "搭建全周期工程施工进度治理甘特图体系，精确拆解全部关键工时，主导BOM物料核令人与复杂预算成本控制表格的搭建与敏捷维护。",
      result: "展现出卓越的数据治理表格控制力与高度理性的多任务抗压、敏捷项目管理素养。完美保证复杂项目预算准确率达95%以上，项目交付效率大幅提升20%。",
      visuals: [
        {
          src: "表格/工程项目施工进度表甘特图Excel模板_1_实用电子文档_来自小红书网页版.jpg",
          alt: "18道精细施工工序全生命周期控制甘特图",
          placeholderType: "spreadsheet",
          demoSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
        },
        {
          src: "表格/屏幕截图 2026-01-27 205941.png",
          alt: "多任务并进敏捷节点控制统筹排程表",
          placeholderType: "spreadsheet",
          demoSrc: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "表格/屏幕截图 2026-06-08 215048.png",
          alt: "BOM辅材物料成本与工时核算看板",
          placeholderType: "spreadsheet",
          demoSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "表格/屏幕截图 2026-06-08 215057.png",
          alt: "核心交付节点敏捷质量控制与核算清单",
          placeholderType: "spreadsheet",
          demoSrc: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "表格/屏幕截图 2026-06-08 215107.png",
          alt: "抗压多线联调预算控制与最终绩效看板",
          placeholderType: "spreadsheet",
          demoSrc: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "extra",
      category: "DIGITAL TWIN & COMMUNITY ACTION",
      title: "数字化空间激活与百人公益级组织大协作",
      subtitle: "《空境重构》AR孪生场景建模，校级青协大型活动统筹",
      metrics: "文件夹内容：IPCA数字化游戏化场景图纸 × 2 + 青年志愿者协会百人规模协作 × 2 + 抗压绩点成绩单验证 × 1",
      context: "打通物理校园空间失落空间与数字化AR孪生场景激活；同时通过大型校级公益组织（青协）实现百人品牌志愿活动的闭环落地，全面保持绩点成绩前10%的高抗压综合水准。",
      ownership: "独立负责《空境重构》大型数字化场景的整体轴测图重构编排；作为青协核心统筹层，负责百人品牌活动的招募、考核、全流程沟通协作及现场抗压调度治理。",
      result: "通过多项高精数字化游戏图纸、百人规模室外协作成套照片 以及绩点成绩单证明，自身具备极其罕见的跨专业融合、抗压大型活动落地及极强的团队统筹、领导素养表现。",
      visuals: [
        {
          src: "IPCA和青协/2acba3eb0c24acedf17bf6540e92e7e3.jpg",
          alt: "《空境重构》游戏化校园建模轴测设计图",
          placeholderType: "ar-twin",
          demoSrc: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80"
        },
        {
          src: "IPCA和青协/1Gemini_Generated_Image_6l0fau6l0fau6l0f.png",
          alt: "AR校园数字化失落场景孪生重建",
          placeholderType: "ar-twin",
          demoSrc: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "IPCA和青协/81fa5d8154e31f5b50535cb914c130eb.jpg",
          alt: "青年志愿者协会 - 大型品牌户外拉练与环保实践",
          placeholderType: "ar-twin",
          demoSrc: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "IPCA和青协/f2b74d52e0861cd38f5aef8b654cd7b9.jpg",
          alt: "校级青协分享圆桌 - 120余位志愿者调度复盘会",
          placeholderType: "ar-twin",
          demoSrc: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80"
        },
        {
          src: "IPCA和青协/表格.png",
          alt: "高难度绩点与社团平衡高抗压成绩单验证",
          placeholderType: "ar-twin",
          demoSrc: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  ];

  // 1. 模式开关：demoMode === true 时，强行加载精美的 Unsplash 摄影替代图以完美体现方案质感。
  //              demoMode === false 时，运行真实相对路径，加载失败时自动开启高智感精修线图占位，并弹窗提示解决方法。
  const [demoMode, setDemoMode] = useState<boolean>(true);

  // 媒体子版块分类过滤状态
  const [activeSubTab, setActiveSubTab] = useState<"all" | "垂直账号" | "线下沙龙" | "公众号">("all");

  // 各大板块当前活跃的展示图索引
  const [activeVisualIndices, setActiveVisualIndices] = useState<Record<string, number>>({
    architecture: 0,
    media: 0,
    spreadsheet: 0,
    extra: 0
  });

  // Lightbox 大图查看层状态
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    categoryId: string; // "architecture" | "media" | "spreadsheet" | "extra"
    index: number;
  }>({
    isOpen: false,
    categoryId: "architecture",
    index: 0
  });

  // 页面信息弹层：如何上传真实图片指导
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);
  // 用以在用户点击一个“无法加载的相对路径图片卡”时激活特定文件的教程
  const [clickedFailedPath, setClickedFailedPath] = useState<string | null>(null);

  // 记录每个图片源的加载状况。若加载失败（如相对路径本地文件尚不全），触发 fallback 视觉占位
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // 缩放级别 (在 Lightbox 大图模式中进行缩放)
  const [zoomScale, setZoomScale] = useState<number>(1);

  // 处理在 Local 路径模式下的图片加载失败
  const handleImageError = (srcKey: string) => {
    setBrokenImages(prev => ({ ...prev, [srcKey]: true }));
  };

  const changeVisualIndex = (categoryId: string, idx: number) => {
    setActiveVisualIndices(prev => ({
      ...prev,
      [categoryId]: idx
    }));
  };

  // 全屏大图的键盘箭头导航支持
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox.isOpen) return;

      const currentWork = worksData.find(w => w.id === lightbox.categoryId);
      if (!currentWork) return;

      const filteredVisuals = lightbox.categoryId === "media"
        ? currentWork.visuals.filter(v => activeSubTab === "all" || v.subCategory === activeSubTab)
        : currentWork.visuals;

      const totalLen = filteredVisuals.length;
      if (totalLen === 0) return;

      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setZoomScale(1);
        setLightbox(prev => ({
          ...prev,
          index: (prev.index - 1 + totalLen) % totalLen
        }));
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setZoomScale(1);
        setLightbox(prev => ({
          ...prev,
          index: (prev.index + 1) % totalLen
        }));
      } else if (e.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, activeSubTab]);

  const openLightbox = (categoryId: string, idx: number) => {
    setLightbox({
      isOpen: true,
      categoryId,
      index: idx
    });
    setZoomScale(1);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(prev => ({ ...prev, isOpen: false }));
    setZoomScale(1);
    document.body.style.overflow = "";
  };

  const nextLightboxImage = () => {
    const currentWork = worksData.find(w => w.id === lightbox.categoryId);
    if (!currentWork) return;
    setZoomScale(1);

    const filteredVisuals = lightbox.categoryId === "media"
      ? currentWork.visuals.filter(v => activeSubTab === "all" || v.subCategory === activeSubTab)
      : currentWork.visuals;

    if (filteredVisuals.length === 0) return;

    setLightbox(prev => ({
      ...prev,
      index: (prev.index + 1) % filteredVisuals.length
    }));
  };

  const prevLightboxImage = () => {
    const currentWork = worksData.find(w => w.id === lightbox.categoryId);
    if (!currentWork) return;
    setZoomScale(1);

    const filteredVisuals = lightbox.categoryId === "media"
      ? currentWork.visuals.filter(v => activeSubTab === "all" || v.subCategory === activeSubTab)
      : currentWork.visuals;

    if (filteredVisuals.length === 0) return;

    setLightbox(prev => ({
      ...prev,
      index: (prev.index - 1 + filteredVisuals.length) % filteredVisuals.length
    }));
  };

  // 处理滚轮进行大图缩放
  const handleLightboxWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoomScale(prev => {
      const step = e.deltaY * -0.001;
      const newScale = Math.min(Math.max(1, prev + step), 4);
      return parseFloat(newScale.toFixed(2));
    });
  };

  // 获取特定组当前显示图片的物理地址
  const getActiveVisualSrc = (categoryId: string, visualItem: any) => {
    if (demoMode) {
      return visualItem.demoSrc;
    }
    return brokenImages[visualItem.src] ? visualItem.demoSrc : visualItem.src;
  };

  return (
    <div className="min-h-screen bg-[#fbf9f5] text-[#1a1a1a] font-sans relative selection:bg-[#b85c48]/20 selection:text-[#b85c48]">
      {/* 
        开发者沙盒顶部导航条: 明确解答用户的痛点 
        "我的图片不显示，帮我找原因"
      */}
      <div className="bg-[#1a1a1a] text-[#ffffff] px-4 md:px-12 py-3.5 flex flex-col sm:flex-row justify-between items-center text-xs gap-3 border-b border-[#e1d5c9]/10 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-amber-400 font-medium">CLOUD INTERACTIVE ENVIRONMENT</span>
          <span className="text-gray-400">|</span>
          <span className="text-[#eae6df]">图片显示问题诊断助手已激活 ⚡</span>
        </div>

        <div className="flex items-center flex-wrap justify-center gap-3">
          {/* 模式切换器 */}
          <div className="flex items-center bg-[#2d2d2d] rounded-full p-1 border border-white/10 text-[11px]">
            <button 
              onClick={() => {
                setDemoMode(true);
              }}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                demoMode 
                  ? "bg-[#b85c48] text-white shadow-md font-semibold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              🌌 开启高保真演示模式
            </button>
            <button 
              onClick={() => {
                setDemoMode(false);
              }}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                !demoMode 
                  ? "bg-[#eae6df] text-[#1a1a1a] shadow-md font-semibold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              📁 本地真实路径渲染
            </button>
          </div>

          <button 
            onClick={() => {
              setClickedFailedPath(null);
              setShowGuideModal(true);
            }}
            className="bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-medium py-1.5 px-3 rounded-full flex items-center gap-1.5 transition-all text-[11px]"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            查看图片显示极简教程
          </button>
        </div>
      </div>

      {/* 顶栏大招牌 */}
      <nav className="border-b border-[#e6e1da] py-6 px-6 md:px-16 flex justify-between items-center bg-[#fbf9f5]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-[#text-main] border border-[#1a1a1a] flex items-center justify-center font-mono font-bold text-sm bg-[#1a1a1a] text-[#ffffff]">
            D
          </div>
          <div>
            <div className="font-sans font-extrabold text-[15px] tracking-widest text-[#1a1a1a]">WANG DENGDENG</div>
            <div className="font-mono text-[9px] tracking-wider text-[#b85c48]">DONG JINGYI • PORTFOLIO</div>
          </div>
        </div>
        <ul className="hidden md:flex gap-8 font-sans font-medium text-xs tracking-widest uppercase">
          <li><a href="#about" className="hover:text-[#b85c48] transition-colors">关于我 / About</a></li>
          <li><a href="#projects" className="hover:text-[#b85c48] transition-colors text-[#b85c48]">作品集 / Works</a></li>
          <li><a href="#skills" className="hover:text-[#b85c48] transition-colors">技能 / Skills</a></li>
          <li><a href="#contact" className="hover:text-[#b85c48] transition-colors">深入协作 / Connect</a></li>
        </ul>
      </nav>

      {/* 华丽的主横幅 */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 bg-[#eae6df] px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-[#b85c48] mb-6 border border-[#e6e1da]"
            >
              <Sparkles className="w-3 h-3 text-[#b85c48]" />
              建筑设计师 • 跨界内容增长实践者
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-black tracking-tight text-[#1a1a1a] leading-[1.12]"
            >
              我是 <span className="text-[#b85c48] relative inline-block">董婧仪<span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#b85c48]/10 rounded" /></span>。
              <span className="block mt-2 text-2xl md:text-4xl font-sans font-light text-[#555555]">
                用视觉编排理性、用数据赋能增长的跨界实践者。
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-2xl mt-6 text-sm text-[#666666] leading-relaxed"
            >
              本作品集在 React 和 Tailwind 下深度高抗压重构，融入了<b>温暖纸底极简 Editorial 设计美学</b>。面对云端环境特有的相对路径文件映射问题，网站开发了专享的<b>本地/样板多模联调控制器</b>，即使不上传本地文件，也可以享受全栈高清方案极简展现！
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a 
                href="#projects" 
                className="bg-[#1a1a1a] text-white text-xs font-semibold tracking-widest uppercase py-4 px-8 hover:bg-[#b85c48] transition-all duration-300 shadow-md hover:-translate-y-0.5 rounded-sm"
              >
                浏览全部作品集矩阵 / Portfolio
              </a>
              <a 
                href="#contact" 
                className="border border-[#1a1a1a] text-[#1a1a1a] text-xs font-semibold tracking-widest uppercase py-4 px-8 hover:bg-[#1a1a1a] hover:text-white transition-all duration-300 rounded-sm"
              >
                在线建立联系 / Connect
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            {/* 头像区域：带优雅的上传降级 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative p-3 bg-white border border-[#e6e1da] shadow-lg rounded-xl max-w-[280px]"
            >
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#eae6df] border border-[#e6e1da] flex flex-col items-center justify-center text-center p-4 relative group">
                {demoMode ? (
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                    alt="董婧仪" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : !brokenImages["avatar.png"] ? (
                  <img 
                    src="avatar.png" 
                    alt="董婧仪" 
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError("avatar.png")}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-3">
                    <div className="h-12 w-12 rounded-full bg-[#b85c48]/10 flex items-center justify-center mb-2">
                      <ImageIcon className="w-5 h-5 text-[#b85c48]" />
                    </div>
                    <span className="font-mono text-[9px] font-bold text-[#b85c48]/80 block select-all">public/avatar.png</span>
                    <span className="text-[10px] text-[#666666] mt-1.5 font-light">
                      请在左侧 public 目录下上传头像并重命名为 avatar.png
                    </span>
                    <button 
                      onClick={() => {
                        setClickedFailedPath("avatar.png");
                        setShowGuideModal(true);
                      }}
                      className="mt-3 bg-[#1a1a1a] text-white text-[9px] py-1 px-2.5 rounded hover:bg-[#b85c48] transition-all flex items-center gap-1"
                    >
                      <Layers className="w-3 h-3" /> 如何设置？
                    </button>
                  </div>
                )}
                {/* 悬停微互动 */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs gap-1 cursor-pointer">
                  <Maximize2 className="w-4 h-4" /> 艺术侧格
                </div>
              </div>
              <div className="mt-3.5 text-center">
                <h3 className="font-sans font-bold text-sm tracking-wide">董婧仪 / Dong Jingyi</h3>
                <p className="font-mono text-[10px] text-gray-500 mt-1">University Grad & Content Creator</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 
        提示：若处于“相对路径模式”且有些图未上传时，渲染一个非常好看的通知横幅 
      */}
      {!demoMode && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 animate-fade-in">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-amber-900 leading-relaxed shadow-sm">
            <div className="flex gap-2.5 items-start">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-950">项目当前运行在：文件夹本土相对路径调试模式 (Relative Local Paths)</p>
                <p className="text-amber-800/90 mt-0.5 font-light">
                  若由于图片不存在而在页面中出现了「精美纸感提示卡」，别担心！只需参考教程新建文件夹并上传对应图片至 <strong className="font-mono">public/建筑图纸/</strong> 等目录便能即刻匹配。
                  您也可以点击右上角
                  <button 
                    onClick={() => setDemoMode(true)} 
                    className="mx-1 px-2 py-0.5 bg-amber-500 hover:bg-amber-600 text-white rounded font-medium transition-all"
                  >
                    开启高保真模式
                  </button> 
                  获取最佳视觉观感！
                </p>
              </div>
            </div>
            <button 
              onClick={() => {
                setClickedFailedPath(null);
                setShowGuideModal(true);
              }}
              className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded text-[11px] font-semibold tracking-wider shrink-0"
            >
              立刻对齐本地相对路径
            </button>
          </div>
        </div>
      )}

      {/* 核心资历看板 - 信任要素 (Proof Cards) */}
      <section id="about" className="max-w-7xl mx-auto px-6 md:px-12 py-10 border-t border-[#e6e1da] bg-[#fdfdfc]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-4">
          <div className="border-l-2 border-[#b85c48] pl-6 py-2">
            <div className="font-serif text-3xl font-extrabold text-[#b85c48] tracking-tight">Top 10%</div>
            <div className="font-sans font-bold text-[13px] tracking-wide mt-2 text-[#1a1a1a]">顶尖方案与高阶视觉工程表现</div>
            <p className="font-sans text-[11px] font-light mt-2 text-gray-500 leading-relaxed">
              毕业设计与高压作业备受好评。精通 SU建模、Blender精细光影重现、D5渲染及高精度重案排版多软件深度协同。
            </p>
          </div>

          <div className="border-l-2 border-[#b85c48] pl-6 py-2">
            <div className="font-serif text-3xl font-extrabold text-[#b85c48] tracking-tight">20W+ / 2.2W+</div>
            <div className="font-sans font-bold text-[13px] tracking-wide mt-2 text-[#1a1a1a]">自媒体IP从0到1孵化实战</div>
            <p className="font-sans text-[11px] font-light mt-2 text-gray-500 leading-relaxed">
              独立孵化垂直类目，高频自组织核心教案输出。仅 38 篇原创图文，成功触达极高复播率并取得小红书沉淀闭环成果。
            </p>
          </div>

          <div className="border-l-2 border-[#b85c48] pl-6 py-2">
            <div className="font-serif text-3xl font-extrabold text-[#b85c48] tracking-tight">95%+ 预算控制</div>
            <div className="font-sans font-bold text-[13px] tracking-wide mt-2 text-[#1a1a1a]">多任务甘特图统筹与科学管理</div>
            <p className="font-sans text-[11px] font-light mt-2 text-gray-500 leading-relaxed">
              曾独立统领并重置大型综合方案施工全生命周期，将18道复杂的工艺工种并轨、工序穿插，BOM物料匹配保持零失误率。
            </p>
          </div>
        </div>
      </section>

      {/* 代表作矩阵网格 (Selected Work Gallery) */}
      <section id="projects" className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="border-b border-[#1a1a1a] pb-4 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight text-[#1a1a1a]">
              精选多维项目代表作矩阵
            </h2>
            <p className="text-xs text-gray-400 font-mono mt-1.5 uppercase tracking-widest">
              SELECTED MULTIDIMENSIONAL PRACTICES
            </p>
          </div>
          <div className="text-right text-[11px] text-[#666666] tracking-wider italic font-light">
            💡 点击任意大图或卡片均可唤醒极智多维分析及全屏高清原相图查看
          </div>
        </div>

        {/* 核心作品列表 */}
        <div className="space-y-16">
          {worksData.map((item, index) => {
            // Filter visuals for media category if we selected a sub-tab, otherwise use all visuals
            const filteredVisuals = item.id === "media"
              ? item.visuals.filter(v => activeSubTab === "all" || v.subCategory === activeSubTab)
              : item.visuals;

            const globalActiveIdx = activeVisualIndices[item.id] ?? 0;
            const globalSelectedVisual = item.visuals[globalActiveIdx] || item.visuals[0];
            
            // Map the global select visual to its index in the filtered visuals list
            const localActiveIdx = filteredVisuals.findIndex(v => v.src === globalSelectedVisual.src);
            const activeIdx = localActiveIdx !== -1 ? localActiveIdx : 0;

            const activeVisual = filteredVisuals[activeIdx] || filteredVisuals[0];
            const activeVisualUrl = getActiveVisualSrc(item.id, activeVisual);
            const isVisualBroken = !demoMode && brokenImages[activeVisual.src];

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                id={`work-${item.id}`}
                className="bg-white border border-[#e6e1da] shadow-sm hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden min-h-[500px]"
              >
                {/* 
                  1. 左侧视觉区 & 多微型缩略廊 (占位比 5.5 / 12)
                */}
                <div className="lg:col-span-6 bg-[#eae6df] p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e6e1da] relative">
                  <div>
                    {/* If item is 'media', render an incredibly elegant sub-tab switcher */}
                    {item.id === "media" && (
                      <div className="flex flex-wrap gap-1 mb-4 bg-white/60 p-1 rounded-lg border border-black/5">
                        {([
                          { key: "all", label: "全部展示" },
                          { key: "垂直账号", label: "垂直账号" },
                          { key: "线下沙龙", label: "线下沙龙" },
                          { key: "公众号", label: "公众号" }
                        ] as const).map((tab) => (
                          <button
                            key={tab.key}
                            onClick={() => {
                              setActiveSubTab(tab.key);
                              // Reset active index of media to the first matches in item.visuals
                              const targetVisualIndex = item.visuals.findIndex(
                                v => tab.key === "all" || v.subCategory === tab.key
                              );
                              changeVisualIndex(item.id, targetVisualIndex !== -1 ? targetVisualIndex : 0);
                            }}
                            className={`flex-1 text-[11px] font-sans font-medium px-2.5 py-1.5 rounded transition-all whitespace-nowrap ${
                              activeSubTab === tab.key
                                ? "bg-[#b85c48] text-white font-semibold shadow-sm"
                                : "text-gray-600 hover:bg-white/80 hover:text-[#1a1a1a]"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* 主图区：如果无图，渲染极其高级、雅致的高精度坐标图纸线框 */}
                    <div 
                      onClick={() => openLightbox(item.id, activeIdx)}
                      className="w-full h-[380px] rounded-lg overflow-hidden border border-black/10 bg-white/40 backdrop-blur-sm cursor-zoom-in relative group flex items-center justify-center select-none"
                    >
                      {/* 若无图或断链，提供高格调的纸感线框与教程入口 */}
                      {isVisualBroken ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#f7f5f0] text-gray-500 font-sans border-2 border-dashed border-[#d5ced1] rounded-lg gap-4">
                          <div className="h-14 w-14 rounded-full bg-[#b85c48]/10 flex items-center justify-center text-[#b85c48] animate-pulse">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#b85c48] tracking-widest uppercase">
                              FOLDER PATH: public/{activeVisual.src}
                            </div>
                            <div className="text-[13px] font-bold text-gray-800 mt-1">
                              相对路径图片待绑定 / {activeVisual.alt}
                            </div>
                            <div className="text-[11px] text-gray-400 mt-1 leading-relaxed max-w-sm">
                              请使用左侧文件管理器，将您本地对应的该图片上传并命名为上述路径。网页将瞬时加载！
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setClickedFailedPath(activeVisual.src);
                                setShowGuideModal(true);
                              }}
                              className="px-3 py-1.5 bg-[#b85c48] hover:bg-[#a04e3c] text-white rounded text-[10px] font-bold flex items-center gap-1 shadow-sm"
                            >
                              <Layers className="w-3 h-3" /> 点击上传指南
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setDemoMode(true);
                              }}
                              className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-black text-[10px] text-white rounded font-bold"
                            >
                              💡 查看高清样板示范
                            </button>
                          </div>
                        </div>
                      ) : (
                        <img 
                          src={activeVisualUrl} 
                          alt={activeVisual.alt} 
                          onError={() => handleImageError(activeVisual.src)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain transition-all duration-500 group-hover:scale-[1.03]"
                        />
                      )}

                      {/* 悬停查看详情 */}
                      {!isVisualBroken && (
                        <div className="absolute inset-0 bg-[#b85c48]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs gap-1.5 cursor-pointer">
                          <div className="bg-[#1a1a1a]/90 px-4 py-2 rounded-full font-sans tracking-widest uppercase text-[10px] flex items-center gap-1 shadow-lg">
                            <Maximize2 className="w-3 h-3 text-[#b85c48]" />
                            点击全屏原相高清查看
                          </div>
                        </div>
                      )}

                      {/* 左上角当前序号标签 */}
                      <div className="absolute top-3 left-3 bg-[#1a1a1a]/80 text-[#fbf9f5] font-mono text-[9px] px-3 py-1 leading-none rounded-full tracking-widest border border-white/10 shadow-sm">
                        VIEW {activeIdx + 1} / {filteredVisuals.length}
                      </div>

                      {/* 右下角正在查看的局部方案标题 */}
                      <div className="absolute bottom-3 right-3 bg-white/95 text-[#1a1a1a] font-sans text-[10px] px-3 py-1.5 rounded border border-[#e6e1da] shadow-sm font-medium tracking-wide max-w-[280px] truncate">
                        {activeVisual.alt}
                      </div>
                    </div>
                  </div>

                  {/* 2. 下方极简多缩略图卡组 (Strip Carousel) */}
                  <div className="mt-4">
                    <p className="font-mono text-[9px] text-[#b85c48] tracking-widest uppercase mb-2">
                      📁 精选关联图纸案卷 ({filteredVisuals.length} P)
                    </p>
                    <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
                      {filteredVisuals.map((visual, idx) => {
                        const isThisBroken = !demoMode && brokenImages[visual.src];
                        const thumbUrl = getActiveVisualSrc(item.id, visual);

                        return (
                          <div 
                            key={idx}
                            onClick={() => {
                              const matchIndex = item.visuals.findIndex(v => v.src === visual.src);
                              changeVisualIndex(item.id, matchIndex !== -1 ? matchIndex : 0);
                            }}
                            className={`w-[72px] h-[54px] flex-shrink-0 cursor-pointer border-2 rounded p-0.5 bg-white overflow-hidden transition-all duration-300 relative ${
                              activeIdx === idx 
                                ? "border-[#b85c48] -translate-y-1 scale-105" 
                                : "border-transparent opacity-60 hover:opacity-100 hover:-translate-y-0.5"
                            }`}
                          >
                            {isThisBroken ? (
                              <div className="w-full h-full bg-[#fcfbf9] border border-dashed border-gray-300 flex flex-col items-center justify-center">
                                <span className="font-mono text-[7px] leading-tight text-[#b85c48] font-bold">MISSING</span>
                                <span className="font-mono text-[6px] text-gray-400">P {idx + 1}</span>
                              </div>
                            ) : (
                              <img 
                                src={thumbUrl} 
                                alt={visual.alt} 
                                onError={() => handleImageError(visual.src)}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 
                  2. 右侧文本内容与硬核指标分析区 (占位比 6.5 / 12)
                */}
                <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
                  <div>
                    {/* 内审指标带精致浮标 */}
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="font-mono text-[9px] font-bold text-[#b85c48] tracking-widest uppercase">
                        {item.category}
                      </span>
                      <span className="h-1.5 w-1.5 bg-[#b85c48] rounded shadow-sm" />
                    </div>

                    {/* 年度核心实战结果指标条 */}
                    <div className="bg-[#faf8f5] border-l-4 border-[#b85c48] p-4 rounded-r-md mb-8">
                      <div className="font-sans font-bold text-sm text-[#b85c48] leading-relaxed">
                        {item.metrics}
                      </div>
                    </div>

                    {/* 代表作细部信息 */}
                    <div className="space-y-6">
                      {/* 项目背景 */}
                      <div>
                        <h4 className="font-mono text-[10px] font-extrabold text-[#999999] tracking-widest uppercase mb-1">
                          CONTEXT / 精英背景与痛点
                        </h4>
                        <p className="font-sans text-xs text-[#333333] leading-relaxed text-justify">
                          {item.context}
                        </p>
                      </div>

                      {/* 个人职责 */}
                      <div>
                        <h4 className="font-mono text-[10px] font-extrabold text-[#999999] tracking-widest uppercase mb-1">
                          OWNERSHIP / 核心技术职责
                        </h4>
                        <p className="font-sans text-xs text-[#333333] leading-relaxed text-justify">
                          {item.ownership}
                        </p>
                      </div>

                      {/* 最终战绩 */}
                      <div>
                        <h4 className="font-mono text-[10px] font-extrabold text-[#999999] tracking-widest uppercase mb-1">
                          RESULT & VERIFICATION / 数据化高阶成果
                        </h4>
                        <p className="font-sans text-xs text-[#333333] leading-relaxed text-justify font-medium">
                          {item.result}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 大图聚焦动作 */}
                  <div className="pt-8 mt-12 border-t border-[#e6e1da] flex justify-between items-center gap-4">
                    <button 
                      onClick={() => openLightbox(item.id, activeIdx)}
                      className="inline-flex items-center gap-2 bg-[#1a1a1a] hover:bg-[#b85c48] text-white text-[11px] font-semibold tracking-wider uppercase py-3.5 px-6 rounded-md shadow transition-all duration-300 w-full justify-center md:w-auto"
                    >
                      <Search className="w-4 h-4 text-[#b85c48]" />
                      通过透视全屏查看本图纸/报告
                    </button>
                    
                    <span className="hidden md:inline-flex font-mono text-[10px] text-gray-400">
                      ID: D-PORTFOLIO-{item.id.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 技能与综合认知版图 (Integrated Skills Block) */}
      <section id="skills" className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-[#e6e1da] bg-[#fcfbf9]">
        <div className="border-b border-[#1a1a1a] pb-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight text-[#1a1a1a]">
            全栈技能与复合跨界生态
          </h2>
          <p className="text-xs text-gray-400 font-mono mt-1.5 uppercase tracking-widest">
            CROSS-BORDER SKILLS & INTELLECTUAL COMPASS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-[#e6e1da] p-6 hover:shadow-md transition-all duration-300 rounded-sm">
            <div className="h-10 w-10 bg-[#b85c48]/10 rounded flex items-center justify-center text-[#b85c48] mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-[14px] text-[#1a1a1a] mb-2">🛍️ 电商与流量运营</h3>
            <ul className="text-xs text-[#555555] space-y-2 font-light leading-relaxed">
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>熟稔国内前沿垂直类电商后台架构设计及精准流量转化分析</span>
              </li>
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>精通商品品类货盘矩阵排布、客单数据敏捷监控与用户流失挽回</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#e6e1da] p-6 hover:shadow-md transition-all duration-300 rounded-sm">
            <div className="h-10 w-10 bg-[#b85c48]/10 rounded flex items-center justify-center text-[#b85c48] mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-[14px] text-[#1a1a1a] mb-2">📱 TikTok 热点洞察 & 网感</h3>
            <ul className="text-xs text-[#555555] space-y-2 font-light leading-relaxed">
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>具备极强的垂直流量敏锐嗅觉，高频提炼海内外流行动作</span>
              </li>
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>善于将爆款选题逻辑（如人群共振等）重置回国内干货账号运营</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#e6e1da] p-6 hover:shadow-md transition-all duration-300 rounded-sm">
            <div className="h-10 w-10 bg-[#b85c48]/10 rounded flex items-center justify-center text-[#b85c48] mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-[14px] text-[#1a1a1a] mb-2">🏅 百人组织领导与抗压</h3>
            <ul className="text-xs text-[#555555] space-y-2 font-light leading-relaxed">
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>曾统领百人级校优秀志愿者团队，落地全套拉练与大型活动</span>
              </li>
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>保持绩点前10%的严苛平衡，培养极高敏抗压与临场多核协调力</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#e6e1da] p-6 hover:shadow-md transition-all duration-300 rounded-sm">
            <div className="h-10 w-10 bg-[#b85c48]/10 rounded flex items-center justify-center text-[#b85c48] mb-4">
              <Table className="w-5 h-5" />
            </div>
            <h3 className="font-sans font-bold text-[14px] text-[#1a1a1a] mb-2">📊 精益管理与量化理财</h3>
            <ul className="text-xs text-[#555555] space-y-2 font-light leading-relaxed">
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>常态化结合财务BOM和多任务统筹甘特图，控制预算溢出比</span>
              </li>
              <li className="flex gap-1.5 items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b85c48] mt-0.5 shrink-0" />
                <span>实操宏观大盘监控、基金量化配比，高度注重投入产出性价比</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 联系区 (Contact Form Card) */}
      <section id="contact" className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="bg-white border border-[#e6e1da] rounded-lg p-8 md:p-16 text-center max-w-4xl mx-auto shadow-sm">
          <div className="inline-flex h-12 w-12 bg-[#b85c48]/10 rounded-full items-center justify-center text-[#b85c48] mb-4">
            <Award className="w-6 h-6 animate-bounce" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tight text-[#1a1a1a] mb-3">
            期待与您建立跨界深度协作
          </h2>
          <p className="max-w-xl mx-auto text-xs text-gray-500 leading-relaxed mb-10 font-sans">
            如果您正在招募：自媒体全栈增长运营、电商高阶量化调度、多任务管理PM或高精建模师，我将用极其深度的抗压协同给您的团队注入无限生机。期待您的来信！
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* 邮箱卡 */}
            <div className="bg-[#fbf9f5] hover:bg-[#fff] border border-[#e6e1da] hover:border-[#b85c48] p-6 rounded-md flex flex-col items-center gap-3 transition-all duration-300 group">
              <div className="h-10 w-10 rounded-full bg-white border border-[#e6e1da] group-hover:bg-[#b85c48] group-hover:text-white flex items-center justify-center transition-colors">
                <Mail className="w-4 h-4 text-[#b85c48] group-hover:text-white" />
              </div>
              <span className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                DIRECT ELECTRONIC MAIL
              </span>
              <a 
                href="mailto:1716033365@qq.com" 
                className="font-sans font-bold text-base text-[#1a1a1a] hover:text-[#b85c48] transition-colors break-all"
              >
                1716033365@qq.com
              </a>
            </div>

            {/* 电话卡 */}
            <div className="bg-[#fbf9f5] hover:bg-[#fff] border border-[#e6e1da] hover:border-[#b85c48] p-6 rounded-md flex flex-col items-center gap-3 transition-all duration-300 group">
              <div className="h-10 w-10 rounded-full bg-white border border-[#e6e1da] group-hover:bg-[#b85c48] group-hover:text-white flex items-center justify-center transition-colors">
                <Phone className="w-4 h-4 text-[#b85c48] group-hover:text-white" />
              </div>
              <span className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                MOBILE VOICE CALL
              </span>
              <a 
                href="tel:18522782249" 
                className="font-sans font-bold text-base text-[#1a1a1a] hover:text-[#b85c48] transition-colors"
              >
                185-2278-2249
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 底部脚注栏 */}
      <footer className="border-t border-[#e6e1da] py-8 px-6 md:px-16 text-center text-xs text-gray-400 flex flex-col sm:flex-row justify-between items-center bg-[#fdfdfc] gap-4">
        <div>
          © 2026 WANG DENGDENG. 温暖纸感极简美学 Editorial 设计表現
        </div>
        <div className="flex gap-4 font-mono text-[10px]">
          <span className="hover:text-[#b85c48] cursor-pointer">ARCHITECTURE</span>
          <span>•</span>
          <span className="hover:text-[#b85c48] cursor-pointer">MEDIA INFRASTRUCT</span>
          <span>•</span>
          <span className="hover:text-[#b85c48] cursor-pointer">DATA ENG</span>
        </div>
      </footer>

      {/* 
        ===========================================
        LIGHTBOX 全屏查看大图弹层
        支持滚轮高级无极缩放、左右键切换
        ===========================================
      */}
      <AnimatePresence>
        {lightbox.isOpen && (() => {
          const currentWork = worksData.find(w => w.id === lightbox.categoryId);
          if (!currentWork) return null;
          const currentVisual = currentWork.visuals[lightbox.index];
          const fullImgUrl = getActiveVisualSrc(lightbox.categoryId, currentVisual);
          const isLightboxBroken = !demoMode && brokenImages[currentVisual.src];

          return (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-8 select-none"
            >
              {/* 大图顶栏动作 */}
              <div className="flex justify-between items-center text-white z-50">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] text-[#b85c48] tracking-widest uppercase">
                    {currentWork.category}
                  </span>
                  <h4 className="font-sans font-bold text-sm text-[#fbf9f5] mt-1 max-w-[320px] md:max-w-xl truncate">
                    {currentVisual.alt}
                  </h4>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* 缩放数值 */}
                  <div className="hidden sm:inline-flex bg-white/10 px-3 py-1 text-[10px] font-mono text-gray-300 rounded border border-white/5">
                    🔎 无极滑轮缩放: {Math.round(zoomScale * 100)}%
                  </div>

                  {/* 关闭 */}
                  <button 
                    onClick={closeLightbox}
                    className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-serif transition-colors text-lg"
                  >
                    &times;
                  </button>
                </div>
              </div>

              {/* 大图主画布 (包含左右滑动支持) */}
              <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden my-4">
                {/* 阻挠事件穿透, 处理大图 */}
                <div 
                  onClick={(e) => e.stopPropagation()} 
                  className="max-w-[94vw] max-height-[80vh] flex items-center justify-center relative touch-none"
                >
                  {isLightboxBroken ? (
                    <div className="bg-[#1a1a1a]/80 p-8 rounded-xl border border-dashed border-white/25 max-w-md text-center text-white">
                      <ImageIcon className="w-12 h-12 text-[#b85c48] mx-auto mb-4" />
                      <div className="font-mono text-xs text-amber-400 uppercase tracking-widest">
                        RELATIVE FOLDER ERROR
                      </div>
                      <h5 className="font-sans font-bold text-base text-gray-200 mt-2">
                        本地未发现图片：<span className="font-mono text-xs block text-[#b85c48] mt-1 select-all pointer-events-auto">/public/{currentVisual.src}</span>
                      </h5>
                      <p className="font-sans text-xs text-gray-400 mt-3 leading-relaxed">
                        您可以通过文件树结构在 <strong className="text-white">public/</strong> 下创建对应的存储夹并同名上传。
                      </p>
                      <div className="flex gap-2 justify-center mt-6">
                        <button 
                          onClick={() => {
                            setClickedFailedPath(currentVisual.src);
                            setShowGuideModal(true);
                          }}
                          className="bg-[#b85c48] text-white text-xs px-4 py-2 rounded-md font-bold"
                        >
                          ❓ 如何在新项目上传？
                        </button>
                        <button 
                          onClick={() => {
                            setBrokenImages(prev => ({ ...prev, [currentVisual.src]: false }));
                            setDemoMode(true);
                          }}
                          className="bg-white/10 text-white text-xs px-4 py-2 rounded-md font-bold hover:bg-white/20"
                        >
                          切换至高保真模式预览
                        </button>
                      </div>
                    </div>
                  ) : (
                    <motion.img 
                      key={currentVisual.src}
                      src={fullImgUrl} 
                      alt={currentVisual.alt} 
                      onWheel={handleLightboxWheel}
                      referrerPolicy="no-referrer"
                      style={{ transform: `scale(${zoomScale})` }}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: zoomScale, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="max-w-[94vw] max-h-[75vh] object-contain shadow-2xl rounded-sm transition-transform cursor-grab active:cursor-grabbing select-none"
                    />
                  )}
                </div>

                {/* 前一页 & 后一页按钮 */}
                <button 
                  onClick={(e) => { e.stopPropagation(); prevLightboxImage(); }}
                  className="absolute left-2 md:left-6 h-12 w-12 rounded-full bg-white/5 hover:bg-white/15 border border-white/5 text-white flex items-center justify-center hover:scale-105 transition-all text-xl"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-300" />
                </button>

                <button 
                  onClick={(e) => { e.stopPropagation(); nextLightboxImage(); }}
                  className="absolute right-2 md:right-6 h-12 w-12 rounded-full bg-white/5 hover:bg-white/15 border border-white/5 text-white flex items-center justify-center hover:scale-105 transition-all text-xl"
                >
                  <ChevronRight className="w-5 h-5 text-gray-300" />
                </button>
              </div>

              {/* 大图底栏 */}
              <div className="text-center text-white/50 text-xs z-50">
                <div className="font-mono text-[11px] leading-relaxed mb-1 tracking-widest text-[#b85c48]">
                  PAGINATION {lightbox.index + 1} / {currentWork.visuals.length}
                </div>
                <div className="text-[10px] text-gray-500 font-sans">
                  提示: 可以通过键盘 ◄ 左 / 右 ► 箭头进行翻页查看；鼠标中键滚轮或双指在大图上滑动，进行局部的缩放与深化推演。
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* 
        ==================================================
        教程中心模态窗 (Smart File Upload Guide Modal)
        ==================================================
      */}
      <AnimatePresence>
        {showGuideModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGuideModal(false)}
            className="fixed inset-0 z-[10100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#e6e1da] rounded-xl w-full max-w-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-sm"
            >
              {/* 装饰条 */}
              <div className="absolute top-0 left-0 w-full h-[6px] bg-[#b85c48]" />

              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 bg-[#b85c48]/10 rounded-full flex items-center justify-center text-[#b85c48]">
                    <FolderCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-sans font-extrabold text-[#1a1a1a] text-lg">
                      极速绑定您的个人本地作品集图片
                    </h3>
                    <p className="font-mono text-[10px] text-[#b85c48] uppercase tracking-widest mt-0.5">
                      AI Studio Sandbox Asset Upload Guide
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setShowGuideModal(false)}
                  className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 text-lg transition-colors font-semibold"
                >
                  &times;
                </button>
              </div>

              {clickedFailedPath && (
                <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-lg mb-5 text-[12px] leading-relaxed text-amber-950">
                  <span className="font-semibold text-amber-900 block mb-1">🎯 正在诊断您点击的特定图片：</span>
                  该图片目前配置的云路径应当为：
                  <code className="bg-white border border-amber-200 px-1.5 py-0.5 rounded font-mono font-bold text-amber-800 break-all select-all block mt-1.5 p-1.5">
                    /public/{clickedFailedPath}
                  </code>
                </div>
              )}

              <div className="space-y-5 text-xs text-[#555555]">
                <p className="leading-relaxed">
                  本主页使用了极具美学的<b>画廊查看器 (Gantt, Draw & Sop Switcher)</b>。由于浏览器安全限制，云端处于沙盒虚拟框架内，默认无法读取您电脑中的物理本地图片。只需简单执行以下 3 步，即可在预览中完美展现您真实的高清大图作品！
                </p>

                {/* 三步走指南 */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-[10px] font-mono shrink-0">1</span>
                    <div>
                      <p className="font-sans font-bold text-[#1a1a1a] text-[13px] mb-0.5">下载附件中的图片包</p>
                      <p className="font-light text-gray-500">
                        将在微信/对话中下载的高精作品集原图保存到您的电脑，并根据项目对照改名为相应的名字：
                        如 <code className="bg-gray-100 px-1 py-0.5 rounded text-red-600 font-mono text-[9px]">新1.jpg</code>、
                        <code className="bg-gray-100 px-1 py-0.5 rounded text-red-600 font-mono text-[9px]">新2.jpg</code>、
                        <code className="bg-gray-100 px-1 py-0.5 rounded text-red-600 font-mono text-[9px]">建筑图纸/第二张.jpg</code> 等。
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-[10px] font-mono shrink-0">2</span>
                    <div>
                      <p className="font-sans font-bold text-[#1a1a1a] text-[13px] mb-0.5">在左侧新建相同名称的文件夹（非常关键！）</p>
                      <p className="font-light text-gray-500">
                        在左下角 AI Studio 源代码树状导航栏中，点击右键或新建文件夹图标，
                        在项目根目录下或 <code className="bg-gray-100 px-1 py-0.5 rounded text-amber-700 font-mono">public/</code> 文件夹下（若未建立请右击新建文件夹名字为 <code className="bg-gray-100 px-1 py-0.5 rounded font-bold font-mono">public</code>），
                        在其中创建对应的子文件夹。
                        例如：
                        <code className="bg-gray-100 px-1 py-0.5 rounded font-mono mx-1">建筑图纸</code>、
                        <code className="bg-gray-100 px-1 py-0.5 rounded font-mono mx-1">表格</code>、
                        <code className="bg-gray-100 px-1 py-0.5 rounded font-mono mx-1">IPCA和青协</code>。
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-[10px] font-mono shrink-0">3</span>
                    <div>
                      <p className="font-sans font-bold text-[#1a1a1a] text-[13px] mb-0.5">点击“上传”按钮或拖拽图片放入</p>
                      <p className="font-light text-gray-500">
                        将您重命名好的本地照片，拖入对应的子存储夹内，或者点击文件夹右上角的<b>「Upload File」</b>。
                        完成后，我们将相对路径调试模式设为可用（或切换到<b>「本地真实路径渲染」</b>），网页中原先显示为灰底占位的区域将立刻、完美的加载出您最自豪的真实图纸与大作！
                      </p>
                    </div>
                  </div>
                </div>

                {/* 物理对照一览 */}
                <div className="border border-[#e6e1da] rounded-md p-3.5 bg-[#fcfbf9] mt-2">
                  <span className="font-sans font-bold text-[#1a1a1a] block text-[11px] mb-2 uppercase tracking-wide">
                    📑 静态图片物理路径对照表 (供极速上传对齐)
                  </span>
                  <div className="max-h-[160px] overflow-y-auto space-y-1.5 text-[10px] font-mono leading-relaxed pr-1 text-gray-500">
                    <div className="flex justify-between border-b border-gray-100 pb-1">
                      <span>你的头像 (董婧仪个人形象)</span>
                      <span className="text-amber-700 font-semibold select-all">/public/你的头像图片路径.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1 text-gray-600">
                      <span>第一版块：贝多芬纪念馆方案主图</span>
                      <span className="text-amber-700 font-semibold select-all">/public/建筑图纸/第二张.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1 text-gray-600">
                      <span>第一版块：水泥构图/多细节表现纸 (作业1/2)</span>
                      <span className="text-[#b85c48] font-medium leading-none select-all break-all">/public/建筑图纸/1.jpg 以及 99a5d7b1b58ca605cf198acaee149979.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1">
                      <span>第一版块：微信效果原图 (2张) 与深化施工图</span>
                      <span className="text-amber-700 select-all select-all">/public/建筑图纸/微信图片_20260115203837_516_29.jpg 等</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1 text-gray-600">
                      <span>第二版块：账号冷启动诊断 & 增长SOP导图 (3张)</span>
                      <span className="text-amber-700 font-semibold select-all">/public/新1.jpg, 新2.jpg, 新3.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1">
                      <span>第二版块：王灯登账号主页 & 原创干货案例 (2张)</span>
                      <span className="text-amber-700 font-semibold select-all">/public/1.jpg, 2.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1 text-gray-600">
                      <span>第二版块：多校联办学术线下沙龙 (2张) 微信原图</span>
                      <span className="text-amber-700 font-semibold select-all">/public/微信图片_20260115202844_514_29.jpg ...</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1">
                      <span>第三版块：18道施工工艺大型流程统筹甘特表</span>
                      <span className="text-amber-700 font-semibold select-all">/public/表格/工程项目施工进度表甘特图Excel模板_1_实用电子文档_来自小红书网页版.jpg</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-1">
                      <span>第三版块：成本、节点、物料看板与抗压统筹表 (4张)</span>
                      <span className="text-amber-700 font-semibold select-all">/public/表格/屏幕截图 2026-06-08 215048.png 等</span>
                    </div>
                    <div className="flex justify-between pb-0 text-gray-600">
                      <span>第四版块：IPCA游戏轴测建模/AR孪生/青协活动照片</span>
                      <span className="text-amber-700 font-semibold select-all">/public/IPCA和青协/游戏化2.png 等</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 动作 */}
              <div className="mt-6 pt-4 border-t border-[#e6e1da] flex justify-end gap-3">
                <button 
                  onClick={() => {
                    setDemoMode(true);
                    setShowGuideModal(false);
                  }}
                  className="bg-[#b85c48] hover:bg-[#a04e3c] text-white font-bold text-xs py-3 px-6 rounded transition-colors"
                >
                  💡 暂时看精美演示模式 (Demo Mode)
                </button>
                <button 
                  onClick={() => setShowGuideModal(false)}
                  className="border border-[#1a1a1a] text-[#1a1a1a] font-bold text-xs py-3 px-6 hover:bg-[#1a1a1a] hover:text-white rounded transition-colors"
                >
                  我知道了 / Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
