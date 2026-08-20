# Project Context: Hospital Appointment System (MedCare Plus)

This document provides a detailed overview of the **Hospital Appointment System (MedCare Plus)** designed for the **ITUE301 Advanced Web Development Frameworks Practical Exam — Set A**.

---

## 1. Problem Statement & Understanding

The objective of this project is to build a simple, clean, and functional **Hospital Appointment System** for **MedCare Plus**. The application consists of a React frontend and an Express backend, divided into distinct tasks to demonstrate specific syllabus capabilities covered in Practicals 1 to 5:
- **Task 1: Component Architecture**: Create reusable and structured React components (`HomePage`, `DoctorsPage`, `BookingPage`, `AppointmentCard`).
- **Task 2: Routing and State Management**: Setup SPA routes (`/`, `/doctors`, `/booking`) and managed states using React Router and `useState`.
- **Task 3: Express REST API & Middleware**: Implement Express REST endpoints (`GET /api/v1/appointments`, `POST /api/v1/appointments`, `GET /api/v1/doctors`) with a custom logging middleware and structured error handler, all operating on in-memory arrays.
- **Task 4: REST API Consumption**: Retrieve and render doctor data in `DoctorsPage` dynamically via `fetch()`, using loading, success, and error states.
- **Task 5: MongoDB + Mongoose Implementation**: Create a separate Mongoose implementation with three schemas (`Patient`, `Doctor`, `Appointment`), referencing ODM relations, enum constraints, validations, and custom JSON error handling.

---

## 2. Technologies and Syllabus Concepts Used

The project uses only core concepts defined in **Practicals 1 to 5**:

* **Practical 1 (React Core)**: Vite, React, JSX, Functional Components, Component Architecture, Reusable Components, Component Composition, Props, Parent-to-child data passing, Props Destructuring, `map()`, and key rendering.
* **Practical 2 (State & Routing)**: `useState`, event handlers (`onClick`, `onChange`, `onSubmit`), Controlled Components, React Router (`BrowserRouter`, `Routes`, `Route`, `Link`), and Single Page Application client-side routing.
* **Practical 3 (API Consumption)**: `fetch()`, Promises, `.then()`, `.catch()`, `.finally()`, `async/await` (in db-demo), `useEffect`, side-effects, dependency array, conditional rendering based on loading/error/success states.
* **Practical 4 (Express & REST API)**: Node.js, npm, Express application, HTTP server, REST routes, request/response cycle, status codes (200, 201, 500), `express.json()`, global logging middleware, and global error handling middleware.
* **Practical 5 (Mongoose & MongoDB)**: Local MongoDB connection string (`MONGO_URI`), Mongoose Schemas and Models, field types, ODM validation (required, default, enums, length limits), model references (`ref`), catching validation errors, and formatting them as structured JSON.

---

## 3. System Architecture & Folder Structure

```text
itue301-exam-24DCS101-A/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── AppointmentCard.jsx    <- Reusable card receiving 5 props
│   │   ├── pages/
│   │   │   ├── HomePage.jsx           <- Fetches/displays in-memory appointments
│   │   │   ├── DoctorsPage.jsx        <- Fetches/displays doctors from Express API
│   │   │   └── BookingPage.jsx        <- Managed booking form with state preview
│   │   ├── App.jsx                    <- Route declarations and NavBar Links
│   │   ├── main.jsx                   <- Main rendering entry point
│   │   └── index.css                  <- Clean static styling rules
│   ├── package.json
│   └── vite.config.js                 <- Proxy configuration (port 3000 -> port 5000)
│
├── backend/
│   ├── models/
│   │   ├── Patient.js                 <- Mongoose schema for Patients
│   │   ├── Doctor.js                  <- Mongoose schema for Doctors
│   │   └── Appointment.js             <- Mongoose schema for Appointments (refs Patient/Doctor)
│   ├── .env                           <- Database URI configuration (not committed)
│   ├── .env.example                   <- Template database configuration
│   ├── server.js                      <- Express Server & in-memory API (Task 3 & 4)
│   ├── mongoose-demo.js               <- Isolated Mongoose demo script (Task 5)
│   └── package.json
│
├── .gitignore
└── README.md
```

### Purpose of Important Files

- **`frontend/vite.config.js`**: Resolves Cross-Origin requests by routing frontend requests on `http://localhost:3000/api` through a reverse proxy to `http://localhost:5000/api`. This eliminates the need for the `cors` npm package.
- **`backend/server.js`**: Operates as the HTTP server. It maintains local in-memory arrays for doctors and appointments. It runs in an isolated workspace state separate from MongoDB.
- **`backend/mongoose-demo.js`**: Executes isolated from the server to connect to MongoDB, perform validation checks, demonstrate validation errors as structured JSON, and terminate.
- **`backend/models/`**: House mongoose definitions defining MongoDB document shapes and rules.

---

## 4. Detailed Component & Data Flows

### Props & Component Composition Flow
```mermaid
graph TD
    App[App.jsx] -->|Declares Routes| Pages
    subgraph Pages
        HP[HomePage.jsx]
        DP[DoctorsPage.jsx]
        BP[BookingPage.jsx]
    end
    HP -->|Uses map and passes 5 props| AC[AppointmentCard.jsx]
    style AC fill:#e6fffa,stroke:#0c4a60,stroke-width:2px
```

1. **`AppointmentCard` Props Flow**:
   Parent (`HomePage.jsx`) maps over fetched appointments and passes 5 props to `AppointmentCard`:
   - `patientName`
   - `doctorName`
   - `date`
   - `timeSlot`
   - `status`
   
   The status is used as a class suffix (e.g. `status-badge confirmed`, `status-badge pending`, `status-badge cancelled`) to apply matching static colors.

2. **Booking Page Flow**:
   - `useState` controls form state (`patientName`, `doctorName`, `date`, `timeSlot`).
   - `onChange` events update states.
   - The Doctor dropdown is populated from `GET /api/v1/doctors`. If a doctor is unavailable, they are disabled in the dropdown and labeled `(Unavailable)`.
   - On component mount, the form sets the default doctor selection to the first available doctor dynamically.
   - The Date input is restricted in HTML with `min` and `max` attributes matching `TODAY` and `TODAY + 30 days` to prevent past bookings or bookings beyond 30 days.
   - The backend validates the inputs on `POST /api/v1/appointments`, rejecting empty fields, past dates, or dates exceeding the 30-day future window.
   - Text elements below the form display the values in real time ("Live Preview") to verify react states binding.
   - On Form Submission (`onSubmit`), `fetch('/api/v1/appointments')` sends a `POST` request. On response HTTP 201, a success message displays, and the input states are reset.

3. **Doctors Page API Flow (Practical 3 Async Fetch)**:
   - When the page mounts, `useEffect` executes.
   - State `loading` is set to `true`.
   - `fetch('/api/v1/doctors')` retrieves data.
   - On success: response is saved in state `data`, `loading` becomes `false`.
   - On failure: error message is saved in state `error`, `loading` becomes `false`.
   - Render returns conditional outputs based on state logic (Loading screen, Error alert, or Doctors list).

4. **Express Backend API**:
   - `app.use(express.json())` processes JSON requests.
   - Global `requestLogger` intercepts calls to print `[METHOD] [PATH] [TIMESTAMP]` to server log.
   - Global 500 error handler catches next(error) and replies with a clean JSON body: `{ error: "Internal Server Error", message: "..." }`.

---

## 5. MongoDB & Mongoose Schema Definition (Task 5)

MongoDB collections are used only during Task 5. The database name is `medcare_plus`.

### Mongoose Models

1. **`Patient.js`**:
   - `name`: String, required.
   - `email`: String, required, unique.
   - `phone`: String.
   - `bloodGroup`: String, Enum (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`).
   - `age`: Number.

2. **`Doctor.js`**:
   - `name`: String, required.
   - `email`: String.
   - `specialisation`: String, required.
   - `available`: Boolean, defaults to `true`.

3. **`Appointment.js`**:
   - `patientId`: ObjectId, ref `'Patient'`, required.
   - `doctorId`: ObjectId, ref `'Doctor'`, required.
   - `date`: String, required.
   - `timeSlot`: String, required.
   - `status`: String, Enum (`pending`, `confirmed`, `cancelled`), defaults to `'pending'`.
   - `reason`: String, maximum length 300 characters.

### Schema Validation and Demo Execution (`mongoose-demo.js`)
When running `npm run mongoose-demo`, the script:
1. Connects to `mongodb://localhost:27017/medcare_plus`.
2. Creates and saves test Patient, Doctor, and Appointment documents to demonstrate relationships via ObjectID reference.
3. Intentionally attempts to save models containing:
   - Invalid Patient Blood Group (`Z+`).
   - Invalid Appointment Reason exceeding 300 characters.
4. Catches the errors within a `try/catch` block, sanitizes Mongoose validation stacks, and prints a structured JSON response to console:
   ```json
   {
     "success": false,
     "errorType": "ValidationError",
     "errors": {
       "bloodGroup": "Z+ is not a valid blood group"
     }
   }
   ```

---

## 6. Installation, Run, and Testing

### Setup Environment
In `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/medcare_plus
```

### Run Commands
- **Install dependencies**: `npm run install:all` from the root directory.
- **Run Backend**: `npm run start:backend` (runs `node server.js` from `backend` on port 5000).
- **Run Frontend**: `npm run start:frontend` (runs Vite dev server on port 3000).
- **Run MongoDB Demo**: `npm run mongoose-demo` from backend folder to test Mongoose schemas.

### Testing Procedures
1. **Verify Client SPA Routing**: Click Home, Doctors, Book Appointment. URL should update without page refresh.
2. **Verify Loading and Data Fetching**: Open Doctors Page. You should see a "Loading doctor profiles..." indicator briefly before the Doctor data defined in the Express backend is returned through GET /api/v1/doctors and rendered dynamically by React.
3. **Verify Request Logger**: Check backend server terminal. You should see logged details for requests:
   `[GET] /api/v1/doctors [2026-08-20T10:15:20.000Z]`
4. **Verify Form Booking**: Fill out form. Verify live previews change on input change. Submit form. Confirm success banner displays and the appointment appears in the HomePage list.
5. **Verify MongoDB**: Run `npm run mongoose-demo` in backend. Check MongoDB Compass for `medcare_plus` database and confirmation of structured validation errors printed in terminal.

---

## 7. Viva Q&A Guide (Based ONLY on this implementation)

**Q1: How did you implement routing in this React SPA?**
> "I configured React Router inside `App.jsx` using `BrowserRouter`, `Routes`, and `Route` to handle client-side rendering. To navigate without full page reloads, I used the `Link` component from `react-router-dom` instead of traditional `<a>` tags."

**Q2: How does the frontend communicate with the backend without CORS issues?**
> "Instead of installing the `cors` package on the Express server, I configured a reverse proxy in Vite inside `frontend/vite.config.js`. Any request starting with `/api` is proxy-routed to `http://localhost:5000` under the hood."

**Q3: How are the states managed in the Appointment Booking form?**
> "I used the `useState` hook to manage form inputs as individual state variables: `patientName`, `doctorName`, `date`, and `timeSlot`. As the user types, the `onChange` event updates these states, and a real-time live preview panel displays the updated states dynamically."

**Q4: How did you structure the loading and error states during API consumption?**
> "In the `DoctorsPage` component, I initialized three states: `data`, `loading` (defaulting to true), and `error` (defaulting to null). In `useEffect`, I trigger a `fetch()` call. Depending on the promise outcome, I update these states and conditionally render either a loading loader, an error message, or list doctors."

**Q5: What is the custom middleware you created and how does it work?**
> "I created `requestLogger`, which catches requests globally. It logs the HTTP method, route path, and current timestamp to the console before invoking the `next()` callback, allowing the request lifecycle to proceed to subsequent route handlers."

**Q6: Explain the difference between Tasks 3/4 and Task 5 in terms of data storage.**
> "Tasks 3 and 4 operate entirely on in-memory arrays declared in `backend/server.js`. Task 5 is a separate, offline demonstration in `backend/mongoose-demo.js` that connects to MongoDB via Mongoose and demonstrates schemas (Patient, Doctor, Appointment) with references, enum validations, and structured JSON validation errors."

**Q7: How did you handle Mongoose validations and format errors?**
> "In `mongoose-demo.js`, whenever Mongoose throws a `ValidationError` due to schema constraint violations (like an invalid blood group), I catch the error, iterate through `error.errors`, extract only the validation message for each field, and log it to the console as structured JSON."

---

## 8. Final Project Checklist

- [x] Functional client-side Routing works (/ , /doctors , /booking).
- [x] Reusable `AppointmentCard` displays all 5 required fields.
- [x] Status colors change statically (confirmed, pending, cancelled) via simple CSS classes.
- [x] Booking form controls inputs using `useState` and provides live preview on screen.
- [x] Backend logger records `[METHOD] [PATH] [TIMESTAMP]` format.
- [x] In-memory endpoints for doctors (GET) and appointments (GET/POST) operate correctly.
- [x] DoctorsPage renders loading and error messages using fetching lifecycle.
- [x] Global 500 error handler formats structured JSON.
- [x] Mongoose models defined for Doctor, Patient, and Appointment with relations (`ref`).
- [x] Mongoose validation failures demonstrate enum (`bloodGroup`) and length restriction error catches.
- [x] Config loads from `.env` inside `backend/` and ignores it in Git.
