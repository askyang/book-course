/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AppView } from './types/curriculum';
import { ShowcaseView } from './components/ShowcaseView';
import { BookStudioView } from './components/BookStudioView';
import { SyllabusView } from './components/SyllabusView';
import { CoursePortalView } from './components/CoursePortalView';
import { PrintGuideView } from './components/PrintGuideView';

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'showcase', label: '课程特色' },
  { id: 'books', label: '十区样书' },
  { id: 'syllabus', label: '课程大纲' },
  { id: 'courseware', label: '课程入口' },
  { id: 'print-guide', label: '印前指南' },
];

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('showcase');
  const [selectedBookId, setSelectedBookId] = useState<string>('zone-01-datacapture');
  const [courseTrack, setCourseTrack] = useState<'foundation' | 'full'>('foundation');
  const [courseItemId, setCourseItemId] = useState<string>('fm-01');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBook = (bookId: string) => {
    setSelectedBookId(bookId);
    navigateTo('books');
  };

  const handleOpenCourseware = (track: 'foundation' | 'full', id: string) => {
    setCourseTrack(track);
    setCourseItemId(id);
    navigateTo('courseware');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FC] text-[#1E243B]">
      {/* 3-Zone Top Bar (Excluded from Print) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-xs">
        {/* Signature Digitwin A3.Color 2.5px Gradient Hairline */}
        <div className="brand-gradient-bar h-[2.5px] w-full" />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Single-element brand wordmark with subtle interlocking Digitwin mark */}
          <button
            type="button"
            onClick={() => navigateTo('showcase')}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left group cursor-pointer"
          >
            <span className="relative flex h-5 w-6 shrink-0 items-end" aria-hidden="true">
              <span className="h-4 w-3.5 rounded-[2px] bg-[#0030FF]" />
              <span className="-ml-1.5 h-3 w-3 rounded-[2px] bg-[#FF5A00]" />
            </span>
            <span className="font-editorial text-lg font-semibold tracking-tight text-[#251B63] transition-colors group-hover:text-[#0030FF]">
              具身智能实训学院
            </span>
          </button>

          {/* Zone 2: Single-row navigation links */}
          <nav
            aria-label="主导航"
            className="flex items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EEF2FF] text-[#0030FF]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#251B63]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="hidden shrink-0 md:block">
            {activeView === 'courseware' ? (
              <button
                type="button"
                onClick={() => navigateTo('books')}
                className="shrink-0 whitespace-nowrap rounded-lg border border-[#0030FF]/25 bg-[#EEF2FF] px-4 py-2 text-xs font-semibold text-[#0030FF] transition-colors hover:bg-[#E0E7FF] cursor-pointer"
              >
                浏览十区样书
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateTo('courseware')}
                className="shrink-0 whitespace-nowrap rounded-lg bg-[#0030FF] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0026CC] cursor-pointer"
              >
                进入课程入口
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Active Workspace View */}
      <div className="flex-1">
        {activeView === 'showcase' && (
          <ShowcaseView
            onNavigate={navigateTo}
            onOpenBook={handleOpenBook}
            onOpenCourseware={handleOpenCourseware}
          />
        )}

        {activeView === 'books' && (
          <BookStudioView
            selectedBookId={selectedBookId}
            onSelectBook={setSelectedBookId}
            onGoToPrintGuide={() => navigateTo('print-guide')}
          />
        )}

        {activeView === 'syllabus' && (
          <SyllabusView
            onOpenCourseware={handleOpenCourseware}
            onOpenBook={handleOpenBook}
          />
        )}

        {activeView === 'courseware' && (
          <CoursePortalView
            initialTrack={courseTrack}
            initialItemId={courseItemId}
            onSelectItem={(track, id) => {
              setCourseTrack(track);
              setCourseItemId(id);
            }}
            onNotify={setToastMessage}
          />
        )}

        {activeView === 'print-guide' && (
          <PrintGuideView onOpenBooks={() => navigateTo('books')} />
        )}
      </div>

      {/* Institutional Footer (Excluded from Print) */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-3.5 items-end" aria-hidden="true">
              <span className="h-2.5 w-2 rounded-[1px] bg-[#0030FF]" />
              <span className="-ml-0.5 h-2 w-2 rounded-[1px] bg-[#FF5A00]" />
            </span>
            <span>
              Digitwin 具身智能机器人实训基地 · 《具身智能机器人基础与应用实践》十区丛书与教学资源平台
            </span>
          </div>
          <div className="font-code text-[11px] text-slate-400">
            基础班 1.0 · 8 篇 36 章全栈适配 · B5 骑马钉 185×260mm 标准版式
          </div>
        </div>
      </footer>

      {/* Non-blocking Light Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          className="no-print fixed right-5 bottom-5 z-50 flex max-w-md items-center gap-2.5 rounded-lg border border-[#0030FF]/20 bg-white px-4 py-3 text-xs font-medium text-[#251B63] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0030FF]" />
          <span className="leading-snug">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-1 shrink-0 rounded-xs p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            aria-label="关闭提示"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
