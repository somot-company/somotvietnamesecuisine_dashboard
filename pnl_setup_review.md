# SO MOT — P&L setup review, group 1

Date: 2026-11-07 (Asia/Manila)
Status: Draft for business review. No Odoo configuration, code or accounting entries changed.

## Verified current chart
Live company: So Mot Vietnamese Cuisine Restaurants.
The chart has general Sales/Revenues 430400, COGS 510000, detailed payroll accounts,
utilities 625000, commission 632000, bank fees 634001, depreciation 629000,
and HO Management Cost Allocation 699900.
Revenue clearing accounts 110910–110915 already distinguish payment channels and platforms.
These clearing accounts remain balance-sheet accounts; they do not feed revenue rows.

## Proposed report mapping
| P&L group | Existing accounts / proposed action |
|---|---|
| Dine-in sales | Add proposed 430410 Dine-in Sales |
| GrabFood sales | Add proposed 430420 GrabFood Sales |
| Foodpanda sales | Add proposed 430430 Foodpanda Sales |
| ShopeeFood sales | Add proposed 430440 ShopeeFood Sales |
| Grocery sales | Add proposed 430450 Grocery Sales if used |
| Direct online sales | Add proposed 430460 Direct Online Sales if distinct |
| Sales deductions | Separate discounts and refunds from selling fees; codes pending approval |
| COGS — Processed Food | Add proposed 510010 |
| COGS — Bread | Add proposed 510020 |
| COGS — Vegetables | Add proposed 510030 |
| COGS — Beverages | Add proposed 510040 |
| COGS — Groceries | Add proposed 510050 |
| COGS — Condiments | Add proposed 510060 |
| COGS — Packaging | Add proposed 510070 |
| Labor | Reuse 623000–623015 as applicable; factory payroll treatment pending |
| Marketing | Reuse 620001 and 628000; define booking rules to prevent duplicate use |
| Sales expenses | Reuse 632000, add platform-specific fee accounts and card fee account after approval |
| Rental | Reuse 620100 where applicable; add restaurant-rent detail rather than rename blindly |
| Utilities | Reuse 625000; proposed subaccounts Electricity, Water, LPG, Internet |
| Management allocation | Reuse 699900; design offset/allocation control separately before posting |
| Depreciation | Reuse 629000; asset registers and monthly schedules handled in a later group |
| Other expenses | Map repairs 622000, licenses 624000, security 626000, professional fees 626001, supplies 633000, bank charges 634001 |
| Interest / other result | Review separately, outside operating result |

All proposed account codes are drafts; no accounts have been created.
Keep 430400, 510000 and historical accounts intact until usage and reporting migration are reviewed.
Do not double count purchase, stock variation and consumption accounts in COGS.

## Items to resolve before implementation
1. Show platform commissions and card fees in Sales Expenses (recommended), while Net Sales subtracts only sales discounts/returns; retain an optional bridge to the old management report.
2. Clarify whether Process products includes only CWH prepared goods or also externally purchased prepared goods.
3. Decide whether CWH production payroll/processing overhead is capitalized/charged to production cost or shown as operating labor; avoid charging both.
4. Confirm VAT-inclusive/exclusive sales source and detailed platform-deduction data with the chief accountant before revenue posting rules.
5. Current Interest Expense-Suppliers Credit Local account 710500 is typed income_other; audit usage before any correction. Tax-related expense accounts also require a purpose review, not blanket removal.

## Next groups
Group 2: Product categories, units and seven COGS buckets.
Group 3: Branch/analytic assignment and source import classification.
Group 4: HO allocation and CWH management-margin adjustments.
Group 5: Month-end closing and P&L report mapping validation.
