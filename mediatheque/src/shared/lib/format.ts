// Les formateurs sont créés une seule fois
const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});

const relativeFormatter = new Intl.RelativeTimeFormat("fr", {
  numeric: "auto",
});

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}

export function daysUntil(isoDate: string, today: Date = new Date()): number {
  // On compare deux dates à minuit UTC, sans tenir compte de l'heure
  const todayUtc = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  return Math.round((Date.parse(isoDate) - todayUtc) / MS_PER_DAY);
}

export function formatDueIn(isoDate: string, today: Date = new Date()): string {
  return relativeFormatter.format(daysUntil(isoDate, today), "day");
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date); // copie : la date reçue n'est pas modifiée
  result.setDate(result.getDate() + days);
  return result;
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}