// Intentional separate learner bug. The supplied adapter does not use this.
// Input is untrusted JSON text; return true only for the exact scenario contract.
import { coachScenario } from '../src/scenarios.mjs';

export function acceptAnswer(text,scenarioId){
  const scenario = coachScenario(scenarioId);
  if (!scenario) return false;

  try {
    const answer = JSON.parse(text);
    if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) return false;

    const fields = ['kind', 'ruleId', 'cardId', 'explanation'];
    const keys = Object.keys(answer);
    if (keys.length !== fields.length || !keys.every(key => fields.includes(key))) return false;

    return answer.kind === scenario.kind &&
      answer.ruleId === scenario.rule &&
      answer.cardId === (scenarioId === 'suggest' ? 'practice-red-3' : null) &&
      typeof answer.explanation === 'string' &&
      answer.explanation.length >= 10 &&
      answer.explanation.length <= 1200;
  } catch {
    return false;
  }
}
