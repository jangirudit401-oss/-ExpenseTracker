const SummaryCard = ({ icon, label, amount, type }) => {
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className={`summary-card summary-card-${type}`}>
      <div className="summary-card-icon">{icon}</div>
      <div className="summary-card-content">
        <p className="summary-card-label">{label}</p>
        <h3 className="summary-card-amount">{formatCurrency(amount)}</h3>
      </div>
    </div>
  );
};

export default SummaryCard;
