/**
 * Centralized API client.
 *
 * Designed for a REST backend at VITE_API_BASE_URL with token auth and
 * 401/refresh handling. While no backend is connected, the app uses the
 * mock data layer in `src/mock` so components call the same api.* surface
 * they will later hit against the real API.
 */
import axios, { AxiosError } from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api';

export const apiClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

const TOKEN_KEY = 'ecosource.token';
const REFRESH_KEY = 'ecosource.refresh';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token: string, refresh?: string) {
  localStorage.setItem(TOKEN_KEY, token);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

/**
 * In standalone/demo mode there is no REST backend, so requests to /api/*
 * resolve to the SPA's index.html with a 200. That response would flow into
 * components as a string and crash them (e.g. `rfqs.filter is not a function`).
 * Treat any non-JSON-array response as a signal to fall back to the mock layer.
 */
export function isJsonArrayResponse(data: unknown): data is unknown[] {
  return Array.isArray(data);
}

/** GET that returns null instead of throwing, and null when the response is not a JSON array. */
export async function getJsonArray<T>(url: string, config?: object): Promise<T[] | null> {
  try {
    const { data } = await apiClient.get(url, config);
    return isJsonArrayResponse(data) ? (data as T[]) : null;
  } catch {
    return null;
  }
}

/** GET that returns null instead of throwing, and null when the response is not a JSON object. */
export async function getJsonObject<T>(url: string): Promise<T | null> {
  try {
    const { data } = await apiClient.get(url);
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as T) : null;
  } catch {
    return null;
  }
}

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
apiClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const status = error.response?.status;
    if (status === 401 && !isRefreshing) {
      isRefreshing = true;
      // Token refresh would happen here in the real backend integration.
      // For now, clear credentials and redirect to login.
      clearToken();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      isRefreshing = false;
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

