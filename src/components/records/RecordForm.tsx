import { useState, type FormEvent } from 'react';
import type { Record } from '../../types';

export interface RecordFormValues {
  title: string;
  amount: string;
  type: Record['type'];
  date: string;
  notes: string;
}

interface RecordFormProps {
  initialValues?: Partial<RecordFormValues>;
  submitLabel?: string;
  onSubmit: (values: RecordFormValues) => void;
}

function todayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const defaultValues: RecordFormValues = {
  title: '',
  amount: '',
  type: 'expense',
  date: todayISO(),
  notes: '',
};

export function RecordForm({
  initialValues,
  submitLabel = 'Save Record',
  onSubmit,
}: RecordFormProps) {
  const [values, setValues] = useState<RecordFormValues>({
    ...defaultValues,
    ...initialValues,
    date: initialValues?.date ?? todayISO(),
  });
  const [error, setError] = useState('');

  function updateField<K extends keyof RecordFormValues>(
    field: K,
    value: RecordFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setError('');
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const title = values.title.trim();
    const amount = Number.parseFloat(values.amount);

    if (!title) {
      setError('Please enter a title for this record.');
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    if (!values.date) {
      setError('Please choose a date.');
      return;
    }

    onSubmit({ ...values, title, amount: values.amount });
  }

  return (
    <form className="form card" onSubmit={handleSubmit} noValidate>
      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <div className="form__group">
        <label className="form__label" htmlFor="record-title">
          Title
        </label>
        <input
          id="record-title"
          className="form__input"
          type="text"
          value={values.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="e.g. Groceries, Salary"
          autoComplete="off"
          required
        />
      </div>

      <div className="form__group">
        <label className="form__label" htmlFor="record-amount">
          Amount
        </label>
        <input
          id="record-amount"
          className="form__input"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={values.amount}
          onChange={(e) => updateField('amount', e.target.value)}
          placeholder="0.00"
          required
        />
      </div>

      <fieldset className="form__group" style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend className="form__label">Type</legend>
        <div className="type-toggle" role="group" aria-label="Record type">
          <button
            type="button"
            className={`type-toggle__option type-toggle__option--expense${
              values.type === 'expense' ? ' type-toggle__option--selected' : ''
            }`}
            aria-pressed={values.type === 'expense'}
            onClick={() => updateField('type', 'expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={`type-toggle__option type-toggle__option--credit${
              values.type === 'credit' ? ' type-toggle__option--selected' : ''
            }`}
            aria-pressed={values.type === 'credit'}
            onClick={() => updateField('type', 'credit')}
          >
            Credit
          </button>
        </div>
        <p className="form__hint">
          <span className="text-expense">Red = money spent</span>
          {' · '}
          <span className="text-credit">Green = money received</span>
        </p>
      </fieldset>

      <div className="form__group">
        <label className="form__label" htmlFor="record-date">
          Date
        </label>
        <input
          id="record-date"
          className="form__input"
          type="date"
          value={values.date}
          max={todayISO()}
          onChange={(e) => updateField('date', e.target.value)}
          required
        />
        <p className="form__hint">Defaults to today. You can pick any earlier date.</p>
      </div>

      <div className="form__group">
        <label className="form__label" htmlFor="record-notes">
          Notes <span className="form__hint">(optional)</span>
        </label>
        <textarea
          id="record-notes"
          className="form__textarea"
          value={values.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Any extra details..."
          rows={4}
        />
      </div>

      <button type="submit" className="btn btn--primary btn--block">
        {submitLabel}
      </button>
    </form>
  );
}

export { todayISO };
