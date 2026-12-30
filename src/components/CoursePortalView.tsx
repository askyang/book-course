import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  FileText,
  Folder,
  FolderOpen,
  Maximize2,
  Menu,
  MessageSquareText,
  Minimize2,
  PlaySquare,
  Presentation,
  Search,
  Settings2,
  X,
} from 'lucide-react';
import {
  FOUNDATION_COURSEWARE,
  getCoursewareForFullChapter,
  getFoundationCourseware,
} from '../data/coursewareData';
import { FOUNDATION_MODULES, SYLLABUS_CHAPTERS } from '../data/syllabusData';
import { CoursewareBundle, SlideContent, SyllabusChapter } from '../types/curriculum';
import { MarkdownRenderer } from './MarkdownRenderer';
import {
  Interactive3DModelViewer,
  InteractiveVideoPreviewer,
  Model3DAssetMeta,
  RobotModelPreset,
  VideoAssetMeta,
} from './CourseMediaPreviewers';

interface CoursePortalViewProps {
  initialTrack: 'foundation' | 'full';
  initialItemId: string;
  onSelectItem: (track: 'foundation' | 'full', id: string) => void;
  onNotify: (msg: string) => void;
}

type ResourceKind = 'ppt' | 'lab' | 'model3d' | 'video' | 'doc';

interface TreeResource {
  id: string;
  kind: Exclude<ResourceKind, 'ppt'>;
  label: string;
  filename: string;
  markdownContent?: string;
  model3d?: Model3DAssetMeta;
  video?: VideoAssetMeta;
}

interface TreeSubsection {
  id: string;
  code: string;
  title: string;
  resources: TreeResource[];
}

interface TreeChapterNode {
  id: string;
  orderIndex: number;
  chapterBadge: string;
  title: string;
  subtitle: string;
  bundle: CoursewareBundle;
  subsections: TreeSubsection[];
}

const COMPLETED_STORAGE_KEY = 'embodied_ai_course_completed_ids_v1';

function detectPreset(hardware: string, zone: string, title: string): {
  preset: RobotModelPreset;
  modelFilename: string;
  dof: string;
  modelDesc: string;
} {
  const s = `${hardware} ${zone} ${title}`.toLowerCase();
  if (s.includes('x30') || s.includes('m20') || s.includes('四足') || s.includes('管廊') || s.includes('巡检') || s.includes('搜救')) {
    return {
      preset: 'quadruped',
      modelFilename: '山猫 M20 轮足巡检结构模型（含云台）.glb',
      dof: '16-DOF 轮足复合 · 激光雷达 + 双光云台',
      modelDesc: '适用于管廊/电力/石化巡检与越障步态仿真，包含机身、髋膝关节与轮足末端层级。',
    };
  }
  if (s.includes('rm65') || s.includes('rm75') || s.includes('机械臂') || s.includes('夹爪') || s.includes('手眼')) {
    return {
      preset: 'arm',
      modelFilename: 'RM65 六轴力控机械臂与夹爪模型.glb',
      dof: '6-DOF 协作臂 + D435 腕相机 + 二指夹爪',
      modelDesc: '适用于正逆运动学验证、手眼标定外参校验与桌面抓取碰撞检查。',
    };
  }
  if (s.includes('g2') || s.includes('cruzr') || s.includes('kuavo 5-w') || s.includes('轮式') || s.includes('配送') || s.includes('分拣')) {
    return {
      preset: 'wheeled-dual',
      modelFilename: '精灵 G2 轮式双臂具身本体模型（含关节）.glb',
      dof: '全向底盘 + 升降立柱 + 双 7-DOF 臂',
      modelDesc: '适用于 VR 遥操作数采、移动导航避障与桌面级双臂协同分拣实训。',
    };
  }
  return {
    preset: 'humanoid',
    modelFilename: 'Kuavo 5 全尺寸人形本体结构模型（含关节）.glb',
    dof: '28+ DOF 全身关节 · 头部双目 + 五指灵巧手',
    modelDesc: '包含完整的头/腰/双臂/双腿 URDF 运动链与关键传感器坐标系，支持关节限位核对。',
  };
}

/**
 * Splits a multi-lab Markdown document into individual lab manuals if "## 实验一" / "## 实验二" sections exist.
 */
function extractLabSections(
  bundle: CoursewareBundle,
  chapterNum: number,
  fallbackTitles: string[]
): Array<{ title: string; md: string }> {
  const raw = bundle.labManualMd;
  const headingMatches = [...raw.matchAll(/^##\s+(.+)$/gm)];
  const labMatches = headingMatches.filter((m) =>
    /实验|实操|任务|Lab/i.test(m[1])
  );

  if (labMatches.length >= 2) {
    const headerIntro = raw.slice(0, labMatches[0].index ?? 0).trim();
    return labMatches.slice(0, 2).map((match, idx) => {
      const start = match.index ?? 0;
      const end = labMatches[idx + 1]?.index ?? raw.length;
      const body = raw.slice(start, end).trim();
      const cleanTitle = match[1].replace(/^实验[一二三四\d]+[:：.\s-]*/, '').trim();
      return {
        title: `实验 ${chapterNum}-${idx + 1} ${cleanTitle || fallbackTitles[idx] || bundle.title}`,
        md: `${headerIntro}\n\n${body}`,
      };
    });
  }

  // Default: build 2 focused experiment manuals anchored on the unit's real labs
  if (fallbackTitles.length >= 2) {
    return fallbackTitles.slice(0, 2).map((t, idx) => ({
      title: `实验 ${chapterNum}-${idx + 1} ${t}`,
      md:
        idx === 0
          ? raw
          : `# ${bundle.code} · 实验 ${chapterNum}-2：${t}\n\n> 本实验指导书对应 **${bundle.title}** 进阶验证环节，聚焦实机安全校验与证据闭环。\n\n${raw}`,
    }));
  }

  return [
    {
      title: `实验 ${chapterNum}-1 ${fallbackTitles[0] || `${bundle.title}核心实操`}`,
      md: raw,
    },
  ];
}

function buildVideoMeta(
  chapterNum: number,
  title: string,
  hardware: string,
  preset: RobotModelPreset
): VideoAssetMeta {
  return {
    filename: `实操演示-${String(chapterNum).padStart(2, '0')}-${title}.mp4`,
    title: `${title} · 标准实操演示视频`,
    durationSec: 135,
    resolution: '1080P · 60FPS',
    hardware,
    preset,
    chapters: [
      {
        time: 0,
        label: '场地清场与急停核验',
        subtitle: '步骤 01：清空 2m×2m 作业安全区，双人核对物理急停拍下/复位响应与电源电量。',
        telemetry: 'ESTOP: ARMED | BAT: 86% | ZONE: CLEAR',
      },
      {
        time: 26,
        label: '按序上电与自检完成',
        subtitle: '步骤 02：先合总电源再启控制柜，观察指示灯进入绿灯常亮且终端无告警码。',
        telemetry: 'BUS: 48.2V | IMU: 400Hz | TEMP: 34.5°C',
      },
      {
        time: 54,
        label: 'SDK 连接与状态回读',
        subtitle: '步骤 03：确认开发机与本体同网段，拉取关节角、TF 树与头部相机实时画面。',
        telemetry: 'SDK: CONNECTED | RTT: 2.1ms | FPS: 30',
      },
      {
        time: 84,
        label: '受控限速微动与急停演练',
        subtitle: '步骤 04：手不离使能键执行小幅度受控测试，验证松手或触发急停后单周期内停稳。',
        telemetry: 'VEL: 0.12 m/s | TORQUE: 18% | SAFE STOP',
      },
      {
        time: 112,
        label: '断电复位与证据归档',
        subtitle: '步骤 05：本体回收纳姿态、按序断电并导出 rosbag/JSON 状态日志提交验收。',
        telemetry: 'LOG: SAVED | ARCHIVE: PASS | READY',
      },
    ],
  };
}

function buildFoundationTree(): TreeChapterNode[] {
  return FOUNDATION_COURSEWARE.map((bundle, idx) => {
    const chNum = idx + 1;
    const fm = FOUNDATION_MODULES.find((m) => m.id === bundle.id);
    const labNames = fm?.labs.map((l) => l.title) ?? [`${bundle.title}基础验证`, `${bundle.title}异常处置`];
    const labs = extractLabSections(bundle, chNum, labNames);
    const modelInfo = detectPreset(bundle.hardware, bundle.zone, bundle.title);

    const sub1Title =
      chNum === 1
        ? '本体认知与开箱验收'
        : chNum === 2
        ? 'Linux 与 Python 工程环境'
        : chNum === 3
        ? 'ROS 2 节点通信与坐标树'
        : chNum === 4
        ? '机械传动与运动学正解验证'
        : `${bundle.title}核心实操`;

    const sub2Title =
      chNum === 1
        ? '通信与调试链路'
        : chNum === 2
        ? '依赖锁定与日志诊断'
        : chNum === 3
        ? '厂商接口桥接与配置'
        : '操作规范与调试手册';

    const sub1Resources: TreeResource[] = [
      ...labs.map((lab, lIdx) => ({
        id: `${bundle.id}-lab-${lIdx + 1}`,
        kind: 'lab' as const,
        label: lab.title,
        filename: `${bundle.id}-实验${chNum}-${lIdx + 1}.md`,
        markdownContent: lab.md,
      })),
      {
        id: `${bundle.id}-3d`,
        kind: 'model3d',
        label: modelInfo.modelFilename,
        filename: modelInfo.modelFilename,
        model3d: {
          filename: modelInfo.modelFilename,
          title: `${bundle.title} · 交互式 3D 本体模型`,
          preset: modelInfo.preset,
          dof: modelInfo.dof,
          fileSize: '18.4 MB',
          format: 'glTF 2.0 (.glb)',
          description: modelInfo.modelDesc,
        },
      },
      {
        id: `${bundle.id}-video`,
        kind: 'video',
        label: `${bundle.title.slice(0, 12)}实操演示`,
        filename: `demo-${bundle.id}.mp4`,
        video: buildVideoMeta(chNum, bundle.title, bundle.hardware, modelInfo.preset),
      },
    ];

    const sub2Resources: TreeResource[] = [
      {
        id: `${bundle.id}-sop`,
        kind: 'doc',
        label: `${bundle.title.slice(0, 14)}操作与调试手册.md`,
        filename: `${bundle.id}-操作手册.md`,
        markdownContent: bundle.operationManualMd,
      },
    ];

    return {
      id: bundle.id,
      orderIndex: chNum,
      chapterBadge: `第 ${chNum} 单元`,
      title: bundle.title,
      subtitle: `${chNum}.1 ${sub1Title}`,
      bundle,
      subsections: [
        {
          id: `${bundle.id}-sub-1`,
          code: `${chNum}.1`,
          title: sub1Title,
          resources: sub1Resources,
        },
        {
          id: `${bundle.id}-sub-2`,
          code: `${chNum}.2`,
          title: sub2Title,
          resources: sub2Resources,
        },
      ],
    };
  });
}

function buildFullChapterNode(ch: SyllabusChapter): TreeChapterNode {
  const bundle = getCoursewareForFullChapter(ch);
  const chNum = ch.chapterNum;
  const labNames = ch.featuredLabs.map((l) => l.name);
  const labs = extractLabSections(bundle, chNum, labNames);
  const modelInfo = detectPreset(ch.sections[0]?.hardware ?? bundle.hardware, ch.primaryZone, ch.title);

  // Group syllabus sections into 1 or 2 logical subsections (if <= 2 sections, bind labs to first subsection)
  const firstSec = ch.sections[0];
  const midIdx = Math.ceil(ch.sections.length / 2);
  const secondSec = ch.sections.length >= 4 ? ch.sections[midIdx] : null;

  const sub1Resources: TreeResource[] = [
    ...labs.map((lab, lIdx) => ({
      id: `${bundle.id}-lab-${lIdx + 1}`,
      kind: 'lab' as const,
      label: lab.title,
      filename: `${bundle.id}-实验${chNum}-${lIdx + 1}.md`,
      markdownContent: lab.md,
    })),
    {
      id: `${bundle.id}-3d`,
      kind: 'model3d',
      label: modelInfo.modelFilename,
      filename: modelInfo.modelFilename,
      model3d: {
        filename: modelInfo.modelFilename,
        title: `第 ${chNum} 章 · 交互式 3D 本体模型`,
        preset: modelInfo.preset,
        dof: modelInfo.dof,
        fileSize: '21.6 MB',
        format: 'glTF 2.0 (.glb)',
        description: modelInfo.modelDesc,
      },
    },
    {
      id: `${bundle.id}-video`,
      kind: 'video',
      label: `${ch.title.slice(0, 12)}实操演示`,
      filename: `demo-${bundle.id}.mp4`,
      video: buildVideoMeta(chNum, ch.title, bundle.hardware, modelInfo.preset),
    },
  ];

  const sopResource: TreeResource = {
    id: `${bundle.id}-sop`,
    kind: 'doc',
    label: `第 ${chNum} 章现场操作与接口配置.md`,
    filename: `${bundle.id}-操作手册.md`,
    markdownContent: bundle.operationManualMd,
  };

  const subsections: TreeSubsection[] = secondSec
    ? [
        {
          id: `${bundle.id}-sub-1`,
          code: firstSec ? firstSec.code : `${chNum}.1`,
          title: firstSec ? firstSec.title : `${ch.title}核心实验`,
          resources: sub1Resources,
        },
        {
          id: `${bundle.id}-sub-2`,
          code: secondSec.code,
          title: secondSec.title,
          resources: [sopResource],
        },
      ]
    : [
        {
          id: `${bundle.id}-sub-1`,
          code: firstSec ? firstSec.code : `${chNum}.1`,
          title: firstSec ? firstSec.title : `${ch.title}实操与规范`,
          resources: [...sub1Resources, sopResource],
        },
      ];

  return {
    id: bundle.id,
    orderIndex: chNum,
    chapterBadge: `第 ${chNum} 章`,
    title: ch.title,
    subtitle: `${subsections[0].code} ${subsections[0].title}`,
    bundle,
    subsections,
  };
}

/**
 * Clean Presentation Slide Canvas (Slide 1 renders a refined Digitwin deep-cobalt title cover
 * echoing the reference screenshot; Slides 2..N render crisp, airy technical presentation slides).
 */
const SlideCanvas: React.FC<{
  slide: SlideContent;
  bundle: CoursewareBundle;
  chapterTitle: string;
  firstSubTitle: string;
  fullscreen?: boolean;
}> = ({ slide, bundle, chapterTitle, firstSubTitle, fullscreen = false }) => {
  if (slide.layout === 'cover') {
    return (
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-white select-none">
        {/* Top clean white bar with subtle brand triad mark (matches reference screenshot aesthetic) */}
        <div className="flex items-center justify-between bg-white px-6 py-2.5 border-b border-slate-100 shrink-0">
          <span className="font-code text-[10.5px] font-medium tracking-wider text-slate-400">
            {bundle.code} · {bundle.partOrGroup}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border-2 border-[#0030FF]" />
            <span className="-ml-1.5 h-3 w-3 rounded-full border-2 border-[#6832FF]" />
            <span className="-ml-1.5 h-3 w-3 rounded-full border-2 border-[#FF5A00]" />
          </div>
        </div>

        {/* Vibrant Digitwin Scientific Blue -> Indigo Cover Stage */}
        <div
          className="relative flex flex-1 flex-col justify-between overflow-hidden px-10 py-8 sm:px-14 sm:py-10 text-white"
          style={{
            background: 'linear-gradient(128deg, #1E196E 0%, #262598 46%, #3938E2 100%)',
          }}
        >
          {/* Subtle Orbital Wireframe Sphere Graphic on Right */}
          <svg
            viewBox="0 0 320 320"
            className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 h-[88%] w-auto opacity-30"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="pptOrb" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.06" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="160" r="136" fill="url(#pptOrb)" stroke="#C7D2FE" strokeWidth="1" />
            <ellipse cx="160" cy="160" rx="136" ry="52" fill="none" stroke="#E0E7FF" strokeWidth="0.9" transform="rotate(-18 160 160)" />
            <ellipse cx="160" cy="160" rx="136" ry="62" fill="none" stroke="#E0E7FF" strokeWidth="0.9" transform="rotate(34 160 160)" />
            <ellipse cx="160" cy="160" rx="64" ry="136" fill="none" stroke="#E0E7FF" strokeWidth="0.9" transform="rotate(-12 160 160)" />
          </svg>

          <div />

          <div className="relative z-10 max-w-2xl space-y-3">
            <h2
              className={`font-editorial font-bold tracking-tight text-white leading-tight ${
                fullscreen ? 'text-4xl md:text-5xl' : 'text-2xl sm:text-3xl md:text-[34px]'
              }`}
            >
              {chapterTitle}
            </h2>
            <p
              className={`text-blue-100/90 font-medium ${
                fullscreen ? 'text-xl' : 'text-sm sm:text-base'
              }`}
            >
              {firstSubTitle}
            </p>
            {slide.subtitle && (
              <p className="max-w-xl pt-2 text-xs sm:text-sm leading-relaxed text-indigo-100/75 line-clamp-2">
                {slide.subtitle}
              </p>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[11px] text-indigo-200/80 font-code">
            <span>DIGITWIN · 具身智能课程包</span>
            <span>{bundle.zone} · 2026</span>
          </div>
        </div>
      </div>
    );
  }

  const padClass = fullscreen ? 'p-10 md:p-14' : 'p-6 md:p-9';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-white text-[#1E243B] ${padClass}`}
    >
      <div className="absolute inset-x-0 top-0 h-[3px] brand-gradient-bar" />

      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="truncate font-code text-[11px] font-medium uppercase tracking-[0.14em] text-[#0030FF]">
          {slide.kicker}
        </div>
        <div className="shrink-0 font-code text-[11px] text-slate-400 tabular-nums">
          {bundle.code} · {String(slide.slideNumber).padStart(2, '0')} /{' '}
          {String(bundle.slides.length).padStart(2, '0')}
        </div>
      </div>

      <div className="my-auto flex-1 overflow-y-auto py-4">
        {(slide.layout === 'concept' || slide.layout === 'lab' || slide.layout === 'summary') && (
          <div className="space-y-4">
            <h2
              className={`font-editorial font-semibold text-[#251B63] ${
                fullscreen ? 'text-3xl' : 'text-xl md:text-2xl'
              }`}
            >
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p className="text-xs text-slate-500 md:text-sm">{slide.subtitle}</p>
            )}
            {slide.bullets && (
              <ul className={`space-y-2.5 ${fullscreen ? 'text-base' : 'text-xs md:text-sm'}`}>
                {slide.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-slate-100 bg-[#F7F8FC] px-3.5 py-2.5 leading-relaxed text-slate-800"
                  >
                    <span className="mt-0.5 shrink-0 font-code text-xs font-semibold text-[#0030FF] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {slide.callout && (
              <div className="rounded-lg border border-[#0030FF]/20 bg-[#EEF2FF]/50 px-4 py-2.5 text-xs leading-relaxed text-slate-800">
                {slide.callout}
              </div>
            )}
          </div>
        )}

        {slide.layout === 'architecture' && (
          <div className="space-y-4">
            <h2
              className={`font-editorial font-semibold text-[#251B63] ${
                fullscreen ? 'text-3xl' : 'text-xl md:text-2xl'
              }`}
            >
              {slide.title}
            </h2>
            {slide.flowSteps && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {slide.flowSteps.map((step, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F7F8FC] p-4"
                  >
                    <div className="font-code text-xs font-semibold text-[#0030FF]">
                      {step.label}
                    </div>
                    <p className={`mt-2 leading-relaxed text-slate-700 ${fullscreen ? 'text-sm' : 'text-xs'}`}>
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {slide.callout && (
              <div className="rounded-lg border border-slate-200 bg-[#F7F8FC] px-4 py-2.5 text-xs text-slate-700">
                {slide.callout}
              </div>
            )}
          </div>
        )}

        {slide.layout === 'table' && (
          <div className="space-y-3">
            <h2
              className={`font-editorial font-semibold text-[#251B63] ${
                fullscreen ? 'text-3xl' : 'text-xl md:text-2xl'
              }`}
            >
              {slide.title}
            </h2>
            {slide.tableData && (
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#F7F8FC] font-medium text-[#251B63]">
                      {slide.tableData.headers.map((h, i) => (
                        <th key={i} className="px-3 py-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {slide.tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3 py-2 align-top leading-snug ${
                              cIdx === 0 ? 'font-medium text-[#251B63]' : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {slide.callout && <div className="text-xs text-slate-600">{slide.callout}</div>}
          </div>
        )}

        {slide.layout === 'code' && (
          <div className="space-y-3">
            <h2
              className={`font-editorial font-semibold text-[#251B63] ${
                fullscreen ? 'text-3xl' : 'text-xl md:text-2xl'
              }`}
            >
              {slide.title}
            </h2>
            {slide.codeSnippet && (
              <div className="overflow-hidden rounded-lg border border-[#0030FF]/20 bg-[#F7F8FC] text-[#251B63]">
                <div className="flex items-center justify-between border-b border-[#0030FF]/15 bg-[#EEF2FF]/60 px-3.5 py-2 font-code text-[11px] text-[#0030FF]">
                  <span>{slide.codeSnippet.filename}</span>
                  <span className="uppercase">{slide.codeSnippet.language}</span>
                </div>
                <pre
                  className={`overflow-x-auto p-4 font-code leading-relaxed text-[#251B63] ${
                    fullscreen ? 'text-xs md:text-sm' : 'text-[11px] md:text-xs'
                  }`}
                >
                  <code>{slide.codeSnippet.code}</code>
                </pre>
              </div>
            )}
            {slide.callout && (
              <div className="rounded-lg border border-slate-200 bg-[#F7F8FC] px-3.5 py-2 text-xs text-slate-700">
                {slide.callout}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
        <span className="truncate">具身智能实训基地标准课件 · {bundle.zone}</span>
        <span className="shrink-0 font-code">ROS 2 HUMBLE · 2026</span>
      </div>
    </div>
  );
};

export const CoursePortalView: React.FC<CoursePortalViewProps> = ({
  initialTrack,
  initialItemId,
  onSelectItem,
  onNotify,
}) => {
  const [track, setTrack] = useState<'foundation' | 'full'>(initialTrack);
  const [activeChapterId, setActiveChapterId] = useState<string>(initialItemId);
  const [activeResourceId, setActiveResourceId] = useState<string | null>(null); // null => Chapter PPT
  const [slideIndex, setSlideIndex] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showRawMd, setShowRawMd] = useState(false);
  const [treeSearch, setTreeSearch] = useState('');
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'fm-01': true,
    'ch-01': true,
  });
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({
    'fm-01-sub-1': true,
    'fm-01-sub-2': true,
    'ch-01-sub-1': true,
    'ch-01-sub-2': true,
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Build 3-level tree for current track
  const chapterTree = useMemo<TreeChapterNode[]>(() => {
    if (track === 'foundation') {
      return buildFoundationTree();
    }
    return SYLLABUS_CHAPTERS.map(buildFullChapterNode);
  }, [track]);

  // Sync deep-link props
  useEffect(() => {
    setTrack(initialTrack);
    setActiveChapterId(initialItemId);
    setActiveResourceId(null);
    setSlideIndex(0);
    setExpandedChapters((prev) => ({ ...prev, [initialItemId]: true }));
    setExpandedSubs((prev) => ({
      ...prev,
      [`${initialItemId}-sub-1`]: true,
      [`${initialItemId}-sub-2`]: true,
    }));
  }, [initialTrack, initialItemId]);

  const activeChapter = useMemo(() => {
    return chapterTree.find((c) => c.id === activeChapterId) ?? chapterTree[0];
  }, [chapterTree, activeChapterId]);

  const activeResource = useMemo<TreeResource | null>(() => {
    if (!activeResourceId || !activeChapter) return null;
    for (const sub of activeChapter.subsections) {
      const found = sub.resources.find((r) => r.id === activeResourceId);
      if (found) return found;
    }
    return null;
  }, [activeChapter, activeResourceId]);

  const activeBundle = activeChapter?.bundle ?? getFoundationCourseware('fm-01');
  const currentSlide = activeBundle.slides[slideIndex] ?? activeBundle.slides[0];
  const isCurrentCompleted = completedIds.includes(activeBundle.id);

  const totalResourcesCount = useMemo(() => {
    return chapterTree.reduce(
      (sum, ch) => sum + 1 + ch.subsections.reduce((s2, sub) => s2 + sub.resources.length, 0),
      0
    );
  }, [chapterTree]);

  // Filtered chapters for search
  const filteredChapters = useMemo(() => {
    const q = treeSearch.trim().toLowerCase();
    if (!q) return chapterTree;
    return chapterTree.filter((ch) => {
      if (
        ch.title.toLowerCase().includes(q) ||
        ch.chapterBadge.toLowerCase().includes(q) ||
        ch.bundle.zone.toLowerCase().includes(q)
      ) {
        return true;
      }
      return ch.subsections.some(
        (sub) =>
          sub.title.toLowerCase().includes(q) ||
          sub.resources.some((r) => r.label.toLowerCase().includes(q))
      );
    });
  }, [chapterTree, treeSearch]);

  // Keyboard navigation for PPT slides
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeResource !== null) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setSlideIndex((prev) => Math.min(activeBundle.slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setSlideIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeResource, activeBundle.slides.length, isFullscreen]);

  const handleSwitchTrack = (nextTrack: 'foundation' | 'full') => {
    setTrack(nextTrack);
    const nextId = nextTrack === 'foundation' ? 'fm-01' : 'ch-01';
    setActiveChapterId(nextId);
    setActiveResourceId(null);
    setSlideIndex(0);
    setShowRawMd(false);
    setExpandedChapters((prev) => ({ ...prev, [nextId]: true }));
    setExpandedSubs((prev) => ({
      ...prev,
      [`${nextId}-sub-1`]: true,
      [`${nextId}-sub-2`]: true,
    }));
    onSelectItem(nextTrack, nextId);
  };

  const handleSelectChapterPPT = (ch: TreeChapterNode) => {
    setActiveChapterId(ch.id);
    setActiveResourceId(null);
    setSlideIndex(0);
    setShowRawMd(false);
    setExpandedChapters((prev) => ({ ...prev, [ch.id]: true }));
    setExpandedSubs((prev) => ({
      ...prev,
      [`${ch.id}-sub-1`]: true,
      [`${ch.id}-sub-2`]: true,
    }));
    setMobileTreeOpen(false);
    onSelectItem(track, ch.id);
  };

  const handleSelectResource = (ch: TreeChapterNode, res: TreeResource) => {
    setActiveChapterId(ch.id);
    setActiveResourceId(res.id);
    setShowRawMd(false);
    setMobileTreeOpen(false);
    onSelectItem(track, ch.id);
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleCopyMd = async (content: string, filename: string) => {
    try {
      await navigator.clipboard.writeText(content);
      onNotify(`已复制 ${filename} 的 Markdown 源码`);
    } catch {
      onNotify('复制失败，请切换至源码模式手动复制');
    }
  };

  const handleDownloadMd = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify(`已下载 ${filename}`);
  };

  const getResourceIcon = (kind: TreeResource['kind'], active: boolean) => {
    const cls = `h-3.5 w-3.5 shrink-0 ${active ? 'text-[#0030FF]' : 'text-slate-400'}`;
    if (kind === 'lab') return <Settings2 className={cls} />;
    if (kind === 'model3d') return <Box className={cls} />;
    if (kind === 'video') return <PlaySquare className={cls} />;
    return <FileText className={cls} />;
  };

  const getHeaderTypeBadge = () => {
    if (!activeResource) {
      return {
        label: '课件',
        icon: <Presentation className="h-3.5 w-3.5" />,
        cls: 'bg-[#EEF2FF] text-[#0030FF] border-[#0030FF]/20',
      };
    }
    if (activeResource.kind === 'lab') {
      return {
        label: '实验指导书',
        icon: <Settings2 className="h-3.5 w-3.5" />,
        cls: 'bg-[#FFF4ED] text-[#FF5A00] border-[#FF5A00]/25',
      };
    }
    if (activeResource.kind === 'model3d') {
      return {
        label: '3D 模型',
        icon: <Box className="h-3.5 w-3.5" />,
        cls: 'bg-[#F3EEFF] text-[#6832FF] border-[#6832FF]/25',
      };
    }
    if (activeResource.kind === 'video') {
      return {
        label: '实操视频',
        icon: <PlaySquare className="h-3.5 w-3.5" />,
        cls: 'bg-[#EEF2FF] text-[#0030FF] border-[#0030FF]/20',
      };
    }
    return {
      label: '操作手册',
      icon: <FileText className="h-3.5 w-3.5" />,
      cls: 'bg-slate-100 text-[#251B63] border-slate-200',
    };
  };

  const badge = getHeaderTypeBadge();

  const renderTreeSidebar = () => (
    <div className="flex h-full flex-col">
      {/* Header matching screenshot: 课程目录 + N 章 · M 个资源 · 点章节看课件 */}
      <div className="border-b border-slate-200/90 p-4 space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-sm font-bold text-[#251B63]">课程目录</h2>
          <span className="text-[11px] text-slate-400">
            {chapterTree.length} 章 · {totalResourcesCount} 个资源 · 点章节看课件
          </span>
        </div>

        {/* Track Switcher */}
        <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-[#F7F8FC] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => handleSwitchTrack('foundation')}
            className={`rounded-md py-1.5 font-medium transition-colors cursor-pointer ${
              track === 'foundation'
                ? 'bg-white text-[#0030FF] shadow-2xs ring-1 ring-[#0030FF]/15'
                : 'text-slate-600 hover:text-[#251B63]'
            }`}
          >
            基础班（12 单元）
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTrack('full')}
            className={`rounded-md py-1.5 font-medium transition-colors cursor-pointer ${
              track === 'full'
                ? 'bg-white text-[#0030FF] shadow-2xs ring-1 ring-[#0030FF]/15'
                : 'text-slate-600 hover:text-[#251B63]'
            }`}
          >
            完整大纲（36 章）
          </button>
        </div>

        {/* Quick Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={treeSearch}
            onChange={(e) => setTreeSearch(e.target.value)}
            placeholder="搜索章节、实验、3D 模型或视频..."
            className="w-full rounded-lg border border-slate-200 bg-[#F7F8FC] py-1.5 pr-2.5 pl-8 text-xs text-[#251B63] placeholder:text-slate-400 focus:border-[#0030FF] focus:bg-white focus:outline-hidden"
          />
        </div>
      </div>

      {/* 3-Level Interactive Course Tree */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
        {filteredChapters.map((ch) => {
          const isChExpanded = Boolean(treeSearch.trim()) || Boolean(expandedChapters[ch.id]);
          const isChPptActive = activeChapter?.id === ch.id && activeResourceId === null;

          return (
            <div key={ch.id} className="select-none">
              {/* LEVEL 1: CHAPTER ROW (Click chapter name => show Chapter PPT) */}
              <div
                className={`flex items-center gap-1.5 rounded-lg px-2 py-2 transition-colors ${
                  isChPptActive
                    ? 'bg-[#EEF2FF] ring-1 ring-[#0030FF]/25'
                    : 'hover:bg-[#F7F8FC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedChapters((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
                  }
                  className="rounded-sm p-0.5 text-slate-400 hover:bg-white hover:text-[#0030FF] cursor-pointer"
                  aria-label={isChExpanded ? '收起章节' : '展开章节'}
                >
                  {isChExpanded ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectChapterPPT(ch)}
                  className="flex min-w-0 flex-1 items-center gap-1.5 text-left cursor-pointer"
                  title="点击查看本章 PPT 课件"
                >
                  {isChExpanded ? (
                    <FolderOpen className="h-4 w-4 shrink-0 text-[#0030FF]" />
                  ) : (
                    <Folder className="h-4 w-4 shrink-0 text-[#0030FF]/80" />
                  )}
                  <span
                    className={`truncate text-xs font-semibold ${
                      isChPptActive ? 'text-[#0030FF]' : 'text-[#251B63]'
                    }`}
                  >
                    {ch.chapterBadge} {ch.title}
                  </span>
                  <span className="ml-auto shrink-0 rounded-full border border-[#0030FF]/20 bg-white px-1.5 py-0.5 font-code text-[9.5px] font-semibold text-[#0030FF]">
                    • PPT
                  </span>
                  <span className="shrink-0 text-[10.5px] text-slate-400 pl-0.5">
                    {ch.subsections.length} 节
                  </span>
                </button>
              </div>

              {/* LEVEL 2: SUBSECTIONS */}
              {isChExpanded && (
                <div className="mt-1 ml-4 space-y-1 border-l border-slate-200/80 pl-2">
                  {ch.subsections.map((sub) => {
                    const isSubOpen = Boolean(treeSearch.trim()) || Boolean(expandedSubs[sub.id]);
                    return (
                      <div key={sub.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSubs((prev) => ({ ...prev, [sub.id]: !prev[sub.id] }))
                          }
                          className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs text-slate-700 hover:bg-[#F7F8FC] cursor-pointer"
                        >
                          {isSubOpen ? (
                            <ChevronDown className="h-3 w-3 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3 w-3 shrink-0 text-slate-400" />
                          )}
                          <Folder className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span className="truncate font-medium text-[#251B63]">
                            {sub.code} {sub.title}
                          </span>
                          <span className="ml-auto shrink-0 font-code text-[10.5px] text-slate-400">
                            {sub.resources.length}
                          </span>
                        </button>

                        {/* LEVEL 3: RESOURCES (Experiments, 3D .glb, Demo Video, Manuals) */}
                        {isSubOpen && (
                          <div className="mt-0.5 ml-4 space-y-0.5">
                            {sub.resources.map((res) => {
                              const isResActive =
                                activeChapter?.id === ch.id && activeResourceId === res.id;
                              return (
                                <button
                                  key={res.id}
                                  type="button"
                                  onClick={() => handleSelectResource(ch, res)}
                                  className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[11.5px] transition-colors cursor-pointer ${
                                    isResActive
                                      ? 'bg-[#EEF2FF] font-semibold text-[#0030FF]'
                                      : 'text-slate-600 hover:bg-[#F7F8FC] hover:text-[#251B63]'
                                  }`}
                                >
                                  {getResourceIcon(res.kind, isResActive)}
                                  <span className="truncate">{res.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
      {/* Mobile Tree Drawer Trigger */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTreeOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#251B63]"
        >
          <Menu className="h-4 w-4 text-[#0030FF]" />
          课程目录（{activeChapter?.chapterBadge}）
        </button>
        <span className="text-xs text-slate-500">{activeBundle.zone}</span>
      </div>

      {mobileTreeOpen && (
        <div className="fixed inset-0 z-50 flex bg-slate-900/40 lg:hidden">
          <div className="flex h-full w-80 max-w-[86vw] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="text-sm font-bold text-[#251B63]">课程目录</span>
              <button
                type="button"
                onClick={() => setMobileTreeOpen(false)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
                aria-label="关闭目录"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{renderTreeSidebar()}</div>
          </div>
          <div className="flex-1" onClick={() => setMobileTreeOpen(false)} />
        </div>
      )}

      {/* Main Split Workspace matching Reference Screenshot */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Sidebar: 3-Level Course Tree */}
        <aside className="hidden overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs lg:col-span-4 lg:flex lg:h-[calc(100vh-116px)] lg:flex-col xl:col-span-3">
          {renderTreeSidebar()}
        </aside>

        {/* Right Panel: Unified Resource Viewer */}
        <main className="min-w-0 lg:col-span-8 xl:col-span-9">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs">
            {/* Clean Viewer Header matching Screenshot */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${badge.cls}`}
                >
                  {badge.icon}
                  {badge.label}
                </span>
                <h1 className="truncate text-sm sm:text-base font-bold text-[#251B63]">
                  {activeResource ? activeResource.label : `${activeChapter.chapterBadge} ${activeChapter.title}`}
                </h1>
                <span className="hidden md:inline truncate text-xs text-slate-400">
                  {activeChapter.chapterBadge} {activeChapter.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCompleted(activeBundle.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isCurrentCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{isCurrentCompleted ? '已完成' : '标记完成'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveResourceId(null);
                    setSlideIndex(0);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeResource === null
                      ? 'border-[#0030FF]/25 bg-[#EEF2FF] text-[#0030FF]'
                      : 'border-slate-200 bg-white text-[#251B63] hover:border-[#0030FF]/35 hover:text-[#0030FF]'
                  }`}
                >
                  本章课件
                </button>
              </div>
            </div>

            {/* VIEWER BODY */}
            {/* 1. CHAPTER PPT SLIDE DECK */}
            {activeResource === null && currentSlide && (
              <div>
                {/* Stage with Flanking Circular Prev/Next Buttons */}
                <div className="relative bg-[#F9FAFD] px-4 py-6 sm:px-10 sm:py-8">
                  <div className="relative mx-auto max-w-[920px]">
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg">
                      <SlideCanvas
                        slide={currentSlide}
                        bundle={activeBundle}
                        chapterTitle={`${activeChapter.chapterBadge} ${activeChapter.title}`}
                        firstSubTitle={activeChapter.subtitle}
                      />
                    </div>

                    {/* Flanking Left Arrow */}
                    <button
                      type="button"
                      disabled={slideIndex === 0}
                      onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                      aria-label="上一页课件"
                      className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-sm shadow-md transition-all hover:bg-white/45 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                      style={{
                        backgroundColor: slideIndex === 0 && currentSlide.layout === 'cover' ? 'rgba(255,255,255,0.18)' : 'rgba(37,27,99,0.28)',
                      }}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Flanking Right Arrow */}
                    <button
                      type="button"
                      disabled={slideIndex === activeBundle.slides.length - 1}
                      onClick={() =>
                        setSlideIndex((i) => Math.min(activeBundle.slides.length - 1, i + 1))
                      }
                      aria-label="下一页课件"
                      className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white backdrop-blur-sm shadow-md transition-all hover:bg-white/45 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
                      style={{
                        backgroundColor: currentSlide.layout === 'cover' ? 'rgba(255,255,255,0.25)' : 'rgba(37,27,99,0.28)',
                      }}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Centered Slide Control Bar matching Screenshot (< 1 / N > | Fullscreen | Notes) */}
                <div className="flex items-center justify-center gap-4 border-t border-slate-100 bg-white px-4 py-3 text-xs text-slate-600">
                  <button
                    type="button"
                    disabled={slideIndex === 0}
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                    className="rounded-md p-1.5 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                    aria-label="上一页"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-code text-xs tabular-nums">
                    <strong className="text-[#251B63]">{slideIndex + 1}</strong> / {activeBundle.slides.length}
                  </span>
                  <button
                    type="button"
                    disabled={slideIndex === activeBundle.slides.length - 1}
                    onClick={() =>
                      setSlideIndex((i) => Math.min(activeBundle.slides.length - 1, i + 1))
                    }
                    className="rounded-md p-1.5 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                    aria-label="下一页"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="h-4 w-px bg-slate-200" />
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    className="rounded-md p-1.5 hover:bg-slate-100 text-slate-500 hover:text-[#0030FF] cursor-pointer"
                    title="全屏放映"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSpeakerNotes((v) => !v)}
                    className={`rounded-md p-1.5 cursor-pointer ${
                      showSpeakerNotes
                        ? 'bg-[#EEF2FF] text-[#0030FF]'
                        : 'text-slate-500 hover:bg-slate-100'
                    }`}
                    title="切换讲师授课备注"
                  >
                    <MessageSquareText className="h-4 w-4" />
                  </button>
                </div>

                {/* Slide Thumbnails Strip */}
                <div className="border-t border-slate-100 bg-[#FAFBFD] px-5 py-3.5">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
                    {activeBundle.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`rounded-lg border p-2 text-left transition-colors cursor-pointer ${
                          idx === slideIndex
                            ? 'border-[#0030FF] bg-[#EEF2FF]/75'
                            : 'border-slate-200 bg-white hover:border-[#0030FF]/35'
                        }`}
                      >
                        <div className="font-code text-[10px] font-semibold text-[#0030FF] tabular-nums">
                          P{String(s.slideNumber).padStart(2, '0')}
                        </div>
                        <div className="mt-0.5 line-clamp-1 text-[11px] font-medium text-[#251B63]">
                          {s.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Speaker Notes */}
                {showSpeakerNotes && (
                  <div className="border-t border-slate-100 bg-white px-5 py-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#251B63]">
                      <BookMarked className="h-3.5 w-3.5 text-[#0030FF]" />
                      第 {currentSlide.slideNumber} 页讲师授课备注
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {currentSlide.speakerNotes}
                    </p>
                  </div>
                )}

                {/* Bottom File Metadata Footer Strip matching Screenshot */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-white px-5 py-3 text-xs text-slate-500">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      本章课件
                    </span>
                    <span className="text-slate-600">
                      {activeChapter.title} · {activeBundle.slides.length} 页 · 适配区域：{activeBundle.zone}
                    </span>
                  </div>
                  <span className="font-code text-[11px] text-slate-400">支持键盘 ← / → 翻页</span>
                </div>
              </div>
            )}

            {/* 2. INTERACTIVE 3D MODEL VIEWER (.glb) */}
            {activeResource?.kind === 'model3d' && activeResource.model3d && (
              <div className="p-5">
                <Interactive3DModelViewer model={activeResource.model3d} />
              </div>
            )}

            {/* 3. INTERACTIVE OPERATION DEMO VIDEO (.mp4) */}
            {activeResource?.kind === 'video' && activeResource.video && (
              <div className="p-5">
                <InteractiveVideoPreviewer video={activeResource.video} />
              </div>
            )}

            {/* 4. LAB MANUAL OR OPERATION MANUAL (.md) */}
            {(activeResource?.kind === 'lab' || activeResource?.kind === 'doc') &&
              activeResource.markdownContent && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#FAFBFD] px-5 py-2.5">
                    <span className="font-code text-xs text-[#251B63]">
                      {activeResource.filename}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowRawMd((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                          showRawMd
                            ? 'border-[#0030FF]/25 bg-[#EEF2FF] text-[#0030FF]'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        {showRawMd ? '排版预览' : '.md 源码'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyMd(activeResource.markdownContent!, activeResource.filename)
                        }
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        复制
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadMd(activeResource.markdownContent!, activeResource.filename)
                        }
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#0030FF] px-3 py-1 text-xs font-medium text-white hover:bg-[#0026CC] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        下载 .md
                      </button>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    {showRawMd ? (
                      <pre className="overflow-x-auto rounded-lg border border-[#0030FF]/15 bg-[#F7F8FC] p-5 font-code text-xs leading-relaxed text-[#251B63]">
                        <code>{activeResource.markdownContent}</code>
                      </pre>
                    ) : (
                      <MarkdownRenderer
                        content={activeResource.markdownContent}
                        storageKey={activeResource.id}
                      />
                    )}
                  </div>
                </div>
              )}
          </div>
        </main>
      </div>

      {/* Fullscreen PPT Overlay */}
      {isFullscreen && activeResource === null && currentSlide && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-300">
            <span className="truncate font-medium">
              {activeChapter.chapterBadge} · {activeChapter.title}
            </span>
            <div className="flex items-center gap-3">
              <span className="font-code tabular-nums">
                {slideIndex + 1} / {activeBundle.slides.length}
              </span>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white hover:bg-slate-800 cursor-pointer"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                退出全屏（Esc）
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <div className="aspect-[16/9] max-h-full w-full max-w-6xl overflow-hidden rounded-xl shadow-2xl">
              <SlideCanvas
                slide={currentSlide}
                bundle={activeBundle}
                chapterTitle={`${activeChapter.chapterBadge} ${activeChapter.title}`}
                firstSubTitle={activeChapter.subtitle}
                fullscreen
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={slideIndex === 0}
              onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              上一页
            </button>
            <button
              type="button"
              disabled={slideIndex === activeBundle.slides.length - 1}
              onClick={() =>
                setSlideIndex((i) => Math.min(activeBundle.slides.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              下一页
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
