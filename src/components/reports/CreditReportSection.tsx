import type { Record } from '../../types';
import { formatCurrency, formatRecordDate, sumAmounts } from './reportUtils';
import './reports.css';

interface CreditReportSectionProps {
  records: Record[];
}

export function CreditReportSection({ records }: CreditReportSectionProps) {
  const subtotal = sumAmounts(records);

  return (
    <section
      className="report-section report-section--credit"
      aria-label="Monthly earnings and credits"
    >
      <header className="report-section__header">
        <h2 className="report-section__title">Earnings / Credits</h2>
        <span className="report-section__subtotal">
          {formatCurrency(subtotal)}
        </span>
      </header>

      <div className="report-section__body">
        {records.length === 0 ? (
          <p className="report-section__empty">No earnings this month.</p>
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
                <span className="report-record__amount report-record__amount--credit">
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
