const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getCategorySummary,
  transactionValidation,
} = require('../controllers/transactionController');

// All routes are protected
router.use(protect);

// Summary routes (must come before /:id routes)
router.get('/summary', getSummary);
router.get('/category-summary', getCategorySummary);

// CRUD routes
router.route('/').get(getTransactions).post(transactionValidation, addTransaction);

router
  .route('/:id')
  .put(transactionValidation, updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
