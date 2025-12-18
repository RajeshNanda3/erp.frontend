import React, { useState } from "react";
import SelectMedicineModal from "../components/SelectMedicineModal";
import api from "../services/api";

const PurchaseEntry = () => {
  const [supplier, setSupplier] = useState({
    name: "",
    invoiceNo: "",
    invoiceDate: "",
    contact: ""
  });

  const [items, setItems] = useState([
    {
      name: "",
      _id: "",
      batchNo: "",
      mrp: "",
      expiry: "",
      quantity: "",
      looseTablets: "",
      free: "",
      ptr: "",
      discount: "",
      gst: "",
      total: ""
    }
  ]);

  const [showMedicineModal, setShowMedicineModal] = useState(false);
  const [activeRowIndex, setActiveRowIndex] = useState(null);

  const handleSupplierChange = (e) => {
    const { name, value } = e.target;
    setSupplier((prev) => ({ ...prev, [name]: value }));
  };

  const handleMedicineSelect = (medicine) => {
    const updated = [...items];
    updated[activeRowIndex].name = medicine.name;
    setItems(updated);
    setShowMedicineModal(false);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;

    // calculate total
    const ptr = parseFloat(updatedItems[index].ptr) || 0;
    const qty = parseFloat(updatedItems[index].quantity) || 0;
    const looseTablets = parseFloat(updatedItems[index].looseTablets) || 0;
    const free = parseFloat(updatedItems[index].free) || 0;
    const discount = parseFloat(updatedItems[index].discount) || 0;
    const gst = parseFloat(updatedItems[index].gst) || 0;

    const effectiveQty = qty + looseTablets;
    const subtotal = ptr * effectiveQty;
    const afterDiscount = subtotal - (subtotal * discount) / 100;
    const withGst = afterDiscount + (afterDiscount * gst) / 100;

    updatedItems[index].total = withGst.toFixed(2);

    setItems(updatedItems);
  };

  const addRow = () => {
    setItems([
      ...items,
      {
        name: "",
       
        batchNo: "",
        mrp: "",
        expiry: "",
        quantity: "",
        looseTablets: "",
        free: "",
        ptr: "",
        discount: "",
        gst: "",
        total: ""
      }
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { supplier, items };
      await api.post("/purchase", payload);
      alert("Purchase entry saved successfully!");
      setSupplier({ name: "", invoiceNo: "", invoiceDate: "", contact: "" });
      setItems([
        {
          name: "",
          
          batchNo: "",
          mrp: "",
          expiry: "",
          quantity: "",
          looseTablets: "",
          free: "",
          ptr: "",
          discount: "",
          gst: "",
          total: ""
        }
      ]);
    } catch (err) {
      console.error("Error saving purchase:", err);
      alert("Failed to save purchase");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Purchase Entry</h2>

      {/* Supplier Details */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Supplier Name"
          value={supplier.name}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="invoiceNo"
          placeholder="Invoice No"
          value={supplier.invoiceNo}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
        <input
          type="date"
          name="invoiceDate"
          value={supplier.invoiceDate}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="contact"
          placeholder="Supplier Contact"
          value={supplier.contact}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
      </div>

      {/* Medicine Items Table */}
      <table className="table-auto w-full border mb-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Medicine</th>
            <th className="border p-2">Batch No</th>
            <th className="border p-2">MRP</th>
            <th className="border p-2">Expiry</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Loose</th>
            <th className="border p-2">Free</th>
            <th className="border p-2">PTR</th>
            <th className="border p-2">Discount %</th>
            <th className="border p-2">GST %</th>
            <th className="border p-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td className="border p-1">
                <input
                  type="text"
                  value={item.name}
                  
                  onClick={() => {
                    setActiveRowIndex(index);
                    setShowMedicineModal(true);
                  }}
                  placeholder="Select Medicine"
                  className="border p-1 w-full"
                />
              </td>
              {Object.keys(item)
                .filter((field) => field !== "name")
                .map((field) => (
                  <td key={field} className="border p-1">
                    {field === "total" ? (
                      <span>{item.total}</span>
                    ) : (
                      <input
                        type={field === "expiry" ? "date" : "text"}
                        value={item[field]}
                        onChange={(e) =>
                          handleItemChange(index, field, e.target.value)
                        }
                        className="border p-1 w-full"
                      />
                    )}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
      >
        + Add Item
      </button>

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Save Purchase
      </button>

      {showMedicineModal && (
        <SelectMedicineModal
          onClose={() => setShowMedicineModal(false)}
          onSelect={handleMedicineSelect}
        />
      )}
    </div>
  );
};

export default PurchaseEntry;
