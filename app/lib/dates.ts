const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseYM(ym: string, now: Date): { y: number; m: number } {
  if (ym === "present") return { y: now.getUTCFullYear(), m: now.getUTCMonth() };
  const [y, m] = ym.split("-").map(Number);
  return { y, m: m - 1 };
}

/** "2026-06" → "Jun 2026"; "present" → "now". */
export function formatYM(ym: string): string {
  if (ym === "present") return "now";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** LinkedIn-style inclusive duration: Jun → Dec is "7 mos", May 2025 → May 2026 is "1 yr 1 mo". */
export function durationLabel(from: string, to: string, now = new Date()): string {
  const a = parseYM(from, now);
  const b = parseYM(to, now);
  const total = (b.y - a.y) * 12 + (b.m - a.m) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** "2026-11-09" → "Nov 2026". */
export function formatMonth(date: string): string {
  const [y, m] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
