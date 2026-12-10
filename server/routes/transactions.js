const express = require('express');
const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

const router = express.Router();
const allowedFields = new Set([
  'title',
  'amount',
  'type',
  'category',
  'date',
  'notes',
]);
const requiredFields = ['title', 'amount', 'type', 'category'];

function validateTransaction(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object' };
  }

  const unknownFields = Object.keys(body).filter((field) => !allowedFields.has(field));
  if (unknownFields.length > 0) {
    return { error: `Unknown field(s): ${unknownFields.join(', ')}` };
  }

  for (const field of requiredFields) {
    if (!Object.prototype.hasOwnProperty.call(body, field)) {
      return { error: `${field} is required` };
    }
  }

  const values = {};
  for (const field of Object.keys(body)) {
    const value = body[field];
    if (field === 'title' || field === 'category') {
      if (typeof value !== 'string' || value.trim().length === 0) {
        return { error: `${field} must be a non-empty string` };
      }
      values[field] = value.trim();
    } else if (field === 'amount') {
      if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
        return { error: 'amount must be a number greater than 0' };
      }
      values[field] = value;
    } else if (field === 'type') {
      if (value !== 'income' && value !== 'expense') {
        return { error: "type must be either 'income' or 'expense'" };
      }
      values[field] = value;
    } else if (field === 'date') {
      if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
        return { error: 'date must be a valid date string' };
      }
      values[field] = new Date(value);
    } else if (field === 'notes') {
      if (typeof value !== 'string') {
        return { error: 'notes must be a string' };
      }
      values[field] = value;
    }
  }

  return { values };
}

function validateId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: 'Invalid transaction ID' });
    return false;
  }
  return true;
}

router.get('/', async (req, res, next) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1, _id: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    return res.status(200).json(transaction);
  } catch (error) {
    return next(error);
  }
});

router.post('/', async (req, res, next) => {
  const { values, error } = validateTransaction(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const transaction = await Transaction.create(values);
    return res.status(201).json(transaction);
  } catch (err) {
    return next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  const { values, error } = validateTransaction(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const transaction = await Transaction.findByIdAndUpdate(req.params.id, values, {
      new: true,
      runValidators: true,
    });
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    return res.status(200).json(transaction);
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    return res.status(200).json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
