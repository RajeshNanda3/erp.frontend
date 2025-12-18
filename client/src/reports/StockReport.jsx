import React, { useEffect, useState } from "react";
import api from "../services/api";
const StockReport = () => {
  const [stock, setStock] = useState([]);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const response = await api.get("/api/reports/stock");
        setStock(response.data);
      } catch (err) {
        console.error("Error fetching stock report:", err);
      }
    };

    fetchStock();
  }, []);

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Stock Report</h3>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Medicine Name</th>
            <th className="border p-2">Batch No</th>
            <th className="border p-2">Expiry Date</th>
            <th className="border p-2">Stock</th>
          </tr>
        </thead>
        <tbody>
          {stock.map((item) => (
            <tr key={item.medicineId}>
              <td className="border p-2">{item.medicineName}</td>
              <td className="border p-2">{item.batchNo}</td>
              <td className="border p-2">{new Date(item.expiryDate).toLocaleDateString()}</td>
              <td className="border p-2">{item.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockReport;