import React, { useState, useRef, useEffect } from 'react'
import api from '../services/api'

const SearchBar = ({ value = "", onSelect, apiEndpoint }) => {
  const [input, setInput] = useState(value)
  const [searchResults, setSearchResults] = useState([])
  const [error, setError] = useState("")
  const [showResults, setShowResults] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const resultsRef = useRef(null)

  useEffect(() => {
    setInput(value)
  }, [value])

  const handleChange = (e) => {
    setInput(e.target.value)
    setShowResults(false)
    setError("")
    setSelectedIndex(-1)
  }

  const handleKeyDown = async (e) => {
    if (e.key === "Enter" && input.trim()) {
      // prevent parent form submission when pressing Enter in this input
      e.preventDefault();
      try {
        const res = await api.get(`${apiEndpoint}?query=${encodeURIComponent(input.trim())}&limit=10`)
        // Support multiple backend response shapes:
        // - res.data could be an array
        // - res.data.data could be the array when response is { success:true, data: [...] }
        // - or res.data.suppliers / .medicines / .customers
        const payload = res.data
        const results = Array.isArray(payload)
          ? payload
          : payload.data || payload.suppliers || payload.medicines || payload.customers || []
        setSearchResults(results)
        setShowResults(true)
        setError("")
        setSelectedIndex(results.length > 0 ? 0 : -1)
        if (results && results[0]) console.log(results[0].id || results[0]._id)
      } catch (err) {
        setError("Failed to fetch data. Please check authentication and backend.")
        setSearchResults([])
        setShowResults(true)
        setSelectedIndex(-1)
      }
    }
    if (e.key === "ArrowDown" && showResults && searchResults.length > 0) {
      setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1))
      scrollToItem(selectedIndex + 1)
    }
    if (e.key === "ArrowUp" && showResults && searchResults.length > 0) {
      setSelectedIndex(prev => Math.max(prev - 1, 0))
      scrollToItem(selectedIndex - 1)
    }
    if (e.key === "Enter" && showResults && selectedIndex >= 0 && selectedIndex < searchResults.length) {
      // prevent parent form submission when selecting a result via Enter
      e.preventDefault();
      handleSelect(searchResults[selectedIndex])
    }
  }

  const scrollToItem = (idx) => {
    if (resultsRef.current) {
      const item = resultsRef.current.querySelector(`[data-idx="${idx}"]`)
      if (item) {
        item.scrollIntoView({ block: 'nearest' })
      }
    }
  }

  const handleSelect = (item) => {
    setInput(item.name || item.fullName || item.customerName || "")
    setShowResults(false)
    setSearchResults([])
    setSelectedIndex(-1)
    if (onSelect) onSelect(item)
    console.log(item.id || item._id)
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        className="border border-gray-300 rounded-md p-2 w-full"
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
      {showResults && (
        <div
          className="mt-2 border rounded p-2 bg-white shadow max-h-60 overflow-y-auto"
          id="search-result"
          ref={resultsRef}
        >
          {error && <div className="text-red-600 mb-2">{error}</div>}
            {searchResults.length === 0 && !error ? (
            <div className="text-gray-500">No results found</div>
          ) : (
            searchResults.map((item, idx) => (
              <div
                key={item._id || item.id || idx}
                data-idx={idx}
                className={`py-1 px-2 border-b last:border-b-0 cursor-pointer ${
                  selectedIndex === idx ? "bg-blue-100" : ""
                }`}
                onMouseDown={() => handleSelect(item)}
              >
                {item.name}
                {/* {item.batches} */}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar