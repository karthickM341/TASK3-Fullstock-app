import React, { useEffect, useState } from "react";
import axios from "axios";

function Patient() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const fetchPatients = () => {
    axios.get("http://127.0.0.1:8000/patients/")
      .then(res => setPatients(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const addPatient = () => {
    axios.post("http://127.0.0.1:8000/patients/", {
      name,
      phone
    })
    .then(() => {
      setName("");
      setPhone("");
      fetchPatients();
    })
    .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Patients</h2>

      <input
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={addPatient}>Add Patient</button>

      <ul>
        {patients.map(p => (
          <li key={p.id}>{p.name} - {p.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default Patient;