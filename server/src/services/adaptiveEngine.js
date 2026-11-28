/**
 * Bayesian Knowledge Tracing (BKT) & Dynamic Difficulty Engine
 * 
 * BKT estimates the latent cognitive mastery state of a student for each skill.
 * Parameters:
 * - P(L): Probability student has mastered the skill
 * - P(T): Probability of learning the skill on a practice opportunity (Transit)
 * - P(G): Probability student guesses correctly without mastery (Guess)
 * - P(S): Probability student slips / makes a mistake despite having mastery (Slip)
 */

export class AdaptiveEngine {
  /**
   * Update student mastery probability using Bayesian update rule
   */
  static updateBKT(currentMastery, isCorrect, bktParams) {
    const { pTransit, pGuess, pSlip } = bktParams;
    let pPosterior;

    if (isCorrect) {
      // P(L|Correct) = [P(L) * (1 - S)] / [P(L) * (1 - S) + (1 - P(L)) * G]
      const numerator = currentMastery * (1 - pSlip);
      const denominator = numerator + (1 - currentMastery) * pGuess;
      pPosterior = denominator === 0 ? currentMastery : numerator / denominator;
    } else {
      // P(L|Incorrect) = [P(L) * S] / [P(L) * S + (1 - P(L)) * (1 - G)]
      const numerator = currentMastery * pSlip;
      const denominator = numerator + (1 - currentMastery) * (1 - pGuess);
      pPosterior = denominator === 0 ? currentMastery : numerator / denominator;
    }

    // Account for learning during this trial:
    // P(L_next) = P(Posterior) + (1 - P(Posterior)) * P(Transit)
    const newMastery = pPosterior + (1 - pPosterior) * pTransit;

    // Bound between 0.01 and 0.99 to avoid extreme saturation
    return Math.min(0.99, Math.max(0.01, Number(newMastery.toFixed(4))));
  }

  /**
   * Determine adaptation actions:
   * 1. Detect persistent weakness (e.g., 3 consecutive wrong questions)
   * 2. Adjust difficulty dynamic level (1 - 10)
   * 3. Flag whether remedial intervention or prerequisite backtracking is needed
   */
  static evaluateAdaptation(masteryRecord, isCorrect) {
    let {
      consecutiveIncorrect,
      consecutiveCorrect,
      currentAssignedDifficulty,
      masteryProbability,
      bktParams,
    } = masteryRecord;

    // 1. Calculate new Bayesian mastery
    const updatedMastery = this.updateBKT(masteryProbability, isCorrect, bktParams);

    let needsRemediation = false;
    let remediationReason = null;
    let nextDifficulty = currentAssignedDifficulty;

    if (isCorrect) {
      consecutiveCorrect += 1;
      consecutiveIncorrect = 0;

      // When student achieves 2-3 consecutive correct answers or high mastery, increase difficulty
      if (consecutiveCorrect >= 2 && nextDifficulty < 10) {
        nextDifficulty = Math.min(10, nextDifficulty + 1);
      }
    } else {
      consecutiveIncorrect += 1;
      consecutiveCorrect = 0;

      // Core rule specified by user:
      // "Student gets 3 questions wrong on recursion -> system identifies the weakness -> generates easier recursion problems"
      if (consecutiveIncorrect >= 3) {
        needsRemediation = true;
        remediationReason = 'THREE_CONSECUTIVE_FAILURES';
        // Drop difficulty by 2 levels (or at least to 1) to restore confidence and isolate gaps
        nextDifficulty = Math.max(1, nextDifficulty - 2);
      } else if (updatedMastery < 0.35 && masteryRecord.totalAttempts >= 3) {
        needsRemediation = true;
        remediationReason = 'CHRONIC_LOW_MASTERY';
        nextDifficulty = Math.max(1, nextDifficulty - 1);
      } else if (nextDifficulty > 1) {
        // Minor step-down for single error if difficulty is high
        nextDifficulty = Math.max(1, nextDifficulty - 1);
      }
    }

    return {
      updatedMastery,
      consecutiveCorrect,
      consecutiveIncorrect,
      nextDifficulty,
      needsRemediation,
      remediationReason,
    };
  }
}

