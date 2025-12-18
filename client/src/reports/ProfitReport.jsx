import React, { useState } from "react";
import api from "../services/api";

const ProfitReport = () => {
  const [profit, setProfit] = useState([]);
  const [startDate, setStartDate] = useState(""); // Start date for filtering
  const [endDate, setEndDate] = useState(""); // End date for filtering

  // Fetch profit report dynamically based on date range
  const fetchProfit = async () => {
    try {
      const response = await api.get(`/api/reports/profit?startDate=${startDate}&endDate=${endDate}`);
      setProfit(response.data.report || []); // Update profit data
      console.log("Profit Report:", response.data.report);
      console.log("API Response:", response.data);
    } catch (err) {
      console.error("Error fetching profit report:", err);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Profit Report</h3>

      {/* Date Range Inputs */}
      <div className="flex space-x-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
      </div>

      {/* Generate Report Button */}
      <button
        onClick={fetchProfit}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Generate Report
      </button>

      {/* Profit Report Table */}
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Date</th>
            <th className="border p-2">Invoice No</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Medicine</th>
            <th className="border p-2">Total Sales</th>
            <th className="border p-2">Total Cost</th>
            <th className="border p-2">Profit</th>
          </tr>
        </thead>
        <tbody>
          {profit.map((report) => (
            <tr key={report.date}>
              <td className="border p-2">
                {report.saleDate ? new Date(report.saleDate).toLocaleDateString() : "N/A"}
              </td>
              <td className="border p-2">{report.invoiceNo || "a"}</td>
              <td className="border p-2">{report.customerName || ""}</td>
              <td className="border p-2">{report.medicine || ""}</td>
              <td className="border p-2">₹{report.totalAmount?.toFixed(2) || "0.00"}</td>
              <td className="border p-2">₹{report.purchaseCost?.toFixed(2) || "0.00"}</td>
              <td className="border p-2">₹{report.profit?.toFixed(2) || "0.00"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProfitReport;