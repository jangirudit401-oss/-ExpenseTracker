import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addTransaction } from '../services/api';
import TransactionForm from '../components/TransactionForm';

const AddTransaction = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await addTransaction(data);
      toast.success('Transaction added successfully!');
      navigate('/transactions');
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to add transaction';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="page-header">
        <h1>Add Transaction</h1>
        <p className="page-subtitle">Record a new income or expense</p>
      </div>
      <div className="form-card">
        <TransactionForm
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Add Transaction"
        />
      </div>
    </div>
  );
};

export default AddTransaction;
