import React, { useEffect, useState } from "react";
import axios from "axios";

function Appointment() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  const [doctorId, setDoctorId] = useState("");
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/doctors/")
      .then(res => setDoctors(res.data));

    axios.get("http://127.0.0.1:8000/patients/")
      .then(res => setPatients(res.data));
  }, []);

  const bookAppointment = () => {
    axios.post("http://127.0.0.1:8000/appointments/", {
      doctor_id: doctorId,
      patient_id: patientId,
      appointment_date: date
    })
    .then(() => alert("Appointment booked"))
    .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Book Appointment</h2>

      <select onChange={(e) => setDoctorId(e.target.value)}>
        <option>Select Doctor</option>
        {doctors.map(d => (
          <option key={d.id} value={d.id}>{d.name}</option>
        ))}
      </select>

      <select onChange={(e) => setPatientId(e.target.value)}>
        <option>Select Patient</option>
        {patients.map(p => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={bookAppointment}>Book</button>
    </div>
  );
}

export default Appointment;