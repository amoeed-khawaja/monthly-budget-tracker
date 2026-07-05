import { formatMonthYear } from '../../utils/dates';

interface MonthHeaderProps {
  year: number;
  month: number;
}

export function MonthHeader({ year, month }: MonthHeaderProps) {
  return (
    <header className="dashboard__header">
      <h1 className="dashboard__title">Shahid Bashir</h1>
      <p className="dashboard__subtitle">{formatMonthYear(year, month)}</p>
    </header>
  );
}
