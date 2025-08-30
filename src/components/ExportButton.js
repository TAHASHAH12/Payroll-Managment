import React from 'react';
import { FaFileExcel } from 'react-icons/fa';
import { exportToExcel } from '../utils/exportUtils';

const ExportButton = ({ employees }) => {
  const handleExport = () => {
    exportToExcel(employees);
  };

  return (
    <button 
      className="btn btn-success"
      onClick={handleExport}
      disabled={employees.length === 0}
    >
      <FaFileExcel /> Export to Excel
    </button>
  );
};

export default ExportButton;
