# Mutation Check Report

This report records three deliberate code breaks made one at a time to prove that the test suite catches real bugs. Each break was tested with `npm test`, captured in a screenshot when a test failed, and restored right away using `git restore` so no broken code was committed.

## Summary Table

| ID | Target File | Deliberate Break | Failing Test | Screenshot Evidence |
| --- | --- | --- | --- | --- |
| M1 | `lib/validation.js` | Changed `item_name.length > 150` to `item_name.length > 500` | Item name max-length boundary test in `test/validation.test.js` | Add screenshot of M1 red output here |
| M2 | `server.js` | Changed `Number(item.user_id) === Number(req.session.user.id)` to `!==` in the claim route | Self-claim `403` test in `test/routes.test.js` | Add screenshot of M2 red output here |
| M3 | `server.js` | Changed `requireAdmin` to call `next()` without checking login or `admin` role | Student `/admin` `403` test in `test/routes.test.js` | Add screenshot of M3 red output here |

## Detailed Notes

### M1 — Validation Limit Break
- **File:** `lib/validation.js`
- **Change made:** Changed the item name length limit from `150` to `500`.
- **Result:** The test for item name over the limit failed because the input was not rejected.
- **Cleanup:** Restored with `git restore lib/validation.js`.

### M2 — Self-Claim Check Break
- **File:** `server.js`
- **Change made:** Changed `===` to `!==` on the owner check in `POST /item/:id/claim`.
- **Result:** The test that expects `403` when an owner claims their own item failed.
- **Cleanup:** Restored with `git restore server.js`.

### M3 — Admin Role Check Break
- **File:** `server.js`
- **Change made:** Updated `requireAdmin` to call `next()` directly.
- **Result:** The test that expects `403` when a student opens `/admin` failed.
- **Cleanup:** Restored with `git restore server.js`.