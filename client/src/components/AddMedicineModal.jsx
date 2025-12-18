// src/components/AddMedicineModal.jsx
import React, { useState } from "react";
import { Dialog } from "@headlessui/react";
import api from "../services/api";

const AddMedicineModal = ({ isOpen, onClose, onMedicineAdded }) => {
  const [form, setForm] = useState({
    name: "",
    manufacturer: "",
    category: "tablet",
    composition: "",
    hsnCode: "",
    batchNo: "",
    expiryDate: "",
    ptr: "",
    mrp: "",
    discount: "",
    taxPercent: "",
    quantityStrips: "",
    tabletsPerStrip: "",
    looseTablets: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ Build batch object according to your schema
      const batch = {
        batchNo: form.batchNo,
        expiryDate: form.expiryDate,
        ptr: Number(form.ptr),
        mrp: Number(form.mrp),
        discount: Number(form.discount) || 0,
        taxPercent: Number(form.taxPercent) || 0,
        quantityStrips: Number(form.quantityStrips),
        tabletsPerStrip: Number(form.tabletsPerStrip) || 1,
        looseTablets: Number(form.looseTablets) || 0,
      };

      // ✅ Send whole medicine with batch array
      const res = await api.post("/medicines", {
        name: form.name,
        manufacturer: form.manufacturer,
        category: form.category.toUpperCase(),
        composition: form.composition,
        hsnCode: form.hsnCode,
        batches: [batch],
      });

      if (res.data) {
        if (onMedicineAdded) onMedicineAdded(res.data);
        onClose();

        // Reset form after success
        setForm({
          name: "",
          manufacturer: "",
          category: "tablet",
          composition: "",
          hsnCode: "",
          batchNo: "",
          expiryDate: "",
          ptr: "",
          mrp: "",
          discount: "",
          taxPercent: "",
          quantityStrips: "",
          tabletsPerStrip: "",
          looseTablets: "",
        });
      }
    } catch (err) {
      console.error("❌ Error adding medicine:", err);
      alert("Failed to add medicine. Please check console for details.");
    }
  };

  return (
    <Dialog open={!!isOpen} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      {/* Panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
          <Dialog.Title className="text-xl font-semibold mb-4">
            Add New Medicine
          </Dialog.Title>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 max-h-[70vh] overflow-y-auto"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* General Info */}
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Medicine Name *"
                required
                className="border p-2 rounded"
              />
              <input
                name="manufacturer"
                value={form.manufacturer}
                onChange={handleChange}
                placeholder="Manufacturer"
                className="border p-2 rounded"
              />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="tablet">Tablet</option>
                <option value="capsule">Capsule</option>
                <option value="syrup">Syrup</option>
                <option value="injection">Injection</option>
                <option value="ointment">Ointment</option>
                <option value="gel">Gel</option>
                <option value="other">Other</option>
              </select>
              <input
                name="composition"
                value={form.composition}
                onChange={handleChange}
                placeholder="Composition"
                className="border p-2 rounded"
              />
              <input
                name="hsnCode"
                value={form.hsnCode}
                onChange={handleChange}
                placeholder="HSN Code"
                className="border p-2 rounded"
              />

              {/* Batch Info */}
              <input
                name="batchNo"
                value={form.batchNo}
                onChange={handleChange}
                placeholder="Batch No *"
                required
                className="border p-2 rounded"
              />
              <input
                type="date"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                required
                className="border p-2 rounded"
              />

              <input
                type="number"
                step="0.01"
                name="ptr"
                value={form.ptr}
                onChange={handleChange}
                placeholder="PTR *"
                required
                className="border p-2 rounded"
              />
              <input
                type="number"
                step="0.01"
                name="mrp"
                value={form.mrp}
                onChange={handleChange}
                placeholder="MRP *"
                required
                className="border p-2 rounded"
              />
              <input
                type="number"
                step="0.01"
                name="discount"
                value={form.discount}
                onChange={handleChange}
                placeholder="Discount %"
                className="border p-2 rounded"
              />
              <input
                type="number"
                step="0.01"
                name="taxPercent"
                value={form.taxPercent}
                onChange={handleChange}
                placeholder="GST %"
                className="border p-2 rounded"
              />

              <input
                type="number"
                name="quantityStrips"
                value={form.quantityStrips}
                onChange={handleChange}
                placeholder="Quantity Strips *"
                required
                className="border p-2 rounded"
              />
              <input
                type="number"
                name="tabletsPerStrip"
                value={form.tabletsPerStrip}
                onChange={handleChange}
                placeholder="Tablets per Strip"
                className="border p-2 rounded"
              />
              <input
                type="number"
                name="looseTablets"
                value={form.looseTablets}
                onChange={handleChange}
                placeholder="Loose Tablets"
                className="border p-2 rounded"
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save Medicine
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default AddMedicineModal;
