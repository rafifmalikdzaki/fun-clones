export function formatMoney(value: string): string {
  return value;
}

export function isMissingPrice(value: string): boolean {
  return value === "—" || value.trim() === "";
}

export function hourlyFromMinute(minute: string): number | undefined {
  const numeric = Number(minute.replace("$", ""));
  if (!Number.isFinite(numeric)) return undefined;
  return Math.round(numeric * 60 * 100) / 100;
}
