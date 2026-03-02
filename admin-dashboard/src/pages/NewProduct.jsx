import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/products";

export const NewProduct = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image_url: "",
    status: "In Stock",
  });

  const createMutation = useMutation({
    mutationFn: createProduct,

    onSuccess: (newProduct) => {
      queryClient.setQueryData(["products"], (old) => {
        return [newProduct, ...(old || [])];
      });

      navigate("/products");
    },
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    createMutation.mutate({
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      image_url: formData.image_url,
      status: formData.status,
    });
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1 className="form-header">Add New Product</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter product name"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              name="category"
              type="text"
              placeholder="Enter category"
              className="form-input"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input
              name="price"
              type="number"
              placeholder="0.00"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              name="image_url"
              type="text"
              placeholder="https://example.com/image.jpg"
              className="form-input"
              value={formData.image_url}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="In Stock">In Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Adding..." : "Add Product"}
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/products")}
            >
              Cancel
            </button>
          </div>

          {createMutation.isError && (
            <p className="text-red-600 mt-3 text-sm">
              {createMutation.error.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};
