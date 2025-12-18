import React, { useEffect, useState } from 'react'
import api from '../services/api' 
import axios from 'axios'

const PurchaseEntry2 = () => {
  const [query, setQuery] = useState("")
  const [data, setData] = useState([])
  const [error, setError] = useState("")

    useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await api.get("/api/medicines") // use your custom instance
        setData(Array.isArray(res.data) ? res.data : res.data.medicines || [])
        setError("")
      } catch (err) {
        setError("Failed to fetch medicines. Please check authentication and backend.")
        setData([])
        console.error("API error:", err)
      }
    }
    fetchMedicines()
  }, [])

  // Filter and sort medicines by name according to search query
  const filteredMedicines = Array.isArray(data)
    ? data
        .filter(med => med.name?.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => a.name.localeCompare(b.name))
    : []

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Medicine List</h2>
      <input
        type="text"
        placeholder="Search medicine..."
        className='border p-2 rounded mb-4 w-full'
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {error && (
        <div className="text-red-600 mb-2">{error}</div>
      )}
      <table className="min-w-full border border-gray-300 rounded shadow">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Manufacturer</th>
            <th className="px-4 py-2 border">MRP</th>
            <th className="px-4 py-2 border">PTR</th>
            <th className="px-4 py-2 border">Category</th>
          </tr>
        </thead>
        <tbody>
          {filteredMedicines.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-4 text-gray-500">No medicines found</td>
            </tr>
          ) : (
            filteredMedicines.map((med, idx) => (
              <tr key={med._id || idx} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{med.name}</td>
                <td className="px-4 py-2 border">{med.manufacturer}</td>
                {med.batches && med.batches.length > 0 ? med.batches.map((batch, bIdx) => <td key={bIdx} className="px-4 py-2 border">{batch.mrp > 0 ? batch.mrp : ""}</td>)
                : <td className="px-4 py-2 border">N/A</td>}
                <td className="px-4 py-2 border">{med.ptr}</td>
                <td className="px-4 py-2 border">{med.category}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default PurchaseEntry2