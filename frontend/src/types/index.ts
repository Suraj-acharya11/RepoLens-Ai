export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface HealthData {
  status: string;
  timestamp: string;
  services: {
    mongodb: string;
    redis: string;
  };
}
