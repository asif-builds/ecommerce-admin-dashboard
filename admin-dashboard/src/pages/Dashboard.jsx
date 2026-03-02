import React, { use } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchOrders,
  fetchCustomers,
  fetchProducts,
} from "../services/products";
import { ActivityFeed } from "../components/ActivityFeed";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Dashboard = () => {
  const { data: ordersData } = useQuery({
    queryKey: ["orders", "", 1, "order_number", "desc"], // Added sortBy and sortOrder
    queryFn: fetchOrders,
  });

  const { data: customersData } = useQuery({
    queryKey: ["customers", "", 1, "joined_at", "asc"],
    queryFn: fetchCustomers,
  });

  const { data: productsData } = useQuery({
    queryKey: ["products", "", 1, "id", "asc"], // Added sortBy and sortOrder
    queryFn: fetchProducts,
  });

  // Extract the actual arrays
  const customers = customersData?.data || [];
  const products = productsData?.data || [];
  const orders = ordersData?.data || [];

  const last7DaysOrders = orders.filter((order) => {
    const orderDate = new Date(order.created_at);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return orderDate >= sevenDaysAgo;
  }).length;

  const revenueData =
    orders?.slice(0, 7).map((o) => ({
      name: `${o.order_number}`,
      revenue: Number(o.total_amount),
    })) || [];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Grid 1 - Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="dashboard-card">
          <h3 className="dashboard-card-title mb-4">Total Revenue</h3>
          <div className="text-3xl font-bold text-emerald-600">
            ₹
            {orders
              ?.reduce((sum, order) => sum + Number(order.total_amount), 0)
              .toFixed(2)}
          </div>
          <p className="text-sm text-gray-500 mt-2">
            From {orders?.length || 0} orders
          </p>
        </div>

        <div className="dashboard-card">
          <h3 className="dashboard-card-title">Total orders</h3>
          <div className="text-3xl font-bold text-blue-600">
            {orders?.length || 0}{" "}
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Last 7 days: {last7DaysOrders}
          </p>
        </div>

        <div className="dashboard-card">
          <h3 className="dashboard-card-title"> Pending orders</h3>
          <div className="text-3xl font-bold text-yellow-600">
            {orders?.filter((order) => order.status === "Pending").length || 0}
          </div>
          <p className="text-sm text-gray-500 mt-2">Needs attention</p>
        </div>

        <div className="dashboard-card">
          <h3 className="dashboard-card-title">Total customers</h3>
          <div className="text-3xl font-bold text-purple-600">
            {customers?.length || 0}
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Active customers{" "}
            {customers?.filter((c) => c.status === "Active").length || 0}
          </p>
        </div>
      </div>

      {/* Grid 2 - Main Content */}
      <div className="dashboard-card">
        <h3 className="dashboard-card-title mb-4">
          Revenue Trend (Last 10 Orders)
        </h3>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid 3 - Recent Orders & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <h3 className="dashboard-card-title">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="recent-orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders?.slice(0, 7).map((order) => (
                  <tr key={order.order_number}>
                    <td className="recent-order-id">#{order.order_number}</td>
                    <td>{order.customer_name}</td>
                    <td>{order.product_name}</td>
                    <td>{order.quantity}</td>
                    <td className="recent-order-total">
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
                ))}
              </tbody>
            </table>

            {orders.length === 0 && (
              <div className="text-center py-8 text-gray-500 text-sm">
                No recent orders.
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-card">
          <h3 className="dashboard-card-title">Recent Activity</h3>
          <ActivityFeed
            orders={orders}
            customers={customers}
            products={products}
          />
        </div>
      </div>
    </div>
  );
};
