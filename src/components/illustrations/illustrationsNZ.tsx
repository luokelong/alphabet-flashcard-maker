import React from 'react';
import type { IllustrationPalette } from './palette';

export function renderIllustrationNZ(
  id: string,
  p: IllustrationPalette
): React.ReactNode | null {
  const sw = p.isInkSaver ? 2 : 1.7;

  switch (id) {
    case 'nest':
      return (
        <g>
          {/* Three cozy eggs inside nest */}
          <ellipse cx={38} cy={47} rx={9} ry={12} fill={p.blueLight} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={62} cy={47} rx={9} ry={12} fill={p.blueLight} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={50} cy={43} rx={9.5} ry={12.5} fill={p.blue} stroke={p.ink} strokeWidth={sw} />
          {/* Woven bowl nest */}
          <path
            d="M16 52 C16 74 31 82 50 82 C69 82 84 74 84 52 C70 59 30 59 16 52 Z"
            fill={p.brown}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Twig texture lines */}
          <path d="M22 61 Q50 68 78 61" fill="none" stroke={p.brownLight} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M26 70 Q50 76 74 70" fill="none" stroke={p.brownLight} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={12} y1={56} x2={24} y2={58} stroke={p.ink} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={76} y1={58} x2={88} y2={55} stroke={p.ink} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );

    case 'narwhal':
      return (
        <g>
          {/* Spiral tusk */}
          <polygon
            points="10,28 31,42 27,48"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Tail */}
          <path
            d="M72 56 C80 48 87 48 88 53 C84 56 82 59 86 64 C81 67 75 64 71 61 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Body */}
          <path
            d="M23 54 C23 39 36 33 52 35 C66 37 74 47 75 59 C75 68 65 73 50 73 C33 73 23 66 23 54 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Belly */}
          <path d="M29 64 Q48 61 67 66 C60 72 38 72 29 64 Z" fill={p.cream} />
          {/* Spots */}
          <circle cx={53} cy={44} r={3} fill={p.blueLight} />
          <circle cx={62} cy={49} r={2.4} fill={p.blueLight} />
          {/* Eye & smile */}
          <circle cx={35} cy={51} r={2.3} fill={p.ink} />
          <path d="M30 58 Q35 61 40 58" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
        </g>
      );

    case 'owl':
      return (
        <g>
          {/* Branch */}
          <line x1={18} y1={82} x2={82} y2={82} stroke={p.brown} strokeWidth={4} strokeLinecap="round" />
          {/* Ear tufts */}
          <polygon points="28,31 24,18 39,24" fill={p.brown} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="72,31 76,18 61,24" fill={p.brown} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx={50} cy={53} rx={24} ry={28} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          {/* Wings */}
          <path d="M26 48 C20 55 21 68 29 73 C32 66 32 54 26 48 Z" fill={p.brownLight} stroke={p.ink} strokeWidth={sw} />
          <path d="M74 48 C80 55 79 68 71 73 C68 66 68 54 74 48 Z" fill={p.brownLight} stroke={p.ink} strokeWidth={sw} />
          {/* Belly */}
          <ellipse cx={50} cy={63} rx={14} ry={15} fill={p.cream} />
          <path d="M43 59 Q46 62 49 59" fill="none" stroke={p.brown} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M51 59 Q54 62 57 59" fill="none" stroke={p.brown} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M47 66 Q50 69 53 66" fill="none" stroke={p.brown} strokeWidth={1.4} strokeLinecap="round" />
          {/* Big eyes */}
          <circle cx={40} cy={41} r={9.5} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          <circle cx={60} cy={41} r={9.5} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          <circle cx={40} cy={41} r={4.2} fill={p.ink} />
          <circle cx={60} cy={41} r={4.2} fill={p.ink} />
          {/* Beak */}
          <polygon points="46,47 54,47 50,54" fill={p.orange} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
          {/* Claws */}
          <line x1={42} y1={79} x2={42} y2={84} stroke={p.orange} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={58} y1={79} x2={58} y2={84} stroke={p.orange} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      );

    case 'orange':
      return (
        <g>
          {/* Stem & leaf */}
          <line x1={50} y1={24} x2={50} y2={15} stroke={p.brown} strokeWidth={3} strokeLinecap="round" />
          <path
            d="M50 21 C57 12 71 14 72 22 C65 27 56 26 50 21 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Orange fruit */}
          <circle cx={50} cy={54} r={30} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          {/* Shine & dimples */}
          <path d="M32 42 C30 48 30 54 32 59" fill="none" stroke={p.white} strokeWidth={3} strokeLinecap="round" />
          <circle cx={62} cy={44} r={1.6} fill={p.orangeLight} />
          <circle cx={66} cy={52} r={1.6} fill={p.orangeLight} />
          <circle cx={60} cy={63} r={1.6} fill={p.orangeLight} />
          <circle cx={53} cy={68} r={1.6} fill={p.orangeLight} />
        </g>
      );

    case 'penguin':
      return (
        <g>
          {/* Feet */}
          <ellipse cx={39} cy={83} rx={9} ry={4.5} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={61} cy={83} rx={9} ry={4.5} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          {/* Flippers */}
          <ellipse cx={25} cy={56} rx={6.5} ry={16} transform="rotate(18 25 56)" fill={p.isInkSaver ? p.gray : p.ink} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={75} cy={56} rx={6.5} ry={16} transform="rotate(-18 75 56)" fill={p.isInkSaver ? p.gray : p.ink} stroke={p.ink} strokeWidth={sw} />
          {/* Body */}
          <ellipse cx={50} cy={52} rx={23} ry={31} fill={p.isInkSaver ? p.gray : p.ink} stroke={p.ink} strokeWidth={sw} />
          {/* White belly & face */}
          <ellipse cx={50} cy={58} rx={16} ry={22} fill={p.white} />
          <circle cx={43} cy={36} r={7.5} fill={p.white} />
          <circle cx={57} cy={36} r={7.5} fill={p.white} />
          {/* Eyes & beak */}
          <circle cx={43} cy={36} r={2.3} fill={p.ink} />
          <circle cx={57} cy={36} r={2.3} fill={p.ink} />
          <polygon points="45,42 55,42 50,49" fill={p.orange} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
          {/* Cozy scarf */}
          <rect x={34} y={49} width={32} height={6} rx={3} fill={p.red} stroke={p.ink} strokeWidth={1.2} />
        </g>
      );

    case 'pear':
      return (
        <g>
          {/* Stem & leaf */}
          <path d="M50 21 C50 15 53 12 57 12" fill="none" stroke={p.brown} strokeWidth={2.8} strokeLinecap="round" />
          <path
            d="M52 19 C59 12 70 14 70 21 C63 25 56 24 52 19 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Pear silhouette */}
          <path
            d="M50 22 C41 22 36 30 35 41 C34 50 24 56 24 68 C24 80 35 86 50 86 C65 86 76 80 76 68 C76 56 66 50 65 41 C64 30 59 22 50 22 Z"
            fill={p.greenLight}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Soft blush & shine */}
          <path d="M35 60 C33 66 34 71 38 75" fill="none" stroke={p.white} strokeWidth={3} strokeLinecap="round" />
          <circle cx={60} cy={66} r={5} fill={p.yellowLight} />
        </g>
      );

    case 'queen':
      return (
        <g>
          {/* Royal crown */}
          <polygon
            points="18,70 16,32 35,49 50,24 65,49 84,32 82,70"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Base band */}
          <rect x={18} y={66} width={64} height={11} rx={3} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          {/* Crown tip pearls */}
          <circle cx={16} cy={30} r={4} fill={p.pink} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={50} cy={22} r={4.8} fill={p.red} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={84} cy={30} r={4} fill={p.pink} stroke={p.ink} strokeWidth={1.3} />
          {/* Gems */}
          <polygon points="50,48 56,55 50,62 44,55" fill={p.blue} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={32} cy={56} r={3.5} fill={p.red} stroke={p.ink} strokeWidth={1.2} />
          <circle cx={68} cy={56} r={3.5} fill={p.red} stroke={p.ink} strokeWidth={1.2} />
        </g>
      );

    case 'quilt':
      return (
        <g>
          {/* Patchwork square quilt */}
          <rect x={18} y={18} width={64} height={64} rx={5} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* 3x3 patches */}
          <rect x={22} y={22} width={18.6} height={18.6} fill={p.pinkLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={40.6} y={22} width={18.6} height={18.6} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={59.2} y={22} width={18.6} height={18.6} fill={p.blueLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={22} y={40.6} width={18.6} height={18.6} fill={p.greenLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={40.6} y={40.6} width={18.6} height={18.6} fill={p.red} stroke={p.ink} strokeWidth={1.1} />
          <rect x={59.2} y={40.6} width={18.6} height={18.6} fill={p.greenLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={22} y={59.2} width={18.6} height={18.6} fill={p.blueLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={40.6} y={59.2} width={18.6} height={18.6} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.1} />
          <rect x={59.2} y={59.2} width={18.6} height={18.6} fill={p.pinkLight} stroke={p.ink} strokeWidth={1.1} />
          {/* Center diamond motif */}
          <polygon points="50,43 56,50 50,57 44,50" fill={p.cream} stroke={p.ink} strokeWidth={1.1} />
        </g>
      );

    case 'rainbow':
      return (
        <g>
          {/* Rainbow arcs */}
          <path d="M16 68 A34 34 0 0 1 84 68" fill="none" stroke={p.red} strokeWidth={7} strokeLinecap="round" />
          <path d="M23 68 A27 27 0 0 1 77 68" fill="none" stroke={p.orange} strokeWidth={6.5} strokeLinecap="round" />
          <path d="M29.5 68 A20.5 20.5 0 0 1 70.5 68" fill="none" stroke={p.yellow} strokeWidth={6} strokeLinecap="round" />
          <path d="M35.5 68 A14.5 14.5 0 0 1 64.5 68" fill="none" stroke={p.green} strokeWidth={5.5} strokeLinecap="round" />
          <path d="M41 68 A9 9 0 0 1 59 68" fill="none" stroke={p.blue} strokeWidth={5} strokeLinecap="round" />
          {p.isInkSaver ? (
            <>
              <path d="M12.5 68 A37.5 37.5 0 0 1 87.5 68" fill="none" stroke={p.ink} strokeWidth={1.5} />
              <path d="M26 68 A24 24 0 0 1 74 68" fill="none" stroke={p.ink} strokeWidth={1} />
              <path d="M38.5 68 A11.5 11.5 0 0 1 61.5 68" fill="none" stroke={p.ink} strokeWidth={1.3} />
            </>
          ) : null}
          {/* Left cloud */}
          <path
            d="M12 72 C12 67 16 64 20 65 C22 61 28 61 31 65 C35 65 38 68 38 72 C38 76 35 79 31 79 L17 79 C14 79 12 76 12 72 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Right cloud */}
          <path
            d="M62 72 C62 67 66 64 70 65 C72 61 78 61 81 65 C85 65 88 68 88 72 C88 76 85 79 81 79 L67 79 C64 79 62 76 62 72 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
          />
        </g>
      );

    case 'rabbit':
      return (
        <g>
          {/* Long ears */}
          <ellipse cx={40} cy={27} rx={6.5} ry={16} transform="rotate(-10 40 27)" fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={40} cy={28} rx={3} ry={10} transform="rotate(-10 40 28)" fill={p.pinkLight} />
          <ellipse cx={60} cy={27} rx={6.5} ry={16} transform="rotate(10 60 27)" fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={60} cy={28} rx={3} ry={10} transform="rotate(10 60 28)" fill={p.pinkLight} />
          {/* Fluffy tail */}
          <circle cx={72} cy={72} r={7} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Body */}
          <ellipse cx={50} cy={69} rx={19} ry={16} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Head */}
          <ellipse cx={50} cy={47} rx={18} ry={15} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Eyes, nose & cheeks */}
          <circle cx={43} cy={46} r={2.3} fill={p.ink} />
          <circle cx={57} cy={46} r={2.3} fill={p.ink} />
          <circle cx={38} cy={51} r={3} fill={p.pinkLight} />
          <circle cx={62} cy={51} r={3} fill={p.pinkLight} />
          <polygon points="47,50 53,50 50,53" fill={p.pink} stroke={p.ink} strokeWidth={1} />
          <path d="M46 55 Q50 58 54 55" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx={41} cy={83} rx={6.5} ry={4} fill={p.white} stroke={p.ink} strokeWidth={1.4} />
          <ellipse cx={59} cy={83} rx={6.5} ry={4} fill={p.white} stroke={p.ink} strokeWidth={1.4} />
        </g>
      );

    case 'sun':
      return (
        <g>
          {/* 12 rays */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <line
              key={angle}
              x1={50}
              y1={14}
              x2={50}
              y2={24}
              transform={`rotate(${angle} 50 50)`}
              stroke={p.isInkSaver ? p.ink : p.orange}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          ))}
          {/* Sun core */}
          <circle cx={50} cy={50} r={21} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Cheerful face */}
          <circle cx={43} cy={47} r={2.3} fill={p.ink} />
          <circle cx={57} cy={47} r={2.3} fill={p.ink} />
          <circle cx={38} cy={52} r={3} fill={p.orangeLight} />
          <circle cx={62} cy={52} r={3} fill={p.orangeLight} />
          <path d="M44 54 Q50 59 56 54" fill="none" stroke={p.ink} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      );

    case 'star':
      return (
        <g>
          {/* 5-point rounded star */}
          <polygon
            points="50,14 60,36 85,39 67,56 71,81 50,69 29,81 33,56 15,39 40,36"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Cute face */}
          <circle cx={43} cy={49} r={2.3} fill={p.ink} />
          <circle cx={57} cy={49} r={2.3} fill={p.ink} />
          <circle cx={38} cy={54} r={2.8} fill={p.pinkLight} />
          <circle cx={62} cy={54} r={2.8} fill={p.pinkLight} />
          <path d="M46 55 Q50 59 54 55" fill="none" stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
        </g>
      );

    case 'turtle':
      return (
        <g>
          {/* Tail */}
          <polygon points="19,63 12,67 21,69" fill={p.greenLight} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
          {/* Legs */}
          <rect x={28} y={66} width={10} height={13} rx={4} fill={p.greenLight} stroke={p.ink} strokeWidth={sw} />
          <rect x={54} y={66} width={10} height={13} rx={4} fill={p.greenLight} stroke={p.ink} strokeWidth={sw} />
          {/* Head */}
          <path
            d="M68 62 C74 60 76 50 78 46 C84 44 89 49 87 56 C85 62 77 67 68 67 Z"
            fill={p.greenLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={81} cy={51} r={2} fill={p.ink} />
          <path d="M78 57 Q82 59 85 57" fill="none" stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
          {/* Shell dome */}
          <path
            d="M19 67 C19 44 33 34 47 34 C62 34 73 45 73 67 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Shell pattern */}
          <polygon points="47,42 57,49 54,60 40,60 37,49" fill={p.yellowLight} stroke={p.ink} strokeWidth={1.3} strokeLinejoin="round" />
          {/* Shell rim */}
          <rect x={18} y={64} width={56} height={6} rx={3} fill={p.brownLight} stroke={p.ink} strokeWidth={1.4} />
        </g>
      );

    case 'tree':
      return (
        <g>
          {/* Trunk */}
          <rect x={43} y={58} width={14} height={26} rx={2} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          <path d="M43 68 L36 62" stroke={p.brown} strokeWidth={3.5} strokeLinecap="round" />
          {/* Leafy canopy */}
          <circle cx={34} cy={46} r={16} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <circle cx={66} cy={46} r={16} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <circle cx={50} cy={31} r={18} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <circle cx={50} cy={48} r={17} fill={p.green} />
          {/* Little fruit accents */}
          <circle cx={40} cy={36} r={3} fill={p.red} />
          <circle cx={60} cy={42} r={3} fill={p.red} />
          <circle cx={48} cy={52} r={3} fill={p.red} />
        </g>
      );

    case 'umbrella':
      return (
        <g>
          {/* Handle J-hook */}
          <path
            d="M50 18 L50 76 C50 83 41 85 38 80 C37 78 38 75 40 75"
            fill="none"
            stroke={p.ink}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          {/* Canopy */}
          <path
            d="M16 54 C16 32 31 22 50 22 C69 22 84 32 84 54 C78 50 71 50 66 54 C60 50 54 50 50 54 C46 50 40 50 34 54 C29 50 22 50 16 54 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Center contrasting stripe */}
          <path
            d="M50 22 C41 28 36 40 34 54 C40 50 46 50 50 54 C54 50 60 50 66 54 C64 40 59 28 50 22 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'unicorn':
      return (
        <g>
          {/* Rainbow mane */}
          <path d="M55 28 C67 28 74 36 73 48 C68 48 64 45 60 41 Z" fill={p.pink} stroke={p.ink} strokeWidth={1.4} />
          <path d="M58 40 C72 41 78 52 75 64 C68 62 63 57 59 50 Z" fill={p.purple} stroke={p.ink} strokeWidth={1.4} />
          <path d="M58 52 C70 55 74 66 70 76 C64 72 60 66 58 60 Z" fill={p.blue} stroke={p.ink} strokeWidth={1.4} />
          {/* Golden horn */}
          <polygon points="41,30 33,12 49,26" fill={p.yellow} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Ear */}
          <polygon points="48,27 56,17 59,30" fill={p.white} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Neck & head */}
          <path
            d="M36 82 L38 56 C30 57 22 54 21 47 C20 40 27 34 36 31 C45 27 57 30 61 40 C63 49 62 67 62 82 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Muzzle tint */}
          <ellipse cx={27} cy={48} rx={6.5} ry={6} fill={p.pinkLight} />
          <circle cx={26} cy={47} r={1.4} fill={p.ink} />
          {/* Eye */}
          <path d="M40 42 Q44 39 48 42" fill="none" stroke={p.ink} strokeWidth={2} strokeLinecap="round" />
          <circle cx={44} cy={48} r={3} fill={p.pinkLight} />
        </g>
      );

    case 'violin':
      return (
        <g>
          {/* Bow crossing diagonally */}
          <line x1={22} y1={74} x2={82} y2={26} stroke={p.brown} strokeWidth={2.4} strokeLinecap="round" />
          {/* Violin body tilted cleanly */}
          <g transform="rotate(28 50 52)">
            {/* Neck & scroll */}
            <rect x={47} y={12} width={6} height={26} rx={2} fill={p.brown} stroke={p.ink} strokeWidth={1.5} />
            <circle cx={50} cy={12} r={4.5} fill={p.brown} stroke={p.ink} strokeWidth={1.4} />
            {/* Pegs */}
            <line x1={43} y1={16} x2={57} y2={16} stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
            <line x1={43} y1={20} x2={57} y2={20} stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
            {/* Hourglass violin body */}
            <path
              d="M50 35 C38 35 33 43 36 51 C39 56 39 58 34 64 C29 73 36 85 50 85 C64 85 71 73 66 64 C61 58 61 56 64 51 C67 43 62 35 50 35 Z"
              fill={p.orange}
              stroke={p.ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Tailpiece & bridge */}
            <polygon points="47,73 53,73 51,83 49,83" fill={p.ink} />
            <rect x={45} y={62} width={10} height={2.5} rx={1} fill={p.cream} stroke={p.ink} strokeWidth={0.9} />
            {/* Strings */}
            <line x1={49} y1={24} x2={49} y2={73} stroke={p.cream} strokeWidth={0.9} />
            <line x1={51} y1={24} x2={51} y2={73} stroke={p.cream} strokeWidth={0.9} />
          </g>
        </g>
      );

    case 'volcano':
      return (
        <g>
          {/* Smoke cloud */}
          <circle cx={42} cy={22} r={8} fill={p.grayLight} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={54} cy={19} r={9} fill={p.grayLight} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={63} cy={25} r={6.5} fill={p.grayLight} stroke={p.ink} strokeWidth={1.3} />
          {/* Lava plume */}
          <path d="M50 36 C46 29 41 27 38 31" fill="none" stroke={p.red} strokeWidth={3} strokeLinecap="round" />
          <path d="M50 36 C54 28 60 27 63 32" fill="none" stroke={p.orange} strokeWidth={3} strokeLinecap="round" />
          {/* Mountain cone */}
          <polygon
            points="14,82 40,36 60,36 86,82"
            fill={p.brown}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Lava drip cap */}
          <path
            d="M40 36 L60 36 L65 47 C60 44 58 53 54 50 C50 47 47 56 44 50 C41 44 37 50 35 45 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'whale':
      return (
        <g>
          {/* Water spout */}
          <path d="M44 31 C44 21 38 17 34 21" fill="none" stroke={p.blue} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M46 31 C46 21 52 17 56 21" fill="none" stroke={p.blue} strokeWidth={2.6} strokeLinecap="round" />
          {/* Tail */}
          <path
            d="M72 57 C79 50 86 44 88 49 C85 55 83 58 88 63 C82 67 75 64 71 61 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Whale body */}
          <path
            d="M16 58 C16 39 32 32 49 34 C65 36 74 47 75 61 C75 70 63 75 45 75 C26 75 16 69 16 58 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Striped belly */}
          <path d="M22 65 Q44 63 65 69 C58 75 30 75 22 65 Z" fill={p.blueLight} stroke={p.ink} strokeWidth={1.2} />
          {/* Eye & happy mouth */}
          <circle cx={30} cy={53} r={2.5} fill={p.ink} />
          <path d="M18 61 Q26 65 34 61" fill="none" stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
        </g>
      );

    case 'watermelon':
      return (
        <g>
          {/* Green outer rind */}
          <path
            d="M14 42 A36 36 0 0 0 86 42 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Pale inner rind */}
          <path
            d="M19 42 A31 31 0 0 0 81 42 Z"
            fill={p.cream}
          />
          {/* Red juicy flesh */}
          <path
            d="M22 42 A28 28 0 0 0 78 42 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
          {/* Watermelon seeds */}
          <ellipse cx={36} cy={51} rx={2} ry={3.2} transform="rotate(20 36 51)" fill={p.ink} />
          <ellipse cx={50} cy={56} rx={2} ry={3.2} fill={p.ink} />
          <ellipse cx={64} cy={51} rx={2} ry={3.2} transform="rotate(-20 64 51)" fill={p.ink} />
          <ellipse cx={43} cy={61} rx={1.8} ry={2.8} transform="rotate(10 43 61)" fill={p.ink} />
          <ellipse cx={57} cy={61} rx={1.8} ry={2.8} transform="rotate(-10 57 61)" fill={p.ink} />
        </g>
      );

    case 'xylophone':
      return (
        <g>
          {/* Wooden rails */}
          <line x1={18} y1={42} x2={82} y2={48} stroke={p.brown} strokeWidth={5} strokeLinecap="round" />
          <line x1={18} y1={68} x2={82} y2={62} stroke={p.brown} strokeWidth={5} strokeLinecap="round" />
          {/* 5 rainbow tone bars */}
          <rect x={20} y={29} width={10} height={50} rx={3} fill={p.red} stroke={p.ink} strokeWidth={sw} />
          <rect x={33} y={32} width={10} height={44} rx={3} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          <rect x={46} y={35} width={10} height={38} rx={3} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          <rect x={59} y={38} width={10} height={32} rx={3} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <rect x={72} y={41} width={10} height={26} rx={3} fill={p.blue} stroke={p.ink} strokeWidth={sw} />
          {/* Pins */}
          <circle cx={25} cy={36} r={1.6} fill={p.white} />
          <circle cx={38} cy={38} r={1.6} fill={p.white} />
          <circle cx={51} cy={41} r={1.6} fill={p.white} />
          <circle cx={64} cy={43} r={1.6} fill={p.white} />
          <circle cx={77} cy={46} r={1.6} fill={p.white} />
          {/* Mallet */}
          <line x1={38} y1={24} x2={68} y2={16} stroke={p.ink} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={36} cy={24} r={4.5} fill={p.purple} stroke={p.ink} strokeWidth={1.3} />
        </g>
      );

    case 'x-ray':
      return (
        <g>
          {/* Dark x-ray film frame */}
          <rect
            x={18}
            y={18}
            width={64}
            height={64}
            rx={7}
            fill={p.isInkSaver ? p.grayLight : p.ink}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Cute fish skeleton inside x-ray */}
          {/* Skull */}
          <path
            d="M27 50 C27 40 35 35 43 38 L43 62 C35 65 27 60 27 50 Z"
            fill={p.white}
            stroke={p.isInkSaver ? p.ink : p.blueLight}
            strokeWidth={1.5}
          />
          <circle cx={34} cy={47} r={2.5} fill={p.ink} />
          {/* Spine & ribs */}
          <line x1={43} y1={50} x2={68} y2={50} stroke={p.isInkSaver ? p.ink : p.white} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={49} y1={39} x2={49} y2={61} stroke={p.isInkSaver ? p.ink : p.white} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={55} y1={41} x2={55} y2={59} stroke={p.isInkSaver ? p.ink : p.white} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={61} y1={43} x2={61} y2={57} stroke={p.isInkSaver ? p.ink : p.white} strokeWidth={2.2} strokeLinecap="round" />
          {/* Tail bones */}
          <polygon
            points="67,50 76,41 76,59"
            fill={p.white}
            stroke={p.isInkSaver ? p.ink : p.blueLight}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'yarn':
      return (
        <g>
          {/* Loose yarn tail */}
          <path
            d="M26 74 C18 79 14 73 20 68"
            fill="none"
            stroke={p.pink}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          {/* Knitting needles */}
          <line x1={24} y1={22} x2={76} y2={74} stroke={p.brown} strokeWidth={3} strokeLinecap="round" />
          <circle cx={23} cy={21} r={3.5} fill={p.yellow} stroke={p.ink} strokeWidth={1.2} />
          <line x1={76} y1={22} x2={24} y2={74} stroke={p.brown} strokeWidth={3} strokeLinecap="round" />
          <circle cx={77} cy={21} r={3.5} fill={p.yellow} stroke={p.ink} strokeWidth={1.2} />
          {/* Yarn ball */}
          <circle cx={50} cy={52} r={26} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          {/* Wrapped strand curves */}
          <path d="M29 42 Q50 32 71 42" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M25 54 Q50 44 75 54" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M32 68 Q52 57 72 64" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M39 29 Q47 52 38 75" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M56 27 Q62 50 56 76" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
        </g>
      );

    case 'yacht':
      return (
        <g>
          {/* Mast */}
          <line x1={49} y1={16} x2={49} y2={62} stroke={p.brown} strokeWidth={3} strokeLinecap="round" />
          {/* Little pennant flag */}
          <polygon points="49,16 61,20 49,24" fill={p.red} stroke={p.ink} strokeWidth={1.2} strokeLinejoin="round" />
          {/* Main sail */}
          <polygon points="51,22 77,58 51,58" fill={p.white} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Jib sail */}
          <polygon points="47,27 25,58 47,58" fill={p.yellowLight} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          {/* Hull */}
          <polygon
            points="17,61 83,61 73,77 27,77"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={21} y1={67} x2={79} y2={67} stroke={p.red} strokeWidth={2.5} />
          {/* Water wave */}
          <path d="M14 81 Q32 76 50 81 Q68 86 86 81" fill="none" stroke={p.blue} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      );

    case 'zebra':
      return (
        <g>
          {/* Mane */}
          <path d="M40 24 L46 21 L49 27 L55 24 L57 32 L42 34 Z" fill={p.ink} />
          {/* Ears */}
          <ellipse cx={37} cy={26} rx={4.5} ry={9} transform="rotate(-18 37 26)" fill={p.white} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={53} cy={26} rx={4.5} ry={9} transform="rotate(14 53 26)" fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Legs */}
          <rect x={36} y={64} width={7} height={20} rx={3} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          <rect x={63} y={64} width={7} height={20} rx={3} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Body */}
          <ellipse cx={54} cy={57} rx={22} ry={14} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Body stripes */}
          <path d="M46 44 L44 58" stroke={p.ink} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M55 43 L53 60" stroke={p.ink} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M64 45 L62 59" stroke={p.ink} strokeWidth={3.2} strokeLinecap="round" />
          {/* Tail */}
          <path d="M75 56 Q82 62 80 71" fill="none" stroke={p.ink} strokeWidth={2.4} strokeLinecap="round" />
          {/* Neck & head */}
          <path
            d="M36 53 L35 33 C35 28 45 27 49 32 L51 48 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <ellipse cx={31} cy={41} rx={12} ry={9} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Muzzle */}
          <ellipse cx={23} cy={43} rx={5.5} ry={6.5} fill={p.gray} stroke={p.ink} strokeWidth={1.3} />
          {/* Eye */}
          <circle cx={35} cy={38} r={2.2} fill={p.ink} />
        </g>
      );

    case 'zipper':
      return (
        <g>
          {/* Left & right fabric tapes */}
          <rect x={24} y={16} width={22} height={68} rx={3} fill={p.blueLight} stroke={p.ink} strokeWidth={sw} />
          <rect x={54} y={16} width={22} height={68} rx={3} fill={p.blueLight} stroke={p.ink} strokeWidth={sw} />
          {/* Closed zipper teeth below pull */}
          {[56, 62, 68, 74, 80].map((y) => (
            <rect
              key={y}
              x={44}
              y={y}
              width={12}
              height={3.5}
              rx={1}
              fill={p.yellow}
              stroke={p.ink}
              strokeWidth={1}
            />
          ))}
          {/* Open upper teeth */}
          {[22, 29, 36].map((y) => (
            <React.Fragment key={y}>
              <rect x={41} y={y} width={6} height={3.5} rx={1} fill={p.yellow} stroke={p.ink} strokeWidth={1} />
              <rect x={53} y={y} width={6} height={3.5} rx={1} fill={p.yellow} stroke={p.ink} strokeWidth={1} />
            </React.Fragment>
          ))}
          {/* Zipper slider & pull tab */}
          <rect x={43} y={42} width={14} height={13} rx={3} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          <path
            d="M46 53 L54 53 L56 68 C56 71 44 71 44 68 Z"
            fill={p.orange}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={50} cy={63} r={2.3} fill={p.white} stroke={p.ink} strokeWidth={1} />
        </g>
      );

    default:
      return null;
  }
}
