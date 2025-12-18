import React, { useState } from "react";
import SalesReport from "../reports/SalesReport";
import StockReport from "../reports/StockReport";
import ProfitReport from "../reports/ProfitReport";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("sales");

  const renderContent = () => {
    switch (activeTab) {
      case "sales":
        return <SalesReport />;
      case "stock":
        return <StockReport />;
      case "profit":
        return <ProfitReport />;
      default:
        return <div>Select a report to view.</div>;
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      {/* Navigation Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab("sales")}
          className={`px-4 py-2 rounded ${
            activeTab === "sales" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Sales Report
        </button>
        <button
          onClick={() => setActiveTab("stock")}
          className={`px-4 py-2 rounded ${
            activeTab === "stock" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Stock Report
        </button>
        <button
          onClick={() => setActiveTab("profit")}
          className={`px-4 py-2 rounded ${
            activeTab === "profit" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Profit Report
        </button>
      </div>

      {/* Report Content */}
      <div className="bg-white p-4 rounded shadow">{renderContent()}</div>
    </div>
  );
};

export default Dashboard;