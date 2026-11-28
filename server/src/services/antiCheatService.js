export class AntiCheatService {
  /**
   * Analyzes client telemetry and response timing to generate a suspicion score and flags
   * @param {Object} telemetry Client browser metrics
   * @param {number} timeSpentSeconds Duration on the question
   * @param {number} questionDifficulty Difficulty level (1-10)
   * @param {string} submittedAnswer User response
   */
  static evaluateSubmission({
    telemetry = {},
    timeSpentSeconds = 0,
    questionDifficulty = 5,
    submittedAnswer = '',
  }) {
    const {
      tabSwitchesCount = 0,
      windowBlurCount = 0,
      pasteEventsCount = 0,
      pastedCharCount = 0,
      keystrokeCount = 0,
      fullscreenExits = 0,
    } = telemetry;

    let score = 0.0;
    const flags = [];

    // 1. Tab switching / window blur checks
    if (tabSwitchesCount >= 3) {
      score += 0.35;
      flags.push(`Excessive tab switches detected (${tabSwitchesCount} switches)`);
    } else if (tabSwitchesCount >= 1) {
      score += 0.15;
      flags.push(`Tab focus lost during active question (${tabSwitchesCount} switch)`);
    }

    if (windowBlurCount >= 4) {
      score += 0.20;
      flags.push(`Multiple window blur events (${windowBlurCount})`);
    }

    // 2. Large paste insertion check (e.g. copying from external LLM or website)
    if (pasteEventsCount > 0 && pastedCharCount > 80) {
      score += 0.40;
      flags.push(`Large external text paste detected (${pastedCharCount} characters)`);
    } else if (pasteEventsCount > 0) {
      score += 0.15;
      flags.push(`Clipboard paste event captured (${pasteEventsCount} paste)`);
    }

    // 3. Typing Cadence Anomaly: Code provided without corresponding keystrokes
    const answerLength = typeof submittedAnswer === 'string' ? submittedAnswer.trim().length : 0;
    if (answerLength > 100 && keystrokeCount < 10) {
      score += 0.45;
      flags.push('Typing cadence anomaly: Answer submitted with near-zero keystroke activity');
    }

    // 4. Inhuman response speed (Reading & solving a difficulty 7+ question in under 4 seconds)
    const minPlausibleReadingTimeSeconds = Math.max(3, questionDifficulty * 0.8);
    if (timeSpentSeconds < minPlausibleReadingTimeSeconds && answerLength > 20) {
      score += 0.30;
      flags.push(`Inhuman response speed (${timeSpentSeconds.toFixed(1)}s for difficulty ${questionDifficulty})`);
    }

    // 5. Fullscreen violation
    if (fullscreenExits > 0) {
      score += 0.20;
      flags.push(`Fullscreen mode exited ${fullscreenExits} time(s)`);
    }

    // Clamp score to [0.0, 1.0]
    const normalizedScore = Math.min(1.0, Math.max(0.0, Number(score.toFixed(2))));

    let integrityLevel = 'VERIFIED_GENUINE';
    if (normalizedScore >= 0.70) {
      integrityLevel = 'FLAGGED_HIGH_RISK';
    } else if (normalizedScore >= 0.35) {
      integrityLevel = 'NEEDS_REVIEW';
    }

    return {
      suspicionScore: normalizedScore,
      integrityLevel,
      flags,
      isClean: normalizedScore < 0.35,
    };
  }
}

