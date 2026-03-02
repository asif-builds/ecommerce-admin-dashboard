export const SortableHeader = ({
  label,
  column,
  currentSortBy,
  currentSortOrder,
  onSort,
}) => {
  const isActive = currentSortBy === column;
  return (
    <th onClick={() => onSort(column)} className="sortable-header">
      <div className="sort-indicator">
        {label}
        <span className={`sort-arrow ${isActive ? "sort-active" : " "} `}>
          ⇅
        </span>
      </div>
    </th>
  );
};
