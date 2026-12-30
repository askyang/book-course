import React from 'react';
import { ArrowRight, BookOpen, Compass, FileText, Layers, ShieldCheck, Users } from 'lucide-react';
import { TEN_ZONE_BOOKS } from '../data/zonesAndBooks';
import { CAPABILITY_LEVELS, CLASS_TRACKS } from '../data/syllabusData';
import { AppView } from '../types/curriculum';
import { BookCoverArt } from './BookCoverArt';
import { ROBOT_VISUAL_ASSETS, ZONE_GALLERY_KEYS } from '../data/robotAssets';

interface ShowcaseViewProps {
  onNavigate: (view: AppView) => void;
  onOpenBook: (bookId: string) => void;
  onOpenCourseware: (track: 'foundation' | 'full', id: string) => void;
}

const CORE_DIFFERENTIATORS = [
  {
    index: '01',
    title: '80% 仿真预演 + 20% 受控真机',
    desc: '所有实训遵循“离线/仿真验证 → 安全审批 → 受控真机执行 → 证据归档”闭环，以高频仿真放大实操密度，同时严守真机零碰撞安全红线。',
  },
  {
    index: '02',
    title: 'L1–L6 公开能力坐标系',
    desc: '从通识安全准入（L1）到行业 50 考点系统交付（L6），每级对应可复核工程产物、P1–P4 岗位职级与工信部应用技术员认证路径。',
  },
  {
    index: '03',
    title: '多品牌多形态真机深度适配',
    desc: '覆盖人形双足、轮式双臂、四足/轮足巡检、六轴/七轴力控臂及 UMI/Ego 无本体数采，按章节锁定硬件机型、软件基线与厂家开放接口。',
  },
  {
    index: '04',
    title: '三层双师协同教学体系',
    desc: '由高校教授主持体系与理论标准、央企行业专家把关场景工位与评分红线、一线机器人算法与运维工程师带教真机实操。',
  },
  {
    index: '05',
    title: '“1 + 1” 轻资产区域复制模式',
    desc: '依托核心母基地十大实训区沉淀的标准丛书、统一 ROS 2 镜像与考核题库，支持快速向合作院校与地方产教融合中心标准化输出。',
  },
];

export const ShowcaseView: React.FC<ShowcaseViewProps> = ({
  onNavigate,
  onOpenBook,
  onOpenCourseware,
}) => {
  const featuredBooks = TEN_ZONE_BOOKS.slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      {/* Airy Light Hero with Subtle Digitwin Brand Mist Wash */}
      <section className="brand-hero-wash border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                <p className="font-code text-xs uppercase tracking-[0.18em] text-[#0030FF]">
                  DIGITWIN EMBODIED AI TRAINING BASE · 2026 EDITION
                </p>
                <h1 className="font-editorial text-4xl font-semibold leading-[1.18] tracking-tight text-[#251B63] sm:text-5xl">
                  十大实训区域 × 全栈课纲
                  <br />
                  具身智能机器人实训体系
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  面向零基础入门、工程进阶与政企定制三大培养通道，将基地十大功能区域的多形态机器人本体与《具身智能机器人基础与应用实践》8 篇 36 章课程体系深度适配，配套 10 册独立纸质实训丛书、交互式 PPT 课件、真实场景实验手册与现场操作 SOP。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('books')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0030FF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0026CC] cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  浏览十区实体样书
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('courseware')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0030FF]/25 bg-[#EEF2FF]/70 px-6 py-3 text-sm font-medium text-[#0030FF] transition-colors hover:bg-[#EEF2FF] cursor-pointer"
                >
                  <Layers className="h-4 w-4" />
                  进入课程资源入口
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('syllabus')}
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#251B63] transition-colors hover:text-[#0030FF] cursor-pointer"
                >
                  查阅基础班与详细大纲
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Clean Metric Strip */}
              <div className="grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8 sm:grid-cols-4">
                <div>
                  <div className="font-editorial text-3xl font-semibold text-[#251B63] tabular-nums">
                    10 <span className="text-lg font-medium text-[#FF5A00]">册</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">十区域独立配套实训丛书</div>
                </div>
                <div>
                  <div className="font-editorial text-3xl font-semibold text-[#251B63] tabular-nums">
                    36 <span className="text-lg font-medium text-[#0030FF]">章</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">8 篇 9 模块全栈适配课纲</div>
                </div>
                <div>
                  <div className="font-editorial text-3xl font-semibold text-[#251B63] tabular-nums">
                    12 <span className="text-lg font-medium text-[#0030FF]">单元</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">基础班 1.0 · 21 天闭环</div>
                </div>
                <div>
                  <div className="font-editorial text-3xl font-semibold text-[#251B63] tabular-nums">
                    72+ <span className="text-lg font-medium text-[#FF5A00]">项</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">每章双真实场景配套实验</div>
                </div>
              </div>
            </div>

            {/* Right Column: Curated 10-Volume Real Cover Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xs">
                <div className="mb-5 flex items-baseline justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="font-code text-[11px] uppercase tracking-wider text-[#0030FF]">
                      B5 SADDLE-STITCH SERIES · 185 × 260 MM
                    </div>
                    <h2 className="mt-1 text-base font-semibold text-[#251B63]">
                      十区 B5 骑马钉实训丛书预览（节选 4 册）
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('books')}
                    className="text-xs font-medium text-[#0030FF] hover:underline cursor-pointer"
                  >
                    查看全部 10 册
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {featuredBooks.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onOpenBook(book.id)}
                      className="group flex flex-col text-left cursor-pointer"
                    >
                      <BookCoverArt book={book} size="shelf" />
                      <div className="mt-2.5 text-xs font-semibold text-[#251B63] group-hover:text-[#0030FF]">
                        {book.index} · {book.shortName}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-slate-500">
                        {book.capabilityRange} · {book.zoneName}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <span>推荐版式：B5 骑马钉（185×260mm）· 印刷交付：PDF</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('print-guide')}
                    className="font-medium text-[#FF5A00] hover:underline cursor-pointer"
                  >
                    尺寸对比 →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Differentiators */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.15em] text-[#0030FF]">
              CORE METHODOLOGY
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#251B63] sm:text-3xl">
              课程特色与产教融合架构
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            面向市场推广、政企考察与院校共建的核心差异化优势：以真实工程场景为牵引、以公开可复核的证据链为验收标准。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {CORE_DIFFERENTIATORS.map((item, idx) => (
            <div
              key={item.index}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#0030FF]/30"
            >
              <div>
                <div
                  className={`font-code text-xs font-semibold ${
                    idx === 0 ? 'text-[#FF5A00]' : 'text-[#0030FF]'
                  }`}
                >
                  {item.index}
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-[#251B63]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-Track Class Matrix */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.15em] text-[#0030FF]">
              TRAINING TRACKS
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#251B63] sm:text-3xl">
              三大阶梯班型布局（当前主推基础班 1.0）
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('syllabus')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0030FF] hover:underline cursor-pointer"
          >
            查看基础班 1.0 完整课程安排
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLASS_TRACKS.map((track) => (
            <div
              key={track.id}
              className={`flex flex-col justify-between rounded-xl border p-7 ${
                track.highlight
                  ? 'border-[#0030FF]/35 bg-white ring-1 ring-[#0030FF]/10'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={
                      track.highlight ? 'font-semibold text-[#FF5A00]' : 'text-slate-500'
                    }
                  >
                    {track.status}
                  </span>
                </div>
                <h3 className="font-editorial mt-3 text-xl font-semibold text-[#251B63]">
                  {track.name}
                </h3>

                <dl className="mt-5 space-y-3.5 border-t border-slate-100 pt-5 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-slate-400">目标学员</dt>
                    <dd className="mt-1 text-slate-700">{track.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">实训节拍</dt>
                    <dd className="mt-1 text-slate-700">{track.rhythm}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">核心覆盖</dt>
                    <dd className="mt-1 text-slate-700">{track.coverage}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">结课交付</dt>
                    <dd className="mt-1 text-slate-700">{track.outcomes}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                {track.id === 'foundation' ? (
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('syllabus')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0030FF] hover:underline cursor-pointer"
                    >
                      浏览基础班大纲
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCourseware('foundation', 'fm-01')}
                      className="text-sm font-medium text-slate-600 hover:text-[#251B63] cursor-pointer"
                    >
                      打开 12 单元课件
                    </button>
                  </div>
                ) : track.id === 'advanced' ? (
                  <button
                    type="button"
                    onClick={() => onOpenCourseware('full', 'ch-23')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#0030FF] cursor-pointer"
                  >
                    预览进阶章节（第 22–26 章）
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenBook('zone-04-cityservice')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#0030FF] cursor-pointer"
                  >
                    查阅管廊/电力定制专册
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10-Zone Hardware Adaptation & Book Matrix */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.15em] text-[#0030FF]">
              TEN TRAINING ZONES &amp; HARDWARE ADAPTATION
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#251B63] sm:text-3xl">
              十大实训区域本体适配与配套丛书矩阵
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            按功能定位呈现各区适配机器人形态与代表型号（支持后续持续扩容），点击封面或按钮即可直接查阅本区纸质样书与配套课件。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {TEN_ZONE_BOOKS.map((zone) => {
            const gallery = (ZONE_GALLERY_KEYS[zone.id] ?? [])
              .map((item) => ROBOT_VISUAL_ASSETS[item.assetKey])
              .filter(Boolean);

            return (
              <div
                key={zone.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0030FF]/35"
              >
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBook(zone.id)}
                    className="group w-20 shrink-0 cursor-pointer"
                    aria-label={`打开${zone.bookTitle}`}
                  >
                    <BookCoverArt book={zone} size="shelf" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="font-code text-xs font-semibold text-[#0030FF] shrink-0">
                          ZONE {zone.index}
                        </span>
                        <h3 className="truncate text-base font-semibold text-[#251B63]">
                          {zone.zoneName}
                        </h3>
                      </div>
                      <span className="font-code shrink-0 text-xs text-slate-500">
                        {zone.capabilityRange}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-slate-600 truncate">
                      配套专册：《{zone.bookTitle}》
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {zone.summary}
                    </p>

                    {/* Clean white-background representative platform thumbnails (functional focus, zero counts) */}
                    {gallery.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {gallery.slice(0, 3).map((robot) => (
                          <div
                            key={robot.key}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-white pr-2 pl-1 py-0.5"
                          >
                            <img
                              src={robot.imageUrl}
                              alt={`${robot.brand} ${robot.model}`}
                              loading="lazy"
                              className="h-6 w-6 object-contain bg-white"
                            />
                            <span className="text-[11px] font-medium text-[#251B63]">
                              {robot.brand} {robot.model}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  <span className="text-xs text-slate-500">
                    适用：{zone.targetClasses.join(' · ')}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenBook(zone.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0030FF] hover:underline cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      B5 骑马钉翻阅
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCourseware('foundation', zone.linkedCourseModuleId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#FF5A00] cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      打开配套课件
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* L1-L6 Capability & Career Ladder */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.15em] text-[#0030FF]">
              CAPABILITY COORDINATE SYSTEM
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#251B63] sm:text-3xl">
              L1–L6 公开能力等级、认证与岗位薪酬映射
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FF5A00]" />
              安全红线一票否决制
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#0030FF]" />
              对接工信部应用技术员认证
            </span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F7F8FC] text-xs font-medium text-slate-500">
                <th className="px-5 py-3.5">能力等级</th>
                <th className="px-5 py-3.5">岗位职级与典型方向</th>
                <th className="px-5 py-3.5">行业参考薪酬</th>
                <th className="px-5 py-3.5">认证衔接路径</th>
                <th className="px-5 py-3.5">核心可核验工程产出</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CAPABILITY_LEVELS.map((row) => (
                <tr key={row.level} className="hover:bg-[#F7F8FC]/80">
                  <td className="px-5 py-4 align-top">
                    <div className="font-code text-sm font-semibold text-[#0030FF]">{row.level}</div>
                    <div className="mt-0.5 text-xs font-medium text-[#251B63]">{row.title}</div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="font-medium text-[#251B63]">{row.jobTier}</div>
                    <div className="mt-0.5 text-xs text-slate-600">{row.roles}</div>
                  </td>
                  <td className="px-5 py-4 align-top font-code text-xs font-semibold text-[#FF5A00] tabular-nums">
                    {row.salaryRange}
                  </td>
                  <td className="px-5 py-4 align-top text-xs text-slate-600">{row.miitMapping}</td>
                  <td className="px-5 py-4 align-top text-xs leading-relaxed text-slate-700">
                    {row.keyOutputs}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Executive CTA (Airy Light Card with Subtle Top Gradient Line) */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="brand-gradient-bar h-[3px] w-full" />
          <div className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-wider text-[#0030FF]">
                <Compass className="h-4 w-4 text-[#FF5A00]" />
                JAN 7 LEADERSHIP VISIT READINESS
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#251B63]">
                准备 1 月 7 日领导参观纸质样书与现场演示？
              </h3>
              <p className="text-sm text-slate-600">
                十区电子样书采用 B5 骑马钉（185×260mm）双页摊开预览模式，内置白底载体图谱与区域功能流程图，支持一键导出 B5 印刷版 PDF 与 Word 审校稿。
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('print-guide')}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#251B63] transition-colors hover:border-[#0030FF]/40 hover:bg-[#F7F8FC] cursor-pointer"
              >
                查看印前与 CMYK 规范
              </button>
              <button
                type="button"
                onClick={() => onNavigate('books')}
                className="rounded-lg bg-[#0030FF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0026CC] cursor-pointer"
              >
                进入十区电子书工作台
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
