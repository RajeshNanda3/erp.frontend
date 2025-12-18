// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between">
      <div className="font-bold text-lg">Medicine ERP</div>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/sales-report">Sales Report</Link>
            <Link to="/purchase-entry">Purchase Entry</Link>
            <Link to="/retail-sale">Retail Sale</Link>
            <Link to="/add-medicine">Add Medicine</Link>
            <Link to="/medicines">Medicines</Link> {/* ✅ New Add Medicine Option */}
            <Link to="/add-supplier">Add Supplier</Link> {/* ✅ New Add Supplier Option */}
            <Link to="/add-customer">Add Customer</Link>
            {user.role === "admin" && <Link to="/profit-report">Profit Report</Link>}
            <button onClick={logout} className="ml-4">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
