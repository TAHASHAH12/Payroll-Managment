import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import ExportButton from './components/ExportButton';
import './App.css'; // Changed from './styles/App.css'

// Rest of the App.js code remains the same


function App() {
  const [employees, setEmployees] = useState([]);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedEmployees = localStorage.getItem('employees');
    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees));
    }
  }, []);

  // Save to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const handleAddEmployee = (employeeData) => {
    const newEmployee = {
      ...employeeData,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    setEmployees(prev => [...prev, newEmployee]);
    setShowForm(false);
  };

  const handleEditEmployee = (employeeData) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === employeeData.id 
          ? { ...employeeData, updatedAt: new Date().toISOString() }
          : emp
      )
    );
    setCurrentEmployee(null);
    setShowForm(false);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    }
  };

  const startEdit = (employee) => {
    setCurrentEmployee(employee);
    setShowForm(true);
  };

  const cancelForm = () => {
    setCurrentEmployee(null);
    setShowForm(false);
  };

  return (
    <div className="App">
      <Header />
      
      <div className="container">
        <div className="main-controls">
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
            disabled={showForm}
          >
            Add New Employee
          </button>
          
          {employees.length > 0 && (
            <ExportButton employees={employees} />
          )}
        </div>

        {showForm && (
          <div className="form-container">
            <EmployeeForm
              employee={currentEmployee}
              onSubmit={currentEmployee ? handleEditEmployee : handleAddEmployee}
              onCancel={cancelForm}
            />
          </div>
        )}

        <EmployeeList
          employees={employees}
          onEdit={startEdit}
          onDelete={handleDeleteEmployee}
        />
      </div>
    </div>
  );
}

export default App;
