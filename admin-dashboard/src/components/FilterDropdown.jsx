// components/FilterDropdown.jsx
export const FilterDropdown = ({ label, value, onChange, options }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="filter-dropdown"
    >
      <option value="">All {label}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
