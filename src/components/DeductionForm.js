import React, { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

const DeductionForm = ({ deduction, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    amount: ''
  });

  useEffect(() => {
    if (deduction) {
      setFormData(deduction);
    }
  }, [deduction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{deduction ? 'Edit Deduction' : 'Add Deduction'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Deduction Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Provident Fund, EOBI, Professional Tax"
            />
          </div>
          <div className="form-group">
            <label>Amount (PKR) *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              placeholder="Enter amount"
              min="0"
              step="0.01"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <FaSave /> {deduction ? 'Update' : 'Add'}
            </button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              <FaTimes /> Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeductionForm;
