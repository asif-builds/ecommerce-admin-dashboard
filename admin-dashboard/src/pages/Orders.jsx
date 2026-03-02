import { fetchOrders } from "../services/products";
import { useQuery } from "@tanstack/react-query";
import { SearchInput } from "../components/SearchInput";
import { useState, useEffect } from "react";
import { Pagination } from "../components/Pagination.jsx";
import { SortableHeader } from "../components/SortableHeader.jsx";
import { FilterDropdown } from "../components/FilterDropdown.jsx";

export const Orders = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [sortBy, setSortBy] = useState("order_number");
  const [sortOrder, setSortOrder] = useState("desc");

  const [statusFilter, setStatusFilter] = useState("");
  const { data, isLoading, error } = useQuery({
    queryKey: ["orders", query, page, sortBy, sortOrder, statusFilter],
    queryFn: fetchOrders,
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
          Error loading orders: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Orders</h2>
        <div className="max-w-md">
          <SearchInput onSearch={setQuery} />
        </div>
        <div className="max-w-md">
          <FilterDropdown
            label="Status"
            options={[
              { value: "Completed", label: "Completed" },
              { value: "Cancelled", label: "Cancelled" },
              { value: "Pending", label: "Pending" },
            ]}
            onChange={setStatusFilter}
            value={statusFilter}
          />
        </div>
      </div>

      <div className="dashboard-card">
        <div className="overflow-x-auto">
          <table className="customer-table">
            <thead>
              <tr>
                <th>Order ID</th>

                <SortableHeader
                  label="Customer Name"
                  column="customer_name"
                  currentSortOrder={sortOrder}
                  currentSortBy={sortBy}
                  onSort={handleSort}
                />
                <th>Product Name</th>

                <SortableHeader
                  label="Quantity"
                  column="quantity"
                  currentSortOrder={sortOrder}
                  currentSortBy={sortBy}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Total Price"
                  column="total_amount"
                  currentSortOrder={sortOrder}
                  currentSortBy={sortBy}
                  onSort={handleSort}
                />

                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    Loading orders...
                  </td>
                </tr>
              ) : data?.data?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    No orders found.
                  </td>
                </tr>
              ) : (
                data?.data?.map((order) => (
                  <tr key={order.order_number}>
                    <td className="font-medium text-gray-800">
                      #{order.order_number}
                    </td>
                    <td className="text-gray-600">{order.customer_name}</td>
                    <td className="text-gray-600">{order.product_name}</td>
                    <td className="text-gray-700">{order.quantity}</td>
                    <td className="text-gray-700 font-semibold">
                      ₹{order.total_amount.toFixed(2)}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          order.status === "Pending"
                            ? "status-pending"
                            : order.status === "Completed"
                              ? "status-completed"
                              : "status-cancelled"
                        }`}
                      >
                        {order.status}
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
