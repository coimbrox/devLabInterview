import { createApiClient } from "@devterview/api-client";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export const api = createApiClient(API_URL);
