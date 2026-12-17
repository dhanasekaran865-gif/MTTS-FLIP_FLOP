import { COMPONENTS } from '../data/components';
import { QUESTION_BANK } from '../data/questions';
import { shuffleArray } from './shuffle';

export const GAME_CONFIG = {
  TOTAL_PAIRS: 8,
  TOTAL_CARDS: 16,
  TIMER_SECONDS: 90,
  QUIZ_QUESTION_COUNT: 3,
  MISMATCH_DELAY_MS: 850,
  MATCH_HIGHLIGHT_MS: 320,
};

/**
 * Build a shuffled 16-card deck where every component appears exactly twice,
 * using the same recognizable component photograph for both matching cards.
 */
export function createShuffledDeck() {
  const rawCards = COMPONENTS.flatMap((component) =>
    [1, 2].map((copyIndex) => ({
      uid: `${component.id}-${copyIndex}`,
      componentId: component.id,
      copyIndex,
      imageUrl: component.image,
      altText: component.shortName,
    }))
  );

  return shuffleArray(rawCards);
}

/**
 * Pick exactly 3 beginner-friendly quiz questions from the components
 * encountered during the game, ensuring 3 distinct components are tested.
 */
export function selectQuizQuestions(encounteredComponentIds) {
  const uniqueIds = Array.from(new Set(encounteredComponentIds));
  const chosenComponents = shuffleArray(uniqueIds).slice(0, GAME_CONFIG.QUIZ_QUESTION_COUNT);

  const selected = [];
  for (const compId of chosenComponents) {
    const candidates = QUESTION_BANK.filter((q) => q.componentId === compId);
    if (candidates.length > 0) {
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      selected.push(picked);
    }
  }

  // Fallback safeguard in case fewer than 3 unique component IDs were passed
  if (selected.length < GAME_CONFIG.QUIZ_QUESTION_COUNT) {
    const usedIds = new Set(selected.map((q) => q.id));
    const remaining = shuffleArray(QUESTION_BANK.filter((q) => !usedIds.has(q.id)));
    while (selected.length < GAME_CONFIG.QUIZ_QUESTION_COUNT && remaining.length > 0) {
      selected.push(remaining.shift());
    }
  }

  return selected;
}
