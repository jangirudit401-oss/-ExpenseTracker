import { useNavigate } from 'react-router-dom';
import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';

const TransactionTable = ({ transactions, onDelete, showActions = true }) => {
  const navigate = useNavigate();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions found</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn._id} className="table-row">
              <td>
                <div className="txn-title-cell">
                  <span className="txn-title">{txn.title}</span>
                  {txn.description && (
                    <span className="txn-description">{txn.description}</span>
                  )}
                </div>
              </td>
              <td>
                <span className="category-badge">{txn.category}</span>
              </td>
              <td className="txn-date">{formatDate(txn.date)}</td>
              <td>
                <span className={`txn-amount txn-amount-${txn.type}`}>
                  {txn.type === 'income' ? '+' : '-'}{formatCurrency(txn.amount)}
                </span>
              </td>
              {showActions && (
                <td>
                  <div className="table-actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => navigate(`/edit-transaction/${txn._id}`)}
                      title="Edit"
                    >
                      <HiOutlinePencil size={16} />
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => onDelete(txn._id)}
                      title="Delete"
                    >
                      <HiOutlineTrash size={16} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
