import { useState } from "react";
import AddMedicineModal from "../components/AddMedicineModal";

export default function AddMedicine() {
  const [isOpen, setIsOpen] = useState(false); // modal closed initially

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Medicine Management</h1>

      {/* Button to open modal */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        ➕ Add Medicine
      </button>

      {/* Modal */}
      <AddMedicineModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
