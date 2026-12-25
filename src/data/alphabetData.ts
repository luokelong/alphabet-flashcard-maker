export type AlphabetLetter =
  | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M'
  | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T' | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';

export type IllustrationId =
  | 'apple' | 'airplane'
  | 'ball' | 'butterfly'
  | 'car' | 'cat'
  | 'dog' | 'duck'
  | 'elephant' | 'egg'
  | 'frog' | 'flower'
  | 'goose' | 'grapes'
  | 'house' | 'hat'
  | 'ice-cream' | 'igloo'
  | 'jellyfish' | 'jam'
  | 'kite' | 'key'
  | 'lemon' | 'leaf'
  | 'mushroom' | 'moon'
  | 'nest' | 'narwhal'
  | 'owl' | 'orange'
  | 'penguin' | 'pear'
  | 'queen' | 'quilt'
  | 'rainbow' | 'rabbit'
  | 'sun' | 'star'
  | 'turtle' | 'tree'
  | 'umbrella' | 'unicorn'
  | 'violin' | 'volcano'
  | 'whale' | 'watermelon'
  | 'xylophone' | 'x-ray'
  | 'yarn' | 'yacht'
  | 'zebra' | 'zipper';

export interface WordChoice {
  id: IllustrationId;
  word: string;
}

export interface AlphabetEntry {
  letter: AlphabetLetter;
  lower: string;
  options: [WordChoice, WordChoice];
}

export const ALPHABET_ENTRIES: AlphabetEntry[] = [
  { letter: 'A', lower: 'a', options: [{ id: 'apple', word: 'apple' }, { id: 'airplane', word: 'airplane' }] },
  { letter: 'B', lower: 'b', options: [{ id: 'ball', word: 'ball' }, { id: 'butterfly', word: 'butterfly' }] },
  { letter: 'C', lower: 'c', options: [{ id: 'car', word: 'car' }, { id: 'cat', word: 'cat' }] },
  { letter: 'D', lower: 'd', options: [{ id: 'dog', word: 'dog' }, { id: 'duck', word: 'duck' }] },
  { letter: 'E', lower: 'e', options: [{ id: 'elephant', word: 'elephant' }, { id: 'egg', word: 'egg' }] },
  { letter: 'F', lower: 'f', options: [{ id: 'frog', word: 'frog' }, { id: 'flower', word: 'flower' }] },
  { letter: 'G', lower: 'g', options: [{ id: 'goose', word: 'goose' }, { id: 'grapes', word: 'grapes' }] },
  { letter: 'H', lower: 'h', options: [{ id: 'house', word: 'house' }, { id: 'hat', word: 'hat' }] },
  { letter: 'I', lower: 'i', options: [{ id: 'ice-cream', word: 'ice cream' }, { id: 'igloo', word: 'igloo' }] },
  { letter: 'J', lower: 'j', options: [{ id: 'jellyfish', word: 'jellyfish' }, { id: 'jam', word: 'jam' }] },
  { letter: 'K', lower: 'k', options: [{ id: 'kite', word: 'kite' }, { id: 'key', word: 'key' }] },
  { letter: 'L', lower: 'l', options: [{ id: 'lemon', word: 'lemon' }, { id: 'leaf', word: 'leaf' }] },
  { letter: 'M', lower: 'm', options: [{ id: 'mushroom', word: 'mushroom' }, { id: 'moon', word: 'moon' }] },
  { letter: 'N', lower: 'n', options: [{ id: 'nest', word: 'nest' }, { id: 'narwhal', word: 'narwhal' }] },
  { letter: 'O', lower: 'o', options: [{ id: 'owl', word: 'owl' }, { id: 'orange', word: 'orange' }] },
  { letter: 'P', lower: 'p', options: [{ id: 'penguin', word: 'penguin' }, { id: 'pear', word: 'pear' }] },
  { letter: 'Q', lower: 'q', options: [{ id: 'queen', word: 'queen' }, { id: 'quilt', word: 'quilt' }] },
  { letter: 'R', lower: 'r', options: [{ id: 'rainbow', word: 'rainbow' }, { id: 'rabbit', word: 'rabbit' }] },
  { letter: 'S', lower: 's', options: [{ id: 'sun', word: 'sun' }, { id: 'star', word: 'star' }] },
  { letter: 'T', lower: 't', options: [{ id: 'turtle', word: 'turtle' }, { id: 'tree', word: 'tree' }] },
  { letter: 'U', lower: 'u', options: [{ id: 'umbrella', word: 'umbrella' }, { id: 'unicorn', word: 'unicorn' }] },
  { letter: 'V', lower: 'v', options: [{ id: 'violin', word: 'violin' }, { id: 'volcano', word: 'volcano' }] },
  { letter: 'W', lower: 'w', options: [{ id: 'whale', word: 'whale' }, { id: 'watermelon', word: 'watermelon' }] },
  { letter: 'X', lower: 'x', options: [{ id: 'xylophone', word: 'xylophone' }, { id: 'x-ray', word: 'x-ray' }] },
  { letter: 'Y', lower: 'y', options: [{ id: 'yarn', word: 'yarn' }, { id: 'yacht', word: 'yacht' }] },
  { letter: 'Z', lower: 'z', options: [{ id: 'zebra', word: 'zebra' }, { id: 'zipper', word: 'zipper' }] },
];

export const ALL_LETTERS: AlphabetLetter[] = ALPHABET_ENTRIES.map((entry) => entry.letter);

export const VOWEL_LETTERS: AlphabetLetter[] = ['A', 'E', 'I', 'O', 'U'];

export const CONSONANT_LETTERS: AlphabetLetter[] = ALL_LETTERS.filter(
  (letter) => !VOWEL_LETTERS.includes(letter)
);

export const FIRST_HALF_LETTERS: AlphabetLetter[] = ALL_LETTERS.slice(0, 13);

export const SECOND_HALF_LETTERS: AlphabetLetter[] = ALL_LETTERS.slice(13);

export type WordChoiceMap = Record<AlphabetLetter, 0 | 1>;

export function createWordChoiceMap(defaultIndex: 0 | 1 = 0): WordChoiceMap {
  return ALL_LETTERS.reduce((acc, letter) => {
    acc[letter] = defaultIndex;
    return acc;
  }, {} as WordChoiceMap);
}
