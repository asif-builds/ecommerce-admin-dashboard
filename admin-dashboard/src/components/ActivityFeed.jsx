export const ActivityFeed = ({ orders, products, customers }) => {
  const activityItems = [
    ...(orders?.slice(0, 3).map((o) => ({
      type: "order",
      text: `Order ${o.product_name} placed — ₹${o.total_amount}`,
      time: o.created_at || "Recently",
    })) || []),

    ...(customers?.slice(0, 2).map((c) => ({
      type: "customer",
      text: `New customer ${c.name} joined`,
      time: c.joined_at || "Recently",
    })) || []),

    ...(products?.slice(0, 2).map((p) => ({
      type: "product",
      text: `Product "${p.name}" added`,
      time: p.created_at || "Recently",
    })) || []),
  ];

  return (
    <div className="space-y-4">
      {activityItems.slice(0, 6).map((item, index) => (
        <div key={index} className="activity-item">
          <span className="activity-dot"></span>
          <div className="flex-1">
            <p className="activity-text">{item.text}</p>
            <p className="activity-time">{item.time}</p>
          </div>
        </div>
      ))}

      {activityItems.length === 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          No recent activity.
        </div>
      )}
    </div>
  );
};
