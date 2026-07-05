import { formatCurrency } from '../../utils/dates';

interface ColumnTotalProps {
  label: string;
  total: number;
  variant: 'expense' | 'credit';
}

export function ColumnTotal({ label, total, variant }: ColumnTotalProps) {
  return (
    <div className={`column-total column-total--${variant}`}>
      <span className="column-total__label">{label}</span>
      <span className={`column-total__amount column-total__amount--${variant}`}>
        {formatCurrency(total)}
      </span>
    </div>
  );
}
