# SCOPE - AniKart

## Required Features

| Required feature | Story ID(s) | Short note |
|---|---|---|
| Browse agricultural products by category | US-01 | Customers find products by category |
| Search agricultural products by name | US-02 | Customers find specific products quickly |
| View product details and prices | US-03 | Name, description, price, category, stock |
| Add products to a shopping cart | US-04 | Customers collect items before checkout |
| Change product quantity in the cart | US-05 | Cannot exceed available stock |
| Checkout and place customer orders | US-06 | Creates an order record with the total |
| Order confirmation and status after submission | US-06, US-11 | Customer sees the order was received |
| Manage agricultural product information | US-07 | Admin adds, updates and removes products |
| Manage product inventory and stock | US-08 | Stock never goes below 0 |
| View and manage customer orders | US-09 | Admin sees products, quantities, total, status |
| Choose payment option (full or installment) | US-10 | COD / digital bank, with an installment schedule |

## Exclusions (Not Included for Now)

| Exclusion | Why it is out of scope for now |
|---|---|
| Live GPS delivery tracking | Needs maps and location services beyond the first version |
| Mobile application development | The web store comes first |
| IoT-based farm monitoring | Needs sensors and hardware unrelated to ordering |
| Automated farming equipment control | Hardware integration, not part of an online store |
| AI-powered crop diagnosis and recommendation | Advanced feature beyond the store's ordering needs |
| Real-time field or soil monitoring | Needs sensors, outside the store |
| Advanced delivery route optimization | Depends on delivery features not built now |

## Project Boundary

AniKart will focus on an online agricultural products shopping system where customers can find and purchase agricultural products, while administrators can manage products, inventory, and order records.

## Traceability Table

| Feature | Story ID | Acceptance condition |
|---|---|---|
| Browse Products | US-01 | Given I am viewing the AniKart shop, When I select a category, Then only products in that category show |
| Search Products | US-02 | Given I am on the product page, When I search "seeds", Then products matching "seeds" show |
| Product Details | US-03 | Given I selected a product, When I open its details, Then its name, description, price, category, and stock show |
| Shopping Cart | US-04 | Given an available product, When I click Add to Cart, Then the cart shows it with quantity and price |
| Cart Quantity | US-05 | Given my cart has a product, When I increase its quantity, Then the cart shows the new quantity and subtotal, not above available stock |
| Checkout | US-06 | Given my cart has valid items, When I submit my order, Then an order is created with the products, quantities, and total |
| Order Information After Submission | US-06, US-11 | Given I submitted an order, When it is saved, Then I see a confirmation with my order status |
| Manage Products | US-07 | Given I am an authorized administrator, When I add a product and save, Then it appears in the catalog |
| Manage Stock | US-08 | Given stock is 5, When 1 is sold, Then stock shows 4 and never goes below 0 |
| Manage Orders | US-09 | Given customer orders exist, When I open the orders list, Then each order shows products, quantities, total, and status |
| Choose Payment Option | US-10 | Given I am on checkout, When I choose Installment with a monthly schedule, Then the order summary shows payment type, number of payments, amount per payment, and due dates |