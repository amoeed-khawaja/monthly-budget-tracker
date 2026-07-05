import type { Record } from '../../types';
import { formatCurrency, formatRecordDate, sumAmounts } from './reportUtils';
import './reports.css';

interface ExpenseReportSectionProps {
  records: Record[];
}

export function ExpenseReportSection({ records }: ExpenseReportSectionProps) {
  const subtotal = sumAmounts(records);

  return (
    <section
      className="report-section report-section--expense"
      aria-label="Monthly expenses"
    >
      <header className="report-section__header">
        <h2 className="report-section__title">Expenses</h2>
        <span className="report-section__subtotal">
          {formatCurrency(subtotal)}
        </span>
      </header>

      <div className="report-section__body">
        {records.length === 0 ? (
          <p className="report-section__empty">No expenses this month.</p>
        ) : (
          records.map((record) => (
            <article key={record.id} className="report-record">
              <div className="report-record__row">
                <div>
                  <h3 className="report-record__title">{record.title}</h3>
                  <p className="report-record__date">
                    {formatRecordDate(record.date)}
                  </p>
                </div>
                <span className="report-record__amount report-record__amount--expense">
                  {formatCurrency(record.amount)}
                </span>
              </div>
              {record.notes?.trim() ? (
                <p className="report-record__notes">
                  <span className="report-record__notes-label">Notes: </span>
                  {record.notes}
                </p>
              ) : null}
            </article>
          ))
        )}
      </div>
    </section>
  );
}
