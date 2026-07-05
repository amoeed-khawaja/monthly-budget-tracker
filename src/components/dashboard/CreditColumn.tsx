import type { Record } from '../../types';
import { formatCurrency, formatDisplayDate } from '../../utils/dates';
import { ColumnTotal } from './ColumnTotal';

interface RecordRowProps {
  record: Record;
  variant: 'expense' | 'credit';
}

function RecordRow({ record, variant }: RecordRowProps) {
  return (
    <li className={`record-row record-row--${variant}`}>
      <div className="record-row__main">
        <span className="record-row__title">{record.title}</span>
        <span className={`record-row__amount record-row__amount--${variant}`}>
          {formatCurrency(record.amount)}
        </span>
      </div>
      <div className="record-row__meta">
        <span className="record-row__date">{formatDisplayDate(record.date)}</span>
        {record.notes && (
          <span className="record-row__notes">{record.notes}</span>
        )}
      </div>
    </li>
  );
}

interface CreditColumnProps {
  records: Record[];
}

export function CreditColumn({ records }: CreditColumnProps) {
  const total = records.reduce((sum, r) => sum + r.amount, 0);

  return (
    <section className="dashboard-column dashboard-column--credit" aria-label="Credits and earnings">
      <h2 className="dashboard-column__heading">Credits / Earnings</h2>
      <ul className="dashboard-column__list">
        {records.length === 0 ? (
          <li className="dashboard-column__empty">No credits this month</li>
        ) : (
          records.map((record) => (
            <RecordRow key={record.id} record={record} variant="credit" />
          ))
        )}
      </ul>
      <ColumnTotal label="Total Credits" total={total} variant="credit" />
    </section>
  );
}
