import { useState, useEffect } from 'react';

const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Education',
  'Bills',
  'Entertainment',
  'Health',
  'Other',
];

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Other'];

const TransactionForm = ({ initialData, onSubmit, loading, submitLabel = 'Save' }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });
  const [errors, setErrors] = useState({});

  // Pre-fill form for editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        amount: initialData.amount || '',
        type: initialData.type || 'expense',
        category: initialData.category || 'Food',
        date: initialData.date
          ? new Date(initialData.date).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
        description: initialData.description || '',
      });
    }
  }, [initialData]);

  // Switch category options based on type
  const categories =
    formData.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  // Reset category when type changes (if current category is invalid)
  useEffect(() => {
    if (!categories.includes(formData.category)) {
      setFormData((prev) => ({
        ...prev,
        category: categories[0],
      }));
    }
  }, [formData.type]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0)
      newErrors.amount = 'Amount must be greater than 0';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.category) newErrors.category = 'Category is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData.amount),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      {/* Type Toggle */}
      <div className="form-group">
        <label className="form-label">Type</label>
        <div className="type-toggle">
          <button
            type="button"
            className={`type-btn ${formData.type === 'income' ? 'type-btn-income active' : ''}`}
            onClick={() => setFormData((prev) => ({ ...prev, type: 'income' }))}
          >
            Income
          </button>
          <button
            type="button"
            className={`type-btn ${formData.type === 'expense' ? 'type-btn-expense active' : ''}`}
            onClick={() => setFormData((prev) => ({ ...prev, type: 'expense' }))}
          >
            Expense
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`form-input ${errors.title ? 'input-error' : ''}`}
          placeholder="e.g., Grocery shopping"
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      {/* Amount */}
      <div className="form-group">
        <label htmlFor="amount" className="form-label">Amount (₹)</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className={`form-input ${errors.amount ? 'input-error' : ''}`}
          placeholder="0.00"
          min="0.01"
          step="0.01"
        />
        {errors.amount && <span className="error-text">{errors.amount}</span>}
      </div>

      {/* Category */}
      <div className="form-group">
        <label htmlFor="category" className="form-label">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`form-input ${errors.category ? 'input-error' : ''}`}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <span className="error-text">{errors.category}</span>}
      </div>

      {/* Date */}
      <div className="form-group">
        <label htmlFor="date" className="form-label">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`form-input ${errors.date ? 'input-error' : ''}`}
        />
        {errors.date && <span className="error-text">{errors.date}</span>}
      </div>

      {/* Description */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description <span className="optional">(optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="form-input form-textarea"
          placeholder="Add a note..."
          rows={3}
        />
      </div>

      {/* Submit */}
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? (
          <span className="btn-loading">
            <span className="spinner-small"></span> Saving...
          </span>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
};

export default TransactionForm;
