import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Login from "./Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");


  // Fetch doctors
  const fetchDoctors = () => {
    axios.get("http://127.0.0.1:8000/doctors/")
      .then(res => setDoctors(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Add doctor
  const addDoctor = () => {
    axios.post("http://127.0.0.1:8000/doctors/", {
      name: name,
      specialization: specialization
    })
    .then(() => {
      setName("");
      setSpecialization("");
      fetchDoctors(); // refresh list
    })
    .catch(err => console.log(err));
  };

return (
  <div className="container">

    {!isLoggedIn ? (
      <Login setIsLoggedIn={setIsLoggedIn} />
    ) : (
      <>
        <button onClick={() => {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
        }}>
          Logout
        </button>

        <div className="card">
          <h1>Doctor Management</h1>

          <input
            placeholder="Doctor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />

          <button onClick={addDoctor}>Add Doctor</button>
        </div>

        <div className="card">
          <h2>Doctor List</h2>

          {doctors.length === 0 ? (
            <p>No doctors found</p>
          ) : (
            <ul>
              {doctors.map((doc) => (
                <li key={doc.id}>
                  {doc.name} - {doc.specialization}
                </li>
              ))}
            </ul>
          )}
        </div>
      </>
    )}

  </div>
);
}

export default App;