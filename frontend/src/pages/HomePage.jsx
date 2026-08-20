import React, { useState, useEffect } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function HomePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/v1/appointments')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch appointments');
        }
        return res.json();
      })
      .then((data) => {
        setAppointments(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Current Scheduled Appointments</h2>

      {loading && <div className="loading">Loading appointments...</div>}

      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && (
        <>
          <div className="appointment-list">
            {appointments.map((appt) => (
              <AppointmentCard
                key={appt.id}
                patientName={appt.patientName}
                doctorName={appt.doctorName}
                date={appt.date}
                timeSlot={appt.timeSlot}
                status={appt.status}
              />
            ))}
          </div>
          {appointments.length === 0 && (
            <p style={{ textAlign: 'center', marginTop: '20px' }}>No appointments found.</p>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;
