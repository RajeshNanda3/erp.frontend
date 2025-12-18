-- Reset all auto-increment sequences
SELECT setval(pg_get_serial_sequence('Supplier', 'id'), coalesce(max(id), 1)) FROM Supplier;
SELECT setval(pg_get_serial_sequence('MedicineItem', 'id'), coalesce(max(id), 1)) FROM MedicineItem;
SELECT setval(pg_get_serial_sequence('MedicineBatch', 'id'), coalesce(max(id), 1)) FROM MedicineBatch;
SELECT setval(pg_get_serial_sequence('PurchaseTransaction', 'id'), coalesce(max(id), 1)) FROM PurchaseTransaction;
SELECT setval(pg_get_serial_sequence('PurchaseItem', 'id'), coalesce(max(id), 1)) FROM PurchaseItem;
SELECT setval(pg_get_serial_sequence('SaleTransaction', 'id'), coalesce(max(id), 1)) FROM SaleTransaction;
SELECT setval(pg_get_serial_sequence('SaleItem', 'id'), coalesce(max(id), 1)) FROM SaleItem;
SELECT setval(pg_get_serial_sequence('Customer', 'id'), coalesce(max(id), 1)) FROM Customer;
