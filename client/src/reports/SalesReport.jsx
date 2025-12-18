import React, { useState } from "react";
import api from "../services/api";

const SalesReport = () => {
  const [sales, setSales] = useState([]);
  const [startDate, setStartDate] = useState(""); // Start date for filtering
  const [endDate, setEndDate] = useState(""); // End date for filtering

  const payload = { startDate, endDate };

  // Fetch sales report dynamically based on date range
  const fetchSales = async () => {
    try {
      const response = await api.get(`/api/reports/sales?startDate=${startDate}&endDate=${endDate}`);
        
      setSales(response.data.report); // Update sales data
       console.log(payload)
      console.log("Sales Report:", response.data);
    } catch (err) {
      console.error("Error fetching sales report:", err);
    }
  };
 

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Sales Report</h3>

      {/* Date Range Inputs */}
      <div className="flex space-x-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">Start Date:</label>
          <input
            type="date"
            value={startDate }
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
        onClick={fetchSales}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Generate Report
      </button>

      {/* Sales Report Table */}
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Invoice No</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Total Amount</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((report) => (
            <tr key={report.invoiceNo}>
              <td className="border p-2">{report.invoiceNo}</td>
              <td className="border p-2">{report.customerName}</td>
              <td className="border p-2">{new Date(report.saleDate).toLocaleDateString()}</td>
              <td className="border p-2">₹{report.totalAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesReport;