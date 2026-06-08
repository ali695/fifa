export const timezoneOptions = [
  { label: "Local Time", timeZone: undefined },
  { label: "UK Time", timeZone: "Europe/London" },
  { label: "Central European Time", timeZone: "Europe/Berlin" },
  { label: "Eastern Time", timeZone: "America/New_York" },
  { label: "Pacific Time", timeZone: "America/Los_Angeles" },
];

export function formatKickoff(utc?: string, locale = "en-US", timeZone?: string) {
  if (!utc) return "Kickoff time unavailable";
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
    timeZoneName: "short",
  }).format(new Date(utc));
}
