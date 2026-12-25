export type RuleInput = {
  target: number; // final grade you want, 0 to 100
  earned: number; // points of the final grade you already have
  remaining: number; // percent of the course still to be marked
};

export type RuleResult =
  | { status: "needed"; average: number }
  | { status: "secured" }
  | { status: "out-of-reach"; average: number }
  | { status: "finished"; met: boolean }
  | { status: "invalid"; message: string };

/** What average do I need on the remaining work to reach my target? */
export function requiredAverage({ target, earned, remaining }: RuleInput): RuleResult {
  const values = [target, earned, remaining];
  if (!values.every((v) => Number.isFinite(v) && v >= 0 && v <= 100)) {
    return { status: "invalid", message: "Use numbers from 0 to 100." };
  }
  if (earned + remaining > 100.000001) {
    return { status: "invalid", message: "Earned and remaining can't add up to more than 100." };
  }
  if (remaining === 0) return { status: "finished", met: earned >= target };
  if (earned >= target) return { status: "secured" };

  const average = ((target - earned) / remaining) * 100;
  return average > 100 ? { status: "out-of-reach", average } : { status: "needed", average };
}
