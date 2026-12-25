import React from 'react';
import type { IllustrationId } from '../../data/alphabetData';
import type { ThemeId } from '../../types/print';
import { ILLUSTRATION_PALETTES } from './palette';
import { renderIllustrationAM } from './illustrationsAM';
import { renderIllustrationNZ } from './illustrationsNZ';

interface FlashcardIllustrationProps {
  id: IllustrationId;
  cx: number;
  cy: number;
  size: number;
  themeId: ThemeId;
}

export function FlashcardIllustration({
  id,
  cx,
  cy,
  size,
  themeId,
}: FlashcardIllustrationProps) {
  const palette = ILLUSTRATION_PALETTES[themeId];
  const scale = size / 100;
  const tx = cx - size / 2;
  const ty = cy - size / 2;

  const artwork =
    renderIllustrationAM(id, palette) ?? renderIllustrationNZ(id, palette);

  return <g transform={`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})`}>{artwork}</g>;
}
