import React, { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

const AllowanceForm = ({ allowance, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    amount: ''
  });

  useEffect(() => {
    if (allowance) {
      setFormData(allowance);
    }
  }, [allowance]);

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
        <h3>{allowance ? 'Edit Allowance' : 'Add Allowance'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Allowance Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., House Rent, Medical, Transport"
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
              <FaSave /> {allowance ? 'Update' : 'Add'}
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

export default AllowanceForm;
