// src/components/PurchaseItemRow.jsx
import React, { useEffect, useMemo } from "react";

export default function PurchaseItemRow({ index, row, onChange, onRemove, openPicker }) {
  // live line calculation
  const calc = useMemo(() => {
    const ptr = parseFloat(row.ptr) || 0;
    const discount = parseFloat(row.discount) || 0;
    const tax = parseFloat(row.taxPercent) || 0;
    const strips = parseFloat(row.receivedStrips) || 0;

    const netPtr = ptr * (1 - discount/100); // PTR - discount%
    const base = netPtr * strips;
    const taxAmt = base * (tax/100);
    const total = base + taxAmt;
    return { netPtr, base, taxAmt, total };
  }, [row.ptr, row.discount, row.taxPercent, row.receivedStrips]);

  // simple hint if batch already exists in selected medicine
  useEffect(() => {
    if (!row.medicine || !row.batchNo) {
      if (row.existingBatchHint) onChange(index, { existingBatchHint: "" });
      return;
    }
    const exists = row.medicine.batches?.some(b => b.batchNo?.trim().toLowerCase() === row.batchNo.trim().toLowerCase());
    onChange(index, { existingBatchHint: exists ? "Existing batch found" : "" });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [row.medicine, row.batchNo]);

  return (
    <div className="grid grid-cols-12 gap-2 items-center mb-2">
      {/* Medicine */}
      <div className="col-span-3">
        <div className="flex gap-2">
          <input
            className="border p-2 rounded w-full"
            placeholder="Select medicine"
            value={row.name}
            
            onClick={()=>openPicker(index)}
          />
          <button className="px-2 bg-gray-200 rounded" onClick={()=>openPicker(index)}>Pick</button>
        </div>
        {row.existingBatchHint && (
          <div className="text-[11px] text-emerald-600 mt-1">{row.existingBatchHint}</div>
        )}
      </div>

      <input className="border p-2 rounded" placeholder="Batch" value={row.batchNo}
             onChange={(e)=>onChange(index,{batchNo:e.target.value})} />

      <input type="date" className="border p-2 rounded" value={row.expiryDate}
             onChange={(e)=>onChange(index,{expiryDate:e.target.value})} />

      <input className="border p-2 rounded" placeholder="PTR"
             value={row.ptr} onChange={(e)=>onChange(index,{ptr:e.target.value})} />

      <input className="border p-2 rounded" placeholder="MRP"
             value={row.mrp} onChange={(e)=>onChange(index,{mrp:e.target.value})} />

      <input className="border p-2 rounded" placeholder="Disc %"
             value={row.discount} onChange={(e)=>onChange(index,{discount:e.target.value})} />

      <input className="border p-2 rounded" placeholder="Tax %"
             value={row.taxPercent} onChange={(e)=>onChange(index,{taxPercent:e.target.value})} />

      <input className="border p-2 rounded" placeholder="T/Strip"
             value={row.tabletsPerStrip}
             onChange={(e)=>onChange(index,{tabletsPerStrip:e.target.value})} />

      <input className="border p-2 rounded" placeholder="Strips"
             value={row.receivedStrips}
             onChange={(e)=>onChange(index,{receivedStrips:e.target.value})} />

      <input className="border p-2 rounded" placeholder="Loose"
             value={row.receivedLoose}
             onChange={(e)=>onChange(index,{receivedLoose:e.target.value})} />

      <input className="border p-2 rounded" placeholder="Bonus"
             value={row.bonusStrips}
             onChange={(e)=>onChange(index,{bonusStrips:e.target.value})} />

      <div className="flex items-center gap-2">
        <button className="text-red-600 text-sm" onClick={()=>onRemove(index)}>Remove</button>
      </div>

      {/* Inline line summary (spans whole row) */}
      <div className="col-span-12 text-[12px] text-gray-500 -mt-1">
        Net PTR: ₹{calc.netPtr.toFixed(2)} · Base: ₹{calc.base.toFixed(2)} · Tax: ₹{calc.taxAmt.toFixed(2)} · Line Total: ₹{calc.total.toFixed(2)}
      </div>
    </div>
  );
}
