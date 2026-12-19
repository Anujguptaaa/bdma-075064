# Assignment 1: MongoDB Basics & Data Preparation
**Domain:** Greenleaf Community Library  
**Database Name:** `library_db`  
**Collections:** `members`, `books`, `loans`

---

## 1. Dataset Creation & Provenance
This dataset is **100% synthetic**, created specifically for MongoDB data-modeling and preparation practice. No real patron or library records were used.

| Collection | One document represents | Clean record count |
|---|---|---:|
| `members` | One registered library member | 5 |
| `books` | One catalogued book title (with copy counts) | 8 |
| `loans` | One borrowing transaction linking a member and a book | 10 (from 12 raw) |

---

## 2. Relationships & Document Design

![ER Diagram](./images/er_diagram.png)

- **Embedded:** `address` (`members`), `authors` (`books`), and `inventory` (`books`) are bounded (1:1 or 1:few) and always read with their parent document.
- **Referenced:** `loans` grow unboundedly over time. Storing `member_id` and `book_id` in `loans` prevents document bloat and supports `$lookup` joins.

---

## 3. Data Cleaning & Validation Log (`loans_raw.json` → `loans_clean.json`)

| Check Category | Issue Found | Record(s) | Fix Applied | Before | After |
|---|---|---|---|---:|---:|
| **Duplicates** | Duplicate `_id: "L002"` | `L002` | Dropped duplicate | 12 docs | 11 docs |
| **Broken References** | `member_id: "M999"` missing in `members` | `L011` | Removed orphan record | 11 docs | 10 docs |
| **Missing Values** | `due_date: null` | `L004` | Imputed `checkout_date + 14 days` (`2026-09-24`) | 1 missing | 0 missing |
| **Inconsistent Types** | `fine_inr: "50"` (string) | `L003` | Cast to integer `50` | 1 string | 0 strings |
| **Date Formats** | `checkout_date: "15-10-2026"` | `L008` | Converted to ISO `"2026-10-15"` | 1 non-ISO | 0 non-ISO |
| **Category Variants** | `status: "returned"` | `L006` | Normalized to `"Returned"` | 1 variant | 0 variants |
| **Invalid Ranges** | `fine_inr: -20` | `L007` | Corrected to `0` | 1 negative | 0 negative |

**Reconciliation:** `12 raw` − `1 duplicate` − `1 broken reference` = **`10 valid cleaned loans`**.

---

## 4. Files
- Data: [`data/members.json`](./data/members.json), [`data/books.json`](./data/books.json), [`data/loans_raw.json`](./data/loans_raw.json), [`data/loans_clean.json`](./data/loans_clean.json)
- Queries: [`queries/a1_queries.js`](./queries/a1_queries.js)
- Outputs: [`outputs/a1_outputs.txt`](./outputs/a1_outputs.txt)
