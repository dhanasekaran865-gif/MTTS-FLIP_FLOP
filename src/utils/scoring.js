export const SCORING = {
  PAIR_MATCH: 10,
  QUIZ_COMPLETION: 5,
  QUIZ_CORRECT: 5,
  MAX_TIME_BONUS: 15,
};

/**
 * Compute time bonus only when all 8 pairs are completed before timeout.
 * Grants up to 15 points proportional to remaining seconds.
 */
export function calculateTimeBonus(secondsRemaining, totalSeconds = 90) {
  if (secondsRemaining <= 0) return 0;
  return Math.round((secondsRemaining / totalSeconds) * SCORING.MAX_TIME_BONUS);
}

/**
 * Calculate matching accuracy as integer percentage (0-100).
 */
export function calculateAccuracy(matchedPairs, moves) {
  if (!moves || moves <= 0) return 0;
  return Math.min(100, Math.round((matchedPairs / moves) * 100));
}

/**
 * Return performance badge and message based on quiz score out of 3.
 */
export function getPerformanceSummary(quizCorrectCount) {
  if (quizCorrectCount === 3) {
    return {
      tier: 'MASTER',
      message: 'MICROWAVE MASTER! Excellent memory and knowledge!',
      accent: 'cyan',
    };
  }
  if (quizCorrectCount === 2) {
    return {
      tier: 'EXPLORER',
      message: 'COMMUNICATION EXPLORER! Great job!',
      accent: 'blue',
    };
  }
  return {
    tier: 'CADET',
    message: 'MISSION ACCOMPLISHED! Keep exploring and learning!',
    accent: 'emerald',
  };
}
