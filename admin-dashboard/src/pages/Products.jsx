import { fetchProducts, deleteProduct } from "../services/products.js";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { SearchInput } from "../components/SearchInput.jsx";
import { Pagination } from "../components/Pagination.jsx";
import { SortableHeader } from "../components/SortableHeader.jsx";
import { FilterDropdown } from "../components/FilterDropdown.jsx";

export const Products = () => {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const pageSize = 10;
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: [
      "products",
      query,
      page,
      sortBy,
      sortOrder,
      categoryFilter,
      statusFilter,
    ],
    queryFn: fetchProducts,
    keepPreviousData: true,
  });

  const totalPages = Math.ceil((data?.count || 0) / pageSize);

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"], exact: false });
    },
  });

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
          Error loading products: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Products</h2>
        <div className="flex justify-between items-center gap-4">
          <div className="flex gap-3 flex-1">
            <div className="flex-1 max-w-md">
              <SearchInput onSearch={setQuery} />
            </div>
            <FilterDropdown
              label="Category"
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={[
                { value: "Electronics", label: "Electronics" },
                { value: "Clothing", label: "Clothing" },
                { value: "Accessories", label: "Accessories" },
                { value: "Lifestyle", label: "Lifestyle" },
                { value: "Footwear", label: "Footwear" },
                { value: "Furniture", label: "Furniture" },
              ]}
            />
            <FilterDropdown
              label="Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: "In Stock", label: "In Stock" },
                { value: "Out of Stock", label: "Out of Stock" },
              ]}
            />
          </div>
          <button
            className="btn-primary"
            onClick={() => navigate("/new-product")}
          >
            Add Product
          </button>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="overflow-x-auto">
          <table className="product-table">
            <thead>
              <tr>
                <SortableHeader
                  label="Product"
                  column="name"
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Category"
                  column="category"
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Price"
                  column="price"
                  currentSortBy={sortBy}
                  currentSortOrder={sortOrder}
                  onSort={handleSort}
                />
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            {/* rest of table */}
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : data?.data?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-12 text-gray-500">
                    No products found.
                  </td>
                </tr>
              ) : (
                data?.data?.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="product-image">
                          {product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                              No img
                            </div>
                          )}
                        </div>
                        <span className="font-medium text-gray-800">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="text-gray-600">
                      {product.category || "Uncategorized"}
                    </td>
                    <td className="text-gray-700">
                      ₹{product.price?.toFixed(2)}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          product.status === "In Stock"
                            ? "status-in-stock"
                            : "status-out-of-stock"
                        }`}
                      >
                        {product.status === "In Stock"
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>
                    </td>
                    <td className="text-right">
                      <button className="btn-edit mr-3">Edit</button>
                      <button
                        className="btn-delete"
                        onClick={() => deleteMutation.mutate(product.id)}
                        disabled={deleteMutation.isPending}
                      >
                        {deleteMutation.isPending ? "Deleting..." : "Delete"}
                      </button>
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
