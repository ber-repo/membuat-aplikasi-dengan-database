import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Chip,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { FinancialRecord } from '../../types/financial';
import { financialRecordsAPI } from '../../services/api';
import { FinancialRecordForm } from '../forms/FinancialRecordForm';

interface FinancialRecordsTableProps {
  onRefresh?: () => void;
}

export const FinancialRecordsTable: React.FC<FinancialRecordsTableProps> = ({ onRefresh }) => {
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [editRecord, setEditRecord] = useState<FinancialRecord | null>(null);
  const [deleteRecord, setDeleteRecord] = useState<FinancialRecord | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filters, setFilters] = useState({
    transaction_type: '' as '' | 'income' | 'expense',
    category: ''
  });

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (filters.transaction_type) params.transaction_type = filters.transaction_type;
      if (filters.category) params.category = filters.category;
      
      const data = await financialRecordsAPI.getRecords(params);
      setRecords(data);
      setError(null);
    } catch (err: any) {
      setError('Failed to fetch records');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDelete = async () => {
    if (!deleteRecord) return;
    
    try {
      await financialRecordsAPI.deleteRecord(deleteRecord.id);
      setDeleteRecord(null);
      fetchRecords();
      onRefresh?.();
    } catch (err: any) {
      setError('Failed to delete record');
    }
  };

  const handleFormSubmit = () => {
    setEditRecord(null);
    setShowAddForm(false);
    fetchRecords();
    onRefresh?.();
  };

  const getTransactionChip = (type: string) => {
    const label = type === 'income' ? 'PEMASUKAN' : 'PENGELUARAN';
    return (
      <Chip
        label={label}
        color={type === 'income' ? 'success' : 'error'}
        size="small"
      />
    );
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(amount);
  };

  if (loading) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography>Memuat...</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Catatan Keuangan</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setShowAddForm(true)}
        >
          Tambah Catatan
        </Button>
      </Box>

      {error && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      {/* Filters */}
      <Box sx={{ p: 2, display: 'flex', gap: 2 }}>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Jenis Transaksi</InputLabel>
          <Select
            value={filters.transaction_type}
            onChange={(e: any) => setFilters(prev => ({ ...prev, transaction_type: e.target.value as any }))}
            label="Jenis Transaksi"
          >
            <MenuItem value="">Semua</MenuItem>
            <MenuItem value="income">Pemasukan</MenuItem>
            <MenuItem value="expense">Pengeluaran</MenuItem>
          </Select>
        </FormControl>

        <TextField
          size="small"
          label="Kategori"
          value={filters.category}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters(prev => ({ ...prev, category: e.target.value }))}
          placeholder="Filter berdasarkan kategori"
        />

        <Button variant="outlined" onClick={() => setFilters({ transaction_type: '', category: '' })}>
          Hapus Filter
        </Button>
      </Box>

      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Judul</TableCell>
              <TableCell>Jenis</TableCell>
              <TableCell>Kategori</TableCell>
              <TableCell align="right">Jumlah (Rp)</TableCell>
              <TableCell>Tanggal</TableCell>
              <TableCell>Aksi</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="subtitle2">{record.title}</Typography>
                      {record.description && (
                        <Typography variant="caption" color="text.secondary">
                          {record.description}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>{getTransactionChip(record.transaction_type)}</TableCell>
                  <TableCell>{record.category}</TableCell>
                  <TableCell align="right">
                    <Typography
                      color={record.transaction_type === 'income' ? 'success.main' : 'error.main'}
                      fontWeight="bold"
                    >
                      {formatAmount(record.amount)}
                    </Typography>
                  </TableCell>
                  <TableCell>{format(new Date(record.date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => setEditRecord(record)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => setDeleteRecord(record)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={records.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_: unknown, newPage: number) => setPage(newPage)}
        onRowsPerPageChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
      />

      {/* Add Record Dialog */}
      <Dialog open={showAddForm} onClose={() => setShowAddForm(false)} maxWidth="md" fullWidth>
        <DialogTitle>Tambah Catatan Keuangan Baru</DialogTitle>
        <DialogContent>
          <FinancialRecordForm
            onSubmit={handleFormSubmit}
            onCancel={() => setShowAddForm(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Record Dialog */}
      <Dialog open={!!editRecord} onClose={() => setEditRecord(null)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Catatan Keuangan</DialogTitle>
        <DialogContent>
          {editRecord && (
            <FinancialRecordForm
              record={editRecord}
              onSubmit={handleFormSubmit}
              onCancel={() => setEditRecord(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteRecord} onClose={() => setDeleteRecord(null)}>
        <DialogTitle>Konfirmasi Hapus</DialogTitle>
        <DialogContent>
          <Typography>
            Apakah Anda yakin ingin menghapus "{deleteRecord?.title}"?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteRecord(null)}>Batal</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Hapus
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};