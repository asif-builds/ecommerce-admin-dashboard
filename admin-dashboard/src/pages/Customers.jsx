import { fetchCustomers } from "../services/products.js";
import { useQuery } from "@tanstack/react-query";
import { SearchInput } from "../components/SearchInput.jsx";
import { useState, useEffect } from "react";
import { Pagination } from "../components/Pagination.jsx";
import { SortableHeader } from "../components/SortableHeader.jsx";
import { FilterDropdown } from "../components/FilterDropdown.jsx";

export const Customers = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [sortBy, setSortBy] = useState("joined_at");
  const [sortOrder, setSortOrder] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["customers", query, page, sortBy, sortOrder, statusFilter],
    queryFn: fetchCustomers,
    keepPreviousData: true,
  });

  const totalPages = Math.ceil((data?.count || 0) / pageSize);

  useEffect(() => {
    setPage(1);
  }, [query]);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
    setPage(1);
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Error loading customers: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Customers</h2>
        <div className="max-w-md">
          <SearchInput onSearch={setQuery} />
        </div>
        <FilterDropdown
          label="Status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            {
              label: "Active",
              value: "Active",
            },
            {
              label: "Inactive",
              value: "Inactive",
            },
          ]}
        />
      </div>

      <div className="dashboard-card">
        <div className="overflow-x-auto">
          <table className="customer-table">
            <thead>
              <tr>
                <SortableHeader
                  label="Customer"
                  column="name"
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={handleSort}
                />
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>

                <SortableHeader
                  label="Total Orders"
                  column="total_orders"
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={handleSort}
                />
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    Loading customers...
                  </td>
                </tr>
              ) : data?.data?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                data?.data?.map((customer) => (
                  <tr key={customer.customer_code}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="customer-avatar">
                          {customer.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-800">
                          {customer.name}
                        </span>
                      </div>
                    </td>
                    <td className="text-gray-600">{customer.email}</td>
                    <td className="text-gray-600">{customer.phone}</td>
                    <td className="text-gray-600">{customer.city}</td>
                    <td className="text-gray-600">
                      {customer.total_orders || 0}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          customer.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination inside card */}
        {data?.data?.length > 0 && (
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        )}
      </div>
    </div>
  );
};
