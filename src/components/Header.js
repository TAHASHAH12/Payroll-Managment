import React from 'react';
import { FaBuilding } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <FaBuilding className="header-icon" />
        <h1>Sindh Social Security Employee Salary Management</h1>
        <p>Professional Payroll Management System</p>
      </div>
    </header>
  );
};

export default Header;
