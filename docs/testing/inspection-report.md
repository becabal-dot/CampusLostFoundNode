# Source Code Inspection Report

- **Repository inspected:** https://github.com/mevalenzuela-coder/campus-lost-found
- **Commit:** a19060e
- **Module(s):** app.js, config/db.js, views/dashboard.ejs
- **Date:** 2026-12-15
- **Duration:** 35 minutes
- **Author (their group):** mevalenzuela-coder
- **Reader / Inspector / Recorder / Moderator:** Test Lead / Developer / Recorder / Moderator

## Findings

| Finding | Location (file:line) | Checklist item | Severity | Description | Evidence |
| --- | --- | --- | --- | --- | --- |
| IN-01 | app.js (storage filename) | 3 — Server-side validation on every input | Minor | Filename extension falls back to `.jpg` even if the uploaded file is another allowed image type | `const safeExt = ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext) ? ext : '.jpg';` |
| IN-02 | app.js (fileFilter) | 3 — Server-side validation on every input | Major | Upload filter checks `file.mimetype.startsWith('image/')` instead of checking only allowed image types | `if (file.mimetype.startsWith('image/')) { cb(null, true); } else { cb(new Error('Only image files are allowed.')); }` |
| IN-03 | app.js (GET /items/:id/edit) | 4 — Role and ownership checked on every protected route | Major | Edit page returns `404` when an item is not yours or not pending, instead of returning `403` for unauthorized access | `WHERE id = ? AND user_id = ? AND status = 'Pending'` -> `if (results.length === 0) { return res.status(404).send(...); }` |
| IN-04 | app.js (POST /items/:id/delete) | 4 — Role and ownership checked on every protected route | Major | Delete route returns `404` for both missing items and items owned by another user or not pending | `WHERE id = ? AND user_id = ? AND status = 'Pending'` -> `if (result.affectedRows === 0) { return res.status(404).send(...); }` |
| IN-05 | app.js (POST /admin/claims/:id/approve) | 8 — Functions do one thing and fit on one screen | Minor | Nested callbacks inside `getConnection`, `beginTransaction`, and multiple `connection.query` calls make the handler deeply nested and long | Multi-level `db.getConnection` -> `connection.beginTransaction` -> `connection.query` callbacks |
| IN-06 | config/db.js (ensureSchema) | 8 — Functions do one thing and fit on one screen | Minor | `ensureSchema` runs table creation, column checks, and `ALTER TABLE` statements with nested query callbacks on startup | `ensureSchema()` running `CREATE TABLE`, `SHOW COLUMNS`, and `ALTER TABLE` inside `db.query` callbacks |
| IN-07 | views/dashboard.ejs (line 53) | 4 — Role and ownership checked on every protected route | Major | Link to `/claims` checks `user.role === 'user'`, which does not match `'student'` or `'admin'` roles used in route access checks | `<% if (user.role === 'user') { %> <p><a href="/claims">My Claims</a></p> <% } %>` |

## Summary

- **Critical:** 0 · **Major:** 4 · **Minor:** 3 · **Trivial:** 0
- **Recommendation:** Accept after fixes