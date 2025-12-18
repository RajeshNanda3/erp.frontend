import React, { useState } from "react";
import axios from "axios";

const AddSupplier = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    address: "",
    gstNumber: "",
    drugLicenceNo: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/suppliers/add", formData);
      setMessage(res.data.message);
      setFormData({ name: "", contact: "", email: "", address: "", gstNumber: "", drugLicenceNo: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding supplier");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Add Supplier</h2>
      {message && <p className="mb-2 text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "contact", "email", "address", "gstNumber", "drugLicenceNo"].map((field) => (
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
          Add Supplier
        </button>
      </form>
    </div>
  );
};

export default AddSupplier;
