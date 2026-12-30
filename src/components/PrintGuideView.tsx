import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  FileCheck2,
  FileWarning,
  Layers,
  Palette,
  Ruler,
  X,
  ZoomIn,
} from 'lucide-react';
import { SERIES_PRINT_SPEC } from '../data/zonesAndBooks';
import { BOOK_LAYOUT_IMAGES } from '../data/robotAssets';

interface PrintGuideViewProps {
  onOpenBooks: () => void;
}

const SCALE_FORMATS = [
  {
    id: 'b5-saddle',
    name: 'B5 骑马钉版（当前首推）',
    widthMm: 185,
    heightMm: 260,
    tag: '20–30页 · 180°平摊',
    desc: '双金属折钉、无厚重方脊、成书厚度约 2.2mm，单手持握舒适且展台可完全平摊，最契合首版实训样册与现场查阅。',
    recommended: true,
  },
  {
    id: 'a4',
    name: 'A4 大开本',
    widthMm: 215,
    heightMm: 288,
    tag: '画册 / 评分册',
    desc: '适合 50 考点工位评分手册或大画幅汇报资料；作为单区实训手册略显宽大，携带与展台多册并陈紧凑度不如 B5。',
    recommended: false,
  },
  {
    id: 'a5',
    name: 'A5 便携小册',
    widthMm: 148,
    heightMm: 212,
    tag: '口袋折页',
    desc: '适合随身安全检查折页或操作卡片，但版心较窄，不利于舒展呈现区域功能流程图、机器人图谱与双栏实训表。',
    recommended: false,
  },
];

const DIGITWIN_COLORS = [
  {
    name: 'Scientific Blue',
    zhName: '科技蓝（核心主色）',
    hex: '#0030FF',
    rgb: '0, 48, 255',
    cmyk: '91, 71, 0, 0',
    usage: '主视觉、封面色块、章节编号与核心引导按钮',
  },
  {
    name: 'Energetic Orange',
    zhName: '能量橙（强调点睛色）',
    hex: '#FF5A00',
    rgb: '255, 90, 0',
    cmyk: '0, 78, 93, 0',
    usage: '封面双色块对比、重点数据与行动提示（单页点缀）',
  },
  {
    name: 'Transition Purple',
    zhName: '蓝橙渐变中段',
    hex: '#6832FF',
    rgb: '104, 50, 255',
    cmyk: '72, 76, 0, 0',
    usage: '科技蓝 → 能量橙过渡中段，用于封面光晕与主视觉细线',
  },
  {
    name: 'Tech Dark Blue',
    zhName: '技术深蓝（稳重文字色）',
    hex: '#251B63',
    rgb: '37, 27, 99',
    cmyk: '98, 100, 53, 6',
    usage: '封面书名主字色、目录主标题与正文高对比深色墨水',
  },
];

export const PrintGuideView: React.FC<PrintGuideViewProps> = ({ onOpenBooks }) => {
  const [activeFmt, setActiveFmt] = useState<'b5-saddle' | 'a4' | 'a5'>('b5-saddle');
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="font-code text-xs uppercase tracking-wider text-[#0030FF]">
            B5 SADDLE-STITCH PREPRESS SPECIFICATION · 185 × 260 MM
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#251B63] mt-1.5 tracking-tight">
            十区实训丛书 · B5 骑马钉装帧与印前交付规范
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
            {SERIES_PRINT_SPEC.seriesName} — 明确 B5 骑马钉（185×260mm）与未来完整胶装版开本对比、Digitwin 企业色彩 CMYK 印前数值、送打印社 PDF 与 Word 交付抉择及印制排期。
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBooks}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0030FF] hover:bg-[#0026CC] text-white text-xs font-semibold shrink-0 cursor-pointer transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>进入 B5 骑马钉双页预览并导出 PDF</span>
        </button>
      </div>

      {/* Section 0 (Featured): Uploaded Real Size & Binding Comparison Charts */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-[#0030FF]">
              <Ruler className="w-4 h-4" />
              <span className="font-code text-xs uppercase tracking-wider font-semibold">
                VISUAL FORMAT COMPARISON · 开本与装帧实景对照
              </span>
            </div>
            <h2 className="font-editorial text-xl font-bold text-[#251B63] mt-1">
              两套书籍版式对照：当前首推「B5 骑马钉版」 vs 未来扩容「B5 普通书籍版」
            </h2>
          </div>
          <span className="text-xs text-slate-500">点击下方任意尺寸图可放大查看完整毫米标注</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Saddle-Stitch (Recommended NOW) */}
          <div className="rounded-xl border-2 border-[#0030FF]/35 bg-[#F8FAFF] p-4 flex flex-col justify-between space-y-3.5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span className="font-code text-[10.5px] font-semibold text-[#0030FF] uppercase">
                    CURRENT EDITION · 当前首版推荐
                  </span>
                  <h3 className="text-base font-bold text-[#251B63]">
                    版式二：B5 骑马钉版（20–30 页实训样册）
                  </h3>
                </div>
                <span className="shrink-0 rounded-xs bg-[#0030FF] px-2.5 py-1 font-code text-[10.5px] font-semibold text-white">
                  185×260mm ★
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomImage({
                    src: BOOK_LAYOUT_IMAGES.saddleStitch,
                    title: '书籍版式二：B5 骑马钉版（185×260mm · 20–30页推荐）',
                  })
                }
                className="group relative w-full overflow-hidden rounded-lg border border-slate-200 bg-white cursor-zoom-in block"
              >
                <img
                  src={BOOK_LAYOUT_IMAGES.saddleStitch}
                  alt="书籍版式2-骑马钉版尺寸规格图"
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#251B63] shadow-xs border border-slate-200">
                  <ZoomIn className="w-3.5 h-3.5 text-[#0030FF]" />
                  放大查阅
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[11px]">
              <div className="rounded-md bg-white border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#0030FF]">2.2 mm</div>
                <div className="text-slate-500 mt-0.5">轻薄黄金厚度</div>
              </div>
              <div className="rounded-md bg-white border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#251B63]">双金属折钉</div>
                <div className="text-slate-500 mt-0.5">180° 完全平摊</div>
              </div>
              <div className="rounded-md bg-white border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#FF5A00]">250g + 80g</div>
                <div className="text-slate-500 mt-0.5">铜版封 + 道林芯</div>
              </div>
            </div>
          </div>

          {/* Chart 2: Ordinary Perfect-Bound Book (Future Full Textbook) */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-3.5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span className="font-code text-[10.5px] font-semibold text-slate-500 uppercase">
                    FUTURE FULL TEXTBOOK · 完整版教材升级参考
                  </span>
                  <h3 className="text-base font-bold text-[#251B63]">
                    版式一：B5 普通胶装书籍版（厚册完整教材）
                  </h3>
                </div>
                <span className="shrink-0 rounded-xs bg-slate-100 px-2.5 py-1 font-code text-[10.5px] font-semibold text-[#251B63]">
                  同开本 185×260mm
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomImage({
                    src: BOOK_LAYOUT_IMAGES.ordinaryBook,
                    title: '书籍版式一：B5 普通书籍版（185×260mm · 360页全本教材参考）',
                  })
                }
                className="group relative w-full overflow-hidden rounded-lg border border-slate-200 bg-white cursor-zoom-in block"
              >
                <img
                  src={BOOK_LAYOUT_IMAGES.ordinaryBook}
                  alt="书籍版式1-普通书籍版尺寸规格图"
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#251B63] shadow-xs border border-slate-200">
                  <ZoomIn className="w-3.5 h-3.5 text-[#0030FF]" />
                  放大查阅
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[11px]">
              <div className="rounded-md bg-[#F7F8FC] border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#251B63]">185×260mm</div>
                <div className="text-slate-500 mt-0.5">同体系标准开本</div>
              </div>
              <div className="rounded-md bg-[#F7F8FC] border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#251B63]">160–360 页</div>
                <div className="text-slate-500 mt-0.5">全章完整版适用</div>
              </div>
              <div className="rounded-md bg-[#F7F8FC] border border-slate-200/80 py-2 px-2">
                <div className="font-code font-bold text-[#0030FF]">零改版升级</div>
                <div className="text-slate-500 mt-0.5">直接沿用当前版式</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Size Recommendation + Proportional Scale Diagram */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center gap-2 text-[#0030FF]">
            <Ruler className="w-4 h-4" />
            <span className="font-code text-xs uppercase tracking-wider font-semibold">
              尺寸决策依据 · WHY B5 SADDLE-STITCH
            </span>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#FF5A00] mb-1">
              {SERIES_PRINT_SPEC.recommendedFormat.badge}
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[#251B63]">
              {SERIES_PRINT_SPEC.recommendedFormat.name}
            </h2>
          </div>

          <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {SERIES_PRINT_SPEC.recommendedFormat.reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0030FF] mt-1 shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERIES_PRINT_SPEC.alternatives.map((alt, i) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-4 text-xs space-y-1.5">
                <div className="font-semibold text-[#251B63]">{alt.name}</div>
                <div className="text-slate-600">
                  <strong className="text-[#0030FF]">适用场景：</strong>
                  {alt.pros}
                </div>
                <div className="text-slate-600">
                  <strong className="text-[#FF5A00]">阶段权衡：</strong>
                  {alt.cons}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* True-Scale Interactive Silhouette Comparator */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#251B63]">等比例开本叠合对照（点击切换）</h3>
            <span className="font-code text-[11px] text-slate-400">单位：mm</span>
          </div>

          <div className="flex items-center gap-1.5">
            {SCALE_FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFmt(f.id as 'b5-saddle' | 'a4' | 'a5')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeFmt === f.id
                    ? 'bg-[#EEF2FF] text-[#0030FF] ring-1 ring-[#0030FF]/30'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.widthMm}×{f.heightMm}
              </button>
            ))}
          </div>

          {/* Nested physical paper outlines anchored at bottom-left */}
          <div className="relative h-[296px] rounded-lg border border-slate-200 bg-[#F7F8FC] flex items-end justify-center p-6 overflow-hidden">
            <div className="relative" style={{ width: 215 * 0.84, height: 288 * 0.84 }}>
              {/* A4 outline */}
              <div
                onClick={() => setActiveFmt('a4')}
                className={`absolute bottom-0 left-0 border transition-all cursor-pointer flex items-start justify-end p-2 ${
                  activeFmt === 'a4'
                    ? 'border-[#0030FF] bg-[#EEF2FF]/80 z-30 shadow-xs'
                    : 'border-slate-300 bg-white/85 z-10'
                }`}
                style={{ width: 215 * 0.84, height: 288 * 0.84 }}
              >
                <span className="font-code text-[10px] text-slate-500">A4 215×288</span>
              </div>

              {/* B5 Saddle-Stitch outline (Recommended) */}
              <div
                onClick={() => setActiveFmt('b5-saddle')}
                className={`absolute bottom-0 left-0 border-2 transition-all cursor-pointer flex items-start justify-end p-2 ${
                  activeFmt === 'b5-saddle'
                    ? 'border-[#0030FF] bg-[#EEF2FF]/90 z-30 shadow-xs'
                    : 'border-[#FF5A00]/60 bg-[#FFF4ED]/65 z-20'
                }`}
                style={{ width: 185 * 0.84, height: 260 * 0.84 }}
              >
                <span className="font-code text-[10px] font-semibold text-[#0030FF]">
                  B5 骑马钉 185×260 ★
                </span>
              </div>

              {/* A5 outline */}
              <div
                onClick={() => setActiveFmt('a5')}
                className={`absolute bottom-0 left-0 border transition-all cursor-pointer flex items-end justify-start p-2 ${
                  activeFmt === 'a5'
                    ? 'border-[#0030FF] bg-[#EEF2FF]/90 z-30 shadow-xs'
                    : 'border-slate-400/70 bg-white/75 z-20'
                }`}
                style={{ width: 148 * 0.84, height: 212 * 0.84 }}
              >
                <span className="font-code text-[10px] text-slate-600">A5 148×212</span>
              </div>
            </div>
          </div>

          {/* Active format description */}
          {SCALE_FORMATS.filter((f) => f.id === activeFmt).map((f) => (
            <div key={f.id} className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-3.5 text-xs space-y-1">
              <div className="font-semibold text-[#251B63]">
                {f.name} · <span className="font-code text-[#0030FF]">{f.widthMm}mm × {f.heightMm}mm</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Digitwin A3.Color Prepress Color Reference */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#0030FF]" />
            <h2 className="font-editorial text-xl font-bold text-[#251B63]">
              Digitwin 品牌色彩印前校色规范（A3.Color）
            </h2>
          </div>
          <span className="font-code text-xs text-slate-500">
            封面与内文统一 CMYK 数值 · 建议打样校核色准
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DIGITWIN_COLORS.map((c) => (
            <div key={c.hex} className="rounded-lg border border-slate-200 bg-[#F7F8FC]/60 overflow-hidden">
              <div className="h-14 w-full" style={{ backgroundColor: c.hex }} />
              <div className="p-3.5 space-y-1.5 text-xs">
                <div className="font-semibold text-[#251B63]">{c.zhName}</div>
                <div className="font-code text-[11px] text-slate-500">{c.name}</div>
                <div className="pt-1.5 border-t border-slate-200/70 space-y-0.5 font-code text-[11px] text-slate-700">
                  <div>HEX: {c.hex}</div>
                  <div>RGB: {c.rgb}</div>
                  <div>CMYK: {c.cmyk}</div>
                </div>
                <p className="pt-1 text-[11px] leading-relaxed text-slate-600">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-700">
            <strong className="text-[#251B63]">封面与主视觉标准渐变：</strong>
            科技蓝 <span className="font-code text-[#0030FF]">#0030FF</span> → 过渡紫{' '}
            <span className="font-code text-[#6832FF]">#6832FF</span> → 能量橙{' '}
            <span className="font-code text-[#FF5A00]">#FF5A00</span>（以纯白纸张为视觉基底，机器人实拍图自然融纸）
          </div>
          <div className="brand-gradient-bar h-3 w-full sm:w-44 shrink-0 rounded-xs" />
        </div>
      </section>

      {/* Section 3: PDF vs Word Verdict */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-[#0030FF]" />
          <h2 className="font-editorial text-xl font-bold text-[#251B63]">
            送打印社交付格式抉择：导出 PDF 还是 Word？
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#0030FF]/25 bg-white p-6 space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <div className="font-code text-xs font-semibold text-[#0030FF] uppercase">
                PRESS-READY · 骑马钉印厂唯一标准
              </div>
              <h3 className="text-lg font-bold text-[#251B63] mt-1">
                {SERIES_PRINT_SPEC.exportComparison.pdf.verdict}
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {SERIES_PRINT_SPEC.exportComparison.pdf.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0030FF] mt-1 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#FF5A00]/25 bg-white p-6 space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <div className="font-code text-xs font-semibold text-[#FF5A00] uppercase">
                INTERNAL REVIEW ONLY · 仅限内部审校
              </div>
              <h3 className="text-lg font-bold text-[#251B63] mt-1">
                {SERIES_PRINT_SPEC.exportComparison.word.verdict}
              </h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {SERIES_PRINT_SPEC.exportComparison.word.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <FileWarning className="w-4 h-4 text-[#FF5A00] mt-1 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Paper Stock & Binding + Jan 7 Timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0030FF]" />
            <h2 className="font-editorial text-lg font-bold text-[#251B63]">
              B5 骑马钉纸张、装订与印前参数表
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {SERIES_PRINT_SPEC.paperAndBinding.map((row, idx) => (
              <div
                key={idx}
                className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1.5 text-sm"
              >
                <div className="font-semibold text-[#251B63]">{row.item}</div>
                <div className="text-slate-600 leading-relaxed">{row.spec}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#0030FF]" />
            <h2 className="font-editorial text-lg font-bold text-[#251B63]">1 月 7 日参观交付倒排里程碑</h2>
          </div>
          <div className="space-y-3.5">
            {SERIES_PRINT_SPEC.jan7Timeline.map((step, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200/80 bg-[#F7F8FC] p-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#251B63]">{step.task}</span>
                  <span
                    className={`font-code text-xs shrink-0 tabular-nums font-medium ${
                      idx === SERIES_PRINT_SPEC.jan7Timeline.length - 1
                        ? 'text-[#FF5A00]'
                        : 'text-[#0030FF]'
                    }`}
                  >
                    {step.date}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Zooming Uploaded Size Comparison Charts */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-4">
              <div className="text-sm font-bold text-[#251B63]">{zoomImage.title}</div>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                aria-label="关闭大图"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomImage.src}
              alt={zoomImage.title}
              className="w-full h-auto rounded-lg block"
            />
          </div>
        </div>
      )}
    </div>
  );
};
