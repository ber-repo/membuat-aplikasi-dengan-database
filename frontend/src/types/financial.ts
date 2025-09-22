export interface FinancialRecord {
  id: number;
  title: string;
  description?: string;
  amount: number;
  transaction_type: 'income' | 'expense';
  category: string;
  date: string;
  created_at: string;
  updated_at?: string;
}

export interface FinancialRecordCreate {
  title: string;
  description?: string;
  amount: number;
  transaction_type: 'income' | 'expense';
  category: string;
  date: string;
}

export interface FinancialRecordUpdate {
  title?: string;
  description?: string;
  amount?: number;
  transaction_type?: 'income' | 'expense';
  category?: string;
  date?: string;
}