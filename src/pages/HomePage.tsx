import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MonthHeader } from '../components/dashboard/MonthHeader';
import { MonthFilter } from '../components/dashboard/MonthFilter';
import { ExpenseColumn } from '../components/dashboard/ExpenseColumn';
import { CreditColumn } from '../components/dashboard/CreditColumn';
import { getRecords } from '../services/storage';
import type { Record } from '../types';
import {
  collectMonthOptions,
  formatCurrency,
  monthKey,
  parseMonthKey,
  recordInMonth,
} from '../utils/dates';
import '../components/dashboard/dashboard.css';

export function HomePage() {
  const now = new Date();
  const [selectedMonthKey, setSelectedMonthKey] = useState(
    monthKey(now.getFullYear(), now.getMonth()),
  );
  const [records, setRecords] = useState<Record[]>([]);

  const loadRecords = useCallback(() => {
    setRecords(getRecords());
  }, []);

  useEffect(() => {
    loadRecords();

    const onFocus = () => loadRecords();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [loadRecords]);

  const monthOptions = useMemo(
    () => collectMonthOptions(records),
    [records],
  );

  const { year, month } = parseMonthKey(selectedMonthKey);

  const monthRecords = useMemo(
    () => records.filter((r) => recordInMonth(r.date, year, month)),
    [records, year, month],
  );

  const expenses = useMemo(
    () =>
      monthRecords
        .filter((r) => r.type === 'expense')
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [monthRecords],
  );

  const credits = useMemo(
    () =>
      monthRecords
        .filter((r) => r.type === 'credit')
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [monthRecords],
  );

  const expenseTotal = expenses.reduce((sum, r) => sum + r.amount, 0);
  const creditTotal = credits.reduce((sum, r) => sum + r.amount, 0);
  const netBalance = creditTotal - expenseTotal;

  return (
    <main className="dashboard">
      <MonthHeader year={year} month={month} />

      <div className="dashboard__toolbar">
        <MonthFilter
          options={monthOptions}
          selectedKey={selectedMonthKey}
          onChange={setSelectedMonthKey}
        />
        <Link to="/add" className="dashboard__add-link">
          + Add New Record
        </Link>
      </div>

      <div className="dashboard__columns">
        <ExpenseColumn records={expenses} />
        <CreditColumn records={credits} />
      </div>

      <div className="dashboard__summary" aria-live="polite">
        <span className="dashboard__summary-label">Net this month</span>
        <span
          className={`dashboard__summary-amount ${
            netBalance >= 0
              ? 'dashboard__summary-amount--positive'
              : 'dashboard__summary-amount--negative'
          }`}
        >
          {formatCurrency(netBalance)}
        </span>
      </div>
    </main>
  );
}
