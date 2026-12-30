import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  FOUNDATION_21_DAYS,
  FOUNDATION_CAPSTONES,
  FOUNDATION_MODULES,
  SYLLABUS_CHAPTERS,
  SYLLABUS_PARTS,
} from '../data/syllabusData';
import { CapabilityLevel } from '../types/curriculum';

interface SyllabusViewProps {
  onOpenCourseware: (track: 'foundation' | 'full', id: string) => void;
  onOpenBook: (bookId: string) => void;
}

const LEVELS: Array<'ALL' | CapabilityLevel> = ['ALL', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6'];

export const SyllabusView: React.FC<SyllabusViewProps> = ({ onOpenCourseware, onOpenBook }) => {
  const [mode, setMode] = useState<'foundation' | 'detailed'>('foundation');
  const [expandedModuleId, setExpandedModuleId] = useState<string>('fm-01');
  const [expandedChapterNum, setExpandedChapterNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartId, setSelectedPartId] = useState<string>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | CapabilityLevel>('ALL');

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYLLABUS_CHAPTERS.filter((ch) => {
      if (selectedPartId !== 'ALL' && ch.partId !== selectedPartId) return false;
      if (selectedLevel !== 'ALL' && ch.level !== selectedLevel) return false;
      if (!q) return true;
      const inHeader =
        ch.title.toLowerCase().includes(q) ||
        ch.primaryZone.toLowerCase().includes(q) ||
        ch.softwareEnv.toLowerCase().includes(q) ||
        `第${ch.chapterNum}章`.includes(q);
      if (inHeader) return true;
      return ch.sections.some(
        (s) =>
          s.code.toLowerCase().includes(q) ||
          s.title.toLowerCase().includes(q) ||
          s.hardware.toLowerCase().includes(q) ||
          s.vendorInterface.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedPartId, selectedLevel]);

  const chaptersByPart = useMemo(() => {
    return SYLLABUS_PARTS.map((part) => ({
      part,
      chapters: filteredChapters.filter((ch) => ch.partId === part.id),
    })).filter((group) => group.chapters.length > 0);
  }, [filteredChapters]);

  const foundationStats = useMemo(() => {
    let totalSections = 0;
    let foundationSections = 0;
    let capstoneSections = 0;
    SYLLABUS_CHAPTERS.forEach((ch) => {
      ch.sections.forEach((s) => {
        totalSections += 1;
        if (s.inFoundation) {
          foundationSections += 1;
          if (s.isCapstone) capstoneSections += 1;
        }
      });
    });
    return { totalSections, foundationSections, capstoneSections };
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 pb-20">
      {/* Page Header & Dual Mode Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-code text-xs uppercase tracking-[0.16em] text-[#0030FF]">
            CURRICULUM ARCHITECTURE · 2026 ADAPTED EDITION
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#251B63]">
            《具身智能机器人基础与应用实践》课程大纲
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            完整呈现「基础班大纲（1.0 现行主推）」与「详细大纲（8 篇 36 章逐节硬件与厂家接口清单）」，每单元与每章均标配 2 项真实场景实操实验。
          </p>
        </div>

        {/* Segmented Control */}
        <div
          role="tablist"
          aria-label="切换大纲视图"
          className="inline-flex shrink-0 rounded-lg border border-slate-200 bg-[#F7F8FC] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'foundation'}
            onClick={() => setMode('foundation')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'foundation'
                ? 'bg-white text-[#0030FF] shadow-xs ring-1 ring-[#0030FF]/15'
                : 'text-slate-600 hover:text-[#251B63]'
            }`}
          >
            基础班大纲（1.0 版）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'detailed'}
            onClick={() => setMode('detailed')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'detailed'
                ? 'bg-white text-[#0030FF] shadow-xs ring-1 ring-[#0030FF]/15'
                : 'text-slate-600 hover:text-[#251B63]'
            }`}
          >
            详细大纲（8 篇 36 章）
          </button>
        </div>
      </div>

      {/* FOUNDATION SYLLABUS VIEW */}
      {mode === 'foundation' && (
        <div className="mt-10 space-y-14">
          {/* Teaching Target & Graduation Requirements */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
              <div className="font-code text-xs uppercase tracking-wider text-[#0030FF]">
                FOUNDATION TRACK 1.0 · TEACHING OBJECTIVE
              </div>
              <h2 className="font-editorial mt-2 text-xl font-semibold text-[#251B63]">
                教学对象、实施策略与结课要求
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                面向没有编程基础的学员。教学以教师预置冻结环境、原理讲解演示、学员修改参数和组合现成功能、受控真机验证为主，编程训练从阅读和修改短示例开始，班额和实际学时由基地按工位排期确定。
              </p>
              <div className="mt-4 rounded-lg border border-[#0030FF]/15 bg-[#EEF2FF]/45 p-4 text-sm text-slate-700">
                <span className="font-semibold text-[#251B63]">结课达标要求：</span>
                学员能独立完成上机安全检查，运行基础 Python / ROS 2 示例，读取本体状态或传感器数据，调用至少两类已验证功能模块，完成一项真实场景机器人综合任务并完整保存运行证据与复盘文档。
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
              <div>
                <div className="font-code text-xs uppercase tracking-wider text-slate-500">
                  COVERAGE METRICS
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="border-r border-slate-100 pr-3">
                    <div className="font-editorial text-2xl font-semibold text-[#251B63] tabular-nums">
                      12 单元
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">基础班核心目录</div>
                  </div>
                  <div>
                    <div className="font-editorial text-2xl font-semibold text-[#251B63] tabular-nums">
                      24 项
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">真实场景配套实验</div>
                  </div>
                  <div className="border-r border-slate-100 pr-3 pt-2">
                    <div className="font-editorial text-2xl font-semibold text-[#0030FF] tabular-nums">
                      {foundationStats.foundationSections} / {foundationStats.totalSections}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">覆盖总纲小节数</div>
                  </div>
                  <div className="pt-2">
                    <div className="font-editorial text-2xl font-semibold text-[#251B63] tabular-nums">
                      21 天
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">标准实训参考节拍</div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenCourseware('foundation', 'fm-01')}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0030FF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0026CC] cursor-pointer"
              >
                进入基础班 12 单元课件与手册
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Visual Chapter Coverage Heatmap */}
          <section className="space-y-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#251B63]">
                  基础班 1.0 课程安排总表（36 章小节覆盖热力图）
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  还原《基础班课程目录 1.0》原表映射，点击任意章节号可直接跳转查看该章完整课件与实验手册。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs border border-[#0030FF]/35 bg-[#EEF2FF]" />
                  基础班必修小节（{foundationStats.foundationSections - foundationStats.capstoneSections} 节）
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs border border-[#FF5A00]/40 bg-[#FFF4ED]" />
                  基础班综合选做（{foundationStats.capstoneSections} 节）
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs border border-slate-200 bg-slate-50" />
                  进阶/拓展班型
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[820px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F7F8FC] text-left font-medium text-[#251B63]">
                    <th className="w-48 px-4 py-3">篇 / 模块</th>
                    <th className="w-48 px-4 py-3">章节</th>
                    <th className="px-4 py-3">小节覆盖矩阵（点击章节进入对应课件）</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SYLLABUS_PARTS.map((part) => {
                    const partChapters = SYLLABUS_CHAPTERS.filter((c) => c.partId === part.id);
                    return partChapters.map((ch, idx) => (
                      <tr key={ch.chapterNum} className="hover:bg-[#F7F8FC]/70">
                        {idx === 0 && (
                          <td
                            rowSpan={partChapters.length}
                            className="border-r border-slate-100 bg-[#F7F8FC]/60 px-4 py-3 align-top"
                          >
                            <div className="font-semibold text-[#251B63]">
                              {part.partLabel} · {part.moduleCode}
                            </div>
                            <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                              {part.title}
                            </div>
                          </td>
                        )}
                        <td className="border-r border-slate-100 px-4 py-2.5 align-middle">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenCourseware('full', `ch-${String(ch.chapterNum).padStart(2, '0')}`)
                            }
                            className="text-left font-medium text-[#251B63] hover:text-[#0030FF] hover:underline cursor-pointer"
                          >
                            第 {ch.chapterNum} 章 {ch.title}
                          </button>
                        </td>
                        <td className="px-4 py-2 align-middle">
                          <div className="flex flex-wrap gap-1.5">
                            {ch.sections.map((sec) => {
                              const cellClass = sec.isCapstone
                                ? 'border-[#FF5A00]/35 bg-[#FFF4ED] text-[#C2410C] font-semibold'
                                : sec.inFoundation
                                ? 'border-[#0030FF]/25 bg-[#EEF2FF] text-[#0030FF] font-medium'
                                : 'border-slate-200 bg-slate-50 text-slate-400';
                              return (
                                <span
                                  key={sec.code}
                                  title={`${sec.code} ${sec.title}（${sec.hardware}）`}
                                  className={`inline-flex min-w-[44px] items-center justify-center rounded-xs border px-2 py-0.5 font-code text-[11px] tabular-nums ${cellClass}`}
                                >
                                  {sec.code}
                                </span>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 12 Foundation Units */}
          <section className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#251B63]">
                  基础班 12 大核心教学单元（含双真实场景实验）
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  展开任意单元查看授课区域、适配本体、冻结软件基线、课堂验收标准与 2 项真实场景实验，一键直达该单元 PPT 与手册。
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {FOUNDATION_MODULES.map((mod) => {
                const isOpen = expandedModuleId === mod.id;
                return (
                  <div
                    key={mod.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F7F8FC] cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-code text-xs font-semibold text-[#0030FF]">
                            UNIT {String(mod.order).padStart(2, '0')}
                          </span>
                          <h3 className="text-base font-semibold text-[#251B63]">{mod.title}</h3>
                          <span className="text-xs text-slate-500">
                            {mod.mappedSections} · {mod.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-4">
                        <span className="hidden text-xs text-slate-500 sm:inline">
                          2 项真实场景实验
                        </span>
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 text-[#0030FF]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 px-6 py-5">
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                          <div className="space-y-3.5 text-sm lg:col-span-6">
                            <div>
                              <div className="text-xs font-medium text-slate-400">适配硬件与场地</div>
                              <div className="mt-1 text-slate-800">{mod.hardware}</div>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-slate-400">系统及软件基线</div>
                              <div className="mt-1 font-code text-xs leading-relaxed text-slate-700">
                                {mod.software}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs font-medium text-slate-400">学习内容与操作任务</div>
                              <div className="mt-1 leading-relaxed text-slate-700">
                                {mod.learningTasks}
                              </div>
                            </div>
                            <div className="rounded-lg border border-[#0030FF]/15 bg-[#EEF2FF]/45 p-3.5">
                              <div className="text-xs font-semibold text-[#251B63]">课堂验收标准</div>
                              <div className="mt-1 text-xs leading-relaxed text-slate-700">
                                {mod.acceptance}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
                            <div className="space-y-3">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#251B63]">
                                <FlaskConical className="h-3.5 w-3.5 text-[#0030FF]" />
                                本单元配套真实场景实验（2 项）
                              </div>
                              {mod.labs.map((lab, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-4"
                                >
                                  <div className="text-sm font-semibold text-[#251B63]">
                                    {lab.title}
                                  </div>
                                  <div className="mt-1.5 space-y-1 text-xs text-slate-600">
                                    <div>
                                      <span className="font-medium text-slate-800">真实场景：</span>
                                      {lab.scene}
                                    </div>
                                    <div>
                                      <span className="font-medium text-slate-800">适配本体：</span>
                                      {lab.hardware}
                                    </div>
                                    <div>
                                      <span className="font-medium text-slate-800">验收判据：</span>
                                      {lab.acceptance}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-1">
                              <button
                                type="button"
                                onClick={() => onOpenCourseware('foundation', mod.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0030FF] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0026CC] cursor-pointer"
                              >
                                进入本单元 PPT 课件、实验手册与操作手册
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 21-Day Rhythm */}
          <section className="space-y-5">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#0030FF]" />
              <h2 className="font-editorial text-xl font-semibold text-[#251B63]">
                基础班 21 天三阶段实施节拍参考
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {(['基础与工具', '仿真与模块', '真机验证与验收'] as const).map((phase, phaseIdx) => {
                const days = FOUNDATION_21_DAYS.filter((d) => d.phase === phase);
                return (
                  <div key={phase} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="border-b border-slate-100 pb-3">
                      <div className="font-code text-xs text-[#0030FF]">
                        PHASE 0{phaseIdx + 1} · D{phaseIdx * 7 + 1}–D{(phaseIdx + 1) * 7}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#251B63]">{phase}</h3>
                    </div>
                    <div className="mt-3 divide-y divide-slate-100">
                      {days.map((item) => (
                        <div key={item.day} className="py-2.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-medium text-[#251B63]">
                              <span className="font-code mr-2 text-xs font-semibold text-[#0030FF]">
                                {item.day}
                              </span>
                              {item.title}
                            </span>
                            <span className="shrink-0 text-[11px] text-slate-400">
                              {item.chapterRef}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3 Capstone Options & Scoring Rubric */}
          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#251B63]">
                  基础班综合任务三选一与 100 分评价标准
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  达标线 {FOUNDATION_CAPSTONES.passingScore} 分 · {FOUNDATION_CAPSTONES.safetyRule}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBook('zone-02-deployment')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0030FF] hover:underline cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                查看部署实训区配套丛书
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {FOUNDATION_CAPSTONES.options.map((opt) => (
                <div
                  key={opt.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#251B63]">{opt.name}</h3>
                    <p className="mt-2 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">适配本体：</span>
                      {opt.hardware}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">软件环境：</span>
                      {opt.software}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {opt.requirements}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-xs font-medium text-slate-500">验收交付成果</div>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                      {opt.deliverables.map((deliv, i) => (
                        <li key={i}>· {deliv}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#251B63]">
                <ShieldAlert className="h-4 w-4 text-[#FF5A00]" />
                结课百分制评分权重（达标 ≥ 80 分，安全规范项为一票否决项）
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FOUNDATION_CAPSTONES.scoringDimensions.map((dim) => (
                  <div key={dim.name} className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-semibold text-[#251B63]">{dim.name}</span>
                      <span className="font-code text-sm font-semibold text-[#0030FF] tabular-nums">
                        {dim.score} 分
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{dim.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* DETAILED 8-PART 36-CHAPTER SYLLABUS VIEW */}
      {mode === 'detailed' && (
        <div className="mt-8 space-y-8">
          {/* Filter Bar */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索章节名、小节内容、机器人型号或厂家接口（如 M20S / Nav2 / VLA）..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-hidden"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label="按篇/模块筛选"
                  value={selectedPartId}
                  onChange={(e) => setSelectedPartId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-hidden"
                >
                  <option value="ALL">全部篇目（8 篇 9 模块 · 36 章）</option>
                  {SYLLABUS_PARTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.partLabel} · {p.moduleCode}：{p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-1 md:col-span-3 md:justify-end">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`rounded-md px-2.5 py-1.5 font-code text-xs font-medium transition-colors cursor-pointer ${
                      selectedLevel === lvl
                        ? 'bg-[#EEF2FF] text-[#0030FF] ring-1 ring-[#0030FF]/25'
                        : 'bg-[#F7F8FC] text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {lvl === 'ALL' ? '全部' : lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span>当前匹配：{filteredChapters.length} / 36 章</span>
              {(searchQuery || selectedPartId !== 'ALL' || selectedLevel !== 'ALL') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedPartId('ALL');
                    setSelectedLevel('ALL');
                  }}
                  className="font-medium text-[#0030FF] hover:underline cursor-pointer"
                >
                  重置筛选条件
                </button>
              )}
            </div>
          </div>

          {/* Chapters Grouped by Part */}
          {chaptersByPart.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white py-14 text-center text-sm text-slate-500">
              未找到匹配的章节或硬件接口，请尝试更换搜索关键词。
            </div>
          ) : (
            <div className="space-y-10">
              {chaptersByPart.map(({ part, chapters }) => (
                <div key={part.id} className="space-y-3">
                  <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-baseline">
                    <div>
                      <span className="font-code text-xs font-semibold text-[#0030FF]">
                        {part.partLabel} · {part.moduleCode} · {part.levelRange}
                      </span>
                      <h2 className="font-editorial mt-1 text-xl font-semibold text-[#251B63]">
                        {part.title}
                      </h2>
                    </div>
                    <span className="text-xs text-slate-500">主实训区域：{part.primaryZones}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{part.goal}</p>

                  <div className="space-y-2.5 pt-1">
                    {chapters.map((ch) => {
                      const isOpen = expandedChapterNum === ch.chapterNum;
                      const foundationCount = ch.sections.filter((s) => s.inFoundation).length;
                      return (
                        <div
                          key={ch.chapterNum}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                        >
                          <div className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-[#F7F8FC]">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedChapterNum(isOpen ? -1 : ch.chapterNum)
                              }
                              className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                            >
                              {isOpen ? (
                                <ChevronDown className="h-4 w-4 shrink-0 text-[#0030FF]" />
                              ) : (
                                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                              )}
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                  <span className="font-code text-xs font-semibold text-[#0030FF]">
                                    CH {String(ch.chapterNum).padStart(2, '0')}
                                  </span>
                                  <span className="text-sm font-semibold text-[#251B63]">
                                    第 {ch.chapterNum} 章 {ch.title}
                                  </span>
                                </div>
                                <div className="mt-0.5 text-xs text-slate-500">
                                  {ch.level} · {ch.tier} · {ch.primaryZone} · 基础班覆盖{' '}
                                  {foundationCount}/{ch.sections.length} 节
                                </div>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onOpenCourseware(
                                  'full',
                                  `ch-${String(ch.chapterNum).padStart(2, '0')}`
                                )
                              }
                              className="shrink-0 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#251B63] transition-colors hover:border-[#0030FF]/35 hover:bg-[#EEF2FF]/60 hover:text-[#0030FF] cursor-pointer"
                            >
                              打开本章课件
                            </button>
                          </div>

                          {isOpen && (
                            <div className="space-y-5 border-t border-slate-100 px-5 py-5">
                              <div className="rounded-lg border border-slate-200 bg-[#F7F8FC] px-4 py-3 text-xs text-slate-700">
                                <span className="font-semibold text-[#251B63]">
                                  系统与软件基线：
                                </span>
                                <span className="font-code">{ch.softwareEnv}</span>
                              </div>

                              {/* Section-by-Section Hardware & Vendor Interface Table */}
                              <div className="overflow-x-auto rounded-lg border border-slate-200">
                                <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                                  <thead>
                                    <tr className="border-b border-slate-200 bg-[#F7F8FC] font-medium text-[#251B63]">
                                      <th className="w-16 px-3.5 py-2.5">小节</th>
                                      <th className="w-48 px-3.5 py-2.5">课程内容</th>
                                      <th className="w-36 px-3.5 py-2.5">实训区域</th>
                                      <th className="w-48 px-3.5 py-2.5">建议硬件或离线环境</th>
                                      <th className="px-3.5 py-2.5">需厂家开放接口或资料</th>
                                      <th className="w-24 px-3.5 py-2.5">班型归属</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100">
                                    {ch.sections.map((sec) => (
                                      <tr key={sec.code} className="hover:bg-[#F7F8FC]/60">
                                        <td className="px-3.5 py-2.5 align-top font-code font-semibold text-[#251B63]">
                                          {sec.code}
                                        </td>
                                        <td className="px-3.5 py-2.5 align-top font-medium text-[#251B63]">
                                          {sec.title}
                                        </td>
                                        <td className="px-3.5 py-2.5 align-top text-slate-600">
                                          {sec.zone}
                                        </td>
                                        <td className="px-3.5 py-2.5 align-top text-slate-700">
                                          {sec.hardware}
                                        </td>
                                        <td className="px-3.5 py-2.5 align-top leading-relaxed text-slate-600">
                                          {sec.vendorInterface}
                                        </td>
                                        <td className="px-3.5 py-2.5 align-top">
                                          <span
                                            className={
                                              sec.isCapstone
                                                ? 'font-medium text-[#FF5A00]'
                                                : sec.inFoundation
                                                ? 'font-medium text-[#0030FF]'
                                                : 'text-slate-400'
                                            }
                                          >
                                            {sec.isCapstone
                                              ? '基础班选做'
                                              : sec.inFoundation
                                              ? '基础班必修'
                                              : '进阶/拓展'}
                                          </span>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>

                              {/* 2 Real-Scene Labs */}
                              <div className="space-y-2.5">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#251B63]">
                                  <FlaskConical className="h-3.5 w-3.5 text-[#0030FF]" />
                                  本章真实场景配套实验（{ch.featuredLabs.length} 项）
                                </div>
                                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                  {ch.featuredLabs.map((lab, idx) => (
                                    <div
                                      key={idx}
                                      className="rounded-lg border border-slate-200 bg-[#F7F8FC] p-4"
                                    >
                                      <div className="text-xs font-semibold text-[#251B63]">
                                        实验 {ch.chapterNum}.{idx + 1}：{lab.name}
                                      </div>
                                      <div className="mt-1.5 space-y-1 text-xs text-slate-600">
                                        <div>
                                          <span className="font-medium text-slate-800">场景：</span>
                                          {lab.scene}
                                        </div>
                                        <div>
                                          <span className="font-medium text-slate-800">硬件：</span>
                                          {lab.hardware}
                                        </div>
                                        <div>
                                          <span className="font-medium text-slate-800">交付：</span>
                                          {lab.deliverable}
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
