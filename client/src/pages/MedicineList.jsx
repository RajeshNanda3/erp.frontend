import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function MedicineList() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const searchInputRef = useRef(null);
  const listRef = useRef(null);

  // Fetch list (debounced)
  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/medicines", );
        setData(res.data);
        setSelectedIndex(0);
      } catch (err) {
        console.error("Error loading medicines:", err);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [q, page, limit]);

  const items = data?.items ?? [];

  // Ensure selection stays in range
  useEffect(() => {
    if (selectedIndex > items.length - 1) {
      setSelectedIndex(items.length - 1 >= 0 ? items.length - 1 : 0);
    }
  }, [items.length, selectedIndex]);

  // Keyboard handlers: Up/Down, F2, F3
  useEffect(() => {
    const onKeyDown = (e) => {
      // Allow typing in the search input, but we still want to capture arrows for selection
      const isArrowUp = e.key === "ArrowUp";
      const isArrowDown = e.key === "ArrowDown";
      const isF2 = e.key === "F2";
      const isF3 = e.key === "F3";

      if (isArrowUp || isArrowDown) {
        e.preventDefault();
        if (!items.length) return;
        setSelectedIndex((prev) => {
          if (isArrowUp) return prev > 0 ? prev - 1 : 0;
          if (isArrowDown) return prev < items.length - 1 ? prev + 1 : prev;
          return prev;
        });
        // Auto scroll selected row into view
        const row = listRef.current?.querySelector(
          `[data-index="${isArrowUp ? selectedIndex - 1 : selectedIndex + 1}"]`
        );
        row?.scrollIntoView({ block: "nearest" });
      }

      if (isF2) {
        e.preventDefault();
        navigate("/add-medicine");
      }

      if (isF3) {
        e.preventDefault();
        const current = items[selectedIndex];
        if (!current) return alert("Select a medicine first (↑/↓).");
        navigate(`/edit-medicine/${current._id}`);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [items, selectedIndex, navigate]);

  const onRowClick = (idx) => setSelectedIndex(idx);

  const selected = useMemo(() => items[selectedIndex] ?? null, [items, selectedIndex]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-semibold">Medicines</h1>
        <div className="text-sm text-gray-500">
          Shortcuts: <kbd className="px-1 border rounded">F2</kbd> Add &nbsp;
          <kbd className="px-1 border rounded">F3</kbd> Edit &nbsp;
          <kbd className="px-1 border rounded">↑</kbd>/<kbd className="px-1 border rounded">↓</kbd> Select
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          ref={searchInputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="border rounded px-3 py-2 w-full"
          placeholder="Search by medicine name..."
          autoFocus
        />
        <button
          className="px-3 py-2 bg-green-600 text-white rounded"
          onClick={() => navigate("/add-medicine")}
          title="F2"
        >
          + Add (F2)
        </button>
        <button
          className="px-3 py-2 bg-blue-600 text-white rounded"
          onClick={() => {
            if (!selected) return alert("Select a medicine first.");
            navigate(`/edit-medicine/${selected._id}`);
          }}
          title="F3"
        >
          Edit (F3)
        </button>
      </div>

      <div
        ref={listRef}
        className="border rounded max-h-[60vh] overflow-auto"
      >
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-gray-100">
            <tr>
              <th className="text-left p-2 border-b">Name</th>
              <th className="text-left p-2 border-b">Composition</th>
              <th className="text-left p-2 border-b">Manufacturer</th>
              <th className="text-left p-2 border-b">Category</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="4" className="p-3 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && items.length === 0 && (
              <tr>
                <td colSpan="4" className="p-3 text-center text-gray-500">
                  No medicines found.
                </td>
              </tr>
            )}

            {!loading &&
              items.map((m, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <tr
                    key={m._id}
                    data-index={idx}
                    onClick={() => onRowClick(idx)}
                    className={`cursor-pointer ${
                      isActive ? "bg-blue-50" : "bg-white"
                    } hover:bg-blue-100`}
                  >
                    <td className="p-2 border-b">{m.name}</td>
                    <td className="p-2 border-b">
                      <span className="text-gray-600">{m.composition || "-"}</span>
                    </td>
                    <td className="p-2 border-b">{m.manufacturer || "-"}</td>
                    <td className="p-2 border-b capitalize">{m.category}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-3 text-sm">
        <div>
          Page {data.page} / {data.pages} &nbsp; | &nbsp; Total: {data.total}
        </div>
        <div className="space-x-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <button
            disabled={page >= data.pages}
            onClick={() => setPage((p) => Math.min(data.pages, p + 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
