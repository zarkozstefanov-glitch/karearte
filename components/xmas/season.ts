/** The Christmas decorations show from 1 December to 7 January (Sofia time). */
export function isXmas(now = new Date()): boolean {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Sofia", month: "numeric", day: "numeric" }).formatToParts(now);
  const m = Number(p.find((x) => x.type === "month")?.value);
  const d = Number(p.find((x) => x.type === "day")?.value);
  return m === 12 || (m === 1 && d <= 7);
}
