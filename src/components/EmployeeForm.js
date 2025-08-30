import React, { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import AllowanceForm from './AllowanceForm';
import DeductionForm from './DeductionForm';
import { calculateIncomeTax } from '../utils/taxCalculation';

const EmployeeForm = ({ employee, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    bps: '',
    designation: '',
    basicSalary: '',
    allowances: [],
    deductions: [],
    includeIncomeTax: false,
    // New bank account fields
    bankAccountNumber: '',
    bankName: '',
    branchName: '',
    branchCode: '',
    iban: ''
  });

  const [showAllowanceForm, setShowAllowanceForm] = useState(false);
  const [showDeductionForm, setShowDeductionForm] = useState(false);
  const [editingAllowance, setEditingAllowance] = useState(null);
  const [editingDeduction, setEditingDeduction] = useState(null);

  useEffect(() => {
    if (employee) {
      setFormData(employee);
    }
  }, [employee]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddAllowance = (allowance) => {
    if (editingAllowance) {
      setFormData(prev => ({
        ...prev,
        allowances: prev.allowances.map(a => 
          a.id === editingAllowance.id ? allowance : a
        )
      }));
      setEditingAllowance(null);
    } else {
      setFormData(prev => ({
        ...prev,
        allowances: [...prev.allowances, { ...allowance, id: Date.now() }]
      }));
    }
    setShowAllowanceForm(false);
  };

  const handleAddDeduction = (deduction) => {
    if (editingDeduction) {
      setFormData(prev => ({
        ...prev,
        deductions: prev.deductions.map(d => 
          d.id === editingDeduction.id ? deduction : d
        )
      }));
      setEditingDeduction(null);
    } else {
      setFormData(prev => ({
        ...prev,
        deductions: [...prev.deductions, { ...deduction, id: Date.now() }]
      }));
    }
    setShowDeductionForm(false);
  };

  const handleEditAllowance = (allowance) => {
    setEditingAllowance(allowance);
    setShowAllowanceForm(true);
  };

  const handleEditDeduction = (deduction) => {
    setEditingDeduction(deduction);
    setShowDeductionForm(true);
  };

  const handleDeleteAllowance = (id) => {
    setFormData(prev => ({
      ...prev,
      allowances: prev.allowances.filter(a => a.id !== id)
    }));
  };

  const handleDeleteDeduction = (id) => {
    setFormData(prev => ({
      ...prev,
      deductions: prev.deductions.filter(d => d.id !== id)
    }));
  };

  const calculateTotals = () => {
    const basicSalary = parseFloat(formData.basicSalary) || 0;
    const totalAllowances = formData.allowances.reduce((sum, allowance) => 
      sum + (parseFloat(allowance.amount) || 0), 0
    );
    
    let totalDeductions = formData.deductions.reduce((sum, deduction) => 
      sum + (parseFloat(deduction.amount) || 0), 0
    );

    const grossSalary = basicSalary + totalAllowances;
    
    // Calculate income tax if enabled
    let incomeTax = 0;
    if (formData.includeIncomeTax) {
      const annualSalary = grossSalary * 12;
      incomeTax = calculateIncomeTax(annualSalary) / 12; // Monthly tax
      totalDeductions += incomeTax;
    }

    const netSalary = grossSalary - totalDeductions;

    return {
      basicSalary,
      totalAllowances,
      totalDeductions,
      grossSalary,
      netSalary,
      incomeTax
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totals = calculateTotals();
    onSubmit({
      ...formData,
      ...totals
    });
  };

  const totals = calculateTotals();

  return (
    <div className="employee-form">
      <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Employee Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter employee name"
            />
          </div>

          <div className="form-group">
            <label>BPS *</label>
            <input
              type="number"
              name="bps"
              value={formData.bps}
              onChange={handleInputChange}
              required
              placeholder="Enter BPS"
              min="1"
              max="22"
            />
          </div>

          <div className="form-group">
            <label>Designation *</label>
            <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleInputChange}
              required
              placeholder="Enter designation"
            />
          </div>

          <div className="form-group">
            <label>Basic Salary (PKR) *</label>
            <input
              type="number"
              name="basicSalary"
              value={formData.basicSalary}
              onChange={handleInputChange}
              required
              placeholder="Enter basic salary"
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* Bank Account Details Section */}
        <div className="section">
          <div className="section-header">
            <h3>Bank Account Details</h3>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Bank Account Number</label>
              <input
                type="text"
                name="bankAccountNumber"
                value={formData.bankAccountNumber}
                onChange={handleInputChange}
                placeholder="Enter account number"
              />
            </div>

            <div className="form-group">
              <label>Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleInputChange}
                placeholder="e.g., HBL, NBP, MCB"
              />
            </div>

            <div className="form-group">
              <label>Branch Name</label>
              <input
                type="text"
                name="branchName"
                value={formData.branchName}
                onChange={handleInputChange}
                placeholder="Enter branch name"
              />
            </div>

            <div className="form-group">
              <label>Branch Code</label>
              <input
                type="text"
                name="branchCode"
                value={formData.branchCode}
                onChange={handleInputChange}
                placeholder="Enter branch code"
              />
            </div>

            <div className="form-group">
              <label>IBAN</label>
              <input
                type="text"
                name="iban"
                value={formData.iban}
                onChange={handleInputChange}
                placeholder="PK36SCBL0000001123456702"
                maxLength="24"
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="includeIncomeTax"
              checked={formData.includeIncomeTax}
              onChange={handleInputChange}
            />
            Include Income Tax Calculation
          </label>
        </div>

        {/* Allowances Section */}
        <div className="section">
          <div className="section-header">
            <h3>Allowances</h3>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowAllowanceForm(true)}
            >
              <FaPlus /> Add Allowance
            </button>
          </div>

          {formData.allowances.length > 0 && (
            <div className="items-list">
              {formData.allowances.map(allowance => (
                <div key={allowance.id} className="item">
                  <span>{allowance.name}: PKR {allowance.amount}</span>
                  <div className="item-actions">
                    <button
                      type="button"
                      onClick={() => handleEditAllowance(allowance)}
                      className="btn-icon"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAllowance(allowance.id)}
                      className="btn-icon delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Deductions Section */}
        <div className="section">
          <div className="section-header">
            <h3>Deductions</h3>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowDeductionForm(true)}
            >
              <FaPlus /> Add Deduction
            </button>
          </div>

          {formData.deductions.length > 0 && (
            <div className="items-list">
              {formData.deductions.map(deduction => (
                <div key={deduction.id} className="item">
                  <span>{deduction.name}: PKR {deduction.amount}</span>
                  <div className="item-actions">
                    <button
                      type="button"
                      onClick={() => handleEditDeduction(deduction)}
                      className="btn-icon"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDeduction(deduction.id)}
                      className="btn-icon delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Salary Summary */}
        <div className="salary-summary">
          <h3>Salary Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <label>Basic Salary:</label>
              <span>PKR {totals.basicSalary.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <label>Total Allowances:</label>
              <span>PKR {totals.totalAllowances.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <label>Gross Salary:</label>
              <span>PKR {totals.grossSalary.toFixed(2)}</span>
            </div>
            {formData.includeIncomeTax && totals.incomeTax > 0 && (
              <div className="summary-item">
                <label>Income Tax (Monthly):</label>
                <span>PKR {totals.incomeTax.toFixed(2)}</span>
              </div>
            )}
            <div className="summary-item">
              <label>Total Deductions:</label>
              <span>PKR {totals.totalDeductions.toFixed(2)}</span>
            </div>
            <div className="summary-item total">
              <label>Net Payable Salary:</label>
              <span>PKR {totals.netSalary.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <FaSave /> {employee ? 'Update Employee' : 'Add Employee'}
          </button>
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            <FaTimes /> Cancel
          </button>
        </div>
      </form>

      {/* Allowance Form Modal */}
      {showAllowanceForm && (
        <AllowanceForm
          allowance={editingAllowance}
          onSubmit={handleAddAllowance}
          onCancel={() => {
            setShowAllowanceForm(false);
            setEditingAllowance(null);
          }}
        />
      )}

      {/* Deduction Form Modal */}
      {showDeductionForm && (
        <DeductionForm
          deduction={editingDeduction}
          onSubmit={handleAddDeduction}
          onCancel={() => {
            setShowDeductionForm(false);
            setEditingDeduction(null);
          }}
        />
      )}
    </div>
  );
};

export default EmployeeForm;
