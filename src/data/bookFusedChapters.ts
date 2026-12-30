import { BOOK_FUSED_PART1 } from './bookFusedPart1';
import { BOOK_FUSED_PART2 } from './bookFusedPart2';
import { FusedBookContent } from './bookFusedTypes';

export type { BookPartStructure, FusedBookContent, FusedStep, FusedTable } from './bookFusedTypes';

export const BOOK_FUSED_CHAPTERS: Record<string, FusedBookContent> = {
  ...BOOK_FUSED_PART1,
  ...BOOK_FUSED_PART2,
};
