const dayNameFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
});

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "numeric",
  day: "numeric",
  year: "2-digit",
});

const detailDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function parseIsoDate(date: string): Date {
  const [yearString = "", monthString = "", dayString = ""] = date.split("-");
  const year = Number(yearString);
  const month = Number(monthString);
  const day = Number(dayString);

  return new Date(year, month - 1, day);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatTransactionDateLabel(
  date: string,
  referenceDate = new Date(),
): string {
  const transactionDate = parseIsoDate(date);
  const referenceDay = startOfDay(referenceDate);
  const transactionDay = startOfDay(transactionDate);
  const dayDifference = Math.floor(
    (referenceDay.getTime() - transactionDay.getTime()) / MS_PER_DAY,
  );

  if (dayDifference <= 0) {
    return "Today";
  }

  if (dayDifference === 1) {
    return dayNameFormatter.format(transactionDate);
  }

  if (dayDifference < 8) {
    return dayNameFormatter.format(transactionDate);
  }

  return shortDateFormatter.format(transactionDate);
}

export function formatDetailDate(date: string): string {
  return detailDateFormatter.format(parseIsoDate(date));
}
