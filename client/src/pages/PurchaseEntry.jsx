// import React, { useState } from "react";
// import SearchBar from "../components/SearchBar";
// import api from "../services/api";

// const PurchaseEntry = () => {
//   const [supplier, setSupplier] = useState({
//     name: "",
//     invoiceNo: "",
//     invoiceDate: "",
//   });

//   const [items, setItems] = useState([
//     {
//       name: "",
//       batchNo: "",
//       mrp: "",
//       expiryDate: "",
//       quantityStrips: "",
//       looseTablets: "",
//       free: "",
//       tabletsPerStrip: "",
//       ptr: "",
//       discount: "",
//       gst: "",
//       total: "",
//       totalTabletStocks: "",
//       cost: "",
//       medicineId: "",
//     },
//   ]);

//   // Handle supplier selection
//   const handleSupplierSelect = (supplierObj) => {
//     setSupplier((prev) => ({ ...prev, name: supplierObj.name }));
//   };

//   // Handle supplier input changes
//   const handleSupplierChange = (e) => {
//     const { name, value } = e.target;
//     setSupplier((prev) => ({ ...prev, [name]: value }));
//   };

//   // Handle medicine selection
//   const handleMedicineSelect = (medicineName, medicineId, index) => {
//     api
//       .get(`/api/medicines/${medicineId}`)
//       .then((response) => {
//         const medicineData = response.data;
//         console.log(medicineData)

//         const updated = [...items];
//         updated[index].medicineName = medicineName;
//         updated[index].medicineId = medicineId;
//         updated[index].tabletsPerStrip = medicineData.medicine.tabletsPerStrip || 1; // Default to 1 if not provided
//         updated[index].totalTabletStocks = calculateTotalTabletStocks(
//           updated[index].quantityStrips,
//           updated[index].looseTablets,
//           updated[index].free,
//           updated[index].tabletsPerStrip
//         );
//         setItems(updated);
//       })
//       .catch((err) => {
//         console.error("Error fetching medicine details:", err);
//         alert("Failed to fetch medicine details");
//       });
//   };

//   // Handle item field changes
//   const handleItemChange = (index, field, value) => {
//     const updatedItems = [...items];
//     updatedItems[index][field] = value;

//     // Recalculate totalTabletStocks when relevant fields change
//     const quantityStrips = parseFloat(updatedItems[index].quantityStrips) || 0;
//     const loose = parseFloat(updatedItems[index].looseTablets) || 0;
//     const free = parseFloat(updatedItems[index].free) || 0;
//     const tabletsPerStrip = parseFloat(updatedItems[index].tabletsPerStrip) || 1;

//     updatedItems[index].totalTabletStocks = calculateTotalTabletStocks(
//       quantityStrips,
//       loose,
//       free,
//       tabletsPerStrip
//     );

//     // Calculate total
//     const ptr = parseFloat(updatedItems[index].ptr) || 0;
//     const discount = parseFloat(updatedItems[index].discount) || 0;
//     const gst = parseFloat(updatedItems[index].gst) || 0;
//     const effectiveLoose = loose / tabletsPerStrip;
//     const effectiveQty = quantityStrips + effectiveLoose;

//     const subtotal = ptr * effectiveQty;
//     const afterDiscount = subtotal - (subtotal * discount) / 100;
//     const withGst = afterDiscount + (afterDiscount * gst) / 100;

//     updatedItems[index].total = withGst.toFixed(2);

//     setItems(updatedItems);
//   };

//   // Helper function to calculate totalTabletStocks
//   const calculateTotalTabletStocks = (quantityStrips, loose, free, tabletsPerStrip) => {
//     return quantityStrips * tabletsPerStrip + loose + free;
//   };

//   // Add a new row for items
//   const addRow = () => {
//     setItems([
//       ...items,
//       {
//         name: "",
//         batchNo: "",
//         mrp: "",
//         expiryDate: "",
//         quantityStrips: "",
//         looseTablets: "",
//         free: "",
//         tabletsPerStrip: "",
//         ptr: "",
//         discount: "",
//         gst: "",
//         total: "",
//         totalTabletStocks: "",
//         cost: "",
//         medicineId: "",
//       },
//     ]);
//   };

//   // Calculate total amount
//   const calculateAmount = () => {
//     return items
//       .reduce((sum, item) => sum + parseFloat(item.total || 0), 0)
//       .toFixed(2);
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Calculate totalTabletStocks and cost for each item
//       const updatedItems = items.map((item) => {
//         const quantityStrips = parseFloat(item.quantityStrips) || 0;
//         const loose = parseFloat(item.looseTablets) || 0;
//         const free = parseFloat(item.free) || 0;
//         const tabletsPerStrip = parseFloat(item.tabletsPerStrip) || 1; // Default to 1 if not provided
//         const total = parseFloat(item.total) || 0;

//         // Calculate totalTabletStocks
//         const totalTabletStocks = quantityStrips * tabletsPerStrip + loose + free;

//         // Calculate cost
//         const cost = totalTabletStocks > 0 ? (total / totalTabletStocks).toFixed(2) : 0;

//         return {
//           ...item,
//           totalTabletStocks,
//           cost,
//         };
//       });

//       const payload = {
//         invoiceNo: supplier.invoiceNo,
//         supplier: supplier.name,
//         totalAmount: calculateAmount(),
//         items: updatedItems,
//       };

//       console.log(payload);
//       await api.post("/api/purchases", payload, { withCredentials: true });
//       alert("Purchase entry saved successfully!");
//       setSupplier({ name: "", invoiceNo: "", invoiceDate: "" });
//       setItems([
//         {
          
//           name: "",
//           batchNo: "",
//           mrp: "",
//           expiryDate: "",
//           quantityStrips: "",
//           looseTablets: "",
//           free: "",
//           tabletsPerStrip: "",
//           ptr: "",
//           discount: "",
//           gst: "",
//           total: "",
//           totalTabletStocks: "",
//           cost: "",
//           medicineId: "",
//         },
//       ]);
//     } catch (err) {
//       console.error("Error saving purchase:", err);
//       alert("Failed to save purchase");
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Purchase Entry</h2>

//       {/* Supplier Details */}
//       <div className="grid grid-cols-2 gap-4 mb-6">
//         <SearchBar
//           value={supplier.name}
//           onSelect={handleSupplierSelect}
//           apiEndpoint="/api/suppliers"
//         />
//         <input
//           type="text"
//           name="invoiceNo"
//           placeholder="Invoice No"
//           value={supplier.invoiceNo}
//           onChange={handleSupplierChange}
//           className="border p-2 rounded"
//         />
//         <input
//           type="date"
//           name="invoiceDate"
//           value={supplier.invoiceDate}
//           onChange={handleSupplierChange}
//           className="border p-2 rounded"
//         />
//       </div>

//       {/* Medicine Items Table */}
//       <table className="table-auto w-full border mb-4">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border p-2">Medicine Name</th>
//             <th className="border p-2">Batch No</th>
//             <th className="border p-2">MRP</th>
//             <th className="border p-2">Expiry</th>
//             <th className="border p-2">Quantity</th>
//             <th className="border p-2">Loose</th>
//             <th className="border p-2">Free</th>
//             <th className="border p-2">Tablets/Strip</th>
//             <th className="border p-2">PTR</th>
//             <th className="border p-2">Discount %</th>
//             <th className="border p-2">GST %</th>
//             <th className="border p-2">Total</th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td className="border p-1">
//                 <SearchBar
//                   value={item.name}
//                   onSelect={(medicineName) =>
//                     handleMedicineSelect(medicineName.name, medicineName._id, index)
//                   }
//                   apiEndpoint="/api/medicines/search"
//                 />
//               </td>
//               {Object.keys(item)
//                 .filter((field) => field !== "name")
//                 .map((field) => (
//                   <td key={field} className="border p-1">
//                     {field === "total" ? (
//                       <span>{item.total}</span>
//                     ) : (
//                       <input
//                         type={field === "expiryDate" ? "date" : "text"}
//                         value={item[field]}
//                         onChange={(e) =>
//                           handleItemChange(index, field, e.target.value)
//                         }
//                         className="border p-1 w-full"
//                         readOnly={field === "tabletsPerStrip"}
//                       />
                      
//                     )}
//                   </td>
//                 ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <button
//         onClick={addRow}
//         className="bg-green-500 text-white px-4 py-2 rounded mr-2"
//       >
//         + Add Item
//       </button>

//       <button
//         onClick={handleSubmit}
//         className="bg-blue-500 text-white px-4 py-2 rounded"
//       >
//         Save Purchase
//       </button>
//     </div>
//   );
// };

// export default PurchaseEntry;



import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import api from "../services/api";

const PurchaseEntry = () => {
  const [supplier, setSupplier] = useState({
    name: "",
    invoiceNo: "",
    invoiceDate: "",
    supplierId: "",
  });

  const [items, setItems] = useState([
    {
      name: "",
      batchNo: "",
      mrp: "",
      expiryDate: "",
      quantityStrips: "",
      looseTablets: "",
      free: "",
      tabletsPerStrip: "",
      ptr: "",
      discount: "",
      gst: "",
      total: "",
      totalTabletStocks: "",
      cost: "",
      id: "",
    },
  ]);

  const handleSupplierSelect = (supplierObj) => {
    setSupplier((prev) => ({ 
      ...prev, 
      name: supplierObj.name,
      id: supplierObj.id || supplierObj._id,
    }));
  };

  const handleSupplierChange = (e) => {
    const { name, value } = e.target;
    setSupplier((prev) => ({ ...prev, [name]: value }));
  };

  const handleMedicineSelect = (medicineName, id, index) => {
    api
      .get(`/api/medicines/${id}`)
      .then((response) => {
        const medicineData = response.data;

        const updated = [...items];
        updated[index].name = medicineName;
        updated[index].id =id;
        updated[index].tabletsPerStrip =
          medicineData.medicine.tabletsPerStrip || 1;
        updated[index].totalTabletStocks = calculateTotalTabletStocks(
          updated[index].quantityStrips,
          updated[index].looseTablets,
          updated[index].free,
          updated[index].tabletsPerStrip
        );
        setItems(updated);
      })
      .catch((err) => {
        console.error("Error fetching medicine details:", err);
        alert("Failed to fetch medicine details");
      });
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;

    const quantityStrips = parseFloat(updatedItems[index].quantityStrips) || 0;
    const loose = parseFloat(updatedItems[index].looseTablets) || 0;
    const free = parseFloat(updatedItems[index].free) || 0;
    const tabletsPerStrip = parseFloat(updatedItems[index].tabletsPerStrip) || 1;

    updatedItems[index].totalTabletStocks = calculateTotalTabletStocks(
      quantityStrips,
      loose,
      free,
      tabletsPerStrip
    );

    const ptr = parseFloat(updatedItems[index].ptr) || 0;
    const discount = parseFloat(updatedItems[index].discount) || 0;
    const gst = parseFloat(updatedItems[index].gst) || 0;
    const effectiveLoose = loose / tabletsPerStrip;
    const effectiveQty = quantityStrips + effectiveLoose;

    const subtotal = ptr * effectiveQty;
    const afterDiscount = subtotal - (subtotal * discount) / 100;
    const withGst = afterDiscount + (afterDiscount * gst) / 100;

    updatedItems[index].total = withGst.toFixed(2);

    setItems(updatedItems);
  };

  const calculateTotalTabletStocks = (quantityStrips, loose, free, tabletsPerStrip) => {
    return quantityStrips * tabletsPerStrip + loose + free;
  };

  const addRow = () => {
    setItems([
      ...items,
      {
        name: "",
        batchNo: "",
        mrp: "",
        expiryDate: "",
        quantityStrips: "",
        looseTablets: "",
        free: "",
        tabletsPerStrip: "",
        ptr: "",
        discount: "",
        gst: "",
        total: "",
        totalTabletStocks: "",
        cost: "",
        medicineId: "",
      },
    ]);
  };

  const calculateAmount = () => {
    return items
      .reduce((sum, item) => sum + parseFloat(item.total || 0), 0)
      .toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const updatedItems = items.map((item) => {
        const quantityStrips = parseFloat(item.quantityStrips) || 0;
        const loose = parseFloat(item.looseTablets) || 0;
        const free = parseFloat(item.free) || 0;
        const tabletsPerStrip = parseFloat(item.tabletsPerStrip) || 1;
        const total = parseFloat(item.total) || 0;

        const totalTabletStocks = quantityStrips * tabletsPerStrip + loose + free;
        const cost =
          totalTabletStocks > 0 ? (total / totalTabletStocks).toFixed(2) : 0;

        return {
          ...item,
          totalTabletStocks,
          cost,
        };
      });
      console.log(supplier.id)
      const payload = {
        invoiceNo: supplier.invoiceNo,
        supplierId: supplier.id,
        totalAmount: calculateAmount(),
        items: updatedItems,
      };

      console.log(payload);
      await api.post("/api/purchases/create", payload, { withCredentials: true });
      alert("Purchase entry saved successfully!");
      setSupplier({ name: "", invoiceNo: "", invoiceDate: "" });
      setItems([
        {
          name: "",
          batchNo: "",
          mrp: "",
          expiryDate: "",
          quantityStrips: "",
          looseTablets: "",
          free: "",
          tabletsPerStrip: "",
          ptr: "",
          discount: "",
          gst: "",
          total: "",
          totalTabletStocks: "",
          cost: "",
          medicineId: "",
        },
      ]);
    } catch (err) {
      console.error("Error saving purchase:", err);
      alert("Failed to save purchase");
    }
  };

  // Fields to display in table
  const visibleFields = [
    "batchNo",
    "mrp",
    "expiryDate",
    "quantityStrips",
    "looseTablets",
    "free",
    "tabletsPerStrip",
    "ptr",
    "discount",
    "gst",
    "total",
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Purchase Entry</h2>

      {/* Supplier Details */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <SearchBar
          value={supplier.name}
          onSelect={handleSupplierSelect}
          apiEndpoint="/api/suppliers"
        />
        <input
          type="text"
          name="invoiceNo"
          placeholder="Invoice No"
          value={supplier.invoiceNo}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
        <input
          type="date"
          name="invoiceDate"
          value={supplier.invoiceDate}
          onChange={handleSupplierChange}
          className="border p-2 rounded"
        />
      </div>

      {/* Medicine Items Table */}
      <table className="table-auto w-full border mb-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Medicine Name</th>
            <th className="border p-2">Batch No</th>
            <th className="border p-2">MRP</th>
            <th className="border p-2">Expiry</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Loose</th>
            <th className="border p-2">Free</th>
            <th className="border p-2">Tablets/Strip</th>
            <th className="border p-2">PTR</th>
            <th className="border p-2">Discount %</th>
            <th className="border p-2">GST %</th>
            <th className="border p-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td className="border p-1">
                <SearchBar
                  value={item.name}
                  onSelect={(medicine) =>
                    handleMedicineSelect(medicine.name, medicine.id, index)
                  }
                  apiEndpoint="/api/medicines/search"
                />
              </td>

              {visibleFields.map((field) => (
                <td key={field} className="border p-1">
                  {field === "total" ? (
                    <span>{item.total}</span>
                  ) : (
                    <input
                      type={field === "expiryDate" ? "date" : "text"}
                      value={item[field]}
                      onChange={(e) =>
                        handleItemChange(index, field, e.target.value)
                      }
                      className="border p-1 w-full"
                      readOnly={field === "tabletsPerStrip"}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
      >
        + Add Item
      </button>

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Save Purchase
      </button>
    </div>
  );
};

export default PurchaseEntry;
