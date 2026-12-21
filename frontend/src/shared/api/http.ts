import axios, { AxiosError, type AxiosRequestConfig } from "axios";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string }>) => {
    const status = error.response?.status ?? 0;
    const serverMessage = error.response?.data?.error;
    const message =
      typeof serverMessage === "string"
        ? serverMessage
        : status > 0
          ? `Ошибка сервера (${status})`
          : "Ошибка сети";

    return Promise.reject(new ApiError(status, message));
  },
);

export const http = {
  get: <T>(path: string, config?: AxiosRequestConfig) =>
    api.get<T>(path, config).then((res) => res.data),

  post: <T>(path: string, body?: unknown, config?: AxiosRequestConfig) =>
    api.post<T>(path, body, config).then((res) => res.data),
};
