// Income Tax Slabs for 2025-2026
export const calculateIncomeTax = (annualSalary) => {
    if (annualSalary <= 600000) {
      return 0;
    } else if (annualSalary <= 1200000) {
      return (annualSalary - 600000) * 0.01;
    } else if (annualSalary <= 2200000) {
      return 6000 + (annualSalary - 1200000) * 0.11;
    } else if (annualSalary <= 3200000) {
      return 116000 + (annualSalary - 2200000) * 0.23;
    } else if (annualSalary <= 4100000) {
      return 346000 + (annualSalary - 3200000) * 0.30;
    } else {
      return 616000 + (annualSalary - 4100000) * 0.35;
    }
  };
  
  export const getTaxBracket = (annualSalary) => {
    if (annualSalary <= 600000) {
      return "0% (Tax-free)";
    } else if (annualSalary <= 1200000) {
      return "1%";
    } else if (annualSalary <= 2200000) {
      return "11%";
    } else if (annualSalary <= 3200000) {
      return "23%";
    } else if (annualSalary <= 4100000) {
      return "30%";
    } else {
      return "35%";
    }
  };
  