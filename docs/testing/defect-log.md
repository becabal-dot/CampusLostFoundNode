# Defect Log — Campus Lost & Found System

## Summary

| ID | Title | Severity | Priority | Status | Assigned |
| --- | --- | --- | --- | --- | --- |
| DEF-002 | Over-limit item input accepted on report submission instead of being rejected | Minor | P3 | Open | John Carl B. Blanco |

---

## Defect Reports

- **ID:** `DEF-002`
- **Title:** Over-limit item input accepted on report submission instead of being rejected
- **Found by:** John Carl B. Blanco, 2026-12-15
- **Test case:** `TC-07`
- **Build:** commit `1e792a0` (`main`), local dev
- **Environment:** Browser on Windows, Node.js / Express + MySQL (`campus_lost_found`)
- **Steps to reproduce:**
  1. Log in as a student account (`s1.student@my.cspc.edu.ph`).
  2. Open `/report` and fill out required item fields.
  3. Enter an input exceeding the maximum allowed length boundary (`max + 1`, e.g., 121-character item name boundary test) and submit the form.
- **Actual:** HTTP 302 redirect on `/report` followed by HTTP 200 on `/my-reports`; the over-limit input was accepted and saved (total reports increased from 4 to 5) instead of being rejected at `max + 1`.
- **Expected:** Server/form rejects the over-limit input (HTTP 422 or validation error) and keeps the user on the form without saving an invalid record, per `TC-07`.
- **Severity:** Minor (boundary validation allows over-limit text to be saved without crashing the app or exposing sensitive data)
- **Priority:** P3 (fix when time allows; non-blocking compared to core claims and RBAC flows)
- **Traces to:** `FR-2`, `TC-07`
- **Evidence:** `docs/evidence/TC-07-name-max-121.png`
- **Assigned:** John Carl B. Blanco
- **Status:** Open
- **Retest:** Pending fix verification