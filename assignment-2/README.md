# Assignment 2: Two Business Problems, Analysed With Queries
**Domain:** SwiftCart Express — Hyperlocal Quick-Commerce Delivery  
**Source & Licence:** Synthetic dataset created for academic analysis (CC0 1.0 Public Domain)  
**Period:** `2026-10-01` to `2026-10-31`  
**Database / Collection:** `swiftcart_db.orders`

---

## 1. Data Quality Checklist (`orders_raw.json` → `orders_clean.json`)

| Check | Issue Found | Record(s) | Fix Applied | Before | After |
|---|---|---|---|---:|---:|
| **Duplicate** | Duplicate `_id: "ORD-103"` | `ORD-103` | Removed duplicate | 14 docs | 13 docs |
| **Invalid Range** | Test order with `order_value_inr: -150` | `ORD-999` | Removed invalid test record | 13 docs | 12 docs |
| **Casing Variant** | `zone: "north"` | `ORD-105` | Standardized to `"North"` | 1 variant | 0 variants |
| **Type Mismatch** | `order_value_inr: "3500"` (string) | `ORD-102` | Cast to integer `3500` | 1 string | 0 strings |

**Reconciliation:** `12 cleaned orders` = `10 Delivered (₹16,900)` + `2 Cancelled (₹1,700)` = **`₹18,600` gross order value**.

---

## 2. Business Problem 1: Late-Delivery Rate (> 35 min SLA) by Zone
- **Stakeholder:** Operations Manager — decide which zone needs riders first.
- **Population:** Delivered orders (`n = 10`), ranking zones with `n >= 3`.

![Late Delivery by Zone](./images/late_delivery_by_zone.png)

- **Finding:** `East` had a **100.0% late rate** (3/3; avg 47.67 min), `North` was **50.0%** (2/4; avg 35.00 min), and `South` was **0.0%** (0/3; avg 26.33 min).
- **Recommendation:** Prioritize additional rider capacity and dispatch audits in **East** first, followed by **North**.

---

## 3. Business Problem 2: Revenue Mix & AOV by Category
- **Stakeholder:** Merchandising & Category Lead — identify revenue drivers vs. volume drivers.
- **Population:** Delivered orders (`n = 10`, excludes 2 cancelled orders worth ₹1,700).

![Revenue and AOV by Category](./images/revenue_aov_by_category.png)

- **Finding:** `Electronics` generated **60.95%** of revenue (₹10,300; AOV ₹3,433.33). `Groceries` drove 50% of order volume (5 orders) and **32.54%** of revenue (₹5,500; AOV ₹1,100.00). `Beverages` contributed **6.51%** (₹1,100; AOV ₹550.00).
- **Recommendation:** Protect `Electronics` fulfillment speed/stock and bundle `Beverages` with `Groceries` to raise basket size.

---

## 4. Files
- Data: [`data/orders_raw.json`](./data/orders_raw.json), [`data/orders_clean.json`](./data/orders_clean.json)
- Queries: [`queries/a2_pipelines.js`](./queries/a2_pipelines.js)
- Outputs: [`outputs/a2_outputs.txt`](./outputs/a2_outputs.txt)
