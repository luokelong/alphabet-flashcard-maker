import React from 'react';
import type { IllustrationPalette } from './palette';

export function renderIllustrationAM(
  id: string,
  p: IllustrationPalette
): React.ReactNode | null {
  const sw = p.isInkSaver ? 2 : 1.7;

  switch (id) {
    case 'apple':
      return (
        <g>
          {/* Stem */}
          <path
            d="M50 28 C50 20 53 15 57 13"
            fill="none"
            stroke={p.isInkSaver ? p.ink : p.brown}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          {/* Leaf */}
          <path
            d="M52 24 C58 14 71 14 73 21 C68 27 58 28 52 24 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <line x1={54} y1={23} x2={68} y2={20} stroke={p.ink} strokeWidth={1.1} strokeLinecap="round" />
          {/* Apple body */}
          <path
            d="M50 31 C40 25 22 30 20 49 C18 69 31 86 44 85 C47 85 49 83 50 83 C51 83 53 85 56 85 C69 86 82 69 80 49 C78 30 60 25 50 31 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Gloss highlight */}
          <path
            d="M32 42 C29 47 28 53 30 59"
            fill="none"
            stroke={p.white}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <circle cx={34} cy={36} r={1.8} fill={p.white} />
        </g>
      );

    case 'airplane':
      return (
        <g>
          {/* Back wing */}
          <polygon
            points="44,44 62,24 70,26 58,44"
            fill={p.blueLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Tail fin */}
          <polygon
            points="16,46 12,30 24,30 30,45"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Fuselage */}
          <path
            d="M15 51 C15 44 26 42 42 42 L72 42 C82 42 89 47 89 52 C89 57 82 60 72 60 L34 60 C22 60 15 56 15 51 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Cockpit & windows */}
          <path
            d="M72 44 L80 44 C84 44 86 47 86 50 L72 50 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={1.3}
          />
          <circle cx={38} cy={49} r={3} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
          <circle cx={49} cy={49} r={3} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
          <circle cx={60} cy={49} r={3} fill={p.white} stroke={p.ink} strokeWidth={1.2} />
          {/* Front wing */}
          <polygon
            points="40,54 58,77 67,75 56,54"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Cloud puffs */}
          <path
            d="M18 75 C18 71 22 69 26 70 C28 67 34 67 36 71 C39 71 41 73 41 76 C41 78 39 80 36 80 L21 80 C19 80 18 78 18 75 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={1.3}
          />
        </g>
      );

    case 'ball':
      return (
        <g>
          {/* Beach ball base */}
          <circle cx={50} cy={50} r={35} fill={p.white} stroke={p.ink} strokeWidth={sw} />
          {/* Red top wedge */}
          <path
            d="M50 50 L28 23 A35 35 0 0 1 68 20 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          {/* Yellow right wedge */}
          <path
            d="M50 50 L84 42 A35 35 0 0 1 65 82 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          {/* Blue left wedge */}
          <path
            d="M50 50 L36 82 A35 35 0 0 1 16 42 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          {/* Outer rim refresh */}
          <circle cx={50} cy={50} r={35} fill="none" stroke={p.ink} strokeWidth={sw} />
          {/* Center button */}
          <circle cx={50} cy={50} r={7.5} fill={p.white} stroke={p.ink} strokeWidth={sw} />
        </g>
      );

    case 'butterfly':
      return (
        <g>
          {/* Upper wings */}
          <path
            d="M48 48 C37 22 14 20 14 38 C14 52 32 56 48 52 Z"
            fill={p.pink}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M52 48 C63 22 86 20 86 38 C86 52 68 56 52 52 Z"
            fill={p.pink}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Lower wings */}
          <path
            d="M48 54 C32 55 18 65 24 76 C29 84 45 76 48 60 Z"
            fill={p.purple}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M52 54 C68 55 82 65 76 76 C71 84 55 76 52 60 Z"
            fill={p.purple}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Wing spots */}
          <circle cx={29} cy={38} r={5.5} fill={p.yellow} stroke={p.ink} strokeWidth={1.2} />
          <circle cx={71} cy={38} r={5.5} fill={p.yellow} stroke={p.ink} strokeWidth={1.2} />
          <circle cx={33} cy={68} r={3.5} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.1} />
          <circle cx={67} cy={68} r={3.5} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.1} />
          {/* Antennae */}
          <path d="M47 33 C43 24 38 22 36 24" fill="none" stroke={p.ink} strokeWidth={1.6} strokeLinecap="round" />
          <path d="M53 33 C57 24 62 22 64 24" fill="none" stroke={p.ink} strokeWidth={1.6} strokeLinecap="round" />
          <circle cx={36} cy={24} r={2} fill={p.ink} />
          <circle cx={64} cy={24} r={2} fill={p.ink} />
          {/* Body */}
          <ellipse cx={50} cy={55} rx={4.5} ry={20} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          <circle cx={50} cy={34} r={5} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
        </g>
      );

    case 'car':
      return (
        <g>
          {/* Roof dome */}
          <path
            d="M27 52 C31 32 42 27 52 27 C64 27 72 34 76 52 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Windows */}
          <path
            d="M34 50 C37 37 44 33 50 33 L50 50 Z"
            fill={p.blueLight}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          <path
            d="M54 33 C62 33 67 39 70 50 L54 50 Z"
            fill={p.blueLight}
            stroke={p.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          {/* Car lower body */}
          <path
            d="M12 63 C12 54 18 50 28 50 L74 50 C84 50 88 55 88 63 L88 69 C88 71 86 73 83 73 L17 73 C14 73 12 71 12 69 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Headlight & bumper */}
          <rect x={12} y={58} width={6} height={5} rx={2} fill={p.yellow} stroke={p.ink} strokeWidth={1.2} />
          <rect x={83} y={59} width={5} height={4} rx={1.5} fill={p.orange} stroke={p.ink} strokeWidth={1.2} />
          {/* Door handle */}
          <line x1={46} y1={57} x2={52} y2={57} stroke={p.ink} strokeWidth={1.8} strokeLinecap="round" />
          {/* Wheels */}
          <circle cx={30} cy={72} r={10} fill={p.isInkSaver ? p.white : p.ink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={30} cy={72} r={4.5} fill={p.grayLight} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={70} cy={72} r={10} fill={p.isInkSaver ? p.white : p.ink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={70} cy={72} r={4.5} fill={p.grayLight} stroke={p.ink} strokeWidth={1.3} />
        </g>
      );

    case 'cat':
      return (
        <g>
          {/* Tail */}
          <path
            d="M72 72 C84 72 88 60 82 50 C78 44 74 48 76 53"
            fill="none"
            stroke={p.orange}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M72 72 C84 72 88 60 82 50 C78 44 74 48 76 53"
            fill="none"
            stroke={p.ink}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          {/* Body */}
          <ellipse cx={50} cy={67} rx={21} ry={18} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={50} cy={70} rx={11} ry={11} fill={p.cream} />
          {/* Ears */}
          <polygon points="31,38 27,18 44,28" fill={p.orange} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="69,38 73,18 56,28" fill={p.orange} stroke={p.ink} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="33,34 31,23 40,29" fill={p.pinkLight} />
          <polygon points="67,34 69,23 60,29" fill={p.pinkLight} />
          {/* Head */}
          <ellipse cx={50} cy={41} rx={22} ry={17} fill={p.orange} stroke={p.ink} strokeWidth={sw} />
          {/* Forehead stripes */}
          <line x1={46} y1={26} x2={46} y2={31} stroke={p.brown} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={50} y1={25} x2={50} y2={31} stroke={p.brown} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={54} y1={26} x2={54} y2={31} stroke={p.brown} strokeWidth={1.8} strokeLinecap="round" />
          {/* Eyes & nose */}
          <circle cx={42} cy={40} r={2.5} fill={p.ink} />
          <circle cx={58} cy={40} r={2.5} fill={p.ink} />
          <polygon points="47,45 53,45 50,48" fill={p.pink} stroke={p.ink} strokeWidth={1} />
          <path d="M45 50 Q50 53 55 50" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          {/* Whiskers */}
          <line x1={22} y1={42} x2={34} y2={44} stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={22} y1={47} x2={34} y2={47} stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={78} y1={42} x2={66} y2={44} stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={78} y1={47} x2={66} y2={47} stroke={p.ink} strokeWidth={1.2} strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx={41} cy={83} rx={6} ry={4} fill={p.cream} stroke={p.ink} strokeWidth={1.4} />
          <ellipse cx={59} cy={83} rx={6} ry={4} fill={p.cream} stroke={p.ink} strokeWidth={1.4} />
        </g>
      );

    case 'dog':
      return (
        <g>
          {/* Tail */}
          <path
            d="M72 52 C80 44 82 34 78 27"
            fill="none"
            stroke={p.brown}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M72 52 C80 44 82 34 78 27"
            fill="none"
            stroke={p.ink}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          {/* Back legs */}
          <rect x={60} y={63} width={8} height={21} rx={4} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          <rect x={36} y={63} width={8} height={21} rx={4} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Body */}
          <ellipse cx={55} cy={58} rx={22} ry={14} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Saddle patch */}
          <path
            d="M44 45 C52 44 65 45 71 53 C64 59 50 61 44 55 Z"
            fill={p.brown}
            stroke={p.ink}
            strokeWidth={1.2}
          />
          {/* Front legs */}
          <rect x={42} y={65} width={8} height={20} rx={4} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          <rect x={67} y={65} width={8} height={20} rx={4} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Head */}
          <ellipse cx={34} cy={36} rx={15} ry={14} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          {/* Snout */}
          <ellipse cx={23} cy={41} rx={9} ry={7} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Floppy ear */}
          <ellipse cx={43} cy={42} rx={6.5} ry={12} fill={p.brownLight} stroke={p.ink} strokeWidth={sw} />
          {/* Eye & nose */}
          <circle cx={31} cy={33} r={2.3} fill={p.ink} />
          <ellipse cx={16} cy={39} rx={3.2} ry={2.4} fill={p.ink} />
          <path d="M20 44 Q24 47 28 44" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
          {/* Collar */}
          <path d="M35 49 L47 52" stroke={p.red} strokeWidth={4} strokeLinecap="round" />
        </g>
      );

    case 'duck':
      return (
        <g>
          {/* Water ripple */}
          <path d="M18 82 Q34 78 50 82 Q66 86 82 82" fill="none" stroke={p.blue} strokeWidth={2.4} strokeLinecap="round" />
          {/* Body */}
          <path
            d="M24 58 C24 46 38 45 52 46 C66 47 78 42 82 40 C83 56 76 76 52 76 C30 76 24 68 24 58 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Wing */}
          <path
            d="M42 54 C54 52 68 55 70 62 C63 69 47 68 42 59 Z"
            fill={p.yellowLight}
            stroke={p.ink}
            strokeWidth={1.4}
            strokeLinejoin="round"
          />
          {/* Head */}
          <circle cx={35} cy={35} r={14} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Beak */}
          <path
            d="M21 35 C13 35 12 41 19 42 L25 42 Z"
            fill={p.orange}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Eye & cheek */}
          <circle cx={31} cy={32} r={2.4} fill={p.ink} />
          <circle cx={36} cy={38} r={2.8} fill={p.pinkLight} />
        </g>
      );

    case 'elephant':
      return (
        <g>
          {/* Big ears */}
          <ellipse cx={24} cy={43} rx={15} ry={18} fill={p.gray} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={25} cy={44} rx={9} ry={12} fill={p.pinkLight} />
          <ellipse cx={76} cy={43} rx={15} ry={18} fill={p.gray} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={75} cy={44} rx={9} ry={12} fill={p.pinkLight} />
          {/* Seated body */}
          <ellipse cx={50} cy={67} rx={21} ry={17} fill={p.gray} stroke={p.ink} strokeWidth={sw} />
          {/* Feet */}
          <ellipse cx={32} cy={77} rx={9} ry={8} fill={p.grayLight} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={68} cy={77} rx={9} ry={8} fill={p.grayLight} stroke={p.ink} strokeWidth={sw} />
          <circle cx={32} cy={78} r={4.5} fill={p.gray} />
          <circle cx={68} cy={78} r={4.5} fill={p.gray} />
          {/* Head */}
          <circle cx={50} cy={42} r={20} fill={p.gray} stroke={p.ink} strokeWidth={sw} />
          {/* Eyes & cheeks */}
          <circle cx={42} cy={40} r={2.5} fill={p.ink} />
          <circle cx={58} cy={40} r={2.5} fill={p.ink} />
          <circle cx={36} cy={46} r={3.5} fill={p.pinkLight} />
          <circle cx={64} cy={46} r={3.5} fill={p.pinkLight} />
          {/* Trunk */}
          <path
            d="M46 46 C46 58 46 65 53 66 C58 67 60 63 58 59 C55 59 54 61 53 60 C52 57 54 51 54 46"
            fill={p.gray}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'egg':
      return (
        <g>
          {/* Subtle nest base shadow */}
          <ellipse cx={50} cy={84} rx={24} ry={5} fill={p.grayLight} />
          {/* Egg body */}
          <path
            d="M50 16 C33 16 23 41 23 60 C23 76 35 84 50 84 C65 84 77 76 77 60 C77 41 67 16 50 16 Z"
            fill={p.cream}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Decorative speckles */}
          <circle cx={38} cy={44} r={3.5} fill={p.yellow} />
          <circle cx={60} cy={38} r={2.8} fill={p.pinkLight} />
          <circle cx={63} cy={58} r={4} fill={p.blueLight} />
          <circle cx={40} cy={67} r={3} fill={p.greenLight} />
          <circle cx={52} cy={72} r={2.4} fill={p.orangeLight} />
          {/* Cute smile */}
          <circle cx={43} cy={52} r={2} fill={p.ink} />
          <circle cx={57} cy={52} r={2} fill={p.ink} />
          <path d="M46 57 Q50 61 54 57" fill="none" stroke={p.ink} strokeWidth={1.5} strokeLinecap="round" />
        </g>
      );

    case 'frog':
      return (
        <g>
          {/* Back legs */}
          <ellipse cx={27} cy={69} rx={12} ry={11} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={73} cy={69} rx={12} ry={11} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          {/* Body */}
          <ellipse cx={50} cy={66} rx={21} ry={17} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <ellipse cx={50} cy={68} rx={13} ry={11} fill={p.yellowLight} />
          {/* Front legs */}
          <path d="M38 66 L36 82 L30 83" fill="none" stroke={p.ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M62 66 L64 82 L70 83" fill="none" stroke={p.ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          {/* Eye bumps */}
          <circle cx={35} cy={30} r={9.5} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <circle cx={65} cy={30} r={9.5} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          {/* Head */}
          <ellipse cx={50} cy={43} rx={24} ry={16} fill={p.green} stroke={p.ink} strokeWidth={sw} />
          {/* Eyes */}
          <circle cx={35} cy={30} r={5.5} fill={p.white} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={65} cy={30} r={5.5} fill={p.white} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={35} cy={30} r={2.8} fill={p.ink} />
          <circle cx={65} cy={30} r={2.8} fill={p.ink} />
          {/* Rosy cheeks & smile */}
          <circle cx={33} cy={45} r={3.5} fill={p.pinkLight} />
          <circle cx={67} cy={45} r={3.5} fill={p.pinkLight} />
          <path d="M38 46 Q50 54 62 46" fill="none" stroke={p.ink} strokeWidth={1.7} strokeLinecap="round" />
        </g>
      );

    case 'flower':
      return (
        <g>
          {/* Stem & leaves */}
          <path d="M50 56 L50 86" stroke={p.green} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M50 56 L50 86" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M50 74 C38 72 32 66 33 61 C41 61 48 66 50 74 Z" fill={p.green} stroke={p.ink} strokeWidth={sw} />
          <path d="M50 70 C62 68 68 62 67 57 C59 57 52 62 50 70 Z" fill={p.green} stroke={p.ink} strokeWidth={sw} />
          {/* Petals */}
          <circle cx={50} cy={22} r={11} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={66} cy={32} r={11} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={60} cy={50} r={11} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={40} cy={50} r={11} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          <circle cx={34} cy={32} r={11} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          {/* Flower center */}
          <circle cx={50} cy={38} r={11.5} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          <circle cx={46} cy={36} r={1.6} fill={p.ink} />
          <circle cx={54} cy={36} r={1.6} fill={p.ink} />
          <path d="M46 41 Q50 44 54 41" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        </g>
      );

    case 'goose':
      return (
        <g>
          {/* Legs & webbed feet */}
          <line x1={46} y1={68} x2={44} y2={82} stroke={p.orange} strokeWidth={3.2} strokeLinecap="round" />
          <line x1={57} y1={68} x2={59} y2={82} stroke={p.orange} strokeWidth={3.2} strokeLinecap="round" />
          <polygon points="38,83 49,83 44,79" fill={p.orange} stroke={p.ink} strokeWidth={1.2} />
          <polygon points="54,83 66,83 59,79" fill={p.orange} stroke={p.ink} strokeWidth={1.2} />
          {/* Body + long neck */}
          <path
            d="M20 55 C24 68 38 72 54 71 C69 70 72 57 68 47 C64 38 64 28 69 24 C73 21 75 18 71 15 C66 12 58 15 56 22 C54 31 54 41 48 47 C38 51 28 50 20 55 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Wing contour */}
          <path
            d="M32 56 C41 53 53 55 58 62 C50 67 38 66 32 59 Z"
            fill={p.grayLight}
            stroke={p.ink}
            strokeWidth={1.3}
          />
          {/* Beak & eye */}
          <polygon points="73,19 85,22 73,25" fill={p.orange} stroke={p.ink} strokeWidth={1.4} strokeLinejoin="round" />
          <circle cx={66} cy={19} r={2} fill={p.ink} />
        </g>
      );

    case 'grapes':
      return (
        <g>
          {/* Stem & leaf */}
          <path d="M50 24 L50 14" stroke={p.brown} strokeWidth={3} strokeLinecap="round" />
          <path
            d="M50 20 C58 13 70 15 70 23 C63 27 54 25 50 20 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Grape cluster rows */}
          <circle cx={35} cy={35} r={9.5} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={50} cy={35} r={9.5} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={65} cy={35} r={9.5} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={42} cy={49} r={9.5} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={58} cy={49} r={9.5} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={43} cy={63} r={9} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={57} cy={63} r={9} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          <circle cx={50} cy={76} r={9} fill={p.purple} stroke={p.ink} strokeWidth={sw} />
          {/* Tiny shine dots */}
          <circle cx={32} cy={32} r={2} fill={p.purpleLight} />
          <circle cx={47} cy={32} r={2} fill={p.purpleLight} />
          <circle cx={39} cy={46} r={2} fill={p.purpleLight} />
          <circle cx={47} cy={73} r={2} fill={p.purpleLight} />
        </g>
      );

    case 'house':
      return (
        <g>
          {/* Chimney */}
          <rect x={64} y={22} width={10} height={20} rx={1.5} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          {/* Main wall */}
          <rect x={21} y={45} width={58} height={38} rx={2} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Roof */}
          <polygon
            points="14,48 50,18 86,48"
            fill={p.brownLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Door */}
          <rect x={43} y={59} width={14} height={24} rx={2} fill={p.brown} stroke={p.ink} strokeWidth={sw} />
          <circle cx={53} cy={72} r={1.6} fill={p.yellow} />
          {/* Windows */}
          <rect x={27} y={54} width={11} height={11} rx={1.5} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.4} />
          <line x1={32.5} y1={54} x2={32.5} y2={65} stroke={p.ink} strokeWidth={1} />
          <line x1={27} y1={59.5} x2={38} y2={59.5} stroke={p.ink} strokeWidth={1} />
          <rect x={62} y={54} width={11} height={11} rx={1.5} fill={p.yellowLight} stroke={p.ink} strokeWidth={1.4} />
          <line x1={67.5} y1={54} x2={67.5} y2={65} stroke={p.ink} strokeWidth={1} />
          <line x1={62} y1={59.5} x2={73} y2={59.5} stroke={p.ink} strokeWidth={1} />
          {/* Attic circular window */}
          <circle cx={50} cy={36} r={5} fill={p.blueLight} stroke={p.ink} strokeWidth={1.3} />
        </g>
      );

    case 'hat':
      return (
        <g>
          {/* Wide sun-hat brim */}
          <ellipse cx={50} cy={66} rx={38} ry={13} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Hat crown */}
          <path
            d="M27 62 C27 36 35 25 50 25 C65 25 73 36 73 62 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Ribbon band */}
          <path
            d="M27 56 Q50 63 73 56 L73 63 Q50 70 27 63 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={1.4}
          />
          {/* Ribbon bow */}
          <ellipse cx={67} cy={59} rx={6} ry={4} fill={p.red} stroke={p.ink} strokeWidth={1.3} />
          <circle cx={63} cy={59} r={2.5} fill={p.redLight} stroke={p.ink} strokeWidth={1.1} />
        </g>
      );

    case 'ice-cream':
      return (
        <g>
          {/* Waffle cone */}
          <polygon
            points="35,51 65,51 50,88"
            fill={p.brownLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Waffle grid lines */}
          <line x1={41} y1={55} x2={55} y2={74} stroke={p.brown} strokeWidth={1.2} />
          <line x1={59} y1={55} x2={45} y2={74} stroke={p.brown} strokeWidth={1.2} />
          <line x1={39} y1={60} x2={61} y2={60} stroke={p.brown} strokeWidth={1.1} />
          {/* Bottom pink scoop */}
          <circle cx={50} cy={43} r={16} fill={p.pink} stroke={p.ink} strokeWidth={sw} />
          {/* Top yellow scoop */}
          <circle cx={50} cy={27} r={13} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Cherry on top */}
          <circle cx={50} cy={14} r={4} fill={p.red} stroke={p.ink} strokeWidth={1.3} />
          {/* Sprinkles */}
          <line x1={43} y1={24} x2={46} y2={26} stroke={p.red} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={54} y1={23} x2={57} y2={25} stroke={p.blue} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={49} y1={31} x2={53} y2={31} stroke={p.green} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      );

    case 'igloo':
      return (
        <g>
          {/* Snow ground */}
          <ellipse cx={50} cy={76} rx={39} ry={7} fill={p.blueLight} stroke={p.ink} strokeWidth={1.3} />
          {/* Main dome */}
          <path
            d="M17 74 A33 34 0 0 1 83 74 Z"
            fill={p.white}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Ice block courses */}
          <path d="M22 58 Q50 54 78 58" fill="none" stroke={p.blue} strokeWidth={1.4} />
          <path d="M31 46 Q50 43 69 46" fill="none" stroke={p.blue} strokeWidth={1.4} />
          <line x1={50} y1={40} x2={50} y2={56} stroke={p.blue} strokeWidth={1.3} />
          <line x1={34} y1={56} x2={34} y2={74} stroke={p.blue} strokeWidth={1.3} />
          <line x1={66} y1={56} x2={66} y2={74} stroke={p.blue} strokeWidth={1.3} />
          {/* Entrance arch */}
          <path
            d="M39 74 L39 61 A11 11 0 0 1 61 61 L61 74 Z"
            fill={p.blueLight}
            stroke={p.ink}
            strokeWidth={sw}
          />
          <path
            d="M43 74 L43 63 A7 7 0 0 1 57 63 L57 74 Z"
            fill={p.blue}
            stroke={p.ink}
            strokeWidth={1.3}
          />
        </g>
      );

    case 'jellyfish':
      return (
        <g>
          {/* Flowing tentacles */}
          <path d="M34 52 C30 64 38 72 34 85" fill="none" stroke={p.purple} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M44 52 C42 66 49 74 45 87" fill="none" stroke={p.pink} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M56 52 C59 66 52 74 56 87" fill="none" stroke={p.purple} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M66 52 C70 64 62 72 66 85" fill="none" stroke={p.pink} strokeWidth={3.2} strokeLinecap="round" />
          {/* Bell dome */}
          <path
            d="M24 49 C24 26 35 17 50 17 C65 17 76 26 76 49 C70 53 63 53 58 49 C54 53 46 53 42 49 C37 53 30 53 24 49 Z"
            fill={p.purple}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Spots */}
          <circle cx={38} cy={30} r={4} fill={p.purpleLight} />
          <circle cx={60} cy={29} r={3} fill={p.purpleLight} />
          {/* Cute eyes & smile */}
          <circle cx={43} cy={40} r={2.2} fill={p.ink} />
          <circle cx={57} cy={40} r={2.2} fill={p.ink} />
          <path d="M46 44 Q50 47 54 44" fill="none" stroke={p.ink} strokeWidth={1.4} strokeLinecap="round" />
        </g>
      );

    case 'jam':
      return (
        <g>
          {/* Jar glass body */}
          <rect x={27} y={32} width={46} height={50} rx={10} fill={p.red} stroke={p.ink} strokeWidth={sw} />
          {/* Jar neck */}
          <rect x={33} y={24} width={34} height={9} rx={2} fill={p.cream} stroke={p.ink} strokeWidth={sw} />
          {/* Lid cloth cover */}
          <path
            d="M28 24 C28 17 34 14 50 14 C66 14 72 17 72 24 C67 27 62 24 57 27 C52 24 48 24 43 27 C38 24 33 27 28 24 Z"
            fill={p.pinkLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Label */}
          <rect x={34} y={44} width={32} height={24} rx={4} fill={p.cream} stroke={p.ink} strokeWidth={1.4} />
          {/* Berry icon on label */}
          <circle cx={50} cy={57} r={6} fill={p.red} stroke={p.ink} strokeWidth={1.2} />
          <path d="M47 51 L50 48 L53 51" fill="none" stroke={p.green} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case 'kite':
      return (
        <g>
          {/* Curved tail string */}
          <path
            d="M47 64 C52 74 63 82 78 78"
            fill="none"
            stroke={p.ink}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          {/* Tail bows */}
          <polygon points="56,74 62,70 62,78" fill={p.yellow} stroke={p.ink} strokeWidth={1.1} />
          <polygon points="68,80 74,76 74,84" fill={p.pink} stroke={p.ink} strokeWidth={1.1} />
          {/* Diamond kite body */}
          <polygon
            points="44,14 68,40 46,66 22,40"
            fill={p.blueLight}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Colored quadrants */}
          <polygon points="44,14 68,40 45,40" fill={p.blue} stroke={p.ink} strokeWidth={1.2} />
          <polygon points="45,40 22,40 46,66" fill={p.yellowLight} stroke={p.ink} strokeWidth={1.2} />
          {/* Cross spars */}
          <line x1={44} y1={14} x2={46} y2={66} stroke={p.ink} strokeWidth={1.4} />
          <line x1={22} y1={40} x2={68} y2={40} stroke={p.ink} strokeWidth={1.4} />
        </g>
      );

    case 'key':
      return (
        <g>
          {/* Key shaft */}
          <rect x={44} y={45} width={41} height={10} rx={4} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Key teeth */}
          <rect x={63} y={55} width={7} height={12} rx={1.5} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          <rect x={74} y={55} width={7} height={16} rx={1.5} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          {/* Key bow (handle) */}
          <circle cx={33} cy={50} r={18} fill={p.yellow} stroke={p.ink} strokeWidth={sw} />
          <circle cx={30} cy={50} r={7.5} fill={p.white} stroke={p.ink} strokeWidth={sw} />
        </g>
      );

    case 'lemon':
      return (
        <g>
          {/* Leaf & stem */}
          <path d="M56 29 C60 22 65 18 70 17" fill="none" stroke={p.brown} strokeWidth={2.5} strokeLinecap="round" />
          <path
            d="M58 27 C67 19 80 23 80 32 C72 37 62 35 58 27 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Lemon body */}
          <path
            d="M20 56 C18 46 28 33 44 29 C60 25 76 32 79 44 C82 56 71 71 54 75 C37 79 22 68 20 56 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
          />
          {/* Highlight & pores */}
          <path d="M34 40 C40 36 48 35 54 36" fill="none" stroke={p.white} strokeWidth={3} strokeLinecap="round" />
          <circle cx={60} cy={56} r={1.4} fill={p.orange} />
          <circle cx={65} cy={51} r={1.4} fill={p.orange} />
          <circle cx={56} cy={62} r={1.4} fill={p.orange} />
        </g>
      );

    case 'leaf':
      return (
        <g>
          {/* Leaf blade */}
          <path
            d="M24 76 C18 48 34 22 76 18 C78 58 56 80 24 76 Z"
            fill={p.green}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Stem & midrib */}
          <path d="M18 82 C34 66 50 48 68 28" fill="none" stroke={p.ink} strokeWidth={2.2} strokeLinecap="round" />
          {/* Side veins */}
          <line x1={38} y1={62} x2={34} y2={48} stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={38} y1={62} x2={52} y2={64} stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={51} y1={48} x2={47} y2={35} stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={51} y1={48} x2={64} y2={50} stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        </g>
      );

    case 'mushroom':
      return (
        <g>
          {/* Stalk */}
          <path
            d="M41 51 L39 80 C39 84 44 86 50 86 C56 86 61 84 61 80 L59 51 Z"
            fill={p.cream}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Underside gills */}
          <ellipse cx={50} cy={52} rx={30} ry={7} fill={p.brownLight} stroke={p.ink} strokeWidth={1.3} />
          {/* Cap */}
          <path
            d="M17 51 C17 28 32 17 50 17 C68 17 83 28 83 51 C66 55 34 55 17 51 Z"
            fill={p.red}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* White polka dots */}
          <circle cx={34} cy={35} r={5.5} fill={p.white} />
          <circle cx={53} cy={27} r={5} fill={p.white} />
          <circle cx={68} cy={39} r={5} fill={p.white} />
          <circle cx={48} cy={43} r={4} fill={p.white} />
          <circle cx={26} cy={45} r={3} fill={p.white} />
        </g>
      );

    case 'moon':
      return (
        <g>
          {/* Crescent moon */}
          <path
            d="M59 18 C36 20 20 39 24 61 C28 80 48 90 67 82 C72 80 76 77 79 73 C61 77 44 65 43 47 C42 35 49 24 59 18 Z"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Craters */}
          <circle cx={35} cy={52} r={3.5} fill={p.yellowLight} />
          <circle cx={43} cy={69} r={2.8} fill={p.yellowLight} />
          {/* Companion stars */}
          <polygon
            points="71,22 73,28 79,28 74,32 76,38 71,34 66,38 68,32 63,28 69,28"
            fill={p.yellow}
            stroke={p.ink}
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
          <circle cx={62} cy={46} r={2.5} fill={p.yellow} stroke={p.ink} strokeWidth={1.1} />
        </g>
      );

    default:
      return null;
  }
}
