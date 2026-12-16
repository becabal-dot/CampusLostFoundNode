
# Database Schema Documentation

## 1. Database Information

**Database Name:** campus_lost_found  
**Database Management System:** MySQL  
**Character Set:** utf8mb4  
**Storage Engine:** InnoDB

The database stores user accounts, lost and found item reports, and claim records.

## 2. Database Tables

The system consists of three main tables:

### 2.1 Users Table

Stores student and administrator account information.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary key and auto-increment |
| full_name | VARCHAR(100) | Full name of the user |
| email | VARCHAR(150) | User email; unique |
| password | VARCHAR(255) | Hashed user password |
| role | ENUM | student or admin |
| created_at | TIMESTAMP | Account creation date and time |

### 2.2 Items Table

Stores reports of lost and found items.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary key and auto-increment |
| user_id | INT | References the user who submitted the report |
| report_type | ENUM | lost or found |
| item_name | VARCHAR(150) | Name of the reported item |
| category | VARCHAR(100) | Item category |
| description | TEXT | Item description |
| color | VARCHAR(50) | Item color; optional |
| brand | VARCHAR(100) | Item brand; optional |
| location | VARCHAR(150) | Location where the item was lost or found |
| event_date | DATE | Date of the incident |
| image | VARCHAR(255) | Uploaded image path; optional |
| status | ENUM | pending, approved, claimed, returned, or rejected |
| created_at | TIMESTAMP | Report creation date and time |

### 2.3 Claims Table

Stores claim requests submitted by users.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary key and auto-increment |
| item_id | INT | References the claimed item |
| claimant_id | INT | References the user submitting the claim |
| verification_answer | TEXT | Information used to verify ownership |
| status | ENUM | pending, approved, or rejected |
| created_at | TIMESTAMP | Claim submission date and time |

## 3. Primary Keys

- users.id
- items.id
- claims.id

Each table uses an auto-incrementing integer as its primary key.

## 4. Foreign Key Relationships

- items.user_id references users.id.
- claims.item_id references items.id.
- claims.claimant_id references users.id.

These relationships connect item reports and claim requests to their corresponding users and items.

## 5. Database Relationships

- One user can submit multiple item reports.
- One item can have multiple claim records.
- One user can submit multiple claims.

## 6. Constraints and Data Integrity

- User email addresses must be unique.
- Required fields cannot contain NULL values.
- User roles are limited to student and admin.
- Item report types are limited to lost and found.
- Item and claim statuses use predefined ENUM values.
- Foreign keys maintain relationships between records.
- InnoDB supports relational constraints.

## 7. Conclusion

The campus_lost_found database organizes user accounts, item reports, and claim requests into three related tables. Primary keys and foreign keys help maintain consistent relationships and data integrity.
