# 🏢 Nexus EMS - Employee Management System

[![Spring Boot](https://img.shields.io/badge/Spring--Boot-2.7.18-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.2.0-646CFF?logo=vite)](https://vitejs.dev/)
[![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)](https://openjdk.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A full-stack, enterprise-grade **Employee Management System (EMS)** designed for managing organizational personnel, department allocations, financial payroll calculations, and real-time workforce statistics. Built with a **Java Spring Boot REST API** backend and a **React + Vite** frontend with a light, responsive design system.

---

## ✨ Features

- 📊 **Executive Overview Dashboard**: Real-time stats calculation (Total Headcount, Active Rate, Monthly Payroll expenditure, Department distribution).
- 👥 **Employee Directory**:
  - **CRUD Operations**: Add, view, edit, and delete employee records.
  - **Live Search**: Instant keyword search across employee name, email, and job roles.
  - **Multi-Filter**: Filter by department and employment status (`ACTIVE`, `ON_LEAVE`, `INACTIVE`).
  - **Dual Layout**: Toggle seamlessly between Grid Card view and Table List view.
  - **CSV Data Export**: One-click export of workforce data into CSV spreadsheets.
- 🏢 **Department Operations**:
  - View department codes, descriptions, and active headcount.
  - Interactive department employee counter pre-filters team members directly.
  - Add & edit company departments.
- ⚡ **Spring Boot REST API**: Structured controller-service-repository architecture with global JSON exception handling.
- 🗄️ **In-Memory H2 Database**: Plug-and-play local database with web console enabled (`/h2-console`).

---

## 🛠️ Tech Stack

| Layer | Technologies & Tools |
|---|---|
| **Frontend** | React 18, Vite, Lucide Icons, CSS Design System |
| **Backend** | Java 17 / 8, Spring Boot 2.7.18, Spring Data JPA, Spring Web |
| **Database** | H2 In-Memory Database (MySQL compatible) |
| **Build & Tooling** | Apache Maven, npm, Git |

---

## 📁 Project Architecture

```
Employee-Management-System/
├── backend/                             # Java Spring Boot REST API
│   ├── pom.xml                          # Maven dependencies
│   └── src/
│       └── main/
│           ├── java/com/ems/
│           │   ├── EmployeeManagementApplication.java
│           │   ├── config/              # CORS config & demo data seeder
│           │   ├── controller/          # REST API endpoints
│           │   ├── dto/                 # Data transfer objects
│           │   ├── entity/              # JPA database entities
│           │   ├── exception/           # Global exception handler
│           │   ├── repository/          # JPA SQL repositories
│           │   └── service/             # Business logic layer
│           └── resources/
│               └── application.properties # Server & database settings
│
└── frontend/                            # React + Vite Frontend
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── components/                  # Reusable UI components
        ├── features/                    # Feature modules (employees, departments, dashboard)
        ├── pages/                       # Page routes & views
        ├── services/                    # API client integration
        ├── styles/                      # CSS design tokens & themes
        ├── App.jsx
        └── main.jsx
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18+ 
- **Java JDK**: JDK 8 or JDK 17+
- **Maven**: (Or Maven Wrapper)

### 1. Run the Backend (Java Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
- **REST API Base URL**: `http://localhost:8080/api/v1`
- **H2 Database Console**: `http://localhost:8080/h2-console` *(JDBC URL: `jdbc:h2:mem:emsdb`)*

### 2. Run the Frontend (React + Vite)
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
- **React Frontend Application**: `http://localhost:5173`

---

## 📡 REST API Documentation

### Employees Endpoints (`/api/v1/employees`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/employees` | Get all employees (supports `?query=`, `?department=`, `?status=`) |
| `GET` | `/api/v1/employees/{id}` | Get employee by ID |
| `POST` | `/api/v1/employees` | Create new employee record |
| `PUT` | `/api/v1/employees/{id}` | Update existing employee record |
| `DELETE` | `/api/v1/employees/{id}` | Remove employee |

### Departments Endpoints (`/api/v1/departments`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/departments` | Get all departments with headcount |
| `POST` | `/api/v1/departments` | Create new department |
| `PUT` | `/api/v1/departments/{id}` | Update department details |
| `DELETE` | `/api/v1/departments/{id}` | Delete department |

### Dashboard Analytics (`/api/v1/dashboard`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/dashboard/stats` | Fetch summary headcount, active rate, payroll & department metrics |

---

## 📤 Pushing to GitHub

To push this repository to your GitHub account:

1. **Initialize Git**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Complete Employee Management System"
   ```

2. **Add Remote & Push**:
   Create a new empty repository on [GitHub](https://github.com/new) named `Employee-Management-System`, then run:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/Employee-Management-System.git
   git push -u origin main
   ```

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for details.
