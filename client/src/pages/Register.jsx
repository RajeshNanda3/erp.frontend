// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "staff" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await register(form);
    if (res.success) {
      // user is auto-logged-in (token set in context/localStorage)
      navigate("/"); // go to dashboard or route of your choice
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Register</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <input name="name" value={form.name} onChange={onChange} placeholder="Full name" className="w-full p-2 border mb-2 rounded" required />
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="w-full p-2 border mb-2 rounded" required />
        <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" className="w-full p-2 border mb-2 rounded" required />
        <select name="role" value={form.role} onChange={onChange} className="w-full p-2 border mb-4 rounded">
          <option value="staff">Staff</option>
          <option value="pharmacist">Pharmacist</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">Register & Login</button>
      </form>
    </div>
  );
}
