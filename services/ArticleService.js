import { api } from "../api.js";

export async function getArticleList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  return await api.get(`/articles`, { page, pageSize, keyword });
}

// GET
export async function getArticle(id) {
  return await api.get(`/articles/${id}`);
}

// POST
export async function createArticle({ title, content, image }) {
  return await api.post(`/articles`, { title, content, image });
}

// PATCH
export async function patchArticle(id, data) {
  return await api.patch(`/articles/${id}`, data);
}

// DELETE
export async function deleteArticle(id) {
  return await api.delete(`/articles/${id}`);
}
