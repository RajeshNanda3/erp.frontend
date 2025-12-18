import React, { useEffect, useMemo, useState } from "react";

export default function PurchaseItemRow({ index, row, onChange, onRemove, openPicker }) {
  const [medicineInput, setMedicineInput] = useState(row.name || "");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const calc = useMemo(() => {
    const ptr = parseFloat(row.ptr) || 0;
    const discount = parseFloat(row.discount) || 0;
    const tax = parseFloat(row.taxPercent) || 0;
    const strips = parseFloat(row.receivedStrips) || 0;
    const netPtr = ptr * (1 - discount/100);
    const base = netPtr * strips;
    const taxAmt = base * (tax/100);
    const total = base + taxAmt;
    return { netPtr, base, taxAmt, total };
  }, [row.ptr, row.discount, row.taxPercent, row.receivedStrips]);

  useEffect(() => {
    if (!row.medicine || !row.batchNo) {
      if (row.existingBatchHint) onChange(index, { existingBatchHint: "" });
      return;
    }
    const exists = row.medicine.batches?.some(b => b.batchNo?.trim().toLowerCase() === row.batchNo.trim().toLowerCase());
    onChange(index, { existingBatchHint: exists ? "Existing batch found" : "" });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [row.medicine, row.batchNo]);

  // Handle input change
  const handleInputChange = (e) => {
    setMedicineInput(e.target.value);
    setShowResults(false);
  };

  // Handle Enter key to search
  const handleInputKeyDown = async (e) => {
    if (e.key === "Enter") {
      // Call backend API
      const res = await fetch(`/api/medicines/search?query=${encodeURIComponent(medicineInput)}`);
      const data = await res.json();
      setSearchResults(data);
      setShowResults(true);
    }
  };

  // When user selects a medicine from results
  const handleSelectMedicine = (med) => {
    setMedicineInput(med.name);
    setShowResults(false);
    onChange(index, { name: med.name, medicine: med });
  };

  return (
    <div className="grid grid-cols-12 gap-2 items-center mb-2">
      {/* Medicine */}
      <div className="col-span-3 relative">
        <div className="flex gap-2">
          <input
            className="border p-2 rounded w-full"
            placeholder="Select medicine"
            value={medicineInput}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
          />
        </div>
        {showResults && (
          <div className="absolute z-10 bg-white border rounded shadow mt-1 w-full max-h-40 overflow-auto">
            {searchResults.length === 0 ? (
              <div className="p-2 text-gray-500">No medicines found</div>
            ) : (
              searchResults.map((med) => (
                <div
                  key={med._id}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleSelectMedicine(med)}
                >
                  {med.name} ({med.manufacturer})
                </div>
              ))
            )}
          </div>
        )}
        {row.existingBatchHint && (
          <div className="text-[11px] text-emerald-600 mt-1">{row.existingBatchHint}</div>
        )}
      </div>
      {/* ...existing code for other fields... */}
    </div>
  );
}