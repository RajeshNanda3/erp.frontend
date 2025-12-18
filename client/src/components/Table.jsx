import React from 'react'

const Table = ({ data = [] }) => {
  return (
    <table className="min-w-full border border-gray-300 rounded shadow">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2 border">First Name</th>
          <th className="px-4 py-2 border">Surname</th>
          <th className="px-4 py-2 border">Email</th>
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={3} className="text-center p-4 text-gray-500">No data found</td>
          </tr>
        ) : (
          data.map((user, id) => (
            <tr key={id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border">{}</td>
              <td className="px-4 py-2 border">{user.last_name}</td>
              <td className="px-4 py-2 border">{user.email}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default Table