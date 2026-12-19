use("swiftcart_db");

// Import cleaned data via CLI:
// mongoimport --db swiftcart_db --collection orders --file assignment-2/data/orders_clean.json --jsonArray

// RECONCILIATION CHECK: Verify source totals before reporting
db.orders.aggregate([
  {
    $group: {
      _id: "$status",
      order_count: { $sum: 1 },
      total_value_inr: { $sum: "$order_value_inr" }
    }
  }
]);

// BUSINESS PROBLEM 1: Late-Delivery Rate (> 35 mins) & Avg Time by Zone
db.orders.aggregate([
  { $match: { status: "Delivered" } },
  {
    $group: {
      _id: "$zone",
      delivered_orders: { $sum: 1 },
      late_orders: { $sum: { $cond: [{ $gt: ["$delivery_mins", 35] }, 1, 0] } },
      avg_delivery_mins: { $avg: "$delivery_mins" }
    }
  },
  { $match: { delivered_orders: { $gte: 3 } } },
  {
    $project: {
      _id: 0,
      zone: "$_id",
      delivered_orders: 1,
      late_orders: 1,
      avg_delivery_mins: { $round: ["$avg_delivery_mins", 2] },
      late_rate_pct: { $round: [{ $multiply: [{ $divide: ["$late_orders", "$delivered_orders"] }, 100] }, 2] }
    }
  },
  { $sort: { late_rate_pct: -1, avg_delivery_mins: -1 } }
]);

// BUSINESS PROBLEM 2: Revenue, Share of Revenue & AOV by Category
db.orders.aggregate([
  { $match: { status: "Delivered" } },
  {
    $group: {
      _id: "$category",
      delivered_orders: { $sum: 1 },
      revenue_inr: { $sum: "$order_value_inr" }
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      delivered_orders: 1,
      revenue_inr: 1,
      aov_inr: { $round: [{ $divide: ["$revenue_inr", "$delivered_orders"] }, 2] },
      revenue_share_pct: { $round: [{ $multiply: [{ $divide: ["$revenue_inr", 16900] }, 100] }, 2] }
    }
  },
  { $sort: { revenue_inr: -1 } }
]);
