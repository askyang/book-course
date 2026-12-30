import React from 'react';
import { ZoneBook } from '../types/curriculum';

interface BookCoverArtProps {
  book: ZoneBook;
  size?: 'shelf' | 'reader' | 'spread' | 'print';
}

export const ZONE_COVER_IMAGES: Record<string, string> = {
  'zone-01-datacapture': '/assets/aistudio/01_________________fdc393d9.png',
  'zone-02-deployment': '/assets/aistudio/02_____________a20e6464.png',
  'zone-03-maintenance': '/assets/aistudio/03_____________1ad848e2.png',
  'zone-04-cityservice': '/assets/aistudio/04-______________7e646dce.png',
  'zone-05-power': '/assets/aistudio/05-_________________b0f4e3e3.png',
  'zone-06-logistics': '/assets/aistudio/06-_________________8eaff7df.png',
  'zone-07-petrochem': '/assets/aistudio/07-_________________2f8e924b.png',
  'zone-08-specialops': '/assets/aistudio/08-_________________ba25e124.png',
  'zone-09-manufacturing': '/assets/aistudio/09-_________________bb04fb04.png',
  'zone-10-reception': '/assets/aistudio/10-______________42b3d975.png',
};

/** 350 DPI B5 (185×260mm · 2549×3583 px) 印刷级无损 PNG 封面 */
export const ZONE_PRINT_COVER_IMAGES: Record<string, string> = {
  'zone-01-datacapture': '/assets/print-covers/cover-01-350dpi.png',
  'zone-02-deployment': '/assets/print-covers/cover-02-350dpi.png',
  'zone-03-maintenance': '/assets/print-covers/cover-03-350dpi.png',
  'zone-04-cityservice': '/assets/print-covers/cover-04-350dpi.png',
  'zone-05-power': '/assets/print-covers/cover-05-350dpi.png',
  'zone-06-logistics': '/assets/print-covers/cover-06-350dpi.png',
  'zone-07-petrochem': '/assets/print-covers/cover-07-350dpi.png',
  'zone-08-specialops': '/assets/print-covers/cover-08-350dpi.png',
  'zone-09-manufacturing': '/assets/print-covers/cover-09-350dpi.png',
  'zone-10-reception': '/assets/print-covers/cover-10-350dpi.png',
};

export const BookCoverArt: React.FC<BookCoverArtProps> = ({ book, size = 'spread' }) => {
  const thumbSrc = ZONE_COVER_IMAGES[book.id] ?? ZONE_COVER_IMAGES['zone-01-datacapture'];
  const printCoverSrc = ZONE_PRINT_COVER_IMAGES[book.id] ?? thumbSrc;

  // Compact physical B5 saddle-stitch thumbnail on shelves
  if (size === 'shelf') {
    return (
      <div className="relative w-full aspect-[185/260] rounded-r-[4px] rounded-l-[2px] overflow-hidden select-none bg-white border border-slate-200/90 shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5">
        <img
          src={thumbSrc}
          alt={`${book.bookTitle} 封面`}
          loading="lazy"
          className="h-full w-full object-cover block"
        />
        {/* Subtle saddle-stitch fold crease */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-2"
          style={{
            background:
              'linear-gradient(90deg, rgba(37,27,99,0.16) 0%, rgba(255,255,255,0.48) 50%, transparent 100%)',
          }}
        />
        {/* Minimal dual staple marks on shelf cover */}
        <div className="pointer-events-none absolute left-[2px] top-[26%] h-2.5 w-[2px] rounded-full saddle-staple-wire opacity-85" />
        <div className="pointer-events-none absolute left-[2px] bottom-[26%] h-2.5 w-[2px] rounded-full saddle-staple-wire opacity-85" />
      </div>
    );
  }

  // Press-ready full-bleed B5 350 DPI cover for PDF printing
  if (size === 'print') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white">
        <img
          src={printCoverSrc}
          alt={`${book.bookTitle} 350DPI 印刷版封面`}
          className="h-full w-full object-cover block"
        />
      </div>
    );
  }

  // High-res 350 DPI B5 Saddle-Stitch Cover in spread / full reader preview
  return (
    <div className="relative w-full aspect-[185/260] overflow-hidden rounded-r-[5px] rounded-l-[2px] bg-white select-none">
      <img
        src={printCoverSrc}
        alt={`${book.bookTitle} 高清封面`}
        className="h-full w-full object-cover block"
      />
      {/* Realistic B5 saddle-stitch left fold crease */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-5"
        style={{
          background:
            'linear-gradient(90deg, rgba(37,27,99,0.14) 0%, rgba(255,255,255,0.52) 34%, rgba(37,27,99,0.05) 64%, transparent 100%)',
        }}
      />
      {/* Subtle dual metallic saddle-stitch staples along the folded spine */}
      <div
        className="pointer-events-none absolute left-[3px] top-[27%] h-5 w-[3px] rounded-full saddle-staple-wire"
        title="骑马钉金属折钉"
      />
      <div
        className="pointer-events-none absolute left-[3px] bottom-[27%] h-5 w-[3px] rounded-full saddle-staple-wire"
        title="骑马钉金属折钉"
      />
      {/* Faint paper stack edge along the right trim */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-l from-slate-400/35 to-transparent" />
    </div>
  );
};
