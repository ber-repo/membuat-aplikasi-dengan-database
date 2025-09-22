import axios from 'axios';
import {
  FinancialRecord,
  FinancialRecordCreate,
  FinancialRecordUpdate
} from '../types/financial';

const API_BASE_URL = 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const financialRecordsAPI = {
  // CRUD operations
  getRecords: async (params?: {
    skip?: number;
    limit?: number;
    transaction_type?: 'income' | 'expense';
    category?: string;
  }): Promise<FinancialRecord[]> => {
    const response = await api.get<FinancialRecord[]>('/records', { params });
    return response.data;
  },

  getRecord: async (id: number): Promise<FinancialRecord> => {
    const response = await api.get<FinancialRecord>(`/records/${id}`);
    return response.data;
  },

  createRecord: async (record: FinancialRecordCreate): Promise<FinancialRecord> => {
    const response = await api.post<FinancialRecord>('/records', record);
    return response.data;
  },

  updateRecord: async (id: number, record: FinancialRecordUpdate): Promise<FinancialRecord> => {
    const response = await api.put<FinancialRecord>(`/records/${id}`, record);
    return response.data;
  },

  deleteRecord: async (id: number): Promise<void> => {
    await api.delete(`/records/${id}`);
  },
};