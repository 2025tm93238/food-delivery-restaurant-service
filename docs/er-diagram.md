# Restaurant Service — ER Diagram

**Database:** `restaurant_db` (MongoDB)
**Collections:** `restaurants`, `menuitems`

```mermaid
erDiagram
    RESTAURANTS ||--o{ MENU_ITEMS : "offers"

    RESTAURANTS {
        Number   restaurant_id PK "unique"
        String   name          "required"
        String   cuisine
        String   city
        Number   rating        "default 0"
        Boolean  is_open       "default true"
        Date     created_at
    }

    MENU_ITEMS {
        Number   item_id       PK "unique"
        Number   restaurant_id FK "logical ref to restaurants.restaurant_id"
        String   name          "required"
        String   category
        Number   price         "required"
        Boolean  is_available  "default true"
    }
```

## Keys & constraints

| Collection | PK | Unique | Required | Notes |
|---|---|---|---|---|
| `restaurants` | `restaurant_id` | `restaurant_id` | `restaurant_id`, `name` | `is_open` drives the "can order?" business rule |
| `menuitems` | `item_id` | `item_id` | `item_id`, `restaurant_id`, `name`, `price` | `is_available` drives the per-item availability rule |

## Integrity

- **In-service:** `menuitems.restaurant_id` must point to an existing restaurant (enforced in `menuItem.service.js` before create/update).
- **Cascade:** None — menu items are retained if a restaurant is deactivated (flip `is_open = false` instead of deletes).
- **Uniqueness:** `restaurant_id` and `item_id` are enforced by Mongo unique indexes.

## Business rules enforced here

- `is_open` is read by **order-service** at order-create time — closed restaurants cannot accept orders (`RESTAURANT_CLOSED` 422).
- `is_available` per item is read at the same time — unavailable items fail with `ITEM_UNAVAILABLE` 422.

## Cross-service references (owned elsewhere)

None — restaurant-service is a pure source-of-truth service.

## Published facts (consumed by others)

- `restaurant.name`, `restaurant.city` → projected onto orders as `restaurant_name`, used by delivery-service for the same-city rule.
- `restaurant.is_open`, `menu_item.is_available`, `menu_item.price` → consumed by order-service at order creation.
