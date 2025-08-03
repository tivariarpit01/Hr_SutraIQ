
export type Employee = {
  _id: string;
  fullName: string;
  designation: string;
  department:'HR' | 'Engineering' | 'Sales' | 'Marketing' | 'Finance' | 'Operations' |'IT Support';
  dateOfJoining: string;
  workType: 'Full-time' | 'Part-time' | 'Contract';
  reportingManager: string;
  skills: string[];
  education: { 
    institution: string; 
    degree: string; 
    year: number 
  }[];
   workHistory: { 
    company: string; 
    jobTitle: string; 
    duration: string 
  }[];
  exitDate?: string;
  avatarUrl: string;
  status: 'Active' | 'Inactive';
  salary?: Salary;
};


export type Salary = {
  _id: string;
  employeeId: string;
  bankDetails: {
    upi?: string;
     accountNumber?: string;
    ifsc?: string;
  };
  monthlySalary: number;
  bonuses?: { amount: number; reason: string; date: string }[];
  deductions?: { amount: number; reason: string; date: string }[];
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
};

export type LeaveRequest = {
  _id: string;
  // FIX: employeeId is an object containing the employee's details
  employeeId: {
    _id: string;
    fullName: string;
  };
  employeeName: string; // This can be removed if employeeId is always populated
  leaveType: 'Paid' | 'Casual' | 'Sick';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};
