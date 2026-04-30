import React from "react";

export default function Login({ setIsLoggedIn }) {

  const login = async () => {
    const res = await fetch("http://127.0.0.1:8000/login", {
      method: "POST"
    });

    const data = await res.json();

    localStorage.setItem("token", data.access_token);

    setIsLoggedIn(true);
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <button onClick={login}>Login</button>
    </div>
  );
}