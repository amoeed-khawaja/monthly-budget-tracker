interface MonthFilterProps {
  options: { key: string; label: string }[];
  selectedKey: string;
  onChange: (key: string) => void;
}

export function MonthFilter({ options, selectedKey, onChange }: MonthFilterProps) {
  return (
    <div className="dashboard__filter">
      <label className="dashboard__filter-label" htmlFor="month-filter">
        View month
      </label>
      <select
        id="month-filter"
        className="dashboard__filter-select"
        value={selectedKey}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
