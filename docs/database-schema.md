# Database Schema

## Design decisions

### Customer
The sales order stores the customer name as plain text (`orders.customer_name`). The requirement only asks for the buyer's name at order creation, with no customer management, history or lookup — a separate `customers` table would be unused complexity.

### Frozen pricing
`order_items` stores a copy of the item's price at the moment of sale (`unit_price`), independent of the current price in `items`. The item's name is read through the relationship with `items` instead of being copied — the catalog only supports updating an item's price, never its name, so there is no risk of past orders changing retroactively.

`orders` stores the computed `subtotal`, `tax` and `total` at creation time rather than recomputing them on every read, so a later change to the catalog never alters an already placed order.

### Money columns
All price/amount columns use `NUMERIC(10,2)`, never floating point, to avoid rounding errors in currency calculations.

## Tables

### items
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | |
| name | VARCHAR(255) NOT NULL | |
| price | NUMERIC(10,2) NOT NULL | current catalog price |
| created_at / updated_at | TIMESTAMP | managed by Sequelize |

### orders
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | |
| customer_name | VARCHAR(255) NOT NULL | |
| subtotal | NUMERIC(10,2) NOT NULL | frozen at creation |
| tax | NUMERIC(10,2) NOT NULL | frozen at creation |
| total | NUMERIC(10,2) NOT NULL | frozen at creation |
| cancelled_at | TIMESTAMP NULL | NULL = active order |
| created_at / updated_at | TIMESTAMP | managed by Sequelize |

### order_items
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | |
| order_id | INTEGER NOT NULL, FK -> orders.id ON DELETE CASCADE | |
| item_id | INTEGER NOT NULL, FK -> items.id ON DELETE RESTRICT | used both for traceability and to read the item's current name |
| unit_price | NUMERIC(10,2) NOT NULL | copy of items.price at sale time |
| quantity | INTEGER NOT NULL | must be > 0 |
| created_at / updated_at | TIMESTAMP | managed by Sequelize |

## Naming convention
Database columns use `snake_case` (e.g. `customer_name`, `cancelled_at`). Sequelize models use `underscored: true` so JavaScript code works with the equivalent `camelCase` (e.g. `customerName`, `cancelledAt`) automatically.

## Relationships
- One `order` has many `order_items` (1:N).
- One `item` can appear in many `order_items` (1:N) — each `order_items` row keeps its own frozen `unit_price`, independent of the current price in `items`.