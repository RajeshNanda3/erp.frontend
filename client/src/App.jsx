import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SalesReport from "./pages/SalesReport";
import ProfitReport from "./pages/ProfitReport";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import MedicineList from "./pages/MedicineList";
import EditMedicine from "./pages/EditMedicine";
import PurchaseEntry from "./pages/PurchaseEntry";
// import PurchaseEntry2 from "./pages/PurchaseEntry2";
import AddMedicine2 from "./pages/AddMedicine2";  // ✅ new
import AddSupplier from "./pages/AddSupplier";
import AddCustomer from "./pages/AddCustomer";
import RetailSale from "./pages/RetailSale";

import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        {user && (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/medicines" element={<MedicineList />} />
            <Route path="/sales-report" element={<SalesReport />} />
            <Route path="/purchase-entry" element={<PurchaseEntry />} />   {/* ✅ new */}
            <Route path="/add-medicine" element={<AddMedicine2/>} />
            <Route path="/retail-sale" element={<RetailSale />} />
            <Route path="/edit-medicine/:id" element={<EditMedicine />} />
            <Route path="/add-supplier" element={<AddSupplier />} />
            <Route path="/add-customer" element={<AddCustomer />} />
            {user.role === "admin" && (
              <Route path="/profit-report" element={<ProfitReport />} />
            )}
          </>
        )}

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
