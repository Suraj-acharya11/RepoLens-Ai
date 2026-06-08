import { apiGet } from "./client";
import type { ApiResponse, HealthData } from "../types";

export function fetchHealth(): Promise<ApiResponse<HealthData>> {
  return apiGet<ApiResponse<HealthData>>("/api/health");
}
