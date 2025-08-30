import React, { useState } from 'react';
import { FaEdit, FaTrash, FaEye, FaSearch } from 'react-icons/fa';

const EmployeeList = ({ employees, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.bps.toString().includes(searchTerm)
  );

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="employee-list">
      <div className="list-header">
        <h2>Employee List ({employees.length})</h2>
        
        {employees.length > 0 && (
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}
      </div>

      {employees.length === 0 ? (
        <div className="empty-state">
          <p>No employees added yet. Click "Add New Employee" to get started.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>BPS</th>
                <th>Designation</th>
                <th>Basic Salary</th>
                <th>Bank Account</th>
                <th>Gross Salary</th>
                <th>Total Deductions</th>
                <th>Net Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(employee => (
                <tr key={employee.id}>
                  <td className="employee-name">{employee.name}</td>
                  <td>{employee.bps}</td>
                  <td>{employee.designation}</td>
                  <td>{formatCurrency(employee.basicSalary)}</td>
                  <td>{employee.bankAccountNumber || 'Not provided'}</td>
                  <td>{formatCurrency(employee.grossSalary)}</td>
                  <td>{formatCurrency(employee.totalDeductions)}</td>
                  <td className="net-salary">{formatCurrency(employee.netSalary)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => setSelectedEmployee(employee)}
                        className="btn-icon view"
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => onEdit(employee)}
                        className="btn-icon edit"
                        title="Edit Employee"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => onDelete(employee.id)}
                        className="btn-icon delete"
                        title="Delete Employee"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Employee Details Modal */}
      {selectedEmployee && (
        <div className="modal-overlay">
          <div className="modal employee-details-modal">
            <h3>Employee Details: {selectedEmployee.name}</h3>
            
            <div className="details-grid">
              <div className="detail-item">
                <label>Name:</label>
                <span>{selectedEmployee.name}</span>
              </div>
              <div className="detail-item">
                <label>BPS:</label>
                <span>{selectedEmployee.bps}</span>
              </div>
              <div className="detail-item">
                <label>Designation:</label>
                <span>{selectedEmployee.designation}</span>
              </div>
              <div className="detail-item">
                <label>Basic Salary:</label>
                <span>{formatCurrency(selectedEmployee.basicSalary)}</span>
              </div>
            </div>

            {/* Bank Account Details */}
            {(selectedEmployee.bankAccountNumber || selectedEmployee.bankName) && (
              <div className="details-section">
                <h4>Bank Account Details</h4>
                <div className="details-grid">
                  {selectedEmployee.bankAccountNumber && (
                    <div className="detail-item">
                      <label>Account Number:</label>
                      <span>{selectedEmployee.bankAccountNumber}</span>
                    </div>
                  )}
                  {selectedEmployee.bankName && (
                    <div className="detail-item">
                      <label>Bank Name:</label>
                      <span>{selectedEmployee.bankName}</span>
                    </div>
                  )}
                  {selectedEmployee.branchName && (
                    <div className="detail-item">
                      <label>Branch Name:</label>
                      <span>{selectedEmployee.branchName}</span>
                    </div>
                  )}
                  {selectedEmployee.branchCode && (
                    <div className="detail-item">
                      <label>Branch Code:</label>
                      <span>{selectedEmployee.branchCode}</span>
                    </div>
                  )}
                  {selectedEmployee.iban && (
                    <div className="detail-item">
                      <label>IBAN:</label>
                      <span>{selectedEmployee.iban}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedEmployee.allowances && selectedEmployee.allowances.length > 0 && (
              <div className="details-section">
                <h4>Allowances</h4>
                <div className="items-list">
                  {selectedEmployee.allowances.map(allowance => (
                    <div key={allowance.id} className="item">
                      <span>{allowance.name}: {formatCurrency(allowance.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedEmployee.deductions && selectedEmployee.deductions.length > 0 && (
              <div className="details-section">
                <h4>Deductions</h4>
                <div className="items-list">
                  {selectedEmployee.deductions.map(deduction => (
                    <div key={deduction.id} className="item">
                      <span>{deduction.name}: {formatCurrency(deduction.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="salary-summary">
              <div className="summary-grid">
                <div className="summary-item">
                  <label>Total Allowances:</label>
                  <span>{formatCurrency(selectedEmployee.totalAllowances)}</span>
                </div>
                <div className="summary-item">
                  <label>Gross Salary:</label>
                  <span>{formatCurrency(selectedEmployee.grossSalary)}</span>
                </div>
                <div className="summary-item">
                  <label>Total Deductions:</label>
                  <span>{formatCurrency(selectedEmployee.totalDeductions)}</span>
                </div>
                <div className="summary-item total">
                  <label>Net Payable Salary:</label>
                  <span>{formatCurrency(selectedEmployee.netSalary)}</span>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                onClick={() => setSelectedEmployee(null)}
                className="btn btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
