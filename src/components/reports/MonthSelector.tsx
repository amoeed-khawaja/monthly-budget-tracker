import { formatMonthLabel } from './reportUtils';
import './reports.css';

interface MonthSelectorProps {
  value: string;
  onChange: (monthValue: string) => void;
}

export function MonthSelector({ value, onChange }: MonthSelectorProps) {
  return (
    <section className="month-selector" aria-label="Select report month">
      <label className="month-selector__label" htmlFor="report-month">
        Choose Month
      </label>
      <input
        id="report-month"
        className="month-selector__input"
        type="month"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby="report-month-help"
      />
      <p id="report-month-help" className="reports-page__subtitle">
        Showing report for {formatMonthLabel(value)}
      </p>
    </section>
  );
}
