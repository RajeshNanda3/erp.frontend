import React, { useState, useEffect, useRef } from "react";
import api from "../services/api";

const SelectMedicineModal = ({ onClose, onSelect }) => {
  const [search, setSearch] = useState("");
  const [medicines, setMedicines] = useState([]);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (search.trim() === "") {
      setMedicines([]);
      return;
    }

    // Clear previous debounce timer
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Set new debounce timer
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await api.get(`/api/medicines/search?query=${search}&limit=20`);
        setMedicines(res.data);
      } catch (err) {
        console.error("Search error:", err);
      }
    }, 500); // 500ms debounce delay

    // Cleanup on unmount
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-4 rounded shadow w-96">
        <h3 className="font-bold mb-2">Select Medicine</h3>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border px-2 py-1 mb-2"
          placeholder="Type to search..."
        />

        <ul className="max-h-60 overflow-y-auto">
          {medicines.map((med) => (
            <li
              key={med._id}
              className="p-2 border-b hover:bg-gray-100 cursor-pointer"
              onClick={() => onSelect(med)}
            >
              {med.name} (MRP: {med.mrp}, PTR: {med.ptr})
            </li>
          ))}
        </ul>

        <button
          onClick={onClose}
          className="mt-2 px-4 py-1 bg-red-500 text-white rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SelectMedicineModal;
