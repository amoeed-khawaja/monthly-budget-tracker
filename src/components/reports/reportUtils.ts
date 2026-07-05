import type { Record } from '../../types';

export function getCurrentMonthValue(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function filterRecordsByMonth(
  records: Record[],
  monthValue: string,
): Record[] {
  const [year, month] = monthValue.split('-').map(Number);
  if (!year || !month) return [];

  return records.filter((record) => {
    const date = new Date(record.date);
    return (
      date.getFullYear() === year && date.getMonth() + 1 === month
    );
  });
}

export function sumAmounts(records: Record[]): number {
  return records.reduce((total, record) => total + record.amount, 0);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRecordDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatMonthLabel(monthValue: string): string {
  const [year, month] = monthValue.split('-').map(Number);
  if (!year || !month) return monthValue;

  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}
