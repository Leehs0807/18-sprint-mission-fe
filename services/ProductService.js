import { api } from "../api.js";

// GET
export async function getProductList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  return await api.get(`/products`, { page, pageSize, keyword });
}

// GET
export async function getProduct(id) {
  return await api.get(`/products/${id}`);
}

// POST
export async function createProduct({
  name,
  description,
  price,
  tags,
  images,
}) {
  return await api.post(`/products`, {
    name,
    description,
    price,
    tags,
    images,
  });
}

// PATCH
export async function patchProduct(id, data) {
  return await api.patch(`/products/${id}`, data);
}

// DELETE
export async function deleteProduct(id) {
  return await api.delete(`/products/${id}`);
}
