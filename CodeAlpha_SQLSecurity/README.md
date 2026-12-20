# CodeAlpha SQL Security System

## About the Project
The CodeAlpha SQL Security System is a cloud-oriented web application developed as part of the CodeAlpha Cloud Computing Internship.

The project focuses on protecting user information and preventing SQL Injection attacks through secure authentication, encrypted data handling, and controlled API access.

## Features
- User registration and login
- Password hashing using bcrypt
- SQL Injection prevention using parameterized queries
- JWT-based authentication
- Protected user profile API
- PostgreSQL database integration
- AES-256-GCM encryption for sensitive data (implementation in progress)

## Technologies Used
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JSON Web Token (JWT)
- **Password Security:** bcrypt
- **Encryption:** Node.js Crypto module
- **Testing:** Postman

## Project Structure

```text
CodeAlpha_SQLSecurity/
├── config/
│   └── database.js
├── controllers/
│   └── authController.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   └── authRoutes.js
├── utils/
│   └── encryption.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Maathew-J/codealpha_tasks.git
```

2. Navigate to the project folder:

