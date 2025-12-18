import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import api, { setAuthToken } from "../services/api";
import Cookies from "js-cookie";

// const RetailSale = () => {
//   const [customer, setCustomer] = useState({
//     name: "",
//     phone: "",
//     invoiceNo: "",
//     invoiceDate: "",
//     contact: "",
//     id: "",
//   });

//   const [items, setItems] = useState([
//     {
//       medicineName: "",
//       medicineId: "",
//       batchNo: "",
//       mrp: "",
//       expiryDate: "",
//       quantityStrips: "",
//       loose: "",
//       tabletsPerStrip: "",
//       discount: "",
//       total: "",
//       totalTabletStocks: "",
//       batches: [],
//     },
//   ]);

//   // Select customer from backend
//   const handleCustomerSelect = (customerObj) => {
//     console.log("selected customer:", customerObj);
//     setCustomer((prev) => ({

//       ...prev,

//       name: customerObj.name,
//       phone: customerObj.phone,
//       id: customerObj.id,
//     }));
//   };
// console.log(customer)
//   // Select medicine and autofill batchNo, mrp, expiryDate, tabletsPerStrip, and batches
//   const handleMedicineSelect = async (medicineName, medicineId, index) => {
//     console.log(medicineId,medicineName)
//     try {
//       const res = await api.get(`/api/medicines/${medicineId}`);
//       const medicineData = res.data.medicine;
//       console.log(medicineData)
//       const updatedBatches = medicineData.batches || [];
//       const batch = updatedBatches[0] || {};

//       setItems((prev) => {
//         const updated = [...prev];
//         updated[index] = {
//           ...updated[index],
//           medicineName,
//           medicineId,
//           batches: updatedBatches,
//           batchNo: batch.batchNo || "",
//           mrp: batch.mrp || "",
//           expiryDate: batch.expiryDate || "",
//           tabletsPerStrip: medicineData.tabletsPerStrip || 1, // Autofill tabletsPerStrip
//         };
//         return updated;
//       });
//     } catch (err) {
//       console.error("Error fetching medicine details:", err);
//     }
//   };

//   // When batch is changed, autofill mrp and expiryDate
//   const handleBatchChange = (index, batchNo) => {
//     setItems((prev) => {
//       const updated = [...prev];
//       const batch = updated[index].batches.find((b) => b.batchNo === batchNo) || {};
//       updated[index].batchNo = batchNo;
//       updated[index].mrp = batch.mrp || "";
//       updated[index].expiryDate = batch.expiryDate || "";
//       return updated;
//     });
//   };

//   // Handle input changes and calculate total
//   const handleItemChange = (index, field, value) => {
//     setItems((prev) => {
//       const updated = [...prev];
//       updated[index][field] = value;

//       // Recalculate totalTabletStocks
//       const quantityStrips = parseFloat(updated[index].quantityStrips) || 0;
//       const loose = parseFloat(updated[index].loose) || 0;
//       const tabletsPerStrip = parseFloat(updated[index].tabletsPerStrip) || 1;
//       updated[index].totalTabletStocks = calculateTotalTabletStocks(
//         quantityStrips,
//         loose,
//         tabletsPerStrip
//       );

//       // Calculation: total = (mrp - discount) * totalTabletStocks
//       const mrp = parseFloat(updated[index].mrp) || 0;
//       const discount = parseFloat(updated[index].discount) || 0;
//       const mrpPerUnit = mrp / tabletsPerStrip; // MRP per tablet
//       const discountedMrp = mrpPerUnit - (mrpPerUnit * discount) / 100;
//       updated[index].total = (discountedMrp * updated[index].totalTabletStocks).toFixed(2);

//       return updated;
//     });
//   };

//   // Helper function to calculate totalTabletStocks
//   const calculateTotalTabletStocks = (quantityStrips, loose, tabletsPerStrip) => {
//     return quantityStrips * tabletsPerStrip + loose;
//   };

//   const addRow = () => {
//     setItems([
//       ...items,
//       {
//         medicineName: "",
//         medicineId: "",
//         batchNo: "",
//         mrp: "",
//         expiryDate: "",
//         quantityStrips: "",
//         loose: "",
//         tabletsPerStrip: "",
//         discount: "",
//         total: "",
//         totalTabletStocks: "",
//         batches: [],
//       },
//     ]);
//   };

//   const calculateAmount = () => {
//     return items.reduce((sum, item) => sum + parseFloat(item.total || 0), 0).toFixed(2);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       console.log(customer.customerId)
//       const payload = {

//         invoiceNo: customer.invoiceNo,
//         customer: customer.id,
//         totalAmount: calculateAmount(),
//         items: items.map((item) => ({
//           medicineId: item.medicineId,
//           medicineName: item.medicineName,
//           batchNo: item.batchNo,
//           mrp: parseFloat(item.mrp) || 0,
//           expiryDate: item.expiryDate,
//           quantityStrips: parseInt(item.quantityStrips) || 0,
//           loose: parseInt(item.loose) || 0,
//           tabletsPerStrip: parseInt(item.tabletsPerStrip) || 1,
//           totalTabletStocks: parseInt(item.totalTabletStocks) || 0,
//           discount: parseFloat(item.discount) || 0,
//           total: parseFloat(item.total) || 0,
//         })),
//       };

//       setAuthToken(Cookies.get("token"));
//       const response = await api.post("/api/sales", payload, {
//         withCredentials: true,
//         responseType: "blob", // Ensure the response is treated as binary data
//       });

//       // Convert the buffer to a Blob
//       const pdfUrl = URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));

//       // Open the PDF in a new tab
//       const newWindow = window.open(pdfUrl, "_blank");
//       if (newWindow) {
//         newWindow.focus();
//       } else {
//         alert("Please allow popups for this website to view the PDF.");
//       }

//       alert("Sale entry saved successfully!");
//       setCustomer({
//         name: "",
//         phone: "",
//         invoiceNo: "",
//         invoiceDate: "",
//         contact: "",
//         customerId: "",
//       });
//       setItems([
//         {
//           medicineName: "",
//           medicineId: "",
//           batchNo: "",
//           mrp: "",
//           expiryDate: "",
//           quantityStrips: "",
//           loose: "",
//           tabletsPerStrip: "",
//           discount: "",
//           total: "",
//           totalTabletStocks: "",
//           batches: [],
//         },
//       ]);
//     } catch (err) {
//       console.error("Error saving sale:", err);
//       alert("Failed to save sale");
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Retail Sale</h2>

//       {/* Customer Details */}
//       <div className="grid grid-cols-2 gap-4 mb-6">
//         <SearchBar
//           value={customer.name}
//           onSelect={handleCustomerSelect}
//           apiEndpoint="/api/customers"
//         />
//         <input
//           type="text"
//           name="phone"
//           placeholder="Phone No"
//           value={customer.phone}
//           onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
//           className="border p-2 rounded"
//         />
//         <input
//           type="text"
//           name="invoiceNo"
//           placeholder="Invoice No"
//           value={customer.invoiceNo}
//           onChange={(e) => setCustomer((prev) => ({ ...prev, invoiceNo: e.target.value }))}
//           className="border p-2 rounded"
//         />
//         <input
//           type="date"
//           name="invoiceDate"
//           value={customer.invoiceDate}
//           onChange={(e) => setCustomer((prev) => ({ ...prev, invoiceDate: e.target.value }))}
//           className="border p-2 rounded"
//         />
//       </div>

//       {/* Medicine Items Table */}
//       <table className="table-auto w-full border mb-4">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border p-2">Medicine</th>
//             <th className="border p-2">Batch No</th>
//             <th className="border p-2">MRP</th>
//             <th className="border p-2">Expiry</th>
//             <th className="border p-2">Qty</th>
//             <th className="border p-2">Loose</th>
//             <th className="border p-2">Tablets/Strip</th>
//             <th className="border p-2">Discount %</th>
//             <th className="border p-2">Total</th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((item, index) => (
//             <tr key={index}>
//               <td className="border p-1">
//                 <SearchBar
//                   value={item.medicineName}
//                   onSelect={(medicineObj) =>
//                     handleMedicineSelect(medicineObj.name, medicineObj.id, index)
//                   }
//                   apiEndpoint="/api/medicines/search"
//                 />
//               </td>
//               <td className="border p-1">
//                 <select
//                   value={item.batchNo}
//                   onChange={(e) => handleBatchChange(index, e.target.value)}
//                   className="border p-1 w-full"
//                 >
//                   <option value="">Select Batch</option>
//                   {item.batches.map((batch) => (
//                     <option key={batch.batchNo} value={batch.batchNo}>
//                       {batch.batchNo}
//                     </option>
//                   ))}
//                 </select>
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="text"
//                   value={item.mrp}
//                   readOnly
//                   className="border p-1 w-full bg-gray-100"
//                 />
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="text"
//                   value={item.expiryDate}
//                   readOnly
//                   className="border p-1 w-full bg-gray-100"
//                 />
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="number"
//                   value={item.quantityStrips}
//                   onChange={(e) => handleItemChange(index, "quantityStrips", e.target.value)}
//                   className="border p-1 w-full"
//                   min="0"
//                 />
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="number"
//                   value={item.loose}
//                   onChange={(e) => handleItemChange(index, "loose", e.target.value)}
//                   className="border p-1 w-full"
//                   min="0"
//                 />
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="text"
//                   value={item.tabletsPerStrip}
//                   readOnly
//                   className="border p-1 w-full bg-gray-100"
//                 />
//               </td>
//               <td className="border p-1">
//                 <input
//                   type="number"
//                   value={item.discount}
//                   onChange={(e) => handleItemChange(index, "discount", e.target.value)}
//                   className="border p-1 w-full"
//                   min="0"
//                   max="100"
//                 />
//               </td>
//               <td className="border p-1">
//                 <span>{item.total}</span>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="mb-4 font-bold">Grand Total: ₹{calculateAmount()}</div>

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
//         Save Sale
//       </button>
//     </div>
//   );
// };

// export default RetailSale;

// --------- Active implementation (keeps your commented original above) ---------
const RetailSale = () => {
  // Customer state (for both registered and walk-in)
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    invoiceNo: "",
    invoiceDate: "",
    contact: "",
    id: "",
  });

  const [items, setItems] = useState([
    {
      medicineName: "",
      medicineId: "",
      batchNo: "",
      mrp: "",
      expiryDate: "",
      quantityStrips: "",
      loose: "",
      tabletsPerStrip: "",
      discount: "",
      total: "",
      totalTabletStocks: "",
      batches: [],
    },
  ]);

  // Payment, invoice and customer type
  const [invoiceNo, setInvoiceNo] = useState("");
  const [paymentMode, setPaymentMode] = useState("CASH");
  const [customerType, setCustomerType] = useState("registered"); // or 'walkin'
  const [walkinCustomer, setWalkinCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    // fetch next invoice number from backend (implement endpoint if missing)
    const fetchInvoice = async () => {
      try {
        const res = await api.get("/api/sales/new-invoice");
        setInvoiceNo(res.data.invoiceNo || "");
      } catch (err) {
        console.warn("failed to fetch invoice number", err);
      }
    };
    fetchInvoice();
  }, []);

  // Select customer from backend (registered)
  const handleCustomerSelect = (customerObj) => {
    console.log("selected customer:", customerObj);
    setSelectedCustomer(customerObj);
    setCustomer((prev) => ({
      ...prev,
      name: customerObj.name || "",
      phone: customerObj.phone || "",
      id: customerObj.id || customerObj._id || "",
    }));
  };

  // Select medicine and autofill batchNo, mrp, expiryDate, tabletsPerStrip, and batches
  const handleMedicineSelect = async (medicineName, medicineId, index) => {
    try {
      const res = await api.get(`/api/medicines/${medicineId}`);
      const medicineData = res.data.medicine || res.data.data || {};
      const updatedBatches = medicineData.batches || [];
      const batch = updatedBatches[0] || {};

      setItems((prev) => {
        const updated = [...prev];
        updated[index] = {
          ...updated[index],
          medicineName,
          medicineId,
          batches: updatedBatches,
          batchNo: batch.batchNo || "",
          mrp: batch.mrp || "",
          expiryDate: batch.expiryDate || "",
          tabletsPerStrip: medicineData.tabletsPerStrip || 1,
        };
        return updated;
      });
    } catch (err) {
      console.error("Error fetching medicine details:", err);
    }
  };

  const handleBatchChange = (index, batchNo) => {
    setItems((prev) => {
      const updated = [...prev];
      const batch =
        updated[index].batches.find((b) => b.batchNo === batchNo) || {};
      updated[index].batchNo = batchNo;
      updated[index].mrp = batch.mrp || "";
      updated[index].expiryDate = batch.expiryDate || "";
      return updated;
    });
  };

  const calculateTotalTabletStocks = (
    quantityStrips,
    loose,
    tabletsPerStrip
  ) => {
    return quantityStrips * tabletsPerStrip + loose;
  };

  const handleItemChange = (index, field, value) => {
    setItems((prev) => {
      const updated = [...prev];
      updated[index][field] = value;

      const quantityStrips = parseFloat(updated[index].quantityStrips) || 0;
      const loose = parseFloat(updated[index].loose) || 0;
      const tabletsPerStrip = parseFloat(updated[index].tabletsPerStrip) || 1;
      updated[index].totalTabletStocks = calculateTotalTabletStocks(
        quantityStrips,
        loose,
        tabletsPerStrip
      );

      const mrp = parseFloat(updated[index].mrp) || 0;
      const discount = parseFloat(updated[index].discount) || 0;
      const mrpPerUnit = tabletsPerStrip ? mrp / tabletsPerStrip : 0;
      const discountedMrp = mrpPerUnit - (mrpPerUnit * discount) / 100;
      updated[index].total = (
        discountedMrp * updated[index].totalTabletStocks
      ).toFixed(2);

      return updated;
    });
  };

  const addRow = () => {
    setItems((prev) => [
      ...prev,
      {
        medicineName: "",
        medicineId: "",
        batchNo: "",
        mrp: "",
        expiryDate: "",
        quantityStrips: "",
        loose: "",
        tabletsPerStrip: "",
        discount: "",
        total: "",
        totalTabletStocks: "",
        batches: [],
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
    const payload = {
      invoiceNo: invoiceNo || customer.invoiceNo,
      paymentMode,
      totalAmount: parseFloat(calculateAmount()) || 0,
      saleDate: new Date(),
      items: items.map((item) => ({
        medicineId: item.medicineId,
        medicineName: item.medicineName,
        batchNo: item.batchNo,
        mrp: parseFloat(item.mrp) || 0,
        expiryDate: item.expiryDate,
        quantityStrips: parseInt(item.quantityStrips) || 0,
        loose: parseInt(item.loose) || 0,
        tabletsPerStrip: parseInt(item.tabletsPerStrip) || 1,
        totalTabletStocks: parseInt(item.totalTabletStocks) || 0,
        discount: parseFloat(item.discount) || 0,
        total: parseFloat(item.total) || 0,
      })),
    };

    if (customerType === "registered" && selectedCustomer) {
      payload.customerId =
        selectedCustomer.id ??
        selectedCustomer._id ??
        selectedCustomer.customerId;
      payload.customerName = selectedCustomer.name;
    } else {
      payload.customer = {
        name: walkinCustomer.name || customer.name,
        phone: walkinCustomer.phone || customer.phone,
        email: walkinCustomer.email || null,
        address: walkinCustomer.address || null,
      };
      payload.customerName = payload.customer.name;
    }

    try {
      setAuthToken(Cookies.get("token"));
      const response = await api.post("/api/sales", payload, {
        withCredentials: true,
        responseType: "blob",
      });

      const pdfUrl = URL.createObjectURL(
        new Blob([response.data], { type: "application/pdf" })
      );
      const newWindow = window.open(pdfUrl, "_blank");
      if (newWindow) newWindow.focus();

      alert("Sale entry saved successfully!");

      // Reset form
      setCustomer({
        name: "",
        phone: "",
        invoiceNo: "",
        invoiceDate: "",
        contact: "",
        id: "",
      });
      setItems([
        {
          medicineName: "",
          medicineId: "",
          batchNo: "",
          mrp: "",
          expiryDate: "",
          quantityStrips: "",
          loose: "",
          tabletsPerStrip: "",
          discount: "",
          total: "",
          totalTabletStocks: "",
          batches: [],
        },
      ]);
      // fetch new invoice for next sale
      try {
        const res = await api.get("/api/sales/new-invoice");
        setInvoiceNo(res.data.invoiceNo || "");
      } catch (e) {}
    } catch (err) {
      console.error("Error saving sale:", err);
      alert("Failed to save sale");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Retail Sale</h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium">Invoice No</label>
            <input
              type="text"
              className="border p-2 rounded w-full"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Payment Mode</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="CASH">Cash</option>
              <option value="CREDIT">Credit</option>
              <option value="UPI">UPI</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Customer Type</label>
            <select
              value={customerType}
              onChange={(e) => setCustomerType(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="registered">Registered</option>
              <option value="walkin">Walk-in</option>
            </select>
          </div>
        </div>

        {customerType === "registered" ? (
          <div className="mb-4">
            <SearchBar
              value={selectedCustomer?.name || ""}
              onSelect={handleCustomerSelect}
              apiEndpoint="/api/customers"
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              className="border p-2 rounded"
              placeholder="Name"
              value={walkinCustomer.name}
              onChange={(e) =>
                setWalkinCustomer((prev) => ({ ...prev, name: e.target.value }))
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Phone"
              value={walkinCustomer.phone}
              onChange={(e) =>
                setWalkinCustomer((prev) => ({
                  ...prev,
                  phone: e.target.value,
                }))
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Email"
              value={walkinCustomer.email}
              onChange={(e) =>
                setWalkinCustomer((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Address"
              value={walkinCustomer.address}
              onChange={(e) =>
                setWalkinCustomer((prev) => ({
                  ...prev,
                  address: e.target.value,
                }))
              }
            />
          </div>
        )}

        {/* Items table */}
        <table className="table-auto w-full border mb-4">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Medicine</th>
              <th className="border p-2">Batch No</th>
              <th className="border p-2">MRP</th>
              <th className="border p-2">Expiry</th>
              <th className="border p-2">Qty</th>
              <th className="border p-2">Loose</th>
              <th className="border p-2">Tablets/Strip</th>
              <th className="border p-2">Discount %</th>
              <th className="border p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td className="border p-1">
                  <SearchBar
                    value={item.medicineName}
                    onSelect={(m) =>
                      handleMedicineSelect(
                        m.name || m,
                        m.id || m.medicineId,
                        index
                      )
                    }
                    apiEndpoint="/api/medicines/search"
                  />
                </td>
                <td className="border p-1">
                  <select
                    value={item.batchNo}
                    onChange={(e) => handleBatchChange(index, e.target.value)}
                    className="border p-1 w-full"
                  >
                    <option value="">Select Batch</option>
                    {item.batches.map((batch) => (
                      <option key={batch.batchNo} value={batch.batchNo}>
                        {batch.batchNo}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.mrp}
                    readOnly
                    className="border p-1 w-full bg-gray-100"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.expiryDate}
                    readOnly
                    className="border p-1 w-full bg-gray-100"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    min="0"
                    value={item.quantityStrips}
                    onChange={(e) =>
                      handleItemChange(index, "quantityStrips", e.target.value)
                    }
                    className="border p-1 w-full"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    min="0"
                    value={item.loose}
                    onChange={(e) =>
                      handleItemChange(index, "loose", e.target.value)
                    }
                    className="border p-1 w-full"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.tabletsPerStrip}
                    readOnly
                    className="border p-1 w-full bg-gray-100"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={item.discount}
                    onChange={(e) =>
                      handleItemChange(index, "discount", e.target.value)
                    }
                    className="border p-1 w-full"
                  />
                </td>
                <td className="border p-1">
                  <span>{item.total}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mb-4 font-bold">Grand Total: ₹{calculateAmount()}</div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={addRow}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            + Add Item
          </button>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Save Sale
          </button>
        </div>
      </form>
    </div>
  );
};

export default RetailSale;
