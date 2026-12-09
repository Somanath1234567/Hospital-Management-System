# Hospital Management System — Connected Starter Project

This starter implements one connected Patient Management module:

React (Vite) → Spring Boot REST API → Spring Data JPA → MySQL

## Requirements
- Java 17+
- Maven (or Eclipse with Maven integration)
- Node.js 20+
- MySQL Server 8+

## 1. Create the database
Open MySQL Workbench and run `database/hospital_db.sql`.

The script creates:
- database: `hospital_db`
- table: `patients`

## 2. Configure backend database password
Open:
`backend/src/main/resources/application.properties`

Change:
`spring.datasource.password=YOUR_MYSQL_PASSWORD`

If your MySQL username is not `root`, change the username too.

## 3. Run Spring Boot backend
From a terminal in the `backend` folder:

```bash
mvn spring-boot:run
```

Or import the `backend` folder into Eclipse as an Existing Maven Project, update Maven, then run `HospitalBackendApplication.java` as a Spring Boot App.

Backend URL:
`http://localhost:8080`

Patient API:
`http://localhost:8080/api/patients`

## 4. Test with Postman
- GET `http://localhost:8080/api/patients`
- POST `http://localhost:8080/api/patients`
  Body → raw → JSON:

```json
{
  "fullName": "Ravi Kumar",
  "dateOfBirth": "2000-05-15",
  "gender": "Male",
  "phone": "9876543210",
  "email": "ravi@example.com",
  "address": "Hyderabad",
  "bloodGroup": "O+",
  "allergies": "None"
}
```

- GET `http://localhost:8080/api/patients/1`
- PUT `http://localhost:8080/api/patients/1` (send the same JSON structure)
- DELETE `http://localhost:8080/api/patients/1`

The ID in GET/PUT/DELETE must exist.

## 5. Run React frontend
Open a second terminal in `frontend`:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## How the connection works
1. React sends HTTP requests using `fetch()` to `http://localhost:8080/api/patients`.
2. Spring Boot's `PatientController` receives the request.
3. `PatientService` applies the application logic.
4. `PatientRepository` uses Spring Data JPA to read/write MySQL.
5. Spring Boot returns JSON to React, which refreshes the patient list.

## Important
This is a learning starter, not a production-ready hospital system. Before real deployment, add authentication and role-based access, stronger validation, audit logging, backups, HTTPS, privacy controls, and security review. Do not use real patient medical data for testing.
