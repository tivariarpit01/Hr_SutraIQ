export type Employee = {
  id: string;
  fullName: string;
  designation: string;
  department: 'Engineering' | 'Design' | 'Marketing' | 'Sales' | 'HR';
  dateOfJoining: string;
  workType: 'Full-time' | 'Part-time' | 'Contract';
  reportingManager: string;
  skills: string[];
  education: { institution: string; degree: string; year: number }[];
  workHistory: { role: string; team: string; startDate: string; endDate?: string }[];
  exitDate?: string;
  avatarUrl: string;
  status: 'Active' | 'Inactive';
  salary?: Salary;
};

export type Salary = {
  bankDetails: {
    upi?: string;
    accountNo?: string;
    ifsc?: string;
  };
  monthlySalary: number;
  bonuses?: { amount: number; reason: string; date: string }[];
  deductions?: { amount: number; reason: string; date: string }[];
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
};

export type LeaveRequest = {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'Paid' | 'Casual' | 'Sick';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};
