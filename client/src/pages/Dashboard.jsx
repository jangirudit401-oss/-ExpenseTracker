import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getSummary, getCategorySummary } from '../services/api';
import SummaryCard from '../components/SummaryCard';
import TransactionTable from '../components/TransactionTable';
import ExpenseChart from '../components/ExpenseChart';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
import {
  HiOutlineTrendingUp,
  HiOutlineTrendingDown,
  HiOutlineCash,
} from 'react-icons/hi';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, categoryRes] = await Promise.all([
        getSummary(),
        getCategorySummary(),
      ]);
      setSummary(summaryRes.data.data);
      setCategoryData(categoryRes.data.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="page-subtitle">Your financial overview</p>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <SummaryCard
          icon={<HiOutlineTrendingUp size={28} />}
          label="Total Income"
          amount={summary?.totalIncome || 0}
          type="income"
        />
        <SummaryCard
          icon={<HiOutlineTrendingDown size={28} />}
          label="Total Expenses"
          amount={summary?.totalExpense || 0}
          type="expense"
        />
        <SummaryCard
          icon={<HiOutlineCash size={28} />}
          label="Current Balance"
          amount={summary?.balance || 0}
          type="balance"
        />
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        <IncomeExpenseChart data={summary?.monthlyData || []} />
        <ExpenseChart data={categoryData} />
      </div>

      {/* Recent Transactions */}
      <div className="section-card">
        <h3 className="section-title">Recent Transactions</h3>
        <TransactionTable
          transactions={summary?.recentTransactions || []}
          showActions={false}
        />
      </div>
    </div>
  );
};

export default Dashboard;
