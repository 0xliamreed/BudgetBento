BudgetBento

A minimalist personal budgeting CLI to track expenses and set monthly envelopes. Solo project focused on practical, incremental features without heavy dependencies.

Goals
- Quick add/list of expenses
- CSV import/export
- Simple monthly envelopes (budgets per category)
- Human-friendly CLI prompts

Usage (early draft)
- `bento add 12.50 groceries milk`
- `bento list 2025-06`
- `bento envelope groceries 250`
- `bento report 2025-06`

Roadmap
- v0: Core data model + local JSON store
- v1: CLI add/list + monthly rollovers
- v2: CSV import/export
- v3: Reports (totals, by category)

Dev Notes
- No runtime required to execute now; code is written but not run
- Keep commits small and realistic

