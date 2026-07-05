export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatMonthYear(year: number, month: number): string {
  const date = new Date(year, month, 1);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

export function formatTodayLong(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function monthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

export function parseMonthKey(key: string): { year: number; month: number } {
  const [yearStr, monthStr] = key.split('-');
  return {
    year: Number(yearStr),
    month: Number(monthStr) - 1,
  };
}

export function recordInMonth(
  dateStr: string,
  year: number,
  month: number,
): boolean {
  const date = new Date(dateStr);
  return date.getFullYear() === year && date.getMonth() === month;
}

export function collectMonthOptions(
  records: { date: string }[],
): { key: string; label: string }[] {
  const keys = new Set<string>();
  const now = new Date();
  keys.add(monthKey(now.getFullYear(), now.getMonth()));

  for (const record of records) {
    const date = new Date(record.date);
    keys.add(monthKey(date.getFullYear(), date.getMonth()));
  }

  return Array.from(keys)
    .sort((a, b) => b.localeCompare(a))
    .map((key) => {
      const { year, month } = parseMonthKey(key);
      return { key, label: formatMonthYear(year, month) };
    });
}
