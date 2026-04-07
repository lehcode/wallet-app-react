const dayPointsCache = new Map<number, number>([
  [1, 2],
  [2, 3],
]);

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getSeasonStart(date: Date): Date {
  const year = date.getFullYear();
  const seasonStarts = [
    new Date(year, 11, 1),
    new Date(year, 8, 1),
    new Date(year, 5, 1),
    new Date(year, 2, 1),
  ];

  const targetDate = startOfDay(date);

  for (const seasonStart of seasonStarts) {
    if (seasonStart <= targetDate) {
      return seasonStart;
    }
  }

  return new Date(year - 1, 11, 1);
}

export function getDayOfSeason(date: Date): number {
  const seasonStart = getSeasonStart(date);
  const elapsedMs = startOfDay(date).getTime() - seasonStart.getTime();

  return Math.floor(elapsedMs / (24 * 60 * 60 * 1000)) + 1;
}

export function calculateDailyPoints(dayOfSeason: number): number {
  if (dayOfSeason <= 1) {
    return 2;
  }

  if (dayOfSeason === 2) {
    return 3;
  }

  for (let day = 3; day <= dayOfSeason; day += 1) {
    if (!dayPointsCache.has(day)) {
      const twoDaysAgo = dayPointsCache.get(day - 2) ?? 2;
      const previousDay = dayPointsCache.get(day - 1) ?? 3;

      dayPointsCache.set(day, twoDaysAgo + previousDay * 0.6);
    }
  }

  return dayPointsCache.get(dayOfSeason) ?? 2;
}

export function getDailyPointsForDate(date = new Date()): number {
  return calculateDailyPoints(getDayOfSeason(date));
}

export function formatDailyPoints(points: number): string {
  const roundedPoints = Math.round(points);

  if (roundedPoints >= 1000) {
    return `${Math.round(roundedPoints / 1000)}K`;
  }

  return `${roundedPoints}`;
}
