
# Project Turnover Document

## 1. Project Overview

The Campus Lost & Found System is a web-based application that helps students report lost and found items and allows administrators to review reports and manage their status.

## 2. Technology Used

- Node.js
- Express.js
- EJS
- MySQL
- HTML, CSS, and JavaScript
- Express Session
- bcrypt

## 3. System Requirements

- Node.js 18 or later
- MySQL or MariaDB
- XAMPP (for local database setup)
- Web browser
- Git

## 4. Installation and Setup

1. Clone the project repository.
2. Open the project folder in the terminal.
3. Install dependencies:

   `npm install`

4. Create a `.env` file based on `.env.example`.
5. Configure the database credentials.
6. Start MySQL using XAMPP.
7. Import or execute the database schema.
8. Start the application:

   `npm start`

9. Open `http://localhost:3000` in a browser.

## 5. User Roles

### Student
- Log in to the system.
- Browse available lost and found items.
- Submit lost and found reports.
- Submit claims when available.

### Administrator
- Log in using an administrator account.
- Review submitted reports.
- Update report statuses.
- Manage reported items.

## 6. Important Project Files

- `server.js` – Main application server.
- `db.js` – Database connection configuration.
- `views/` – EJS page templates.
- `public/` – CSS, JavaScript, and uploaded files.
- `.env.example` – Sample environment configuration.
- `package.json` – Project dependencies and scripts.
- `docs/` – Project documentation.

## 7. Security Reminders

- Never commit the `.env` file.
- Use a strong, randomly generated SESSION_SECRET.
- Do not share administrator passwords.
- Use HTTPS and secure environment variables in production.
- Keep dependencies updated.

## 8. Maintenance

- Regularly check application logs.
- Back up the database.
- Review user reports and claims.
- Update dependencies when necessary.
- Test the system after making changes.

## 9. Current Status and Handover Notes

The application has passed the documented local smoke tests. Production hosting and managed database setup remain pending instructor approval and completion.

The receiving team should perform a clean-clone installation and verify the application before accepting the project.

## 10. Turnover Completion

Prepared by: ____________________

Received by: ____________________

Date: ____________________

Signature: ____________________

