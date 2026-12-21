# Employee Management System

A React and TypeScript frontend for managing employee records. It provides a table to view employees and forms to create or update records, with delete support.

## Features

- View employees with their ID, name, email, phone, department, and salary
- Add a new employee
- Update an existing employee
- Delete an employee after confirmation
- Validate required fields, 10-digit phone numbers, and positive salaries

## Requirements

- Node.js and npm
- The employee REST API running at `http://localhost:8081/api/employees`

The frontend expects the API to support `GET /api/employees`, `POST /api/employees`, `GET /api/employees/:id`, `PUT /api/employees/:id`, and `DELETE /api/employees/:id`. Make sure the backend allows requests from the frontend development origin.

## Getting started

Install dependencies and start the development server

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the TypeScript project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Routes

| Path | Page |
| --- | --- |
| `/` | Employee list |
| `/add-employee` | Add employee form |
| `/update-employee/:id` | Edit employee form for the given ID |

## Project structure

```text
src/
├── Component/
│   ├── AddEmployeeComponent.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── ListEmployeeComponent.tsx
├── services/
│   └── EmployeeService.ts
├── App.tsx
└── main.tsx
```

`EmployeeService.ts` contains the Axios requests to the employee API. The API base URL is currently defined in that file.

## Technology

- React with TypeScript
- Vite
- React Router
- Axios
- Bootstrap 5
