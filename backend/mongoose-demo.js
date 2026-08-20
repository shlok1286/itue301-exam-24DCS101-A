const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

async function runDemo() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("Error: MONGO_URI environment variable is not defined in .env");
    process.exit(1);
  }

  console.log(`Connecting to MongoDB at: ${uri}`);
  try {
    await mongoose.connect(uri);
    console.log("Successfully connected to MongoDB.");

    // Clean up existing test data to ensure a clean run each time (avoid duplicate unique email errors)
    await Patient.deleteMany({ email: /test.*@example\.com/ });
    await Doctor.deleteMany({ email: /test.*@example\.com/ });
    await Appointment.deleteMany({});

    console.log("\n==========================================");
    console.log("TASK 5: DEMONSTRATING SCHEMA INSERTIONS");
    console.log("==========================================");

    // 1. Create and save a valid Patient
    const patient = new Patient({
      name: "Jane Watson",
      email: "test.jane@example.com",
      phone: "555-0199",
      bloodGroup: "AB-",
      age: 32
    });
    const savedPatient = await patient.save();
    console.log("\n1. Saved Patient document:");
    console.log(JSON.stringify(savedPatient, null, 2));

    // 2. Create and save a valid Doctor
    const doctor = new Doctor({
      name: "Dr. Elizabeth Blackwell",
      email: "test.elizabeth@example.com",
      specialisation: "General Medicine",
      available: true
    });
    const savedDoctor = await doctor.save();
    console.log("\n2. Saved Doctor document:");
    console.log(JSON.stringify(savedDoctor, null, 2));

    // 3. Create and save a valid Appointment referencing Patient & Doctor
    const appointment = new Appointment({
      patientId: savedPatient._id,
      doctorId: savedDoctor._id,
      date: "2026-08-25",
      timeSlot: "09:00 AM - 09:30 AM",
      status: "confirmed",
      reason: "Initial general check-up consultation"
    });
    const savedAppointment = await appointment.save();
    console.log("\n3. Saved Appointment document (referencing Patient and Doctor):");
    console.log(JSON.stringify(savedAppointment, null, 2));

    console.log("\n==========================================");
    console.log("TASK 5: DEMONSTRATING VALIDATION FAILURES");
    console.log("==========================================");

    // Failure Case A: Invalid Blood Group Enum
    try {
      console.log("\nCase A: Trying to save Patient with invalid blood group ('Z+')...");
      const invalidPatient = new Patient({
        name: "Sam Adams",
        email: "test.sam@example.com",
        bloodGroup: "Z+", // Invalid blood group
        age: 45
      });
      await invalidPatient.save();
      console.log("Error: Expected validation failure but document saved successfully!");
    } catch (error) {
      console.log("Caught expected validation error!");
      
      const formattedErrors = {};
      if (error.name === 'ValidationError') {
        Object.keys(error.errors).forEach((key) => {
          formattedErrors[key] = error.errors[key].message;
        });
      } else {
        formattedErrors.general = error.message;
      }
      
      // Print structured JSON validation error response
      console.log("Structured JSON Error Response:");
      console.log(JSON.stringify({ success: false, errorType: error.name, errors: formattedErrors }, null, 2));
    }

    // Failure Case B: Appointment reason too long (> 300 characters)
    try {
      console.log("\nCase B: Trying to save Appointment with a reason longer than 300 characters...");
      const longReason = "This is a very long reason ".repeat(15); // > 300 characters
      const invalidAppointment = new Appointment({
        patientId: savedPatient._id,
        doctorId: savedDoctor._id,
        date: "2026-08-26",
        timeSlot: "11:00 AM",
        reason: longReason
      });
      await invalidAppointment.save();
      console.log("Error: Expected validation failure but document saved successfully!");
    } catch (error) {
      console.log("Caught expected validation error!");
      
      const formattedErrors = {};
      if (error.name === 'ValidationError') {
        Object.keys(error.errors).forEach((key) => {
          formattedErrors[key] = error.errors[key].message;
        });
      } else {
        formattedErrors.general = error.message;
      }
      
      // Print structured JSON validation error response
      console.log("Structured JSON Error Response:");
      console.log(JSON.stringify({ success: false, errorType: error.name, errors: formattedErrors }, null, 2));
    }

  } catch (err) {
    console.error("Unexpected error in database connection or schema demo:", err);
  } finally {
    await mongoose.connection.close();
    console.log("\nDatabase connection closed.");
  }
}

runDemo();
