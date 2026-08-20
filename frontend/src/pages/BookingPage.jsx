import React, { useState, useEffect } from 'react';

function BookingPage() {
  // Separate state variables for form inputs to satisfy the exam requirement
  // "At least two state values must be used meaningfully."
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  // Auxiliary states
  const [doctors, setDoctors] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get today's local date in YYYY-MM-DD format
  const todayObj = new Date();
  const year = todayObj.getFullYear();
  const month = String(todayObj.getMonth() + 1).padStart(2, '0');
  const day = String(todayObj.getDate()).padStart(2, '0');
  const minDateStr = `${year}-${month}-${day}`;

  // Get max date (today + 30 days) in YYYY-MM-DD format
  const maxDateObj = new Date();
  maxDateObj.setDate(maxDateObj.getDate() + 30);
  const maxYear = maxDateObj.getFullYear();
  const maxMonth = String(maxDateObj.getMonth() + 1).padStart(2, '0');
  const maxDay = String(maxDateObj.getDate()).padStart(2, '0');
  const maxDateStr = `${maxYear}-${maxMonth}-${maxDay}`;

  // Fetch doctor options from backend to populate doctor dropdown
  useEffect(() => {
    fetch('/api/v1/doctors')
      .then((res) => {
        if (!res.ok) throw new Error('Could not load doctors');
        return res.json();
      })
      .then((data) => {
        setDoctors(data);
        const firstAvailable = data.find(doc => doc.available);
        if (firstAvailable) {
          setDoctorName(firstAvailable.name);
        } else {
          setDoctorName('');
        }
      })
      .catch((err) => {
        console.error('Error fetching doctors:', err);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!patientName || !doctorName || !date || !timeSlot) {
      setError('Please fill out all fields before booking.');
      return;
    }

    setError('');
    setSuccess(false);
    setIsSubmitting(true);

    const bookingData = {
      patientName,
      doctorName,
      date,
      timeSlot
    };

    fetch('/api/v1/appointments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookingData)
    })
      .then((res) => {
        if (res.status === 201) {
          return res.json();
        } else {
          throw new Error('Failed to book appointment. Server status: ' + res.status);
        }
      })
      .then((data) => {
        setSuccess(true);
        // Clear fields
        setPatientName('');
        setDate('');
        setTimeSlot('');
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      
      <div className="booking-form-container">
        {success && (
          <div className="success-message">
            Appointment booked successfully!
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="patientName">Patient Name</label>
            <input
              type="text"
              id="patientName"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Enter patient full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="doctorName">Doctor Name</label>
            <select
              id="doctorName"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              required
            >
              <option value="">-- Select Doctor --</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.name} disabled={!doc.available}>
                  {doc.name} ({doc.specialisation}){!doc.available ? ' - (Unavailable)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              value={date}
              min={minDateStr}
              max={maxDateStr}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="timeSlot">Time Slot</label>
            <select
              id="timeSlot"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              required
            >
              <option value="">-- Select Time Slot --</option>
              <option value="09:00 AM - 09:30 AM">09:00 AM - 09:30 AM</option>
              <option value="10:00 AM - 10:30 AM">10:00 AM - 10:30 AM</option>
              <option value="11:00 AM - 11:30 AM">11:00 AM - 11:30 AM</option>
              <option value="02:00 PM - 02:30 PM">02:00 PM - 02:30 PM</option>
              <option value="03:00 PM - 03:30 PM">03:00 PM - 03:30 PM</option>
            </select>
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>

        {/* Live Preview Display of Form States */}
        <div className="live-preview">
          <h4>Live Form State Preview</h4>
          <p><strong>Patient Name:</strong> {patientName || '(Waiting for input...)'}</p>
          <p><strong>Doctor Name:</strong> {doctorName || '(Waiting for selection...)'}</p>
          <p><strong>Date:</strong> {date || '(Waiting for selection...)'}</p>
          <p><strong>Time Slot:</strong> {timeSlot || '(Waiting for selection...)'}</p>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
