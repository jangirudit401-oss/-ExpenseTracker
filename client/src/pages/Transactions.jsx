import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { getTransactions, deleteTransaction } from '../services/api';
import TransactionTable from '../components/TransactionTable';
import { HiOutlineSearch, HiOutlineFilter, HiOutlineX } from 'react-icons/hi';

const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Education',
  'Bills',
  'Entertainment',
  'Health',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 15,
    total: 0,
    pages: 1,
  });

  // Filters
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const fetchTransactions = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        const params = { page, limit: pagination.limit };
        if (search) params.search = search;
        if (typeFilter) params.type = typeFilter;
        if (categoryFilter) params.category = categoryFilter;
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;

        const res = await getTransactions(params);
        setTransactions(res.data.data);
        setPagination(res.data.pagination);
      } catch (err) {
        toast.error('Failed to load transactions');
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [search, typeFilter, categoryFilter, startDate, endDate, pagination.limit]
  );

  useEffect(() => {
    fetchTransactions(1);
  }, [typeFilter, categoryFilter, startDate, endDate]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTransactions(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?'))
      return;

    try {
      await deleteTransaction(id);
      toast.success('Transaction deleted');
      fetchTransactions(pagination.page);
    } catch (err) {
      toast.error('Failed to delete transaction');
    }
  };

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('');
    setCategoryFilter('');
    setStartDate('');
    setEndDate('');
  };

  const hasActiveFilters = search || typeFilter || categoryFilter || startDate || endDate;

  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1>Transactions</h1>
          <p className="page-subtitle">
            {pagination.total} transaction{pagination.total !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="filter-bar">
        <div className="search-box">
          <HiOutlineSearch className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        <button
          className={`btn btn-filter ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <HiOutlineFilter size={18} />
          Filters
        </button>
        {hasActiveFilters && (
          <button className="btn btn-clear-filters" onClick={clearFilters}>
            <HiOutlineX size={16} /> Clear
          </button>
        )}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="filter-panel">
          <div className="filter-group">
            <label className="filter-label">Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">From</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="filter-input"
            />
          </div>
          <div className="filter-group">
            <label className="filter-label">To</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
      )}

      {/* Transaction Table */}
      {loading ? (
        <div className="page-loading">
          <div className="spinner"></div>
          <p>Loading transactions...</p>
        </div>
      ) : (
        <>
          <TransactionTable
            transactions={transactions}
            onDelete={handleDelete}
          />

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-page"
                disabled={pagination.page <= 1}
                onClick={() => fetchTransactions(pagination.page - 1)}
              >
                Previous
              </button>
              <span className="page-info">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                className="btn btn-page"
                disabled={pagination.page >= pagination.pages}
                onClick={() => fetchTransactions(pagination.page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Transactions;
