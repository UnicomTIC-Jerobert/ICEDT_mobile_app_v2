// src/api/index.ts
import axios from 'axios';

const BASE_URL = 'http://13.51.194.17/api';

export const createApi = <T>(endpoint: string) => {
  return {
    get: async (): Promise<T> => {
      const response = await axios.get(`${BASE_URL}${endpoint}`);
      return response.data;
    },
    // You can add post, put, delete methods here
  };
};