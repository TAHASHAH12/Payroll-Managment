import * as XLSX from 'xlsx';

export const exportToExcel = (employees) => {
  try {
    // Get all unique allowance and deduction names across all employees
    const allAllowanceNames = [...new Set(
      employees.flatMap(emp => (emp.allowances || []).map(a => a.name.trim()))
    )].sort();
    
    const allDeductionNames = [...new Set(
      employees.flatMap(emp => (emp.deductions || []).map(d => d.name.trim()))
    )].sort();

    // Create header row structure
    const columnHeaders = [
      // Basic Information
      'Employee Name',
      'BPS',
      'Designation', 
      'Basic Salary (PKR)',
      
      // Bank Details
      'Bank Account Number',
      'Bank Name',
      'Branch Name',
      'Branch Code',
      'IBAN',
      
      // Allowances - each allowance gets its own column
      ...allAllowanceNames.map(name => `${name} - Allowance (PKR)`),
      'Total Allowances (PKR)',
      
      // Deductions - each deduction gets its own column  
      ...allDeductionNames.map(name => `${name} - Deduction (PKR)`),
      'Income Tax (PKR)',
      'Total Deductions (PKR)',
      
      // Summary
      'Gross Salary (PKR)',
      'Net Payable Salary (PKR)',
      'Income Tax Included'
    ];

    // Create group headers row
    const allowancesColumnCount = allAllowanceNames.length + 1; // +1 for Total Allowances
    const deductionsColumnCount = allDeductionNames.length + 2; // +2 for Income Tax + Total Deductions
    
    const groupHeaders = [
      // Basic Information group (4 columns)
      'EMPLOYEE INFORMATION', '', '', '',
      // Bank Details group (5 columns)
      'BANK ACCOUNT DETAILS', '', '', '', '',
      // Allowances group
      'ALLOWANCES', ...Array(allowancesColumnCount - 1).fill(''),
      // Deductions group
      'DEDUCTIONS', ...Array(deductionsColumnCount - 1).fill(''),
      // Summary group (5 columns)
      'SALARY SUMMARY', '', '', '', ''
    ];

    // Create worksheet using aoa_to_sheet with all column headers first[34][41][55]
    const worksheet = XLSX.utils.aoa_to_sheet([]);
    
    // Add group headers as first row
    XLSX.utils.sheet_add_aoa(worksheet, [groupHeaders], { origin: 'A1' });
    
    // Add column headers as second row
    XLSX.utils.sheet_add_aoa(worksheet, [columnHeaders], { origin: 'A2' });

    // Prepare and add data row by row to ensure all columns are preserved[34][51]
    employees.forEach((employee, index) => {
      const rowData = [];
      
      // Basic Information
      rowData.push(employee.name);
      rowData.push(employee.bps);
      rowData.push(employee.designation);
      rowData.push(employee.basicSalary);
      
      // Bank Details
      rowData.push(employee.bankAccountNumber || '');
      rowData.push(employee.bankName || '');
      rowData.push(employee.branchName || '');
      rowData.push(employee.branchCode || '');
      rowData.push(employee.iban || '');
      
      // Individual allowance columns - ensure all columns are filled[51][55]
      allAllowanceNames.forEach(allowanceName => {
        const allowances = (employee.allowances || []).filter(a => a.name.trim() === allowanceName);
        const totalAmount = allowances.reduce((sum, allowance) => sum + (parseFloat(allowance.amount) || 0), 0);
        rowData.push(totalAmount);
      });
      
      // Total Allowances
      rowData.push(employee.totalAllowances || 0);
      
      // Individual deduction columns - ensure all columns are filled[51][55]
      allDeductionNames.forEach(deductionName => {
        const deductions = (employee.deductions || []).filter(d => d.name.trim() === deductionName);
        const totalAmount = deductions.reduce((sum, deduction) => sum + (parseFloat(deduction.amount) || 0), 0);
        rowData.push(totalAmount);
      });
      
      // Income Tax and Total Deductions
      rowData.push(employee.incomeTax || 0);
      rowData.push(employee.totalDeductions || 0);
      
      // Summary
      rowData.push(employee.grossSalary || 0);
      rowData.push(employee.netSalary || 0);
      rowData.push(employee.includeIncomeTax ? 'Yes' : 'No');

      
      // Add this row to the worksheet[34]
      XLSX.utils.sheet_add_aoa(worksheet, [rowData], { origin: `A${3 + index}` });
    });

    // Create merges for group headers
    const merges = [
      // Basic Information merge (A1:D1)
      { s: { r: 0, c: 0 }, e: { r: 0, c: 3 } },
      // Bank Details merge (E1:I1)
      { s: { r: 0, c: 4 }, e: { r: 0, c: 8 } },
      // Allowances merge
      { s: { r: 0, c: 9 }, e: { r: 0, c: 9 + allowancesColumnCount - 1 } },
      // Deductions merge  
      { s: { r: 0, c: 10 + allowancesColumnCount - 1 }, e: { r: 0, c: 10 + allowancesColumnCount + deductionsColumnCount - 2 } },
      // Summary merge
      { s: { r: 0, c: 10 + allowancesColumnCount + deductionsColumnCount - 1 }, e: { r: 0, c: 14 + allowancesColumnCount + deductionsColumnCount - 1 } }
    ];

    // Set merges
    worksheet['!merges'] = merges;

    // Set column widths
    const columnWidths = [
      { wch: 20 }, // Employee Name
      { wch: 8 },  // BPS
      { wch: 20 }, // Designation
      { wch: 15 }, // Basic Salary
      { wch: 18 }, // Bank Account Number
      { wch: 15 }, // Bank Name
      { wch: 15 }, // Branch Name
      { wch: 12 }, // Branch Code
      { wch: 25 }, // IBAN
      ...allAllowanceNames.map(() => ({ wch: 18 })), // Individual allowances
      { wch: 18 }, // Total Allowances
      ...allDeductionNames.map(() => ({ wch: 18 })), // Individual deductions
      { wch: 15 }, // Income Tax
      { wch: 18 }, // Total Deductions
      { wch: 15 }, // Gross Salary
      { wch: 18 }, // Net Payable Salary
      { wch: 15 }, // Income Tax Included

    ];
    
    worksheet['!cols'] = columnWidths;

    // Style the headers
    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "4472C4" } },
      alignment: { horizontal: "center", vertical: "center" }
    };

    const groupHeaderStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "70AD47" } },
      alignment: { horizontal: "center", vertical: "center" }
    };

    // Apply styles to group headers (row 1)
    const range = XLSX.utils.decode_range(worksheet['!ref']);
    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
      if (worksheet[cellAddress]) {
        worksheet[cellAddress].s = groupHeaderStyle;
      }
    }

    // Apply styles to column headers (row 2) 
    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: 1, c: col });
      if (worksheet[cellAddress]) {
        worksheet[cellAddress].s = headerStyle;
      }
    }

    // Create workbook and add worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Employee Salaries');

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `Sindh_Social_Security_Employee_Salaries_${timestamp}.xlsx`;
    
    // Save file
    XLSX.writeFile(workbook, filename);
    
    // Show success message
    alert(`Excel file "${filename}" has been downloaded successfully!\n\nFile contains:\n- ${employees.length} employees\n- ${allAllowanceNames.length} unique allowance types\n- ${allDeductionNames.length} unique deduction types\n- Complete bank account details\n- All individual allowance and deduction columns\n- Properly grouped headers`);
    
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    alert('Error occurred while exporting to Excel. Please try again.');
  }
};
