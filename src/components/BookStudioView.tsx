import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  FileText,
  Image as ImageIcon,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
  Printer,
  Ruler,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import { TEN_ZONE_BOOKS } from '../data/zonesAndBooks';
import { BOOK_FUSED_CHAPTERS, FusedTable } from '../data/bookFusedChapters';
import {
  BASE_BUILDING_IMAGE,
  BOOK_LAYOUT_IMAGES,
  ROBOT_VISUAL_ASSETS,
  ZONE_GALLERY_KEYS,
} from '../data/robotAssets';
import { RealSceneLab, ZoneBook } from '../types/curriculum';
import {
  BACK_COVER_BRIEFS,
  BASE_HIGHLIGHTS,
  buildBookMarkdown,
  downloadBlob,
  exportAllBooksPdfZip,
  exportAllBooksWordZip,
  exportAllPrintCoversZip,
  exportBookToWord,
  exportSingleBookPdf,
} from '../utils/bookExport';
import { BookCoverArt, ZONE_PRINT_COVER_IMAGES } from './BookCoverArt';
import { SceneIntroFlowDiagram } from './SceneIntroFlowDiagram';
import { ZoneWorkflowDiagram } from './ZoneWorkflowDiagram';

interface BookStudioViewProps {
  selectedBookId: string;
  onSelectBook: (id: string) => void;
  onGoToPrintGuide?: () => void;
}

type ViewMode = 'spread' | 'single';

/**
 * 标准 20 页（5 折偶数印张，符合骑马钉装订规范）B5 跨页导航表
 */
const SPREAD_LABELS = [
  { id: 0, label: '封面', pages: 'P01' },
  { id: 1, label: '概览与结构', pages: 'P02–03' },
  { id: 2, label: '目录与定位', pages: 'P04–05' },
  { id: 3, label: '流程与载体', pages: 'P06–07' },
  { id: 4, label: '第1章·需求与理论', pages: 'P08–09' },
  { id: 5, label: '第1章·边界与实操', pages: 'P10–11' },
  { id: 6, label: '第1章·排错与复盘', pages: 'P12–13' },
  { id: 7, label: '第2章·分工与回读', pages: 'P14–15' },
  { id: 8, label: '第2章复盘与实验一', pages: 'P16–17' },
  { id: 9, label: '实验二与安全考核', pages: 'P18–19' },
  { id: 10, label: '封底', pages: 'P20' },
] as const;

/**
 * 统一的 B5 纸质内页容器（自然撑开不截断文字，内侧留足安全留白，中缝无遮挡折痕）
 */
const B5PageFace: React.FC<{
  side: 'left' | 'right';
  pageNumber: string;
  runningHeader: string;
  bookTitle: string;
  children: React.ReactNode;
}> = ({ side, pageNumber, runningHeader, bookTitle, children }) => {
  const isLeft = side === 'left';
  return (
    <div className="relative min-w-0 flex flex-col bg-white min-h-[780px]">
      {/* Whisper-soft inner gutter shadow strictly inside blank margin — never overlaps text */}
      <div
        className={`pointer-events-none hidden lg:block absolute inset-y-0 w-4 z-0 ${
          isLeft ? 'right-0 b5-left-page-gutter' : 'left-0 b5-right-page-gutter'
        }`}
      />

      {/* Running Header */}
      <div
        className={`relative z-10 flex items-center ${
          isLeft ? 'justify-start lg:pr-11' : 'justify-end lg:pl-11'
        } border-b border-slate-200/80 px-6 sm:px-8 py-3.5 text-[11.5px] text-slate-400`}
      >
        <span className="truncate font-medium text-slate-500">
          {isLeft ? bookTitle : runningHeader}
        </span>
      </div>

      {/* Page Body — natural full height so zero characters are ever clipped */}
      <div
        className={`relative z-10 min-w-0 flex-1 px-6 sm:px-8 py-5 break-words ${
          isLeft ? 'lg:pr-11' : 'lg:pl-11'
        }`}
      >
        {children}
      </div>

      {/* Running Footer with B5 page number */}
      <div
        className={`relative z-10 flex items-center justify-between border-t border-slate-100 px-6 sm:px-8 py-3 text-[11.5px] text-slate-400 ${
          isLeft ? 'lg:pr-11' : 'lg:pl-11'
        }`}
      >
        {isLeft ? (
          <>
            <span className="font-code font-semibold text-[#251B63] tabular-nums">{pageNumber}</span>
            <span className="truncate text-[11px] text-slate-400">具身智能机器人实训系列教材</span>
          </>
        ) : (
          <>
            <span className="truncate text-[11px] text-slate-400">{runningHeader}</span>
            <span className="font-code font-semibold text-[#251B63] tabular-nums">{pageNumber}</span>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * 精致纤细的骑马钉中缝线与上下双折钉（居中于两页留白安全区，不遮挡任何正文）
 */
const SaddleStitchSpineOverlay: React.FC = () => (
  <div className="pointer-events-none hidden lg:flex absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 w-2 flex-col items-center justify-between py-[24%]">
    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-slate-200" />
    <div className="relative z-10 flex flex-col items-center">
      <div className="h-[2.5px] w-[2.5px] rounded-full bg-slate-400/80" />
      <div className="h-6 w-[2.5px] rounded-full saddle-staple-wire -my-0.5" />
      <div className="h-[2.5px] w-[2.5px] rounded-full bg-slate-400/80" />
    </div>
    <div className="relative z-10 flex flex-col items-center">
      <div className="h-[2.5px] w-[2.5px] rounded-full bg-slate-400/80" />
      <div className="h-6 w-[2.5px] rounded-full saddle-staple-wire -my-0.5" />
      <div className="h-[2.5px] w-[2.5px] rounded-full bg-slate-400/80" />
    </div>
  </div>
);

/**
 * 教材规范三线/数据表格组件
 */
const TextbookTable: React.FC<{ table: FusedTable }> = ({ table }) => (
  <div className="space-y-1.5">
    <div className="text-center text-[12px] font-bold text-[#251B63]">{table.caption}</div>
    <table className="w-full text-left text-[12px] border-separate border-spacing-0 rounded-md border border-slate-200 bg-white">
      <thead className="bg-[#251B63] text-white">
        <tr>
          {table.headers.map((h) => (
            <th
              key={h}
              className="px-2.5 py-1.5 font-semibold bg-[#251B63] first:rounded-tl-[5px] last:rounded-tr-[5px]"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white">
        {table.rows.map((row, idx) => (
          <tr key={idx}>
            {row.map((cell, cIdx) => (
              <td
                key={cIdx}
                className={`px-2.5 py-1.5 align-top leading-[1.52] break-words ${
                  idx > 0 ? 'border-t border-slate-100' : ''
                } ${cIdx === 0 ? 'font-semibold text-[#251B63]' : 'text-slate-600'}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const BookStudioView: React.FC<BookStudioViewProps> = ({
  selectedBookId,
  onSelectBook,
  onGoToPrintGuide,
}) => {
  const book = TEN_ZONE_BOOKS.find((b) => b.id === selectedBookId) ?? TEN_ZONE_BOOKS[0];
  const fused = BOOK_FUSED_CHAPTERS[book.id] ?? BOOK_FUSED_CHAPTERS['zone-01-datacapture'];
  const [viewMode, setViewMode] = useState<ViewMode>('spread');
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSpecModal, setShowSpecModal] = useState<boolean>(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState<boolean>(false);
  const [isExportingWord, setIsExportingWord] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [singlePdfProgress, setSinglePdfProgress] = useState<string>('');
  const [batchTask, setBatchTask] = useState<{
    type: 'covers-zip' | 'pdf-zip' | 'word-zip';
    current: number;
    total: number;
    detail: string;
  } | null>(null);
  const [batchError, setBatchError] = useState<string | null>(null);
  const [isCaptureStageMounted, setIsCaptureStageMounted] = useState<boolean>(false);
  const captureStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSpreadIndex(0);
  }, [selectedBookId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showDeliveryModal && !batchTask) setShowDeliveryModal(false);
        else if (showSpecModal) setShowSpecModal(false);
        else if (isFullscreen) setIsFullscreen(false);
        return;
      }
      if (viewMode !== 'spread' || showSpecModal || showDeliveryModal) return;
      if (e.key === 'ArrowRight') {
        setSpreadIndex((prev) => Math.min(SPREAD_LABELS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSpreadIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, isFullscreen, showSpecModal, showDeliveryModal, batchTask]);

  const zoneGallery = (ZONE_GALLERY_KEYS[book.id] ?? [])
    .map((item) => {
      const asset = ROBOT_VISUAL_ASSETS[item.assetKey];
      return asset ? { ...asset, functionalRole: item.functionalRole } : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const waitForCaptureBookReady = async (targetBookId: string): Promise<HTMLElement[]> => {
    const startedAt = Date.now();
    while (Date.now() - startedAt < 12000) {
      const container = captureStageRef.current;
      if (container && container.getAttribute('data-capture-book-id') === targetBookId) {
        break;
      }
      await new Promise((r) => requestAnimationFrame(r));
    }
    // Wait two frames for React layout & styles to settle
    await new Promise((r) => requestAnimationFrame(r));
    await new Promise((r) => requestAnimationFrame(r));

    const container = captureStageRef.current;
    if (!container) return [];

    // Wait for all images inside the 20-page capture stage to decode cleanly
    const imgs = Array.from(container.querySelectorAll('img'));
    await Promise.all(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete && img.naturalWidth > 0) {
              if (typeof img.decode === 'function') {
                img.decode().then(resolve).catch(resolve);
              } else {
                resolve();
              }
              return;
            }
            const timer = setTimeout(resolve, 6000);
            const done = () => {
              clearTimeout(timer);
              resolve();
            };
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
          })
      )
    );
    await new Promise((r) => setTimeout(r, 60));

    return Array.from(container.querySelectorAll<HTMLElement>('[data-b5-page]'));
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDirectPdfDownload = async () => {
    if (isExportingPdf || batchTask) return;
    setIsExportingPdf(true);
    setSinglePdfProgress('准备 20 页 B5 版面…');
    setIsCaptureStageMounted(true);
    try {
      const pageEls = await waitForCaptureBookReady(book.id);
      if (pageEls.length === 0) throw new Error('未能加载 B5 版面容器');
      await exportSingleBookPdf(book, pageEls, (p, total) => {
        setSinglePdfProgress(`生成 PDF ${p}/${total}…`);
      });
    } finally {
      setIsCaptureStageMounted(false);
      setIsExportingPdf(false);
      setSinglePdfProgress('');
    }
  };

  const handleExportAllCoversZip = async () => {
    if (batchTask) return;
    setBatchError(null);
    setBatchTask({
      type: 'covers-zip',
      current: 0,
      total: TEN_ZONE_BOOKS.length,
      detail: '正在准备校验并打包十张 350DPI 无损封面 PNG…',
    });
    try {
      await exportAllPrintCoversZip(TEN_ZONE_BOOKS, (current, total, detail) => {
        setBatchTask({ type: 'covers-zip', current, total, detail });
      });
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : '十册高清封面打包失败，请稍后重试');
    } finally {
      setBatchTask(null);
    }
  };

  const handleExportAllWordZip = async () => {
    if (batchTask) return;
    setBatchError(null);
    setBatchTask({
      type: 'word-zip',
      current: 0,
      total: TEN_ZONE_BOOKS.length,
      detail: '正在初始化十册 Word 印刷版打包任务…',
    });
    try {
      await exportAllBooksWordZip(TEN_ZONE_BOOKS, (current, total, detail) => {
        setBatchTask({ type: 'word-zip', current, total, detail });
      });
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : '十册 Word 打包失败，请稍后重试');
    } finally {
      setBatchTask(null);
    }
  };

  const handleExportAllPdfZip = async () => {
    if (batchTask) return;
    const prevBookId = selectedBookId;
    setBatchError(null);
    setBatchTask({
      type: 'pdf-zip',
      current: 0,
      total: TEN_ZONE_BOOKS.length,
      detail: '正在准备十册 B5 印刷版 PDF 渲染通道…',
    });
    setIsCaptureStageMounted(true);
    try {
      await exportAllBooksPdfZip(
        TEN_ZONE_BOOKS,
        async (targetBook: ZoneBook) => {
          onSelectBook(targetBook.id);
          return await waitForCaptureBookReady(targetBook.id);
        },
        (current, total, detail) => {
          setBatchTask({ type: 'pdf-zip', current, total, detail });
        }
      );
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : '十册 PDF 打包失败，请稍后重试');
    } finally {
      onSelectBook(prevBookId);
      setIsCaptureStageMounted(false);
      setBatchTask(null);
    }
  };

  const handleExportWord = async () => {
    if (isExportingWord) return;
    setIsExportingWord(true);
    try {
      await exportBookToWord(book);
    } finally {
      setIsExportingWord(false);
    }
  };

  const handleExportMarkdown = () => {
    const md = buildBookMarkdown(book);
    downloadBlob(md, `${book.index}_${book.bookTitle}_书稿.md`, 'text/markdown;charset=utf-8');
  };

  const lab1 = book.practicalSample.labs[0];
  const lab2 = book.practicalSample.labs[1] ?? book.practicalSample.labs[0];

  /* =========================================================================
     20-PAGE B5 SADDLE-STITCH INNER PAGE RENDERERS (P.02 – P.19)
     ========================================================================= */

  // P.02: 扉页与本册概览（紧凑自然排版，消除中间大面积留白并均衡配重）
  const renderFrontMatterPage = () => (
    <div className="space-y-3.5">
      <div>
        <div className="h-[3px] w-16 rounded-full brand-gradient-bar" />
        <p className="mt-3 font-code text-[11.5px] font-semibold tracking-wider text-[#0030FF]">
          {book.seriesVolume}
        </p>
        <h2 className="mt-1 font-editorial text-[22px] font-bold text-[#251B63] leading-snug">
          {book.bookTitle}
        </h2>
        <p className="mt-0.5 font-code text-[10.8px] text-slate-400 leading-relaxed">
          {book.englishSubtitle}
        </p>
      </div>

      <div className="space-y-1.5 text-[12.2px]">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-400 shrink-0 whitespace-nowrap">对应分区</span>
          <span className="font-semibold text-[#251B63] text-right">{fused.frontMatter.zoneLabel}</span>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-400 shrink-0 whitespace-nowrap">适用对象</span>
          <span className="text-slate-700 text-right">{fused.frontMatter.targetAudience}</span>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-400 shrink-0 whitespace-nowrap">对应代表硬件</span>
          <span className="text-slate-700 text-right">{fused.frontMatter.hardwareList}</span>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-400 shrink-0 whitespace-nowrap">核心能力阶梯</span>
          <span className="font-code font-medium text-[#0030FF] text-right">{book.capabilityRange}</span>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-400 shrink-0 whitespace-nowrap">软件环境基线</span>
          <span className="font-code text-[11.2px] text-slate-700 text-right">{fused.frontMatter.envBaseline}</span>
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold text-[#251B63]">本册定位与编撰主线</span>
          <span className="shrink-0 whitespace-nowrap font-code text-[11px] font-semibold text-[#0030FF]">{fused.partCountText}</span>
        </div>
        <p className="mt-1.5 text-[12.2px] leading-[1.68] text-slate-700 text-justify">
          {fused.frontMatter.overviewParagraph}
        </p>
      </div>

      <div className="rounded-md border border-[#0030FF]/18 bg-[#F8FAFF] p-3 space-y-2">
        <div className="text-[13px] font-bold text-[#0030FF]">本册能力目标与学习路径</div>
        <ul className="space-y-1 text-[12.2px] leading-[1.58] text-slate-700">
          {fused.frontMatter.abilityGoals.map((goal) => (
            <li key={goal} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0030FF]" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-slate-200/70 pt-1.5 text-[11.8px] leading-[1.58] text-slate-600">
          <span className="font-semibold text-[#251B63]">学习路径：</span>
          {fused.frontMatter.learningPath.join(' → ')}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-md border border-slate-200 bg-white p-2.5">
          <div className="text-[12px] font-bold text-[#251B63]">适配班型与配套章节</div>
          <p className="mt-1 text-[11.5px] leading-[1.55] text-slate-600">
            <span className="font-semibold text-[#0030FF]">班型：</span>
            {book.targetClasses.join(' · ')}
          </p>
          <p className="mt-0.5 text-[11.5px] leading-[1.55] text-slate-600">
            <span className="font-semibold text-[#251B63]">覆盖：</span>
            {book.coreChapters}
          </p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-2.5">
          <div className="text-[12px] font-bold text-[#251B63]">对口产业岗位方向</div>
          <ul className="mt-1 space-y-0.5 text-[11.5px] leading-[1.5] text-slate-600">
            {book.assessmentAndSafety.careerRoles.map((role) => (
              <li key={role} className="flex items-center gap-1.5">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#FF5A00]" />
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-l-[3px] border-[#0030FF] bg-[#FAFBFD] px-3 py-2 text-[11.5px] leading-[1.58] text-slate-600">
        <span className="font-bold text-[#251B63]">使用说明：</span>
        本册按照“区域功能认知 → 真实需求与场景引入 → 上电状态回读 → 真机双实验验收”编排，所有上机实操均须遵循“先仿真预检、双人监护、安全红线一票否决”原则。
      </div>
    </div>
  );

  // P.03: 全书结构总览表（表 0-1，紧凑单页排布，19 章教材亦可稳妥容纳于 1 页 B5 内）
  const renderStructureOverviewPage = () => (
    <div className="space-y-2.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="font-code text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          BOOK STRUCTURE · 表 0-1
        </span>
        <h3 className="mt-0.5 font-editorial text-[19px] font-bold text-[#251B63]">
          全书结构与各篇章主要内容
        </h3>
      </div>

      <table className="w-full text-left text-[10.5px] border-separate border-spacing-0 rounded-md border border-slate-200 bg-white">
        <thead className="bg-[#251B63] text-white">
          <tr>
            <th className="px-2 py-1 font-semibold w-[35%] bg-[#251B63] rounded-tl-[5px]">篇 / 章</th>
            <th className="px-2 py-1 font-semibold bg-[#251B63] rounded-tr-[5px]">主要内容</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {fused.frontMatter.parts.map((part, pIdx) => (
            <React.Fragment key={part.partLabel}>
              <tr className="bg-[#EEF2FF]">
                <td
                  colSpan={2}
                  className={`px-2 py-[2.5px] font-bold text-[#251B63] leading-[1.32] bg-[#EEF2FF] ${
                    pIdx > 0 ? 'border-t border-slate-200/70' : ''
                  }`}
                >
                  {part.partLabel}　{part.partTitle}
                </td>
              </tr>
              {part.chapters.map((ch) => (
                <tr key={`${part.partLabel}-${ch.num}`}>
                  <td className="px-2 py-[2.5px] font-semibold text-[#251B63] align-top leading-[1.32] border-t border-slate-100">
                    <span className="font-code text-[#0030FF] mr-1">{ch.num}</span>
                    {ch.title}
                  </td>
                  <td className="px-2 py-[2.5px] text-slate-600 align-top leading-[1.32] border-t border-slate-100">
                    {ch.summary}
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );

  // P.04: 全书目录（带 20 页精准页码）
  const renderTocPage = () => (
    <div className="space-y-3.5">
      <div className="flex items-end justify-between border-b border-slate-200 pb-2.5">
        <div>
          <span className="font-code text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0030FF]">
            CONTENTS
          </span>
          <h3 className="mt-0.5 font-editorial text-[22px] font-bold text-[#251B63]">全书目录</h3>
        </div>
        <span className="shrink-0 whitespace-nowrap font-code text-[11.5px] font-medium text-slate-400">
          第 {book.index} 册 · 共 20 页
        </span>
      </div>

      {/* 本册 20 页成稿精确索引 */}
      <div className="space-y-1.5 text-[12.5px]">
        {[
          { label: '扉页、本册概览与全书结构总览表', page: 'P.02', bold: true },
          { label: '区域概述 · 功能定位、全链路流程图与 2×2 载体图谱', page: 'P.05', bold: true },
          { label: `${fused.ch1.num} ${fused.ch1.title}（成稿样章）`, page: 'P.08', bold: true },
          { label: `${fused.ch1.sec11Title} ／ ${fused.ch1.sec12Title}`, page: 'P.08', indent: true },
          { label: `${fused.ch1.sec13Title}`, page: 'P.09', indent: true },
          { label: `${fused.ch1.sec14Title} ／ ${fused.ch1.sec15Title}`, page: 'P.10', indent: true },
          { label: `${fused.ch1.sec16Title}（环境、8步实操与常见排错）`, page: 'P.11', indent: true },
          { label: '1.7 检查点与评价 ／ 1.8 本章小结 ／ 1.9 练习与思考', page: 'P.13', indent: true },
          { label: `${fused.ch2.num} ${fused.ch2.title}（成稿样章）`, page: 'P.14', bold: true },
          { label: '2.1 设备构成与任务分工 ／ 2.2 典型应用场景与任务链', page: 'P.14', indent: true },
          { label: '2.3 上电、连接与状态读取（七步规程与表 2-2 判据）', page: 'P.15', indent: true },
          { label: '2.4 检查点与常见排错 ／ 2.5 本章小结 ／ 2.6 练习与思考', page: 'P.16', indent: true },
          { label: `实践样章（一）· ${lab1.title}`, page: 'P.17', bold: true },
          { label: `实践样章（二）· ${lab2.title}`, page: 'P.18', bold: true },
          { label: '安全操作红线、过程化考核权重与岗位映射', page: 'P.19', bold: true },
          { label: '封底 · 雄安人工智能实训基地四大核心特色', page: 'P.20', bold: true },
        ].map((item) => (
          <div
            key={item.label}
            className={`flex items-baseline justify-between gap-2 ${item.indent ? 'pl-4 text-[12px] text-slate-600' : ''}`}
          >
            <span className={item.bold ? 'font-semibold text-[#251B63]' : ''}>{item.label}</span>
            <span className="flex-1 border-b border-dotted border-slate-300 mx-1.5 min-w-[16px]" />
            <span className="shrink-0 whitespace-nowrap font-code text-[11.5px] font-semibold text-[#0030FF]">
              {item.page}
            </span>
          </div>
        ))}
      </div>

      {/* 课程体系核心实训章节映射 */}
      <div className="border-t border-slate-200 pt-3">
        <div className="text-[12px] font-bold text-[#251B63] mb-2">本区域配套核心课程与实训映射</div>
        <div className="space-y-2">
          {book.toc.slice(0, 3).map((ch) => (
            <div key={ch.chapterNum} className="rounded-md border border-slate-100 bg-[#FAFBFD] px-3 py-2">
              <div className="flex items-baseline gap-2">
                <span className="shrink-0 whitespace-nowrap font-code text-[11.5px] font-bold text-[#0030FF]">
                  {ch.chapterNum}
                </span>
                <span className="text-[12.5px] font-bold text-[#251B63]">{ch.title}</span>
              </div>
              {ch.labs.length > 0 && (
                <div className="mt-1 flex items-start gap-1.5 text-[11.5px] text-[#FF5A00]">
                  <Wrench className="mt-0.5 h-3 w-3 shrink-0" />
                  <span>{ch.labs.join(' · ')}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // P.05: 区域概述 · 功能定位与培养目标
  const renderOverviewPositioningPage = () => (
    <div className="space-y-4">
      <div className="border-b border-slate-200 pb-2.5">
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          ZONE OVERVIEW · 01
        </span>
        <h3 className="mt-0.5 font-editorial text-[21px] font-bold text-[#251B63]">
          区域功能定位与培养目标
        </h3>
      </div>

      <div>
        <div className="text-[13.5px] font-bold text-[#251B63] flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#0030FF]" />
          区域核心功能定位
        </div>
        <p className="mt-2 text-[13px] leading-[1.74] text-slate-700 text-justify">
          {book.functionalOverview.positioning}
        </p>
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3.5">
        <div className="text-[13px] font-bold text-[#251B63] mb-2">核心能力培养目标</div>
        <div className="space-y-2">
          {book.functionalOverview.teachingGoals.map((goal, idx) => (
            <div key={goal} className="flex items-start gap-2.5 text-[12.5px] leading-[1.65] text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-xs bg-[#0030FF] font-code text-[11px] font-semibold text-white">
                {idx + 1}
              </span>
              <span>{goal}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[13.5px] font-bold text-[#251B63] mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF5A00]" />
          典型真实实训场景
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {book.functionalOverview.realWorldScenarios.map((sc, i) => (
            <div
              key={sc}
              className="rounded-md border border-slate-200/90 bg-white px-3 py-2 text-[12.5px] leading-[1.58] text-slate-700"
            >
              <span className="font-code text-[11px] font-semibold text-[#FF5A00] mr-1.5">
                0{i + 1}
              </span>
              {sc}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // P.06: 区域概述 · 功能流程图、软件底座与载体职能速览（均衡页幅）
  const renderOverviewFlowPage = () => (
    <div className="space-y-3.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          FUNCTIONAL WORKFLOW · 02
        </span>
        <h3 className="mt-0.5 font-editorial text-[20px] font-bold text-[#251B63]">
          区域功能流程图与软件底座
        </h3>
      </div>

      <ZoneWorkflowDiagram book={book} compact />

      <div className="rounded-md border border-slate-200 bg-[#FAFBFD] p-3">
        <div className="text-[12.5px] font-bold text-[#251B63]">端到端业务与实训闭环路径</div>
        <p className="mt-1 font-code text-[11.5px] leading-[1.6] text-[#0030FF]">
          {book.functionalOverview.workflowLoop.join(' → ')}
        </p>
      </div>

      <div>
        <div className="text-[12.5px] font-bold text-[#251B63] mb-1.5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#6832FF]" />
          软件平台与工程工具基线
        </div>
        <div className="space-y-1.5">
          {book.functionalOverview.softwareBaseline.map((sw) => (
            <div
              key={sw}
              className="flex items-start gap-2 rounded-sm border border-slate-100 bg-white px-2.5 py-1.5 text-[12px] leading-[1.52] text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0030FF]" />
              <span>{sw}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[12.5px] font-bold text-[#251B63] mb-1.5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF5A00]" />
          区域代表载体职能与接口速览
        </div>
        <div className="grid grid-cols-2 gap-2">
          {zoneGallery.slice(0, 4).map((robot) => (
            <div
              key={robot.key}
              className="rounded-sm border border-slate-200/80 bg-[#FAFBFD] px-2.5 py-1.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="min-w-0 text-[11.5px] font-bold text-[#251B63] truncate">
                  {robot.brand} {robot.model}
                </span>
                <span className="inline-flex shrink-0 items-center whitespace-nowrap font-code text-[9.5px] leading-none text-[#0030FF]">
                  {robot.morphology}
                </span>
              </div>
              <p className="mt-0.5 text-[10.8px] leading-[1.45] text-slate-600 line-clamp-2">
                {robot.functionalRole}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200/85 bg-[#F8FAFF] px-3 py-2.5">
        <div className="text-[12px] font-bold text-[#251B63]">区域能力对接产业岗位</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {book.assessmentAndSafety.careerRoles.map((role) => (
            <span
              key={role}
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-xs border border-[#0030FF]/20 bg-white px-2.5 py-1 text-[11px] font-medium leading-none text-[#251B63]"
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  // P.07: 代表实训载体与功能图谱（2×2 四图 + 跨品牌适配原则，消除中部空洞）
  const renderRobotGalleryPage = () => (
    <div className="space-y-3.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          ADAPTED PLATFORMS · 03
        </span>
        <h3 className="mt-0.5 font-editorial text-[20px] font-bold text-[#251B63]">
          区域代表载体与功能图谱
        </h3>
        <p className="mt-1 text-[11.8px] leading-[1.52] text-slate-500">
          聚焦本区域核心机器人形态与承训职能（2×2 标准图谱，不设数量上限，支持基地持续扩容）
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {zoneGallery.slice(0, 4).map((robot) => (
          <div
            key={robot.key}
            className="rounded-md border border-slate-200/80 bg-white p-2.5 flex flex-col"
          >
            <div className="w-full h-36 bg-white flex items-center justify-center overflow-hidden">
              <img
                src={robot.imageUrl}
                alt={`${robot.brand} ${robot.model}`}
                className="max-h-full max-w-full object-contain block"
              />
            </div>
            <div className="mt-2 border-t border-slate-100 pt-2">
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 text-[12px] font-bold text-[#251B63] truncate">
                  {robot.brand} {robot.model}
                </span>
                <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-xs bg-[#EEF2FF] px-2 py-[3px] text-[10px] font-medium leading-none text-[#0030FF]">
                  {robot.morphology}
                </span>
              </div>
              <p className="mt-1 text-[11.2px] leading-[1.48] text-slate-600">
                {robot.functionalRole}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-md border border-slate-200/85 bg-[#FAFBFD] p-2.5">
          <div className="text-[11.8px] font-bold text-[#251B63]">统一接口抽象原则</div>
          <p className="mt-1 text-[11px] leading-[1.52] text-slate-600">
            业务算法与上层任务编排面向标准 ROS 2 话题与技能接口开发，同构型异品牌载体通过驱动适配层平滑替换。
          </p>
        </div>
        <div className="rounded-md border border-slate-200/85 bg-[#FAFBFD] p-2.5">
          <div className="text-[11.8px] font-bold text-[#251B63]">安全与限位隔离原则</div>
          <p className="mt-1 text-[11px] leading-[1.52] text-slate-600">
            跨载体迁移前须重新核对关节限位、末端负载、通信网段与急停互锁，严禁将单机参数直接复制到其他机型。
          </p>
        </div>
      </div>

      <div className="border-l-[3px] border-[#0030FF] bg-[#F8FAFF] px-3.5 py-2.5 text-[11.8px] leading-[1.58] text-slate-600">
        <span className="font-semibold text-[#0030FF]">【注意】</span>
        教材仅描述代表载体在任务中的功能角色与能力边界，不限定具体配置数量；同形态载体通过统一 ROS 2 与厂商接口抽象层即可平滑替换与持续扩容。
      </div>
    </div>
  );

  // P.08: 第 1 章 · 导语、三维目标、1.1 真实需求与 1.2 场景引入（含图 1-3 紧致排版防跨页溢流）
  const renderCh1Page1 = () => (
    <div className="space-y-2.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="font-code text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          CHAPTER 01 · 成稿样章
        </span>
        <h3 className="mt-0.5 font-editorial text-[20px] font-bold text-[#251B63] leading-snug">
          {fused.ch1.num}　{fused.ch1.title}
        </h3>
      </div>

      <p className="text-[12.4px] leading-[1.64] text-slate-700 text-justify">
        <span className="font-bold text-[#FF5A00]">【本章导语】</span>
        {fused.ch1.lead}
      </p>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] px-3 py-2.5 space-y-1 text-[12px] leading-[1.56] text-slate-700">
        <div>
          <span className="font-bold text-[#251B63]">知识目标：</span>
          {fused.ch1.knowledgeGoal}
        </div>
        <div>
          <span className="font-bold text-[#251B63]">技能目标：</span>
          {fused.ch1.skillGoal}
        </div>
        <div>
          <span className="font-bold text-[#251B63]">素养目标：</span>
          {fused.ch1.literacyGoal}
        </div>
        <div className="border-t border-slate-200/70 pt-1 text-[11.2px] text-slate-500">
          <span className="font-semibold text-[#0030FF]">关键词：</span>
          {fused.ch1.keywords.join('；')}
        </div>
      </div>

      <div className="space-y-1">
        <h4 className="font-editorial text-[14.5px] font-bold text-[#251B63] flex items-center gap-2">
          <span className="h-3.5 w-1 rounded-full bg-[#0030FF]" />
          {fused.ch1.sec11Title}
        </h4>
        {fused.ch1.sec11Paragraphs.map((p) => (
          <p key={p} className="text-[12.3px] leading-[1.62] text-slate-700 text-justify">
            {p}
          </p>
        ))}
      </div>

      <div className="space-y-1">
        <h4 className="font-editorial text-[14.5px] font-bold text-[#251B63] flex items-center gap-2">
          <span className="h-3.5 w-1 rounded-full bg-[#FF5A00]" />
          {fused.ch1.sec12Title}
        </h4>
        {fused.ch1.sec12Paragraphs.map((p) => (
          <p key={p} className="text-[12.3px] leading-[1.62] text-slate-700 text-justify">
            {p}
          </p>
        ))}
        <SceneIntroFlowDiagram diagram={fused.ch1.sec12Diagram} />
      </div>
    </div>
  );

  // P.09: 第 1 章 · 1.3 核心理论与架构对比
  const renderCh1Page2 = () => (
    <div className="space-y-3.5">
      <div className="space-y-2">
        <h4 className="font-editorial text-[15.5px] font-bold text-[#251B63]">
          {fused.ch1.sec13Title}
        </h4>
        {fused.ch1.sec13Paragraphs.map((p) => (
          <p key={p} className="text-[13px] leading-[1.74] text-slate-700 text-justify">
            {p}
          </p>
        ))}
      </div>

      <TextbookTable table={fused.ch1.sec13Table} />

      {fused.ch1.sec13Takeaway && (
        <div className="border-l-[3px] border-[#0030FF] bg-[#F8FAFF] px-3.5 py-2.5 text-[12.5px] leading-[1.65] text-slate-700">
          <span className="font-semibold text-[#0030FF]">【核心工程要点】</span>
          {fused.ch1.sec13Takeaway}
        </div>
      )}

      {book.theorySample.sections[0]?.keyFormulaOrFlow && (
        <div className="space-y-1.5">
          <div className="text-[12.5px] font-bold text-[#251B63]">工程闭环与数据流模型</div>
          <pre className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 font-code text-[11.5px] leading-[1.58] text-[#251B63] whitespace-pre-wrap break-words">
            {book.theorySample.sections[0].keyFormulaOrFlow}
          </pre>
        </div>
      )}

      {book.theorySample.sections[0]?.paragraphs[0] && (
        <div className="rounded-md border border-slate-200 bg-[#FAFBFD] p-3 text-[12.5px] leading-[1.68] text-slate-700 text-justify">
          <span className="font-semibold text-[#251B63]">拓展解析：</span>
          {book.theorySample.sections[0].paragraphs[0]}
        </div>
      )}
    </div>
  );

  // P.10: 第 1 章 · 1.4 能力边界 + 【警告】+ 1.5 工程规范
  const renderCh1Page3 = () => (
    <div className="space-y-3.5">
      <div className="space-y-2">
        <h4 className="font-editorial text-[15.5px] font-bold text-[#251B63]">
          {fused.ch1.sec14Title}
        </h4>
        {fused.ch1.sec14Paragraphs.map((p) => (
          <p key={p} className="text-[13px] leading-[1.72] text-slate-700 text-justify">
            {p}
          </p>
        ))}
      </div>

      <TextbookTable table={fused.ch1.sec14Table} />

      <div className="border-l-[3px] border-[#FF5A00] bg-[#FFF8F3] px-3.5 py-2.5 text-[12.5px] leading-[1.65] text-slate-700">
        <span className="font-bold text-[#C2410C]">【警告】</span>
        {fused.ch1.warningCallout}
      </div>

      <div className="space-y-2">
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63]">
          {fused.ch1.sec15Title}
        </h4>
        {fused.ch1.sec15Paragraphs.map((p) => (
          <p key={p} className="text-[13px] leading-[1.7] text-slate-700 text-justify">
            {p}
          </p>
        ))}
      </div>

      {fused.ch1.sec15Table && <TextbookTable table={fused.ch1.sec15Table} />}

      {fused.ch1.noticeCallout && (
        <div className="border-l-[3px] border-[#0030FF] bg-[#F8FAFF] px-3.5 py-2 text-[12px] leading-[1.6] text-slate-600">
          <span className="font-semibold text-[#0030FF]">【注意】</span>
          {fused.ch1.noticeCallout}
        </div>
      )}
    </div>
  );

  // P.11: 第 1 章 · 1.6 实操任务、环境表、步骤 1–4 与代码
  const renderCh1Page4 = () => (
    <div className="space-y-3.5">
      <div className="space-y-1.5">
        <h4 className="font-editorial text-[15.5px] font-bold text-[#251B63]">
          {fused.ch1.sec16Title}
        </h4>
        <p className="text-[13px] leading-[1.7] text-slate-700 text-justify">
          {fused.ch1.sec16TaskSummary}
        </p>
      </div>

      {/* 实验环境三栏表 */}
      <div className="space-y-1.5">
        <div className="text-center text-[12px] font-bold text-[#251B63]">表 1-实验环境与资源配置</div>
        <table className="w-full text-left text-[11.5px] border-separate border-spacing-0 rounded-md border border-slate-200 bg-white">
          <thead className="bg-[#251B63] text-white">
            <tr>
              <th className="px-2.5 py-1.5 font-semibold w-1/3 bg-[#251B63] rounded-tl-[5px]">硬件工位</th>
              <th className="px-2.5 py-1.5 font-semibold w-1/3 bg-[#251B63]">软件环境</th>
              <th className="px-2.5 py-1.5 font-semibold w-1/3 bg-[#251B63] rounded-tr-[5px]">实训资源</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            <tr>
              <td className="px-2.5 py-2 align-top text-slate-700 space-y-1">
                {fused.ch1.envTable.hardware.map((item) => (
                  <div key={item} className="leading-[1.48]">• {item}</div>
                ))}
              </td>
              <td className="px-2.5 py-2 align-top text-slate-700 space-y-1 border-l border-slate-100">
                {fused.ch1.envTable.software.map((item) => (
                  <div key={item} className="leading-[1.48]">• {item}</div>
                ))}
              </td>
              <td className="px-2.5 py-2 align-top text-slate-700 space-y-1 border-l border-slate-100">
                {fused.ch1.envTable.resources.map((item) => (
                  <div key={item} className="leading-[1.48]">• {item}</div>
                ))}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 操作步骤 1–4 */}
      <div className="space-y-2">
        <div className="text-[13px] font-bold text-[#251B63]">标准操作步骤（1–4）</div>
        {fused.ch1.steps.slice(0, 4).map((st) => (
          <div key={st.stepNum} className="rounded-sm border border-slate-100 bg-[#FAFBFD] px-3 py-2 text-[12.5px] leading-[1.6]">
            <span className="font-code font-bold text-[#0030FF] mr-1.5">{st.stepNum}</span>
            <span className="text-slate-700">{st.action}</span>
            <div className="mt-0.5 text-[11.5px] text-[#0030FF]">→ 预期结果：{st.expected}</div>
          </div>
        ))}
      </div>

      {fused.ch1.codeSnippet && (
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#251B63]">{fused.ch1.codeSnippet.title}</div>
          <pre className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-code text-[11px] leading-[1.52] text-[#251B63] whitespace-pre-wrap break-words">
            {fused.ch1.codeSnippet.code}
          </pre>
        </div>
      )}
    </div>
  );

  // P.12: 第 1 章 · 实操步骤（5–8）、常见错误处置表与现场观测留痕记录卡
  const renderCh1Page5 = () => (
    <div className="space-y-3.5">
      <div className="space-y-1.5">
        <div className="text-[13px] font-bold text-[#251B63]">标准操作步骤（5–8）</div>
        {fused.ch1.steps.slice(4).map((st) => (
          <div key={st.stepNum} className="rounded-sm border border-slate-100 bg-[#FAFBFD] px-3 py-1.5 text-[12.2px] leading-[1.58]">
            <span className="font-code font-bold text-[#0030FF] mr-1.5">{st.stepNum}</span>
            <span className="text-slate-700">{st.action}</span>
            <div className="mt-0.5 text-[11.2px] text-[#0030FF]">→ 预期结果：{st.expected}</div>
          </div>
        ))}
      </div>

      <TextbookTable table={fused.ch1.troubleshootTable} />

      <div className="space-y-1.5">
        <div className="text-center text-[11.8px] font-bold text-[#251B63]">
          表 1-实操状态观测与异常留痕简表（学员上机填写）
        </div>
        <table className="w-full text-left text-[11px] border-separate border-spacing-0 rounded-md border border-slate-200 bg-white">
          <thead className="bg-[#251B63] text-white">
            <tr>
              <th className="px-2 py-1 font-semibold w-[18%] bg-[#251B63] rounded-tl-[5px]">观测阶段</th>
              <th className="px-2 py-1 font-semibold w-[26%] bg-[#251B63]">关键状态读数 / 偏差</th>
              <th className="px-2 py-1 font-semibold w-[22%] bg-[#251B63]">时间戳</th>
              <th className="px-2 py-1 font-semibold bg-[#251B63] rounded-tr-[5px]">异常现象与处置结论</th>
            </tr>
          </thead>
          <tbody className="bg-white text-slate-500">
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63]">上电自检后</td>
              <td className="px-2 py-1.5">电量 / 限位 / 通信：</td>
              <td className="px-2 py-1.5 font-code text-[10px]">__:__:__</td>
              <td className="px-2 py-1.5">□ 正常　□ 异常（记编号）</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63] border-t border-slate-100">小幅动作中</td>
              <td className="px-2 py-1.5 border-t border-slate-100">动作前后对照值：</td>
              <td className="px-2 py-1.5 font-code text-[10px] border-t border-slate-100">__:__:__</td>
              <td className="px-2 py-1.5 border-t border-slate-100">□ 使能响应正常　□ 已停止</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63] border-t border-slate-100">复位断电后</td>
              <td className="px-2 py-1.5 border-t border-slate-100">收纳姿态与文件归档：</td>
              <td className="px-2 py-1.5 font-code text-[10px] border-t border-slate-100">__:__:__</td>
              <td className="px-2 py-1.5 border-t border-slate-100">操作人：_____　监护人：_____</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  // P.13: 第 1 章 · 1.7 检查点、1.8 小结、1.9 练习、实操复核卡与延伸阅读
  const renderCh1Page6 = () => (
    <div className="space-y-3.5">
      <div>
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63] mb-1.5">
          1.7 检查点与评价
        </h4>
        <ul className="space-y-1.5 text-[12.3px] leading-[1.6] text-slate-700">
          {fused.ch1.checkpoints.map((c) => (
            <li key={c} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0030FF]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3">
        <h4 className="font-editorial text-[14.5px] font-bold text-[#251B63] mb-1">
          1.8 本章小结
        </h4>
        <p className="text-[12.3px] leading-[1.66] text-slate-700 text-justify">
          {fused.ch1.summary}
        </p>
      </div>

      <div>
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63] mb-1.5">
          1.9 练习与思考
        </h4>
        <ol className="space-y-1.5 text-[12.3px] leading-[1.6] text-slate-700">
          {fused.ch1.exercises.map((q, idx) => (
            <li key={q} className="flex items-start gap-2">
              <span className="font-code text-[11.5px] font-bold text-[#0030FF] mt-0.5 shrink-0">
                {idx + 1}.
              </span>
              <span>{q}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-md border border-slate-200 bg-[#FAFBFD] px-3 py-2.5 text-[11.5px] text-slate-600">
        <div className="flex items-center justify-between border-b border-slate-200/70 pb-1.5 mb-1.5">
          <span className="font-bold text-[#251B63]">本章实操复核与过程签认</span>
          <span className="shrink-0 whitespace-nowrap font-code text-[10.5px] text-[#0030FF]">可复现 · 可追溯</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div>□ 安全区与急停核验通过</div>
          <div>□ 状态回读记录完整归档</div>
          <div>□ 复位断电无报警码残留</div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-2 text-[11.8px] text-slate-600 space-y-1">
        <div className="font-bold text-[#251B63]">延伸阅读</div>
        {fused.ch1.furtherReading.map((r) => (
          <div key={r} className="leading-[1.52]">· {r}</div>
        ))}
      </div>
    </div>
  );

  // P.14: 第 2 章 · 导语、三维目标、2.1 设备分工表与 2.2 任务链
  const renderCh2Page1 = () => (
    <div className="space-y-3.5">
      <div className="border-b border-slate-200 pb-2.5">
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0030FF]">
          CHAPTER 02 · 成稿样章
        </span>
        <h3 className="mt-0.5 font-editorial text-[21px] font-bold text-[#251B63] leading-snug">
          {fused.ch2.num}　{fused.ch2.title}
        </h3>
      </div>

      <p className="text-[13px] leading-[1.7] text-slate-700 text-justify">
        <span className="font-bold text-[#FF5A00]">【本章导语】</span>
        {fused.ch2.lead}
      </p>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3 space-y-1 text-[12px] leading-[1.6] text-slate-700">
        <div><span className="font-bold text-[#251B63]">知识目标：</span>{fused.ch2.knowledgeGoal}</div>
        <div><span className="font-bold text-[#251B63]">技能目标：</span>{fused.ch2.skillGoal}</div>
        <div><span className="font-bold text-[#251B63]">素养目标：</span>{fused.ch2.literacyGoal}</div>
      </div>

      <div className="space-y-2">
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63]">
          2.1 设备构成与任务分工
        </h4>
        <TextbookTable table={fused.ch2.deviceRolesTable} />
        <p className="text-[12px] leading-[1.6] text-slate-600">{fused.ch2.deviceChangeNote}</p>
      </div>

      <div className="space-y-1.5">
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63]">
          2.2 典型应用场景与任务链
        </h4>
        {fused.ch2.taskChainParagraphs.map((p) => (
          <p key={p} className="text-[12.5px] leading-[1.68] text-slate-700 text-justify">
            {p}
          </p>
        ))}
        <div className="border-l-[3px] border-[#0030FF] bg-[#F8FAFF] px-3 py-2 text-[12px] leading-[1.58] text-slate-600">
          <span className="font-semibold text-[#0030FF]">【注意】</span>
          {fused.ch2.taskChainNotice}
        </div>
      </div>
    </div>
  );

  // P.15: 第 2 章 · 2.3 七步上电连接规程、代码与表 2-2 状态判据
  const renderCh2Page2 = () => (
    <div className="space-y-3">
      <div>
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63] mb-2">
          2.3 上电、连接与状态读取（七步标准规程）
        </h4>
        <div className="space-y-1.5">
          {fused.ch2.startupSteps.map((st) => (
            <div key={st.stepNum} className="rounded-sm border border-slate-100 bg-[#FAFBFD] px-2.5 py-1.5 text-[12px] leading-[1.55]">
              <span className="font-code font-bold text-[#0030FF] mr-1.5">{st.stepNum}</span>
              <span className="text-slate-700">{st.action}</span>
              <span className="text-[#0030FF] ml-1">→ {st.expected}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <div className="text-[12px] font-bold text-[#251B63]">{fused.ch2.codeSnippet.title}</div>
        <pre className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-code text-[11px] leading-[1.5] text-[#251B63] whitespace-pre-wrap break-words">
          {fused.ch2.codeSnippet.code}
        </pre>
      </div>

      <TextbookTable table={fused.ch2.stateCheckTable} />
    </div>
  );

  // P.16: 第 2 章 · 2.4 检查点与表 2-3、2.5 小结、2.6 练习与延伸阅读（去除中部拉空）
  const renderCh2Page3 = () => (
    <div className="space-y-3">
      <div>
        <h4 className="font-editorial text-[15px] font-bold text-[#251B63] mb-1.5">
          2.4 检查点与常见问题处置
        </h4>
        <ul className="space-y-1 text-[12px] leading-[1.56] text-slate-700 mb-2">
          {fused.ch2.checkpoints.map((c) => (
            <li key={c} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0030FF]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <TextbookTable table={fused.ch2.commonErrorsTable} />
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3">
        <h4 className="font-editorial text-[14px] font-bold text-[#251B63] mb-1">2.5 本章小结</h4>
        <p className="text-[12.2px] leading-[1.64] text-slate-700 text-justify">{fused.ch2.summary}</p>
      </div>

      <div>
        <h4 className="font-editorial text-[14.5px] font-bold text-[#251B63] mb-1.5">
          2.6 练习与思考
        </h4>
        <ol className="space-y-1 text-[12px] leading-[1.56] text-slate-700">
          {fused.ch2.exercises.map((q, idx) => (
            <li key={q} className="flex items-start gap-2">
              <span className="font-code text-[11px] font-bold text-[#0030FF] mt-0.5 shrink-0">
                {idx + 1}.
              </span>
              <span>{q}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t border-slate-200 pt-2 text-[11.5px] text-slate-600">
        <span className="font-bold text-[#251B63] mr-1">延伸阅读：</span>
        {fused.ch2.furtherReading.join(' ； ')}
      </div>
    </div>
  );

  // P.17 & P.18: 实践样章 · 真实场景综合实训（一、二）
  const renderLabPage = (lab: RealSceneLab, index: number) => (
    <div className="space-y-3">
      <div className="border-b border-slate-200 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5A00]">
            {index === 0 ? book.practicalSample.chapterLabel : '实践样章 · 进阶实训任务'}
          </span>
          <span className="shrink-0 whitespace-nowrap font-code text-[11.5px] font-semibold text-[#0030FF]">
            {lab.id} · {lab.duration}
          </span>
        </div>
        <h3 className="mt-1 font-editorial text-[19px] font-bold text-[#251B63] leading-snug">
          {lab.title}
        </h3>
        {index === 0 && (
          <p className="mt-1 text-[12px] leading-[1.58] text-slate-500">
            {book.practicalSample.scenarioContext}
          </p>
        )}
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3 space-y-1.5 text-[12.5px]">
        <div className="leading-[1.62] text-slate-700">
          <span className="font-semibold text-[#251B63]">实验目标：</span>
          {lab.objective}
        </div>
        <div className="grid grid-cols-1 gap-1 border-t border-slate-200/70 pt-1.5 text-[12px] leading-[1.55] text-slate-600">
          <div>
            <span className="font-semibold text-[#251B63]">载体环境：</span>
            {lab.hardware}
          </div>
          <div>
            <span className="font-semibold text-[#251B63]">软件栈：</span>
            {lab.software}
          </div>
        </div>
      </div>

      <div className="rounded-md border border-orange-200/80 bg-[#FFF8F3] px-3 py-2 text-[12px] text-slate-700">
        <div className="flex items-center gap-1.5 font-semibold text-[#FF5A00] mb-1">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          上机前安全核验
        </div>
        <ul className="space-y-0.5 leading-[1.55]">
          {lab.safetyChecks.map((chk) => (
            <li key={chk}>· {chk}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="text-[13px] font-bold text-[#251B63] mb-1.5">标准操作步骤</div>
        <div className="space-y-1.5">
          {lab.steps.map((s, sIdx) => (
            <div key={s.step} className="flex items-start gap-2 text-[12.5px] leading-[1.58]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-xs bg-[#EEF2FF] font-code text-[11px] font-bold text-[#0030FF]">
                {sIdx + 1}
              </span>
              <div className="min-w-0 flex-1 text-slate-700">
                <span className="font-semibold text-[#251B63]">{s.step}：</span>
                {s.detail}
                {s.command && (
                  <pre className="mt-1 rounded-xs border border-slate-200 bg-slate-50 px-2 py-1 font-code text-[11px] leading-[1.48] text-[#251B63] whitespace-pre-wrap break-words">
                    {s.command}
                  </pre>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
        <div className="rounded-md border border-slate-200 bg-white p-2.5">
          <div className="text-[12.5px] font-semibold text-[#251B63] mb-1">提交成果物</div>
          <ul className="space-y-0.5 text-[11.5px] leading-[1.52] text-slate-600">
            {lab.deliverables.map((d) => (
              <li key={d}>• {d}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-2.5">
          <div className="text-[12.5px] font-semibold text-[#0030FF] mb-1">验收达标判据</div>
          <ul className="space-y-0.5 text-[11.5px] leading-[1.52] text-slate-600">
            {lab.acceptanceCriteria.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  // P.19: 安全操作红线、过程化考核与准出签认单（消除尾部大面积留白）
  const renderSafetyAndAssessmentPage = () => (
    <div className="space-y-3.5">
      <div className="border-b border-slate-200 pb-2">
        <span className="font-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5A00]">
          SAFETY &amp; ASSESSMENT
        </span>
        <h3 className="mt-0.5 font-editorial text-[20px] font-bold text-[#251B63]">
          安全操作红线与能力评估
        </h3>
      </div>

      <div className="rounded-md border border-orange-200 bg-[#FFF8F3] p-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#C2410C]">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#FF5A00]" />
          区域实训刚性安全红线（触碰即终止考核）
        </div>
        <div className="mt-2 space-y-1.5">
          {book.assessmentAndSafety.safetyRedlines.map((line, i) => (
            <div key={line} className="flex items-start gap-2 text-[12px] leading-[1.58] text-slate-700">
              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-xs bg-[#FF5A00] font-code text-[10.5px] font-bold text-white">
                {i + 1}
              </span>
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-3">
        <div className="text-[13px] font-bold text-[#251B63] mb-2">
          本区域过程化考核权重与判据
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {book.assessmentAndSafety.scoringDimensions.map((item) => (
            <div key={item.name} className="rounded-sm border border-slate-100 bg-[#FAFBFD] p-2">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-[#251B63]">{item.name}</span>
                <span className="shrink-0 whitespace-nowrap font-code text-[11px] font-bold text-[#0030FF]">
                  {item.weight}
                </span>
              </div>
              <p className="mt-0.5 text-[11.2px] leading-[1.48] text-slate-600">{item.criteria}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-[#F8FAFF] p-3">
        <div className="text-[12.5px] font-bold text-[#251B63]">产业岗位能力映射</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {book.assessmentAndSafety.careerRoles.map((role) => (
            <span
              key={role}
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-xs border border-[#0030FF]/20 bg-white px-2.5 py-1 text-[11.5px] font-medium leading-none text-[#251B63]"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="text-center text-[11.8px] font-bold text-[#251B63]">
          表 3-1 本区域实训过程化考核与准出签认单
        </div>
        <table className="w-full text-left text-[11px] border-separate border-spacing-0 rounded-md border border-slate-200 bg-white">
          <thead className="bg-[#251B63] text-white">
            <tr>
              <th className="px-2 py-1 font-semibold w-[22%] bg-[#251B63] rounded-tl-[5px]">核验环节</th>
              <th className="px-2 py-1 font-semibold w-[46%] bg-[#251B63]">验收要点</th>
              <th className="px-2 py-1 font-semibold bg-[#251B63] rounded-tr-[5px]">判定 / 签认</th>
            </tr>
          </thead>
          <tbody className="bg-white text-slate-600">
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63]">安全准入核验</td>
              <td className="px-2 py-1.5">急停有效、双人监护到位、无触碰安全红线记录</td>
              <td className="px-2 py-1.5">□ 通过　□ 一票否决</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63] border-t border-slate-100">过程记录留痕</td>
              <td className="px-2 py-1.5 border-t border-slate-100">状态检查表、日志与实验交付物完整且可复现</td>
              <td className="px-2 py-1.5 border-t border-slate-100">得分：______ 分</td>
            </tr>
            <tr>
              <td className="px-2 py-1.5 font-semibold text-[#251B63] border-t border-slate-100">综合准出签认</td>
              <td className="px-2 py-1.5 border-t border-slate-100">学员：_________　指导教师：_________</td>
              <td className="px-2 py-1.5 border-t border-slate-100">日期：____年__月__日</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  // P.20: 封底（纯净原图 16:9 满幅建筑实景 + 舒朗均衡排版，无冗余打印字样，屏幕/PDF/Word 1:1 统一）
  const renderBackCover = (mode: 'screen' | 'capture' | 'print' = 'screen') => {
    const isScreen = mode === 'screen';
    const isCapture = mode === 'capture';
    const backCoverBrief = BACK_COVER_BRIEFS[book.id] ?? book.summary;

    return (
      <div
        className={`relative w-full bg-white overflow-hidden flex flex-col select-none ${
          isScreen
            ? 'min-h-[700px] sm:aspect-[185/260] rounded-l-[5px] rounded-r-[2px] border border-slate-200/90'
            : 'h-full'
        }`}
      >
        {/* Screen-only closed back cover fold crease & staples (stripped in PDF print!) */}
        {isScreen && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-30 w-4"
              style={{
                background:
                  'linear-gradient(270deg, rgba(37,27,99,0.08) 0%, rgba(37,27,99,0.02) 45%, transparent 100%)',
              }}
            />
            <div className="pointer-events-none absolute right-[3px] top-[27%] z-30 h-5 w-[3px] rounded-full saddle-staple-wire" />
            <div className="pointer-events-none absolute right-[3px] bottom-[27%] z-30 h-5 w-[3px] rounded-full saddle-staple-wire" />
          </>
        )}

        {/* Top Trim-Safe Brand Gradient Band (~5.5mm so 2-3mm print trim never cuts it off) */}
        <div
          className={`shrink-0 w-full brand-gradient-bar ${
            isCapture ? 'h-[20px]' : isScreen ? 'h-[18px]' : 'h-[5.5mm]'
          }`}
        />

        {/* Upper Editorial Area: >=11mm total top/side trim safety & evenly distributed rhythm */}
        <div
          className={`relative z-20 flex-1 flex flex-col justify-evenly ${
            isCapture
              ? 'px-[38px] pt-[24px] pb-[12px]'
              : isScreen
                ? 'px-7 pt-5 pb-3'
                : 'px-[11mm] pt-[7mm] pb-[3.5mm]'
          }`}
        >
          {/* Section 1: Concise Book Introduction */}
          <div>
            <div
              className={`flex items-center justify-between gap-2 text-slate-400 ${
                isCapture ? 'text-[11.5px]' : 'text-[11px]'
              }`}
            >
              <span className="shrink-0 whitespace-nowrap font-semibold text-[#0030FF]">{book.seriesVolume}</span>
              <span className="truncate whitespace-nowrap text-slate-500">{book.shortName}</span>
            </div>

            <h3
              className={`mt-2 font-editorial font-bold text-[#251B63] leading-snug ${
                isCapture ? 'text-[23px]' : isScreen ? 'text-[20px]' : 'text-[21px]'
              }`}
            >
              {book.bookTitle}
            </h3>

            <p
              className={`mt-2 text-slate-600 text-justify ${
                isCapture
                  ? 'text-[13px] leading-[1.74]'
                  : isScreen
                    ? 'text-[12px] leading-[1.66]'
                    : 'text-[12.2px] leading-[1.66]'
              }`}
            >
              {backCoverBrief}
            </p>
          </div>

          {/* Section 2: Xiong'an Base 4 Core Pillars */}
          <div>
            <div
              className={`flex items-center justify-between border-b border-slate-200/80 pb-1.5 ${
                isCapture ? 'mb-2.5' : 'mb-2'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-3.5 w-[3px] rounded-full bg-[#0030FF]" />
                <span
                  className={`font-bold text-[#251B63] ${
                    isCapture ? 'text-[14px]' : isScreen ? 'text-[12.8px]' : 'text-[13px]'
                  }`}
                >
                  雄安人工智能实训基地 · 四大核心特色
                </span>
              </div>
              <span
                className={`shrink-0 whitespace-nowrap font-code font-medium text-slate-400 ${
                  isCapture ? 'text-[10.5px]' : 'text-[10px]'
                }`}
              >
                雄安示范 · 产教融合
              </span>
            </div>

            <div className={`grid grid-cols-2 ${isCapture ? 'gap-2.5' : 'gap-2'}`}>
              {BASE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className={`rounded-[6px] border border-slate-200/85 bg-[#FAFBFD] ${
                    isCapture ? 'px-3.5 py-2.5' : isScreen ? 'px-3 py-2.5' : 'px-3 py-2.5'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`shrink-0 whitespace-nowrap font-code font-bold ${item.accent} ${
                        isCapture ? 'text-[11.5px]' : 'text-[10.5px]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-bold text-[#251B63] leading-tight ${
                        isCapture ? 'text-[13px]' : isScreen ? 'text-[12px]' : 'text-[12.2px]'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-slate-600 text-justify ${
                      isCapture
                        ? 'text-[11.5px] leading-[1.54]'
                        : isScreen
                          ? 'text-[10.5px] leading-[1.48]'
                          : 'text-[10.8px] leading-[1.5]'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Full-Width Pure Original 16:9 Architectural Photo (Exact 40% B5 Height, Zero Crop/Fade) + Colophon */}
        <div className="relative z-10 shrink-0 flex flex-col">
          <div className="w-full aspect-[16/9] overflow-hidden border-t border-slate-200/90 bg-white">
            <img
              src={BASE_BUILDING_IMAGE}
              alt="雄安人工智能实训基地实景"
              className="h-full w-full object-cover object-center block"
            />
          </div>

          <div
            className={`relative z-20 flex items-end justify-between gap-3 bg-[#FAFBFD] border-t border-slate-200/85 ${
              isCapture
                ? 'px-[38px] pt-3 pb-[22px]'
                : isScreen
                  ? 'px-7 pt-2.5 pb-5'
                  : 'px-[11mm] pt-[3mm] pb-[6.5mm]'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-[3px] rounded-full bg-[#0030FF]" />
                <span
                  className={`font-bold tracking-wide text-[#251B63] ${
                    isCapture ? 'text-[14.5px]' : isScreen ? 'text-[13.5px]' : 'text-[14px]'
                  }`}
                >
                  雄安人工智能实训基地
                </span>
              </div>
              <div
                className={`mt-0.5 pl-[11px] text-slate-500 ${
                  isCapture ? 'text-[11px]' : 'text-[10.5px]'
                }`}
              >
                具身智能机器人实训系列教材
              </div>
            </div>
            <div
              className={`text-right leading-[1.48] ${
                isCapture ? 'text-[11px]' : 'text-[10.5px]'
              }`}
            >
              <div className="font-semibold text-[#251B63]/85">{book.shortName}</div>
              <div className="text-slate-500">理论与真实场景实践配套用书</div>
            </div>
          </div>

          {/* Bottom Trim-Safe Brand Gradient Band (~5.5mm so 2-3mm print trim never cuts it off) */}
          <div
            className={`shrink-0 w-full brand-gradient-bar ${
              isCapture ? 'h-[20px]' : isScreen ? 'h-[18px]' : 'h-[5.5mm]'
            }`}
          />
        </div>
      </div>
    );
  };

  // Ordered 18 inner pages (P.02 to P.19) shared cleanly by Spread mode, Single mode, and 20-page PDF print!
  const innerPages: Array<{ p: string; header: string; content: React.ReactNode }> = [
    { p: 'P.02', header: '扉页与本册概览', content: renderFrontMatterPage() },
    { p: 'P.03', header: '全书结构总览', content: renderStructureOverviewPage() },
    { p: 'P.04', header: '全书目录', content: renderTocPage() },
    { p: 'P.05', header: '区域概述 · 功能定位', content: renderOverviewPositioningPage() },
    { p: 'P.06', header: '区域概述 · 功能流程图', content: renderOverviewFlowPage() },
    { p: 'P.07', header: '代表实训载体图谱', content: renderRobotGalleryPage() },
    { p: 'P.08', header: `${fused.ch1.num} · 需求与场景`, content: renderCh1Page1() },
    { p: 'P.09', header: `${fused.ch1.num} · 核心理论`, content: renderCh1Page2() },
    { p: 'P.10', header: `${fused.ch1.num} · 边界与规范`, content: renderCh1Page3() },
    { p: 'P.11', header: `${fused.ch1.num} · 实操任务(上)`, content: renderCh1Page4() },
    { p: 'P.12', header: `${fused.ch1.num} · 实操与排错`, content: renderCh1Page5() },
    { p: 'P.13', header: `${fused.ch1.num} · 检查点与复盘`, content: renderCh1Page6() },
    { p: 'P.14', header: `${fused.ch2.num} · 分工与任务链`, content: renderCh2Page1() },
    { p: 'P.15', header: `${fused.ch2.num} · 上电与回读`, content: renderCh2Page2() },
    { p: 'P.16', header: `${fused.ch2.num} · 排错与复盘`, content: renderCh2Page3() },
    { p: 'P.17', header: '实践样章 · 真实场景实验一', content: renderLabPage(lab1, 0) },
    { p: 'P.18', header: '实践样章 · 真实场景实验二', content: renderLabPage(lab2, 1) },
    { p: 'P.19', header: '安全红线与综合考核', content: renderSafetyAndAssessmentPage() },
  ];

  const activeLeftPage = spreadIndex >= 1 && spreadIndex <= 9 ? innerPages[(spreadIndex - 1) * 2] : null;
  const activeRightPage = spreadIndex >= 1 && spreadIndex <= 9 ? innerPages[(spreadIndex - 1) * 2 + 1] : null;

  return (
    <div className={isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto bg-[#EEF2F9]' : ''}>
      {/* SCREEN UI */}
      <div className="no-print mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Top 10-Book Compact Shelf Selector */}
        {!isFullscreen && (
          <div className="mb-5 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 text-[#0030FF]" />
                <h2 className="text-sm font-bold text-[#251B63]">
                  十区域实训标准丛书 · B5 骑马钉电子样书预览台
                </h2>
                <span className="hidden sm:inline font-code text-[11px] text-slate-400">
                  185×260mm · 20 页标准偶数印张 · 双钉 180° 平摊
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowDeliveryModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0030FF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0026CC] shadow-2xs transition-colors cursor-pointer"
                >
                  <Archive className="h-3.5 w-3.5" />
                  印刷交付打包下载（350DPI封面 / 十册PDF / 十册Word）
                </button>
                <button
                  onClick={() => setShowSpecModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFF] px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:border-[#0030FF]/40 hover:text-[#0030FF] transition-colors cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5 text-[#0030FF]" />
                  查看 B5 骑马钉尺寸对比图
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-10">
              {TEN_ZONE_BOOKS.map((item) => {
                const active = item.id === book.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectBook(item.id)}
                    className={`group flex flex-col items-center rounded-lg p-1.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#EEF2FF] ring-2 ring-[#0030FF]'
                        : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <BookCoverArt book={item} size="shelf" />
                    <div
                      className={`mt-1.5 w-full truncate text-center text-[10.5px] font-semibold ${
                        active ? 'text-[#0030FF]' : 'text-[#251B63]'
                      }`}
                    >
                      {item.index} {item.shortName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Action & Reading Mode Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-2xs">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-code text-xs font-bold text-[#0030FF]">VOL.{book.index}</span>
              <h1 className="truncate font-editorial text-base sm:text-lg font-bold text-[#251B63]">
                {book.bookTitle}
              </h1>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11.5px] text-slate-500">
              <span>{book.zoneName}</span>
              <span className="text-slate-300">·</span>
              <span>B5 骑马钉印刷版（185×260mm · 20 页偶数）</span>
              <span className="text-slate-300">·</span>
              <span>使用键盘 ← / → 翻阅跨页</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
              <button
                onClick={() => setViewMode('spread')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                  viewMode === 'spread'
                    ? 'bg-white text-[#0030FF] shadow-2xs'
                    : 'text-slate-600 hover:text-[#251B63]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                B5 骑马钉双页
              </button>
              <button
                onClick={() => setViewMode('single')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-white text-[#0030FF] shadow-2xs'
                    : 'text-slate-600 hover:text-[#251B63]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                整书纵览（20页）
              </button>
            </div>

            <button
              onClick={() => setIsFullscreen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:bg-slate-50 transition-colors cursor-pointer"
              title={isFullscreen ? '退出全屏' : '全屏沉浸翻阅'}
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isFullscreen ? '退出全屏' : '全屏'}</span>
            </button>

            <button
              onClick={handleDirectPdfDownload}
              disabled={isExportingPdf || Boolean(batchTask)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0030FF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0026CC] disabled:opacity-60 transition-colors cursor-pointer"
              title="直接生成并下载本册 20 页 B5 (185×260mm) 印刷版 PDF（内嵌 350DPI 封面）"
            >
              {isExportingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileDown className="h-3.5 w-3.5" />
              )}
              {isExportingPdf ? singlePdfProgress || '生成 PDF…' : '下载 B5 PDF'}
            </button>
            <button
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:bg-slate-50 transition-colors cursor-pointer"
              title="调用浏览器矢量打印 / 另存为矢量 B5 PDF"
            >
              <Printer className="h-3.5 w-3.5 text-[#0030FF]" />
              <span className="hidden md:inline">矢量打印</span>
            </button>
            <button
              onClick={handleExportWord}
              disabled={isExportingWord || Boolean(batchTask)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer"
              title="导出与 PDF 版式 1:1 对应的 20 页 B5 印刷版 Word 书稿（含 350DPI 封面与实景封底）"
            >
              {isExportingWord ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6832FF]" />
              ) : (
                <FileText className="h-3.5 w-3.5 text-[#6832FF]" />
              )}
              {isExportingWord ? '生成 Word…' : 'Word（印刷版）'}
            </button>
            <a
              href={ZONE_PRINT_COVER_IMAGES[book.id] ?? ZONE_PRINT_COVER_IMAGES['zone-01-datacapture']}
              download={`${book.index}-${book.bookTitle}-B5-350DPI.png`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:border-[#FF5A00]/40 hover:text-[#FF5A00] transition-colors"
              title="下载本册 2549×3583 px · 350 DPI 无损印刷封面 PNG"
            >
              <ImageIcon className="h-3.5 w-3.5 text-[#FF5A00]" />
              350DPI封面
            </a>
            <button
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#251B63] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              MD
            </button>
          </div>
        </div>

        {/* ============================================================
            MODE 1 (DEFAULT): AUTHENTIC B5 SADDLE-STITCH SPREAD PREVIEW
           ============================================================ */}
        {viewMode === 'spread' ? (
          <div className="b5-spread-desk rounded-2xl border border-slate-200/90 px-3 py-6 sm:px-6 sm:py-8">
            <div className="mx-auto max-w-[1360px]">
              <div className="relative flex items-start justify-center gap-3 sm:gap-5">
                {/* Previous Spread Button */}
                <button
                  onClick={() => setSpreadIndex((i) => Math.max(0, i - 1))}
                  disabled={spreadIndex === 0}
                  aria-label="上一跨页"
                  className="hidden sm:flex sticky top-1/2 mt-72 h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#251B63] shadow-sm transition-all hover:border-[#0030FF] hover:text-[#0030FF] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Active Physical B5 Booklet Spread */}
                <div className="w-full min-w-0 flex justify-center">
                  {/* SPREAD 0: CLOSED FRONT COVER (P.01) */}
                  {spreadIndex === 0 && (
                    <div className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => setSpreadIndex(1)}
                        className="group relative w-full max-w-[540px] b5-spread-shell rounded-r-[6px] rounded-l-[2px] transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer text-left"
                        title="点击翻开样书"
                      >
                        <div className="pointer-events-none absolute -right-[5px] top-[3px] bottom-[3px] w-[5px] rounded-r-[2px] border-y border-r border-slate-300/80 b5-paper-edge-right" />
                        <BookCoverArt book={book} size="spread" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpreadIndex(1)}
                        className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-[#0030FF]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0030FF] shadow-2xs hover:bg-[#EEF2FF] transition-colors cursor-pointer"
                      >
                        翻开 20 页 B5 骑马钉样书（扉页与全书结构）
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  {/* SPREAD 1..9: OPEN TWO-PAGE B5 SADDLE-STITCH SPREADS (P.02–P.19) */}
                  {activeLeftPage && activeRightPage && (
                    <div className="relative w-full max-w-[1240px]">
                      <div className="pointer-events-none hidden lg:block absolute -left-[6px] top-[4px] bottom-[4px] w-[6px] rounded-l-[2px] border-y border-l border-slate-300/90 b5-paper-edge-left" />
                      <div className="pointer-events-none hidden lg:block absolute -right-[6px] top-[4px] bottom-[4px] w-[6px] rounded-r-[2px] border-y border-r border-slate-300/90 b5-paper-edge-right" />

                      <div className="relative grid grid-cols-1 lg:grid-cols-2 items-stretch rounded-[4px] bg-white b5-spread-shell divide-y lg:divide-y-0 divide-slate-200">
                        <SaddleStitchSpineOverlay />

                        <B5PageFace
                          side="left"
                          pageNumber={activeLeftPage.p}
                          runningHeader={activeLeftPage.header}
                          bookTitle={book.bookTitle}
                        >
                          {activeLeftPage.content}
                        </B5PageFace>

                        <B5PageFace
                          side="right"
                          pageNumber={activeRightPage.p}
                          runningHeader={activeRightPage.header}
                          bookTitle={book.bookTitle}
                        >
                          {activeRightPage.content}
                        </B5PageFace>
                      </div>
                    </div>
                  )}

                  {/* SPREAD 10: CLOSED BACK COVER (P.20) */}
                  {spreadIndex === 10 && (
                    <div className="flex flex-col items-center">
                      <div className="relative w-full max-w-[540px] b5-spread-shell rounded-l-[6px] rounded-r-[2px]">
                        <div className="pointer-events-none absolute -left-[5px] top-[3px] bottom-[3px] w-[5px] rounded-l-[2px] border-y border-l border-slate-300/80 b5-paper-edge-left" />
                        {renderBackCover('screen')}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSpreadIndex(0)}
                        className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#251B63] shadow-2xs hover:border-[#0030FF] hover:text-[#0030FF] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        返回封面重览
                      </button>
                    </div>
                  )}
                </div>

                {/* Next Spread Button */}
                <button
                  onClick={() => setSpreadIndex((i) => Math.min(SPREAD_LABELS.length - 1, i + 1))}
                  disabled={spreadIndex === SPREAD_LABELS.length - 1}
                  aria-label="下一跨页"
                  className="hidden sm:flex sticky top-1/2 mt-72 h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#251B63] shadow-sm transition-all hover:border-[#0030FF] hover:text-[#0030FF] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Bottom Tactile Spread Selector */}
              <div className="mt-6 flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 p-1.5 shadow-2xs backdrop-blur-xs">
                  {SPREAD_LABELS.map((sp) => {
                    const active = spreadIndex === sp.id;
                    return (
                      <button
                        key={sp.id}
                        onClick={() => setSpreadIndex(sp.id)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0030FF] font-semibold text-white'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-[#251B63]'
                        }`}
                      >
                        <span>{sp.label}</span>
                        <span
                          className={`ml-1 font-code text-[10px] ${
                            active ? 'text-blue-100' : 'text-slate-400'
                          }`}
                        >
                          {sp.pages}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex sm:hidden items-center gap-3">
                  <button
                    onClick={() => setSpreadIndex((i) => Math.max(0, i - 1))}
                    disabled={spreadIndex === 0}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#251B63] disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    上一页
                  </button>
                  <span className="font-code text-xs text-slate-500">
                    {spreadIndex + 1} / {SPREAD_LABELS.length}
                  </span>
                  <button
                    onClick={() => setSpreadIndex((i) => Math.min(SPREAD_LABELS.length - 1, i + 1))}
                    disabled={spreadIndex === SPREAD_LABELS.length - 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#251B63] disabled:opacity-35"
                  >
                    下一页
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ============================================================
             MODE 2: CONTINUOUS VERTICAL 20-PAGE TRUE-B5 (680×956) READING MODE
             Exact 185:260 B5 page aspect ratio matching exported PDF 1:1
             ============================================================ */
          <div className="mx-auto max-w-[680px] space-y-6">
            <div className="w-full b5-spread-shell rounded-r-[6px] rounded-l-[2px] overflow-hidden">
              <BookCoverArt book={book} size="spread" />
            </div>

            {innerPages.map((page, idx) => {
              const isEven = (idx + 2) % 2 === 0;
              return (
                <div
                  key={page.p}
                  className="flex min-h-[956px] flex-col justify-between rounded-lg border border-slate-200/90 bg-white px-[38px] py-[36px] shadow-sm overflow-hidden"
                >
                  <div className="flex items-center justify-between rounded-[4px] border border-slate-200/75 bg-[#FAFBFD] px-3.5 py-2 text-[11px] text-slate-400">
                    <span className="font-medium text-slate-500">
                      {isEven
                        ? `${book.seriesVolume} · ${book.bookTitle}`
                        : `${book.seriesVolume} · ${page.header}`}
                    </span>
                    <span className="font-code font-semibold text-[#0030FF] tabular-nums">
                      {page.p}
                    </span>
                  </div>

                  <div className="flex-1 py-3.5">{page.content}</div>

                  <div className="flex items-center justify-between border-t border-slate-200/80 pt-2 text-[10.5px] text-slate-400">
                    {isEven ? (
                      <>
                        <span className="font-code font-semibold text-[#251B63] tabular-nums">
                          {page.p}
                        </span>
                        <span>雄安人工智能实训基地 · 具身智能机器人实训系列教材</span>
                      </>
                    ) : (
                      <>
                        <span>{page.header}</span>
                        <span className="font-code font-semibold text-[#251B63] tabular-nums">
                          {page.p}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="w-full b5-spread-shell rounded-l-[6px] rounded-r-[2px] overflow-hidden">
              {renderBackCover('screen')}
            </div>
          </div>
        )}
      </div>

      {/* ============================================================
          QUICK B5 SADDLE-STITCH LAYOUT COMPARISON MODAL
         ============================================================ */}
      {showSpecModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          onClick={() => setShowSpecModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="font-code text-xs font-semibold text-[#0030FF]">
                  B5 185×260MM · 装帧版式对照
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#251B63]">
                  当前首选「B5 骑马钉样册（20 页偶数）」与未来「B5 普通胶装教材」开本对照
                </h3>
              </div>
              <button
                onClick={() => setShowSpecModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border-2 border-[#0030FF]/35 bg-[#F8FAFF] p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#251B63]">当前阶段首推：B5 骑马钉版</span>
                  <span className="rounded-xs bg-[#0030FF] px-2 py-0.5 font-code text-[10px] font-semibold text-white">
                    20页 · 5折偶数印张
                  </span>
                </div>
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <img
                    src={BOOK_LAYOUT_IMAGES.saddleStitch}
                    alt="书籍版式2-骑马钉版尺寸示意"
                    className="w-full h-auto block"
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-600">
                  成品 185×260mm，20 页（4 的整数倍）双金属折钉无方脊，厚度约 2.2mm，单手可握、展台可 180° 完全平摊，可直接交付印刷社印制。
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#251B63]">未来扩容参考：B5 普通胶装版</span>
                  <span className="rounded-xs bg-slate-100 px-2 py-0.5 font-code text-[10px] font-semibold text-slate-600">
                    全本厚册 · 同开本升级
                  </span>
                </div>
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <img
                    src={BOOK_LAYOUT_IMAGES.ordinaryBook}
                    alt="书籍版式1-普通书籍版尺寸示意"
                    className="w-full h-auto block"
                  />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-600">
                  延续同一 B5（185×260mm）尺寸体系，当后续章节完整扩充至 160–360 页全本教材时，可直接平滑升级为带书脊普通书籍装帧。
                </p>
              </div>
            </div>

            {onGoToPrintGuide && (
              <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
                <button
                  onClick={() => {
                    setShowSpecModal(false);
                    onGoToPrintGuide();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0030FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0026CC] cursor-pointer"
                >
                  进入完整印制与交付规范页
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          PRINT DELIVERY & 10-BOOK BATCH ZIP DOWNLOAD CENTER MODAL
         ============================================================ */}
      {showDeliveryModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => {
            if (!batchTask) setShowDeliveryModal(false);
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="font-code text-xs font-semibold text-[#0030FF]">
                  PRINT DELIVERY CENTER · B5 185×260MM
                </span>
                <h3 className="mt-1 font-editorial text-lg font-bold text-[#251B63]">
                  十册教材印刷交付与压缩包下载中心
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  全部按标准 B5（185×260mm · 每册 20 页偶数骑马钉）制版规格输出，可直接交付打印社印制。
                </p>
              </div>
              <button
                onClick={() => {
                  if (!batchTask) setShowDeliveryModal(false);
                }}
                disabled={Boolean(batchTask)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-35 cursor-pointer"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Live Batch Progress Banner */}
            {batchTask && (
              <div className="mt-4 rounded-xl border border-[#0030FF]/25 bg-[#F4F7FF] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#251B63]">
                    <Loader2 className="h-4 w-4 animate-spin text-[#0030FF]" />
                    <span>{batchTask.detail}</span>
                  </div>
                  <span className="font-code text-xs font-bold text-[#0030FF] tabular-nums">
                    {batchTask.current} / {batchTask.total} 册
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#0030FF] transition-all duration-300"
                    style={{
                      width: `${Math.max(4, Math.round((batchTask.current / Math.max(1, batchTask.total)) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {batchError && (
              <div className="mt-4 rounded-lg border border-orange-200 bg-[#FFF7ED] px-3.5 py-2.5 text-xs text-orange-800">
                {batchError}
              </div>
            )}

            {/* 3 Primary ZIP Delivery Cards */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Card 1: 350 DPI Covers ZIP */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFBFD] p-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF4ED] text-[#FF5A00]">
                      <ImageIcon className="h-5 w-5" />
                    </span>
                    <span className="font-code text-[11px] font-semibold text-[#FF5A00]">
                      350 DPI · 已就绪
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-[#251B63]">
                    十册 350DPI 印刷封面合集
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    十张封面已由原 114 DPI 升级重构为 <strong className="text-[#251B63]">2549×3583 px（350 DPI）</strong> 无损 24 位 PNG，写入物理印刷尺寸 185×260mm 元数据并附打印社制版说明。
                  </p>
                  <div className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-500">
                    <div>· 约 39.8 MB（10 张无损 PNG + 制版说明）</div>
                    <div>· 逐张校验文件头后本地封装标准 ZIP</div>
                  </div>
                </div>
                <button
                  onClick={handleExportAllCoversZip}
                  disabled={Boolean(batchTask)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF5A00] px-3 py-2 text-xs font-semibold text-white hover:bg-[#E04E00] disabled:opacity-55 transition-colors cursor-pointer"
                >
                  {batchTask?.type === 'covers-zip' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  {batchTask?.type === 'covers-zip'
                    ? '正在校验并打包封面…'
                    : '打包下载封面压缩包 (.zip)'}
                </button>
              </div>

              {/* Card 2: 10-Book B5 PDF ZIP */}
              <div className="flex flex-col justify-between rounded-xl border-2 border-[#0030FF]/30 bg-[#F8FAFF] p-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#0030FF]">
                      <FileDown className="h-5 w-5" />
                    </span>
                    <span className="font-code text-[11px] font-semibold text-[#0030FF]">
                      10 册 × 20 页
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-[#251B63]">
                    十册 B5 印刷版 PDF 合集
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    一键批量生成全部十册精确 <strong className="text-[#251B63]">185×260mm</strong> 20 页骑马钉 PDF，封面直嵌 350 DPI 高清版，内页与封底 100% 与当前预览像素一致。
                  </p>
                  <div className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-500">
                    <div>· 含 10 份独立印刷 PDF + 拼版说明</div>
                    <div>· 浏览器本地逐册渲染打包（约 30–50 秒）</div>
                  </div>
                </div>
                <button
                  onClick={handleExportAllPdfZip}
                  disabled={Boolean(batchTask)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0030FF] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0026CC] disabled:opacity-55 transition-colors cursor-pointer"
                >
                  {batchTask?.type === 'pdf-zip' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Archive className="h-3.5 w-3.5" />
                  )}
                  {batchTask?.type === 'pdf-zip' ? '正在打包十册 PDF…' : '打包下载十册 PDF (.zip)'}
                </button>
              </div>

              {/* Card 3: 10-Book B5 Word ZIP */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFBFD] p-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3EEFF] text-[#6832FF]">
                      <FileText className="h-5 w-5" />
                    </span>
                    <span className="font-code text-[11px] font-semibold text-[#6832FF]">
                      三节满版 B5
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-[#251B63]">
                    十册 B5 印刷版 Word 合集
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    按三节独立分节排版（满版 350DPI 封面 + 含页眉页脚内页 + 满版封底），字体、流程图、实拍载体图与 16:9 原图封底与 PDF 预览保持 1:1 统一。
                  </p>
                  <div className="mt-3 space-y-1 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-500">
                    <div>· 含 10 份可编辑 B5 Word (.doc) + 制版说明</div>
                    <div>· Word / WPS 可直接打开复核或微调</div>
                  </div>
                </div>
                <button
                  onClick={handleExportAllWordZip}
                  disabled={Boolean(batchTask)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#251B63] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1B134B] disabled:opacity-55 transition-colors cursor-pointer"
                >
                  {batchTask?.type === 'word-zip' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Archive className="h-3.5 w-3.5" />
                  )}
                  {batchTask?.type === 'word-zip' ? '正在打包十册 Word…' : '打包下载十册 Word (.zip)'}
                </button>
              </div>
            </div>

            {/* Individual 350 DPI Cover Quick Download Grid */}
            <div className="mt-5 rounded-xl border border-slate-200/90 bg-white p-4">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                <span className="text-xs font-bold text-[#251B63]">
                  单册 350 DPI 无损印刷封面直链下载（2549×3583 px · PNG24）
                </span>
                <span className="font-code text-[11px] text-slate-400">185×260mm · 13780 px/m</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {TEN_ZONE_BOOKS.map((item) => (
                  <a
                    key={item.id}
                    href={ZONE_PRINT_COVER_IMAGES[item.id]}
                    download={`${item.index}-${item.bookTitle}-B5-350DPI.png`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 px-3 py-2 text-xs hover:border-[#0030FF]/45 hover:bg-[#F8FAFF] transition-colors"
                  >
                    <span className="truncate font-medium text-[#251B63]">
                      <span className="font-code font-bold text-[#0030FF] mr-1.5">{item.index}</span>
                      {item.bookTitle}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-code text-[11px] font-semibold text-[#0030FF]">
                      <Download className="h-3 w-3" />
                      PNG
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          OFFSCREEN EXACT B5 (680×956 px · 185:260) 20-PAGE CAPTURE STAGE
          Matches live web preview (整书纵览) 1:1 in physical B5 proportion,
          colors, tints, and typography with zero scrollbars and auto-balancing.
         ============================================================ */}
      {isCaptureStageMounted && (
        <div
          ref={captureStageRef}
          data-capture-book-id={book.id}
          aria-hidden="true"
          className="no-print fixed left-[-10000px] top-0 w-[680px] pointer-events-none select-none z-[-1] bg-white"
        >
          {/* P.01 Cover placeholder (PDF builder injects 350 DPI cover directly, fallback uses this node) */}
          <div data-b5-page="1" className="b5-capture-sheet">
            <BookCoverArt book={book} size="print" />
          </div>

          {/* P.02–P.19 Exact B5 Inner Pages matching 整书纵览 1:1 with >=10mm trim safety margin */}
          {innerPages.map((page, idx) => {
            const isEven = (idx + 2) % 2 === 0;
            return (
              <div key={page.p} data-b5-page={idx + 2} className="b5-capture-sheet">
                <div className="b5-capture-inner">
                  <div className="flex items-center justify-between gap-2 rounded-[4px] border border-slate-200/75 bg-[#FAFBFD] px-3.5 py-2 text-[11px] text-slate-400">
                    <span className="font-medium text-slate-500">
                      {isEven ? `${book.seriesVolume} · ${book.bookTitle}` : `${book.seriesVolume} · ${page.header}`}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#0030FF] tabular-nums">
                      {page.p}
                    </span>
                  </div>

                  <div className="b5-capture-content">
                    <div className="b5-capture-flow">{page.content}</div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-2 text-[10.5px] text-slate-400">
                    {isEven ? (
                      <>
                        <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#251B63] tabular-nums">{page.p}</span>
                        <span className="whitespace-nowrap">雄安人工智能实训基地 · 具身智能机器人实训系列教材</span>
                      </>
                    ) : (
                      <>
                        <span>{page.header}</span>
                        <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#251B63] tabular-nums">{page.p}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* P.20 Exact B5 Back Cover */}
          <div data-b5-page="20" className="b5-capture-sheet">
            {renderBackCover('capture')}
          </div>
        </div>
      )}

      {/* ============================================================
          DEDICATED PRESS-READY 20-PAGE B5 (185×260mm) PDF PRINT DOM
          - P.01 Full-Bleed 350 DPI Cover
          - P.02–P.19 Standardized Inner Pages with >=10mm trim safety margin
          - P.20 Clean Press-Ready Back Cover (pure original 16:9 photo)
         ============================================================ */}
      <div className="print-only bg-white text-[#1E243B]">
        {/* P.01 Full-bleed Cover */}
        <div className="print-b5-sheet">
          <BookCoverArt book={book} size="print" />
        </div>

        {/* P.02 – P.19 Standardized B5 Inner Pages */}
        {innerPages.map((page, idx) => {
          const isEven = (idx + 2) % 2 === 0;
          return (
            <div key={page.p} className="print-b5-sheet">
              <div className="print-b5-inner">
                <div className="flex items-center justify-between gap-2 rounded-[3px] border border-slate-200/75 bg-[#FAFBFD] px-[3mm] py-[1.6mm] text-[7.8pt] text-slate-400">
                  <span className="font-medium text-slate-500">
                    {isEven ? `${book.seriesVolume} · ${book.bookTitle}` : `${book.seriesVolume} · ${page.header}`}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#0030FF] tabular-nums">
                    {page.p}
                  </span>
                </div>

                <div className="print-b5-content">{page.content}</div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-[1.8mm] text-[7.5pt] text-slate-400">
                  {isEven ? (
                    <>
                      <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#251B63] tabular-nums">{page.p}</span>
                      <span className="whitespace-nowrap">雄安人工智能实训基地 · 具身智能机器人实训系列教材</span>
                    </>
                  ) : (
                    <>
                      <span>{page.header}</span>
                      <span className="shrink-0 whitespace-nowrap font-code font-semibold text-[#251B63] tabular-nums">{page.p}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* P.20 Clean Press-Ready Back Cover */}
        <div className="print-b5-sheet">{renderBackCover('print')}</div>
      </div>
    </div>
  );
};
