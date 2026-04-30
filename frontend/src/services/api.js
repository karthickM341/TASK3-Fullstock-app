const API = "http://127.0.0.1:8000";

const getToken = () => localStorage.getItem("token");

// GET doctors
export const getDoctors = async () => {
  const res = await fetch(`${API}/doctors/`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  return res.json();
};

// ADD doctor
export const addDoctor = async (data) => {
  return fetch(`${API}/doctors/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(data),
  });
};
