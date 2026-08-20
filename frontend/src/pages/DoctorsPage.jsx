import React, { useState, useEffect } from 'react';

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/v1/doctors')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch doctor information');
        }
        return res.json();
      })
      .then((doctorsList) => {
        setData(doctorsList);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Our Doctors</h2>
      
      {loading && <div className="loading">Loading doctor profiles...</div>}
      
      {error && <div className="error">Error: {error}</div>}
      
      {!loading && !error && (
        <div className="doctors-grid">
          {data.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <h3>{doctor.name}</h3>
              <p><strong>Specialisation:</strong> {doctor.specialisation}</p>
              <p>
                <strong>Availability:</strong>{' '}
                <span className={`availability ${doctor.available ? 'available' : 'unavailable'}`}>
                  {doctor.available ? 'Available' : 'Unavailable'}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorsPage;
