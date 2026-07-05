import { useMemo, useState } from 'react';
import { getRecords } from '../services/storage';
import { MonthSelector } from '../components/reports/MonthSelector';
import { ExpenseReportSection } from '../components/reports/ExpenseReportSection';
import { CreditReportSection } from '../components/reports/CreditReportSection';
import { ReportSummary } from '../components/reports/ReportSummary';
import {
  filterRecordsByMonth,
  formatMonthLabel,
  getCurrentMonthValue,
} from '../components/reports/reportUtils';
import '../components/reports/reports.css';

export function ReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthValue);

  const { expenses, credits } = useMemo(() => {
    const allRecords = getRecords();
    const monthRecords = filterRecordsByMonth(allRecords, selectedMonth);

    return {
      expenses: monthRecords
        .filter((record) => record.type === 'expense')
        .sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        ),
      credits: monthRecords
        .filter((record) => record.type === 'credit')
        .sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        ),
    };
  }, [selectedMonth]);

  return (
    <main className="reports-page">
      <h1 className="reports-page__title">Monthly Report</h1>
      <p className="reports-page__subtitle">
        {formatMonthLabel(selectedMonth)} overview
      </p>

      <MonthSelector value={selectedMonth} onChange={setSelectedMonth} />
      <ExpenseReportSection records={expenses} />
      <CreditReportSection records={credits} />
      <ReportSummary expenses={expenses} credits={credits} />
    </main>
  );
}
