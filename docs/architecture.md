
# System Architecture

## Project Title
Campus Lost & Found System

## Overview
The Campus Lost & Found System is a web-based application designed to help students report, browse, and claim lost and found items within the campus. It also provides an administrator dashboard for managing reports and monitoring item statuses.

## Technologies Used
- Node.js – JavaScript runtime
- Express.js – Web application framework
- EJS – Server-side page rendering
- MySQL – Database management system
- HTML, CSS, and JavaScript – User interface
- Express Session – User session management
- Bcrypt – Password hashing

## System Components

### 1. User Interface
Students and administrators interact with the system through web pages rendered using EJS, HTML, CSS, and JavaScript.

### 2. Application Server
Node.js and Express.js handle user requests, authentication, report submissions, browsing, claims, and administrative actions.

### 3. Authentication and Authorization
Express Session manages logged-in users, while Bcrypt protects passwords. Role-based access controls separate student and administrator permissions.

### 4. Database
MySQL stores user accounts, lost and found reports, claims, and related system records.

### 5. File Uploads
The system supports image uploads for lost and found item reports. Uploaded files are stored in the application's uploads directory.

## Architecture Flow

1. The user opens the application through a web browser.
2. The browser sends requests to the Express.js server.
3. The server processes authentication and application requests.
4. The server communicates with the MySQL database when data is needed or updated.
5. The server returns the appropriate page or response to the browser.

## System Architecture Diagram

See the architecture diagram below.


```mermaid
flowchart TD
    A[Student / Administrator] --> B[Web Browser]
    B --> C[Node.js and Express.js Server]
    C --> D[Authentication and Authorization]
    C --> E[Application Routes and Controllers]
    E --> F[(MySQL Database)]
    E --> G[Image Upload Directory]
    C --> B
```
