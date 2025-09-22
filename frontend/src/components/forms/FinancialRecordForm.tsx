import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Alert
} from '@mui/material';
import { format } from 'date-fns';
import { FinancialRecord, FinancialRecordCreate, FinancialRecordUpdate } from '../../types/financial';
import { financialRecordsAPI } from '../../services/api';
import { CATEGORIES } from '../../constants';

interface FinancialRecordFormProps {
  record?: FinancialRecord;
  onSubmit: () => void;
  onCancel?: () => void;
}

const predefinedCategories = {
  income: ['Gaji', 'Freelance', 'Investasi', 'Bisnis', 'Bonus', 'Dividen', 'Pendapatan Lainnya'],
  expense: CATEGORIES
};

export const FinancialRecordForm: React.FC<FinancialRecordFormProps> = ({
  record,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    transaction_type: 'expense' as 'income' | 'expense',
    category: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (record) {
      setFormData({
        title: record.title,
        description: record.description || '',
        amount: record.amount.toString(),
        transaction_type: record.transaction_type,
        category: record.category,
        date: format(new Date(record.date), 'yyyy-MM-dd')
      });
    }
  }, [record]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear category when transaction type changes
    if (name === 'transaction_type') {
      setFormData(prev => ({
        ...prev,
        category: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const submitData = {
        title: formData.title,
        description: formData.description || undefined,
        amount: parseFloat(formData.amount),
        transaction_type: formData.transaction_type,
        category: formData.category,
        date: new Date(formData.date).toISOString()
      };

      if (record) {
        await financialRecordsAPI.updateRecord(record.id, submitData as FinancialRecordUpdate);
        setSuccess('Record updated successfully!');
      } else {
        await financialRecordsAPI.createRecord(submitData as FinancialRecordCreate);
        setSuccess('Record created successfully!');
        // Reset form for new record
        setFormData({
          title: '',
          description: '',
          amount: '',
          transaction_type: 'expense',
          category: '',
          date: format(new Date(), 'yyyy-MM-dd')
        });
      }

      onSubmit();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Terjadi kesalahan saat menyimpan catatan');
    } finally {
      setLoading(false);
    }
  };

  const availableCategories = predefinedCategories[formData.transaction_type];

  return (
    <Paper elevation={3} sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>
        {record ? 'Edit Catatan Keuangan' : 'Tambah Catatan Keuangan Baru'}
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          fullWidth
          required
          label="Judul"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="contoh: Belanja grocery, Terima gaji"
        />

        <TextField
          fullWidth
          label="Deskripsi"
          name="description"
          multiline
          rows={2}
          value={formData.description}
          onChange={handleChange}
          placeholder="Deskripsi opsional"
        />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            required
            label="Jumlah (Rp)"
            name="amount"
            type="number"
            inputProps={{ min: 0, step: 1000 }}
            value={formData.amount}
            onChange={handleChange}
          />

          <FormControl fullWidth required>
            <InputLabel>Jenis Transaksi</InputLabel>
            <Select
              name="transaction_type"
              value={formData.transaction_type}
              onChange={handleChange}
              label="Jenis Transaksi"
            >
              <MenuItem value="income">Pemasukan</MenuItem>
              <MenuItem value="expense">Pengeluaran</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl fullWidth required>
            <InputLabel>Kategori</InputLabel>
            <Select
              name="category"
              value={formData.category}
              onChange={handleChange}
              label="Kategori"
            >
              {availableCategories.map(category => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            required
            label="Tanggal"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
          {onCancel && (
            <Button
              variant="outlined"
              onClick={onCancel}
              disabled={loading}
            >
              Batal
            </Button>
          )}
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              backgroundColor: formData.transaction_type === 'income' ? '#4caf50' : '#f44336',
              '&:hover': {
                backgroundColor: formData.transaction_type === 'income' ? '#45a049' : '#da190b',
              },
            }}
          >
            {loading ? 'Menyimpan...' : record ? 'Perbarui Catatan' : 'Tambah Catatan'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};