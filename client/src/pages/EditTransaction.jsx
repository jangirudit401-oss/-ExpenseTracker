import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getTransactions, updateTransaction } from '../services/api';
import TransactionForm from '../components/TransactionForm';

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        // Fetch all and find by ID (simpler approach)
        const res = await getTransactions({ limit: 1000 });
        const found = res.data.data.find((t) => t._id === id);
        if (found) {
          setTransaction(found);
        } else {
          toast.error('Transaction not found');
          navigate('/transactions');
        }
      } catch (err) {
        toast.error('Failed to load transaction');
        navigate('/transactions');
      } finally {
        setPageLoading(false);
      }
    };
    fetchTransaction();
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await updateTransaction(id, data);
      toast.success('Transaction updated successfully!');
      navigate('/transactions');
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to update transaction';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="page-loading">
        <div className="spinner"></div>
        <p>Loading transaction...</p>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="page-header">
        <h1>Edit Transaction</h1>
        <p className="page-subtitle">Update transaction details</p>
      </div>
      <div className="form-card">
        <TransactionForm
          initialData={transaction}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Update Transaction"
        />
      </div>
    </div>
  );
};

export default EditTransaction;
