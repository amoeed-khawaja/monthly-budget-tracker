import type { Record } from '../../types';
import { formatCurrency, sumAmounts } from './reportUtils';
import './reports.css';

interface ReportSummaryProps {
  expenses: Record[];
  credits: Record[];
}

export function ReportSummary({ expenses, credits }: ReportSummaryProps) {
  const totalExpenses = sumAmounts(expenses);
  const totalEarnings = sumAmounts(credits);
  const net = totalEarnings - totalExpenses;
  const isProfit = net >= 0;

  return (
    <section className="report-summary" aria-label="Monthly report summary">
      <h2 className="report-summary__title">Month Summary</h2>

      <div className="report-summary__rows">
        <div className="report-summary__row">
          <span className="report-summary__label">Total Expenses</span>
          <span className="report-summary__value--expense">
            {formatCurrency(totalExpenses)}
          </span>
        </div>
        <div className="report-summary__row">
          <span className="report-summary__label">Total Earnings</span>
          <span className="report-summary__value--credit">
            {formatCurrency(totalEarnings)}
          </span>
        </div>
      </div>

      <div
        className={`report-summary__net ${
          isProfit ? 'report-summary__net--profit' : 'report-summary__net--loss'
        }`}
      >
        <span className="report-summary__net-label">Net Result</span>
        <span className="report-summary__net-value">
          {isProfit ? '+' : '-'}
          {formatCurrency(Math.abs(net))}
        </span>
        <span className="report-summary__net-status">
          {isProfit ? 'Profit — You saved money!' : 'Loss — Spent more than earned'}
        </span>
      </div>
    </section>
  );
}
