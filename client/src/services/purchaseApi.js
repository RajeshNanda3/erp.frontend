// src/services/purchaseApi.js
import api from "./api";

// search medicines by name/brand
export const searchMedicines = async (query) => {
  const { data } = await api.get(`/api/medicines/search`, { params: { query, limit: 10 }});
  return data;
};

// submit purchase
export const createPurchase = async (payload) => {
  const { data } = await api.post(`/api/purchase`, payload);
  return data;
};
