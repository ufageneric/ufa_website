export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ufanet.com";

export const siteName = "UFA ForeScore";

export function absolute(path: string) {
  return new URL(path, siteUrl).toString();
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function isoDate(date: string | null) {
  const match = date?.match(/^([A-Z][a-z]{2})[a-z]* (?:(\d{1,2}), )?(\d{4})$/);
  if (!match) return undefined;
  const month = String(months.indexOf(match[1]) + 1).padStart(2, "0");
  return match[2] ? `${match[3]}-${month}-${match[2].padStart(2, "0")}` : `${match[3]}-${month}`;
}
