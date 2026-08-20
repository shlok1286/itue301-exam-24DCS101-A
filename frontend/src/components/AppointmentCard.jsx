import React from 'react';

function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  return (
    <div className="appointment-card">
      <p><strong>Patient Name:</strong> {patientName}</p>
      <p><strong>Doctor Name:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time Slot:</strong> {timeSlot}</p>
      <p>
        <strong>Status:</strong>{' '}
        <span className={`status-badge ${status}`}>
          {status}
        </span>
      </p>
    </div>
  );
}

export default AppointmentCard;
