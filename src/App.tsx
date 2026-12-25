import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  AlphabetFlashcardCanvas,
  THEME_OPTIONS,
  type ActiveFlashcard,
} from './components/AlphabetFlashcardCanvas';
import {
  ALPHABET_ENTRIES,
  ALL_LETTERS,
  CONSONANT_LETTERS,
  FIRST_HALF_LETTERS,
  SECOND_HALF_LETTERS,
  VOWEL_LETTERS,
  createWordChoiceMap,
  type AlphabetLetter,
  type WordChoiceMap,
} from './data/alphabetData';
import type {
  CardsPerPage,
  HostContext,
  HostTier,
  LetterCaseMode,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlashcardFormState extends Record<string, unknown> {
  cardsPerPage: CardsPerPage;
  letterCase: LetterCaseMode;
  showWritingLines: boolean;
  showWordLabel: boolean;
  showCutGuides: boolean;
  selectedLetters: AlphabetLetter[];
  wordChoices: WordChoiceMap;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_TITLE = 'Alphabet Flashcard Maker';
const TOOL_SUBTITLE = 'Customize words, letter case, card grid & print themes';
const TOOL_SLUG = 'alphabet-flashcard-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: FlashcardFormState = {
  cardsPerPage: 4,
  letterCase: 'both',
  showWritingLines: true,
  showWordLabel: true,
  showCutGuides: true,
  selectedLetters: [...ALL_LETTERS],
  wordChoices: createWordChoiceMap(0),
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_LETTER_SET = new Set<AlphabetLetter>(ALL_LETTERS);

const LETTER_PRESETS: { id: string; label: string; letters: AlphabetLetter[] }[] = [
  { id: 'all', label: 'All A–Z', letters: ALL_LETTERS },
  { id: 'a-m', label: 'A–M', letters: FIRST_HALF_LETTERS },
  { id: 'n-z', label: 'N–Z', letters: SECOND_HALF_LETTERS },
  { id: 'vowels', label: 'Vowels', letters: VOWEL_LETTERS },
  { id: 'consonants', label: 'Consonants', letters: CONSONANT_LETTERS },
];

const CARDS_PER_PAGE_OPTIONS: { value: CardsPerPage; label: string }[] = [
  { value: 4, label: '4 (2×2)' },
  { value: 6, label: '6 (2×3)' },
  { value: 9, label: '9 (3×3)' },
];

const LETTER_CASE_OPTIONS: { value: LetterCaseMode; label: string }[] = [
  { value: 'both', label: 'Aa' },
  { value: 'upper', label: 'AA' },
  { value: 'lower', label: 'aa' },
];

function normalizeLetters(list: AlphabetLetter[]): AlphabetLetter[] {
  const unique = new Set(list);
  return ALL_LETTERS.filter((letter) => unique.has(letter));
}

function sameLetterSet(a: AlphabetLetter[], b: AlphabetLetter[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  return a.every((letter, idx) => letter === b[idx]);
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlashcardFormState
): FlashcardFormState {
  const cardsPerPage: CardsPerPage =
    raw.cardsPerPage === 4 || raw.cardsPerPage === 6 || raw.cardsPerPage === 9
      ? raw.cardsPerPage
      : defaults.cardsPerPage;

  const letterCase: LetterCaseMode =
    raw.letterCase === 'both' || raw.letterCase === 'upper' || raw.letterCase === 'lower'
      ? raw.letterCase
      : defaults.letterCase;

  const showWritingLines =
    typeof raw.showWritingLines === 'boolean'
      ? raw.showWritingLines
      : defaults.showWritingLines;

  const showWordLabel =
    typeof raw.showWordLabel === 'boolean' ? raw.showWordLabel : defaults.showWordLabel;

  const showCutGuides =
    typeof raw.showCutGuides === 'boolean' ? raw.showCutGuides : defaults.showCutGuides;

  let selectedLetters = defaults.selectedLetters;
  if (Array.isArray(raw.selectedLetters)) {
    const valid = raw.selectedLetters.filter(
      (item): item is AlphabetLetter =>
        typeof item === 'string' && VALID_LETTER_SET.has(item as AlphabetLetter)
    );
    const normalized = normalizeLetters(valid);
    if (normalized.length > 0) {
      selectedLetters = normalized;
    }
  }

  const wordChoices = createWordChoiceMap(0);
  if (raw.wordChoices && typeof raw.wordChoices === 'object' && !Array.isArray(raw.wordChoices)) {
    const rawChoices = raw.wordChoices as Record<string, unknown>;
    for (const letter of ALL_LETTERS) {
      const val = rawChoices[letter];
      wordChoices[letter] = val === 1 ? 1 : 0;
    }
  }

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    cardsPerPage,
    letterCase,
    showWritingLines,
    showWordLabel,
    showCutGuides,
    selectedLetters,
    wordChoices,
    paperSize,
    themeId,
  };
}

function buildExportFilename(selectedLetters: AlphabetLetter[]): string {
  if (sameLetterSet(selectedLetters, ALL_LETTERS)) {
    return `${TOOL_SLUG}.pdf`;
  }
  if (sameLetterSet(selectedLetters, VOWEL_LETTERS)) {
    return `${TOOL_SLUG}-vowels.pdf`;
  }
  if (sameLetterSet(selectedLetters, FIRST_HALF_LETTERS)) {
    return `${TOOL_SLUG}-a-m.pdf`;
  }
  if (sameLetterSet(selectedLetters, SECOND_HALF_LETTERS)) {
    return `${TOOL_SLUG}-n-z.pdf`;
  }
  if (sameLetterSet(selectedLetters, CONSONANT_LETTERS)) {
    return `${TOOL_SLUG}-consonants.pdf`;
  }
  return `${TOOL_SLUG}-custom.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );

  const {
    cardsPerPage,
    letterCase,
    showWritingLines,
    showWordLabel,
    showCutGuides,
    selectedLetters,
    wordChoices,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof FlashcardFormState>(field: K, value: FlashcardFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const selectedLetterSet = useMemo(
    () => new Set<AlphabetLetter>(selectedLetters),
    [selectedLetters]
  );

  const activeCards = useMemo<ActiveFlashcard[]>(() => {
    const result: ActiveFlashcard[] = [];
    ALPHABET_ENTRIES.forEach((entry, index) => {
      if (!selectedLetterSet.has(entry.letter)) {
        return;
      }
      const optionIndex = wordChoices[entry.letter] === 1 ? 1 : 0;
      result.push({
        entry,
        choice: entry.options[optionIndex],
        colorIndex: index,
      });
    });
    return result;
  }, [selectedLetterSet, wordChoices]);

  const pageCount = Math.max(1, Math.ceil(activeCards.length / cardsPerPage));

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleToggleLetter = useCallback(
    (letter: AlphabetLetter) => {
      setFormState((prev) => {
        const exists = prev.selectedLetters.includes(letter);
        if (exists) {
          if (prev.selectedLetters.length <= 1) {
            showToast({
              tone: 'info',
              title: 'At least one letter required',
              detail: 'Keep at least one letter selected to generate a flashcard sheet.',
            });
            return prev;
          }
          return {
            ...prev,
            selectedLetters: prev.selectedLetters.filter((item) => item !== letter),
          };
        }
        return {
          ...prev,
          selectedLetters: normalizeLetters([...prev.selectedLetters, letter]),
        };
      });
    },
    [setFormState, showToast]
  );

  const handleSetWordChoice = useCallback(
    (letter: AlphabetLetter, choiceIndex: 0 | 1) => {
      setFormState((prev) => {
        if (prev.wordChoices[letter] === choiceIndex) {
          return prev;
        }
        return {
          ...prev,
          wordChoices: {
            ...prev.wordChoices,
            [letter]: choiceIndex,
          },
        };
      });
    },
    [setFormState]
  );

  const handleSetAllWordChoices = useCallback(
    (choiceIndex: 0 | 1) => {
      setFormState((prev) => ({
        ...prev,
        wordChoices: createWordChoiceMap(choiceIndex),
      }));
    },
    [setFormState]
  );

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      selectedLetters: [...ALL_LETTERS],
      wordChoices: createWordChoiceMap(0),
    });
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored all A–Z cards, default words, 4-card layout, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = buildExportFilename(selectedLetters);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const cardWord = activeCards.length === 1 ? 'card' : 'cards';
  const pageWord = pageCount === 1 ? 'page' : 'pages';

  const controls = (
    <>
      {/* 1. Layout & Card Options */}
      <section aria-labelledby="section-layout" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            1. Layout &amp; Card Options
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Cards per Page */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Cards per Page</span>
            <span className="text-[11px] text-slate-500 font-tabular">
              {activeCards.length} {cardWord} · {pageCount} {pageWord}
            </span>
          </div>
          <div
            role="group"
            aria-label="Cards per page"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {CARDS_PER_PAGE_OPTIONS.map((option) => {
              const isSelected = cardsPerPage === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('cardsPerPage', option.value)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Letter Case */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Letter Case</span>
            <span className="text-[11px] text-slate-400">
              {letterCase === 'both'
                ? 'Upper + lower'
                : letterCase === 'upper'
                  ? 'Uppercase only'
                  : 'Lowercase only'}
            </span>
          </div>
          <div
            role="group"
            aria-label="Letter case"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {LETTER_CASE_OPTIONS.map((option) => {
              const isSelected = letterCase === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('letterCase', option.value)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Display Toggles */}
        <div className="space-y-2 pt-0.5">
          {[
            {
              id: 'toggle-writing-lines',
              label: 'Handwriting Guidelines',
              detail: 'Primary 3-line guide behind letters',
              checked: showWritingLines,
              onToggle: () => updateFormField('showWritingLines', !showWritingLines),
            },
            {
              id: 'toggle-word-label',
              label: 'Show Word Label',
              detail: 'Display vocabulary word below art',
              checked: showWordLabel,
              onToggle: () => updateFormField('showWordLabel', !showWordLabel),
            },
            {
              id: 'toggle-cut-guides',
              label: 'Cut Guidelines',
              detail: 'Dashed trim lines between cards',
              checked: showCutGuides,
              onToggle: () => updateFormField('showCutGuides', !showCutGuides),
            },
          ].map((toggle) => (
            <button
              key={toggle.id}
              type="button"
              role="switch"
              aria-checked={toggle.checked}
              onClick={toggle.onToggle}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-800 leading-tight">
                  {toggle.label}
                </span>
                <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">
                  {toggle.detail}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                  toggle.checked ? 'bg-slate-900' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                    toggle.checked ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Letters & Word Choices */}
      <section aria-labelledby="section-letters" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-letters" className="text-xs font-semibold text-slate-900">
            2. Letters &amp; Word Choices
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular">
            {selectedLetters.length}/26 active
          </span>
        </div>

        {/* Quick Letter Presets */}
        <div
          role="group"
          aria-label="Letter range presets"
          className="flex flex-wrap gap-1.5"
        >
          {LETTER_PRESETS.map((preset) => {
            const isActive = sameLetterSet(selectedLetters, preset.letters);
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => updateFormField('selectedLetters', [...preset.letters])}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Individual A–Z Toggle Grid */}
        <div
          role="group"
          aria-label="Toggle individual letters"
          className="grid grid-cols-7 gap-1"
        >
          {ALL_LETTERS.map((letter) => {
            const isSelected = selectedLetterSet.has(letter);
            return (
              <button
                key={letter}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Toggle letter ${letter}`}
                onClick={() => handleToggleLetter(letter)}
                className={`min-h-[34px] rounded-lg text-xs font-semibold font-tabular transition-colors border cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                    : 'bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Two Selectable Words per Letter */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">
              Word per Letter (2 options)
            </span>
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handleSetAllWordChoices(0)}
                className="font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
              >
                All Set 1
              </button>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={() => handleSetAllWordChoices(1)}
                className="font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
              >
                All Set 2
              </button>
            </div>
          </div>

          <div
            aria-label="Choose word for each active letter"
            className="max-h-[264px] overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100 bg-white"
          >
            {activeCards.map(({ entry }) => {
              const selectedIdx = wordChoices[entry.letter] === 1 ? 1 : 0;
              return (
                <div
                  key={entry.letter}
                  className="px-2.5 py-2 flex items-center gap-2.5"
                >
                  <span className="w-7 text-xs font-bold text-slate-900 font-tabular shrink-0">
                    {entry.letter}{entry.lower}
                  </span>
                  <div
                    role="group"
                    aria-label={`Word choice for letter ${entry.letter}`}
                    className="flex-1 grid grid-cols-2 gap-1 p-0.5 bg-slate-100 rounded-lg"
                  >
                    {entry.options.map((opt, idx) => {
                      const choiceIndex = idx as 0 | 1;
                      const isPicked = selectedIdx === choiceIndex;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={isPicked}
                          onClick={() => handleSetWordChoice(entry.letter, choiceIndex)}
                          className={`min-h-[28px] px-2 py-1 rounded-md text-xs font-medium capitalize truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                            isPicked
                              ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {opt.word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Cardstock Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so every flashcard
          keeps identical dimensions and straight cut lines across sheets.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Heavy Cardstock &amp; Laminate
          </strong>
          Print on matte white cardstock and laminate before trimming for durable, wipe-clean
          classroom or preschool flashcard sets.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Trim Along Cut Guides
          </strong>
          Enable dashed cut guidelines and slice cleanly with a paper trimmer or scissors;
          optional corner-rounding punches give soft kid-safe edges.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <AlphabetFlashcardCanvas
          cards={activeCards}
          cardsPerPage={cardsPerPage}
          letterCase={letterCase}
          showWritingLines={showWritingLines}
          showWordLabel={showWordLabel}
          showCutGuides={showCutGuides}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
