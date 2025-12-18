import prisma from "../DB/db.config.js";

export const createSale = async (req, res) => {
  try {
    const { invoiceNo, customerId, items, totalAmount, saleDate } = req.body;

    // process each item in items array: create sale items
    const saleItemsCreate = [];
    for (const it of items) {
      const medicineId = parseInt(it.medicineId || it.id);
      const batchNo = it.batchNo || it.batchNumber;
      const quantityStrips = parseInt(it.quantityStrips || it.quantity || 0);
      const looseTablets = parseInt(it.looseTablets || 0);
      const mrp = parseFloat(it.mrp || 0);
      const discount = parseFloat(it.discount || 0);
      const gst = parseFloat(it.gst || 0);
      const itemTotal = parseFloat(it.total || it.itemTotal || 0);

      if (!medicineId)
        throw { status: 400, message: "medicineId is required for each item" };
      if (!quantityStrips || quantityStrips <= 0)
        throw { status: 400, message: "quantityStrips must be > 0" };

      const medicine = await prisma.medicineItem.findUnique({
        where: { id: medicineId },
      });
      if (!medicine)
        throw {
          status: 404,
          message: `Medicine with id ${medicineId} not found`,
        };

      // Prefer explicit batchNo if provided, otherwise pick earliest-expiry batch with stock
      const batch = batchNo
        ? await prisma.medicineBatch.findFirst({
            where: { MedicineItemId: medicineId, batchNo },
          })
        : await prisma.medicineBatch.findFirst({
            where: { MedicineItemId: medicineId, quantity: { gt: 0 } },
            orderBy: { expiryDate: "asc" },
          });

      if (!batch)
        throw {
          status: 404,
          message: `Batch not found for medicine ${medicine.name}`,
        };

      if (batch.quantity < quantityStrips)
        throw {
          status: 400,
          message: `Insufficient stock for ${medicine.name} (batch ${batch.batchNo})`,
        };

      // Deduct the strips from the batch
      await prisma.medicineBatch.update({
        where: { id: batch.id },
        data: { quantity: batch.quantity - quantityStrips },
      });

      saleItemsCreate.push({
        medicineId: medicineId,
        batchId: batch.id,
        quantityStrips: quantityStrips,
        looseTablets: looseTablets,
        mrp: mrp,
        discount: discount,
        gst: gst,
        itemTotal: itemTotal,
      });
    }

    const created = await prisma.saleTransaction.create({
      data: {
        invoiceNo: invoiceNo || `INV-${Date.now()}`,
        customerName: customerName || null,
        totalAmount: total,
        date: saleDate ? new Date(saleDate) : new Date(),
        items: { create: saleItemsCreate },
      },
      include: { items: true },
    });

    res.status(201).json({ success: true, data: created });
  } catch (error) {
    if (error && error.status && error.message) {
      return res
        .status(error.status)
        .json({ success: false, message: error.message });
    }
    console.error(error);
    res
      .status(500)
      .json({
        success: false,
        message: error.message || "Internal server error",
      });
  }
};

export default { createSale };
