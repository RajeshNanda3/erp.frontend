import React, { useState } from 'react';
import api from '../services/api';


function AddMedicineForm({ onMedicineAdded }) {
  const [form, setForm] = useState({
    name: '',
    manufacturer: '',
    itemType: 'tablet',
    composition: '',
    hsnCode: '',
    batchNo: '',
    expiryDate: '',
    ptr: '',
    mrp: '',
    discount: '',
    gst: '',
    quantityStrips: '',
    tabletsPerStrip: '',
    looseTablets: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const batch = {
        batchNo: form.batchNo,
        expiryDate: form.expiryDate,
        ptr: Number(form.ptr),
        mrp: Number(form.mrp),
        discount: Number(form.discount) || 0,
        // gst: Number(form.gst) || 0,
        quantityStrips: Number(form.quantityStrips),
        
        looseTablets: Number(form.looseTablets) || 0,
      };

      const res = await api.post('/api/medicines/add', {
        name: form.name,
        manufacturer: form.manufacturer,
        gst: Number(form.gst),
        itemType: form.itemType,
        composition: form.composition,
        hsnCode: form.hsnCode,
        batches: [batch],
        tabletsPerStrip: Number(form.tabletsPerStrip) || 1,
      });

      if (res.data) {
        alert('✅ Medicine added successfully!');
        onMedicineAdded?.(res.data);

        setForm({
          name: '',
          manufacturer: '',
          itemType: 'tablet',
          composition: '',
          hsnCode: '',
          batchNo: '',
          expiryDate: '',
          ptr: '',
          mrp: '',
          discount: '',
          gst: '',
          quantityStrips: '',
          tabletsPerStrip: '',
          looseTablets: '',
        });
      }
    } catch (err) {
      console.error('❌ Error adding medicine:', err);
      alert('Failed to add medicine. Please check console for details.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Add New Medicine</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {/* General Info */}
        <input name="name" value={form.name} onChange={handleChange} placeholder="Medicine Name *" required className="border p-2 rounded" />
        <input name="manufacturer" value={form.manufacturer} onChange={handleChange} placeholder="Manufacturer" className="border p-2 rounded" />
        <select name="itemType" value={form.itemType} onChange={handleChange} className="border p-2 rounded">
          <option value="Tablet">Tablet</option>
          <option value="Capsule">Capsule</option>
          <option value="Syrup">Syrup</option>
          <option value="Injection">Injection</option>
          <option value="Ointment">Ointment</option>
          <option value="Gel">Gel</option>
          <option value="Other">Other</option>
        </select>
        <input name="composition" value={form.composition} onChange={handleChange} placeholder="Composition" className="border p-2 rounded" />
        <input name="hsnCode" value={form.hsnCode} onChange={handleChange} placeholder="HSN Code" className="border p-2 rounded" />

        {/* Batch Info */}
        <input name="batchNo" value={form.batchNo} onChange={handleChange} placeholder="Batch No " className="border p-2 rounded" />
        <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} className="border p-2 rounded" />
        <input type="number" step="0.01" name="ptr" value={form.ptr} onChange={handleChange} placeholder="PTR " className="border p-2 rounded" />
        <input type="number" step="0.01" name="mrp" value={form.mrp} onChange={handleChange} placeholder="MRP "  className="border p-2 rounded" />
        <input type="number" step="0.01" name="discount" value={form.discount} onChange={handleChange} placeholder="Discount %" className="border p-2 rounded" />
        <input type="number" step="0.01" name="gst" value={form.gst} onChange={handleChange} placeholder="GST %*"required className="border p-2 rounded" />
        <input type="number" name="quantityStrips" value={form.quantityStrips} onChange={handleChange} placeholder="Quantity Strips "  className="border p-2 rounded" />
        <input type="number" name="tabletsPerStrip" value={form.tabletsPerStrip} onChange={handleChange} placeholder="Tablets per Strip*" required className="border p-2 rounded" />
        <input type="number" name="looseTablets" value={form.looseTablets} onChange={handleChange} placeholder="Loose Tablets" className="border p-2 rounded" />

        {/* Actions */}
        <div className="col-span-2 flex justify-end mt-4 space-x-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Save Medicine
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddMedicineForm;
