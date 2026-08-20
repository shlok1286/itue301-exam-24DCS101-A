# MedCare Plus - Hospital Appointment System

This is the implementation of the **ITUE301 Advanced Web Development Frameworks Practical Exam — Set A: Hospital Appointment System**.

## 1. Project Structure
```text
itue301-exam-24DCS101-A/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── AppointmentCard.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DoctorsPage.jsx
│   │   │   └── BookingPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   ├── mongoose-demo.js
│   └── package.json
│
├── .gitignore
├── README.md
└── PROJECT_CONTEXT.md
```

---

## 2. Environment Variables & MongoDB Setup

1. **MongoDB Configuration**:
   The local MongoDB server is expected to be running at:
   `mongodb://localhost:27017/`
   The database name is:
   `medcare_plus`

2. **Environment File**:
   Create a `.env` file inside the `backend` folder containing the connection string:
   ```env
   MONGO_URI=mongodb://localhost:27017/medcare_plus
   ```
   *Note: A template `backend/.env.example` is provided in the repository.*

---

## 3. Backend Setup & Run

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Express server (in-memory endpoints):
   ```bash
   npm start
   ```
   The backend server runs on `http://localhost:5000`.

4. Run Mongoose database & schema validation demo (Task 5):
   ```bash
   npm run mongoose-demo
   ```

---

## 4. Frontend Setup & Run

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite React development server:
   ```bash
   npm run dev
   ```
   The frontend application runs on `http://localhost:3000` (configured with a dev proxy targeting backend API endpoints on `http://localhost:5000`).

---

## 5. API Endpoints

The Express backend exposes these RESTful endpoints:
* **GET** `/api/v1/doctors` - Retrieves all doctors list (HTTP 200).
* **GET** `/api/v1/appointments` - Retrieves all scheduled appointments (HTTP 200).
* **POST** `/api/v1/appointments` - Submits a new appointment to the in-memory array (HTTP 201).
