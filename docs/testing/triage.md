# Triage Exercise Log — 16-Hour Fix Window

## Ordered Defect Triage (16.0h Budget)

| Order | ID | Defect | Where it shows | Est. (h) | Running Total (h) | Severity | Priority | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | H-11 | Database unreachable shows full stack trace, file paths, and DB user | All pages | 1.00 | 1.00 | Critical | P1 | Fix in window |
| 2 | H-01 | Student can open any other student's request by changing URL `id` | `/requests/:id` | 2.00 | 3.00 | Critical | P1 | Fix in window |
| 3 | H-05 | Request form has no CSRF token; cross-site form submit succeeds | `/requests/new` | 2.00 | 5.00 | Critical | P1 | Fix in window |
| 4 | H-04 | Failed login attempts write typed password to server log | Server log | 1.00 | 6.00 | Major | P1 | Fix in window |
| 5 | H-12 | Logout is a GET link; any page can trigger logout via `<img>` tag | Navigation bar | 1.00 | 7.00 | Major | P2 | Fix in window |
| 6 | H-09 | Staff queue takes 9s with 500 requests (NFR-01 requires 2s) | `/admin/queue` | 4.00 | 11.00 | Major | P2 | Fix in window |
| 7 | H-07 | Pressing F5 after submitting creates a duplicate identical request | `/requests` | 1.50 | 12.50 | Major | P2 | Fix in window |
| 8 | H-10 | Stylesheet removes focus outlines on every page | All pages | 0.50 | 13.00 | Minor | P2 | Fix in window |
| 9 | H-06 | Request status shown by color alone; pills have no text | `/requests` | 1.50 | 14.50 | Minor | P2 | Fix in window |
| 10 | H-13 | Long purpose pushes request table off-screen on phones | `/requests` | 1.00 | 15.50 | Minor | P3 | Fix in window |
| 11 | H-02 | Login page heading reads "Registar Office" | `/login` | 0.25 | 15.75 | Trivial | P2 | Fix in window |
| — | — | **16-Hour Window Limit Reached (15.75h used; 0.25h remaining)** | — | — | **15.75 / 16.00** | — | — | **Cutoff** |
| 12 | H-08 | CSV export shows garbled `ñ` characters when opened in Excel | `/admin/export` | 2.00 | — | Minor | P3 | Deferred |
| 13 | H-14 | Staff queue shows submission times 8 hours behind (UTC vs. PHT) | `/admin/queue` | 2.00 | — | Minor | P3 | Deferred |
| 14 | H-03 | Monthly report crashes with 500 error on empty month (month-end head only) | `/admin/reports/monthly` | 3.00 | — | Major | P3 | Deferred |
| 15 | H-15 | Bulk import fails over 1,000 rows (planned next semester, not in showcase) | `/admin/import` | 5.00 | — | Minor | P4 | Deferred |

---

## Deferral Justifications (One Sentence Each)

- **H-08 (Deferred):** Excel CSV encoding (`ñ`) is deferred because it does not expose sensitive data or block core showcase workflows within the remaining 16-hour budget.
- **H-14 (Deferred):** Displaying UTC instead of Philippine time in the staff queue is deferred because timestamps remain readable for testing and non-critical compared to security and performance fixes.
- **H-03 (Deferred):** The empty-month 500 error on `/admin/reports/monthly` is deferred because only the office head uses it at month-end and it is not part of the immediate showcase flow.
- **H-15 (Deferred):** Bulk import failures above 1,000 rows are deferred because the feature is scheduled for next semester and will not be demonstrated at the showcase.

---

## Known Issues (for README)

- **CSV `ñ` rendering in Excel (`H-08`):** Exporting CSV files with `ñ` characters may appear garbled in Excel unless opened with UTF-8 encoding.
- **Staff queue timezone (`H-14`):** Submission timestamps in `/admin/queue` currently reflect UTC rather than local Philippine time.
- **Empty-month report handling (`H-03`):** `/admin/reports/monthly` may return a 500 error when a selected month has zero requests.
- **Large bulk import limit (`H-15`):** Importing more than 1,000 rows at once is not yet supported and is planned for a future release.