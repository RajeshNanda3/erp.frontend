import React, { useState } from "react";
import axios from "axios";
import api, { setAuthToken } from "../services/api";

const AddCustomer = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(formData)
      // setAuthToken(Cookies.get("token"));
       const res =  await api.post("/api/customers/add", formData, { withCredentials: true });
       console.log(res);
       alert("Customer added successfully!");
      setMessage(res.data.message);
      setFormData({ name: "", phone: "", email: "", address: "",  });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding customer");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Customer</h2>
      {message && <p className="mb-2 text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "phone", "email", "address", ].map((field) => (
          <input
            key={field}
            type="text"
            name={field}
            placeholder={field}
            value={formData[field]}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
        ))}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Add Customer
        </button>
      </form>
    </div>
  );
};

export default AddCustomer;
