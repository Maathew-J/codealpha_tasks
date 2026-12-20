# CodeAlpha Cloud Computing Internship Projects

This repository contains two projects developed as part of the **CodeAlpha Cloud Computing Internship**.

## Projects

### 1. Data Redundancy Removal System

**Folder:** `CodeAlpha_DataRedundancy`

A system designed to identify and reduce redundant data entries in a database.

**Key objectives:**
- Identify duplicate or redundant records.
- Validate incoming data.
- Prevent unnecessary duplicate database entries.
- Maintain organized and reliable data.

**Technologies:** Node.js, Express.js, PostgreSQL, HTML, CSS, JavaScript.

### 2. SQL Security System – Detecting Data Leaks Using SQL Injection

**Folder:** `CodeAlpha_SQLSecurity`

A security-focused application designed to protect user information and reduce SQL injection vulnerabilities.

**Implemented features:**
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Parameterized SQL queries.
- AES-256-GCM encryption utility.

**Technologies:** Node.js, Express.js, PostgreSQL, JavaScript, bcrypt, JWT, Node.js Crypto.

## Repository Structure

```text
codealpha_tasks/
│
├── CodeAlpha_DataRedundancy/
│   ├── config/
│   ├── controller/
│   ├── public/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── CodeAlpha_SQLSecurity/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── public/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Maathew-J/codealpha_tasks.git
cd codealpha_tasks
```

### Run Data Redundancy Project

```bash
cd CodeAlpha_DataRedundancy
npm install
```

Configure the required environment variables and database connection, then run:

```bash
node server.js
```

### Run SQL Security Project

```bash
cd CodeAlpha_SQLSecurity
npm install
```

Configure the required environment variables and PostgreSQL database, then run:

```bash
npm run dev
```

## Security Notes

- Environment files containing credentials are excluded from Git.
- Never publish database passwords, JWT secrets, or encryption keys.
- Use parameterized queries to help prevent SQL injection.
- Store passwords using secure password hashing.

## Internship

**Organization:** CodeAlpha  
**Domain:** Cloud Computing  
**Projects:** Data Redundancy Removal System and SQL Security System.

---

Developed as part of the CodeAlpha Cloud Computing Internship.
