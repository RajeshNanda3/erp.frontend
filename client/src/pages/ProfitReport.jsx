import SearchBar from "../components/SearchBar";
import { useAuth } from "../context/AuthContext";

export default function ProfitReport() {
  const { user } = useAuth();
  
  if (user?.role !== "admin") {
    return <div className="p-6 text-red-500">Access Denied</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Profit Report</h2>
      <p>Only Admin can view this report.</p>
      <div className="p-4 border border-gray-300 rounded-md m-2">
        <SearchBar/>
      </div>
      <div className="p-4 border border-gray-300 rounded-md">Search Results</div>
    </div>
  );
}
