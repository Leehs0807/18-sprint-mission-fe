export const BASE_URL = "https://panda-market-api-crud.vercel.app";

// API
export const api = {
  get: async (path, params = {}) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${path}?${query}` : `${path}`;
    return request(url);
  },
  post: async (path, data) =>
    request(path, {
      method: "POST",
      body: data !== undefined ? JSON.stringify(data) : undefined,
    }),
  patch: async (path, data) =>
    request(path, {
      method: "PATCH",
      body: data !== undefined ? JSON.stringify(data) : undefined,
    }),
  delete: async (path) => request(path, { method: "DELETE" }),
};

export const request = async (path, options = {}) => {
  const { headers: customHeaders, ...restOptions } = options;

  const settings = {
    ...restOptions,
    headers: {
      "Content-Type": "application/json",
      ...customHeaders,
    },
  };

  try {
    const res = await fetch(`${BASE_URL}${path}`, settings);
    if (!res.ok) throw new Error(`Http 에러: 상태코드 ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
