import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function EditMedicine() {
  const { id } = useParams();
  const [med, setMed] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/listMedicines/${id}`);
        setMed(res.data);
      } catch (e) {
        console.error("Load medicine error:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!med) return <div className="p-6">Not found</div>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Edit Medicine</h2>
      <div className="text-sm mb-4 text-gray-500">#{med._id}</div>
      {/* Replace with your actual edit form… */}
      <pre className="bg-gray-100 p-3 rounded text-xs overflow-auto">
        {JSON.stringify(med, null, 2)}
      </pre>
    </div>
  );
}
