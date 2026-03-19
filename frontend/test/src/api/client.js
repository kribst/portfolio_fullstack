// src/api/client.js
import axios from "axios";
import { apiBaseUrl } from "../runtimeConfig";

export const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  config.baseURL = apiBaseUrl();
  return config;
});

export async function apiFetch(path, options = {}) {
  const method = (options.method ?? "GET").toUpperCase();
  const url = path.startsWith("/") ? path : `/${path}`;

  const res = await api.request({
    url,
    method,
    data: options.body,
    headers: options.headers,
    params: options.params,
    withCredentials: options.withCredentials,
    responseType: options.responseType,
    signal: options.signal,
  });

  return res.data;
}