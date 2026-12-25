import React from 'react';
import type {
  CardsPerPage,
  HostTier,
  LetterCaseMode,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import type { AlphabetEntry, WordChoice } from '../data/alphabetData';
import { FlashcardIllustration } from './illustrations/FlashcardIllustration';

export interface ActiveFlashcard {
  entry: AlphabetEntry;
  choice: WordChoice;
  colorIndex: number;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink monochrome line art & crisp frames',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#CBD5E1]'],
  },
  {
    id: 'pastel-classroom',
    name: 'Pastel Classroom',
    description: 'Soft rotating pastel borders & storybook art',
    isPro: true,
    swatchClasses: ['bg-[#F4B8B8]', 'bg-[#A9CBEB]', 'bg-[#B7DFC7]'],
  },
  {
    id: 'warm-montessori',
    name: 'Warm Montessori',
    description: 'Oat cards with earthy terracotta & sage tones',
    isPro: true,
    swatchClasses: ['bg-[#FBF8F3]', 'bg-[#C88065]', 'bg-[#8AA685]'],
  },
  {
    id: 'primary-bright',
    name: 'Primary Bright',
    description: 'Bold classroom red, blue & yellow accents',
    isPro: true,
    swatchClasses: ['bg-[#E04A42]', 'bg-[#3376DB]', 'bg-[#F0C12C]'],
  },
];

interface CardThemePalette {
  pageFill: string;
  cardFill: string;
  borderCycle: string[];
  isOutlineOnly: boolean;
  letterFill: string;
  wordFill: string;
  guideLinePrimary: string;
  guideLineMid: string;
  cutLineStroke: string;
  footerMutedFill: string;
  footerStrongFill: string;
  letterWeight: number;
  wordWeight: number;
}

const CARD_THEME_PALETTES: Record<ThemeId, CardThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    borderCycle: ['#1E293B'],
    isOutlineOnly: true,
    letterFill: '#0F172A',
    wordFill: '#0F172A',
    guideLinePrimary: '#94A3B8',
    guideLineMid: '#CBD5E1',
    cutLineStroke: '#94A3B8',
    footerMutedFill: '#64748B',
    footerStrongFill: '#0F172A',
    letterWeight: 400,
    wordWeight: 400,
  },
  'pastel-classroom': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    borderCycle: ['#F4B8B8', '#A9CBEB', '#F4DD94', '#B7DFC7', '#D4BCE8'],
    isOutlineOnly: false,
    letterFill: '#1E293B',
    wordFill: '#1E293B',
    guideLinePrimary: '#9CA3AF',
    guideLineMid: '#D1D5DB',
    cutLineStroke: '#CBD5E1',
    footerMutedFill: '#64748B',
    footerStrongFill: '#334155',
    letterWeight: 400,
    wordWeight: 400,
  },
  'warm-montessori': {
    pageFill: '#FFFFFF',
    cardFill: '#FBF8F3',
    borderCycle: ['#C88065', '#8AA685', '#D8B068', '#7B95AC'],
    isOutlineOnly: false,
    letterFill: '#3A2D25',
    wordFill: '#3A2D25',
    guideLinePrimary: '#B8A89A',
    guideLineMid: '#D8CCC0',
    cutLineStroke: '#C5B8AA',
    footerMutedFill: '#7D6E62',
    footerStrongFill: '#3A2D25',
    letterWeight: 400,
    wordWeight: 400,
  },
  'primary-bright': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    borderCycle: ['#E04A42', '#3376DB', '#F0C12C', '#39A957'],
    isOutlineOnly: false,
    letterFill: '#0F172A',
    wordFill: '#0F172A',
    guideLinePrimary: '#94A3B8',
    guideLineMid: '#CBD5E1',
    cutLineStroke: '#94A3B8',
    footerMutedFill: '#64748B',
    footerStrongFill: '#0F172A',
    letterWeight: 700,
    wordWeight: 700,
  },
};

const PDF_SANS_FONT = '"Helvetica", Arial, sans-serif';
const PDF_MONO_FONT = '"Courier", monospace';

interface GridSpec {
  cols: number;
  rows: number;
  gap: number;
  borderWidth: number;
  cardRadius: number;
}

function getGridSpec(cardsPerPage: CardsPerPage, isOutlineOnly: boolean): GridSpec {
  if (cardsPerPage === 6) {
    return {
      cols: 2,
      rows: 3,
      gap: 12,
      borderWidth: isOutlineOnly ? 1.25 : 6,
      cardRadius: 4,
    };
  }
  if (cardsPerPage === 9) {
    return {
      cols: 3,
      rows: 3,
      gap: 10,
      borderWidth: isOutlineOnly ? 1.15 : 5,
      cardRadius: 3.5,
    };
  }
  return {
    cols: 2,
    rows: 2,
    gap: 16,
    borderWidth: isOutlineOnly ? 1.4 : 8,
    cardRadius: 5,
  };
}

function formatLetterDisplay(entry: AlphabetEntry, mode: LetterCaseMode): string {
  if (mode === 'upper') {
    return entry.letter;
  }
  if (mode === 'lower') {
    return entry.lower;
  }
  return `${entry.letter}${entry.lower}`;
}

export function chunkFlashcards(
  cards: ActiveFlashcard[],
  cardsPerPage: CardsPerPage
): ActiveFlashcard[][] {
  const pages: ActiveFlashcard[][] = [];
  for (let i = 0; i < cards.length; i += cardsPerPage) {
    pages.push(cards.slice(i, i + cardsPerPage));
  }
  return pages;
}

export interface AlphabetFlashcardCanvasProps {
  cards: ActiveFlashcard[];
  cardsPerPage: CardsPerPage;
  letterCase: LetterCaseMode;
  showWritingLines: boolean;
  showWordLabel: boolean;
  showCutGuides: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function AlphabetFlashcardCanvas({
  cards,
  cardsPerPage,
  letterCase,
  showWritingLines,
  showWordLabel,
  showCutGuides,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: AlphabetFlashcardCanvasProps) {
  const palette = CARD_THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const footerReserve = 20;
  const gridH = innerH - footerReserve;
  const footerY = innerY + innerH - 3;
  const centerX = widthPt / 2;

  const grid = getGridSpec(cardsPerPage, palette.isOutlineOnly);
  const cellW = (innerW - grid.gap * (grid.cols - 1)) / grid.cols;
  const cellH = (gridH - grid.gap * (grid.rows - 1)) / grid.rows;

  const pages = chunkFlashcards(cards, cardsPerPage);
  const pageCount = pages.length;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((pageCards, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const firstLetter = pageCards[0]?.entry.letter ?? 'A';
        const lastLetter = pageCards[pageCards.length - 1]?.entry.letter ?? firstLetter;
        const rangeLabel =
          firstLetter === lastLetter ? firstLetter : `${firstLetter}–${lastLetter}`;

        return (
          <div
            key={`${paper.id}-${cardsPerPage}-p${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`Alphabet Flashcards (${rangeLabel}) - Page ${pageNumber} of ${pageCount}`}
            >
              {/* Full-bleed flat sheet background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Optional dashed cut guidelines along gutters */}
              {showCutGuides ? (
                <g>
                  {Array.from({ length: grid.cols - 1 }, (_, colGapIdx) => {
                    const gx =
                      innerX +
                      cellW * (colGapIdx + 1) +
                      grid.gap * colGapIdx +
                      grid.gap / 2;
                    return (
                      <line
                        key={`vcut-${colGapIdx}`}
                        x1={gx}
                        y1={innerY - 4}
                        x2={gx}
                        y2={innerY + gridH + 4}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.65}
                        strokeDasharray="4 3"
                      />
                    );
                  })}
                  {Array.from({ length: grid.rows - 1 }, (_, rowGapIdx) => {
                    const gy =
                      innerY +
                      cellH * (rowGapIdx + 1) +
                      grid.gap * rowGapIdx +
                      grid.gap / 2;
                    return (
                      <line
                        key={`hcut-${rowGapIdx}`}
                        x1={innerX - 4}
                        y1={gy}
                        x2={innerX + innerW + 4}
                        y2={gy}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.65}
                        strokeDasharray="4 3"
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Flashcard grid */}
              {pageCards.map((card, slotIndex) => {
                const col = slotIndex % grid.cols;
                const row = Math.floor(slotIndex / grid.cols);
                const x = innerX + col * (cellW + grid.gap);
                const y = innerY + row * (cellH + grid.gap);

                const borderColor =
                  palette.borderCycle[card.colorIndex % palette.borderCycle.length];
                const inset = grid.borderWidth / 2;
                const contentPadX = grid.borderWidth + cellW * 0.08;
                const contentPadTop = grid.borderWidth + cellH * 0.055;
                const contentPadBottom = grid.borderWidth + cellH * 0.065;

                const cardCenterX = x + cellW / 2;
                const innerCardW = cellW - contentPadX * 2;

                // Letter typography & primary writing guideline geometry
                const letterFontSize = Math.min(cellH * 0.175, cellW * 0.24);
                const capHeight = letterFontSize * 0.72;
                const xHeight = letterFontSize * 0.52;
                const guideLeft = cardCenterX - innerCardW * 0.44;
                const guideRight = cardCenterX + innerCardW * 0.44;
                const ascenderY = y + contentPadTop + 2;
                const baseY = ascenderY + capHeight;
                const midY = baseY - xHeight;

                // Bottom word typography sizing (scales down gracefully for longer words)
                const baseWordFontSize = Math.min(cellH * 0.082, cellW * 0.115);
                const wordLengthFactor =
                  card.choice.word.length > 9
                    ? 0.84
                    : card.choice.word.length > 7
                      ? 0.92
                      : 1;
                const wordFontSize = baseWordFontSize * wordLengthFactor;
                const wordY = y + cellH - contentPadBottom;

                // Center illustration bounding box
                const artTop = baseY + letterFontSize * 0.24;
                const artBottom = showWordLabel
                  ? wordY - wordFontSize * 1.18
                  : y + cellH - contentPadBottom;
                const artAvailH = Math.max(24, artBottom - artTop);
                const artSize = Math.min(innerCardW * 0.78, artAvailH * 0.88);
                const artCenterY = artTop + artAvailH / 2;

                const displayLetters = formatLetterDisplay(card.entry, letterCase);

                return (
                  <g key={card.entry.letter}>
                    {/* Card fill + crisp colored frame */}
                    <rect
                      x={x + inset}
                      y={y + inset}
                      width={cellW - grid.borderWidth}
                      height={cellH - grid.borderWidth}
                      rx={grid.cardRadius}
                      fill={palette.cardFill}
                      stroke={borderColor}
                      strokeWidth={grid.borderWidth}
                    />

                    {/* Primary 3-line handwriting guide */}
                    {showWritingLines ? (
                      <g>
                        <line
                          x1={guideLeft}
                          y1={ascenderY}
                          x2={guideRight}
                          y2={ascenderY}
                          stroke={palette.guideLinePrimary}
                          strokeWidth={0.75}
                        />
                        <line
                          x1={guideLeft}
                          y1={midY}
                          x2={guideRight}
                          y2={midY}
                          stroke={palette.guideLineMid}
                          strokeWidth={0.6}
                          strokeDasharray="3 2.5"
                        />
                        <line
                          x1={guideLeft}
                          y1={baseY}
                          x2={guideRight}
                          y2={baseY}
                          stroke={palette.guideLinePrimary}
                          strokeWidth={0.85}
                        />
                      </g>
                    ) : null}

                    {/* Letterform seated on baseline */}
                    <text
                      x={cardCenterX}
                      y={baseY}
                      fill={palette.letterFill}
                      fontFamily={PDF_SANS_FONT}
                      fontSize={letterFontSize}
                      fontWeight={palette.letterWeight}
                      letterSpacing={letterCase === 'both' ? letterFontSize * 0.08 : 0}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {displayLetters}
                    </text>

                    {/* Centered pure-vector illustration */}
                    <FlashcardIllustration
                      id={card.choice.id}
                      cx={cardCenterX}
                      cy={artCenterY}
                      size={artSize}
                      themeId={themeId}
                    />

                    {/* Vocabulary word label */}
                    {showWordLabel ? (
                      <text
                        x={cardCenterX}
                        y={wordY}
                        fill={palette.wordFill}
                        fontFamily={PDF_SANS_FONT}
                        fontSize={wordFontSize}
                        fontWeight={palette.wordWeight}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {card.choice.word}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* Minimal Footer Metadata & Conditional Centered Free Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill={palette.footerMutedFill}
                fontFamily={PDF_MONO_FONT}
                fontSize={7.5}
                dominantBaseline="alphabetic"
              >
                {`Alphabet Flashcards · ${rangeLabel} (${paper.shortLabel})`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={PDF_SANS_FONT}
                  fontSize={7.5}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill={palette.footerStrongFill}
                fontFamily={PDF_MONO_FONT}
                fontSize={7.5}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pageCount}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
