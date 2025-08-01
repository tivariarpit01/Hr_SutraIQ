import type { Employee, LeaveRequest } from '@/types';

const employees: Employee[] = [
  {
    id: '1',
    fullName: 'Aarav Sharma',
    designation: 'Senior Software Engineer',
    department: 'Engineering',
    dateOfJoining: '2021-08-15',
    workType: 'Full-time',
    reportingManager: 'Priya Singh',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    education: [
      { institution: 'IIT Bombay', degree: 'B.Tech in Computer Science', year: 2021 },
    ],
    workHistory: [
      { role: 'Software Engineer', team: 'Platform', startDate: '2021-08-15' },
    ],
    avatarUrl: 'https://placehold.co/100x100.png',
    status: 'Active',
    salary: {
      monthlySalary: 120000,
      paymentStatus: 'Paid',
      bankDetails: {
        accountNo: 'xxxx-xxxx-1234',
        ifsc: 'HDFC000123'
      }
    }
  },
  {
    id: '2',
    fullName: 'Saanvi Gupta',
    designation: 'Product Designer',
    department: 'Design',
    dateOfJoining: '2022-03-10',
    workType: 'Full-time',
    reportingManager: 'Rohan Mehta',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
    education: [
      { institution: 'NID Ahmedabad', degree: 'M.Des in Product Design', year: 2022 },
    ],
    workHistory: [
      { role: 'Product Designer', team: 'Core Product', startDate: '2022-03-10' },
    ],
    avatarUrl: 'https://placehold.co/100x100.png',
    status: 'Active',
     salary: {
      monthlySalary: 95000,
      paymentStatus: 'Paid',
      bankDetails: {
        upi: 'saanvi@upi'
      }
    }
  },
  {
    id: '3',
    fullName: 'Vihaan Reddy',
    designation: 'Marketing Lead',
    department: 'Marketing',
    dateOfJoining: '2020-11-01',
    workType: 'Full-time',
    reportingManager: 'Ananya Iyer',
    skills: ['SEO', 'Content Marketing', 'Google Analytics', 'Social Media'],
    education: [
      { institution: 'IIM Bangalore', degree: 'MBA in Marketing', year: 2020 },
    ],
    workHistory: [
      { role: 'Marketing Manager', team: 'Growth', startDate: '2020-11-01' },
    ],
    avatarUrl: 'https://placehold.co/100x100.png',
    status: 'Active',
     salary: {
      monthlySalary: 150000,
      paymentStatus: 'Pending',
      bankDetails: {
        accountNo: 'xxxx-xxxx-5678',
        ifsc: 'ICIC000567'
      }
    }
  },
  {
    id: '4',
    fullName: 'Diya Patel',
    designation: 'HR Manager',
    department: 'HR',
    dateOfJoining: '2019-05-20',
    workType: 'Full-time',
    reportingManager: 'Company CEO',
    skills: ['Recruitment', 'Employee Relations', 'Performance Management'],
    education: [
      { institution: 'TISS Mumbai', degree: 'M.A. in Human Resources', year: 2019 },
    ],
    workHistory: [
      { role: 'HR Manager', team: 'People Operations', startDate: '2019-05-20' },
    ],
    avatarUrl: 'https://placehold.co/100x100.png',
    status: 'Active',
     salary: {
      monthlySalary: 110000,
      paymentStatus: 'Paid',
      bankDetails: {
        upi: 'diya.patel@upi'
      }
    }
  },
   {
    id: '5',
    fullName: 'Arjun Kumar',
    designation: 'Junior Frontend Developer',
    department: 'Engineering',
    dateOfJoining: '2023-07-12',
    workType: 'Contract',
    reportingManager: 'Aarav Sharma',
    skills: ['React', 'TailwindCSS', 'JavaScript'],
    education: [
      { institution: 'VIT Vellore', degree: 'B.Tech in Information Technology', year: 2023 },
    ],
    workHistory: [
      { role: 'Frontend Developer Intern', team: 'Platform', startDate: '2023-01-12', endDate: '2023-06-30' },
      { role: 'Frontend Developer', team: 'Platform', startDate: '2023-07-12' },
    ],
    avatarUrl: 'https://placehold.co/100x100.png',
    status: 'Active',
     salary: {
      monthlySalary: 75000,
      paymentStatus: 'Paid',
      bankDetails: {
        accountNo: 'xxxx-xxxx-9012',
        ifsc: 'AXIS000901'
      }
    }
  },
];

const leaveRequests: LeaveRequest[] = [
    { id: '1', employeeId: '2', employeeName: 'Saanvi Gupta', leaveType: 'Paid', startDate: '2024-08-01', endDate: '2024-08-05', reason: 'Family vacation.', status: 'Approved' },
    { id: '2', employeeId: '1', employeeName: 'Aarav Sharma', leaveType: 'Sick', startDate: '2024-07-22', endDate: '2024-07-22', reason: 'Fever and cold.', status: 'Approved' },
    { id: '3', employeeId: '3', employeeName: 'Vihaan Reddy', leaveType: 'Casual', startDate: '2024-07-29', endDate: '2024-07-30', reason: 'Personal work.', status: 'Pending' },
    { id: '4', employeeId: '5', employeeName: 'Arjun Kumar', leaveType: 'Paid', startDate: '2024-09-10', endDate: '2024-09-15', reason: 'Attending a conference.', status: 'Pending' },
    { id: '5', employeeId: '1', employeeName: 'Aarav Sharma', leaveType: 'Casual', startDate: '2024-08-10', endDate: '2024-08-10', reason: 'Bank work.', status: 'Rejected' },
];

export function getEmployees(): Employee[] {
    return employees;
}

export function getEmployeeById(id: string): Employee | undefined {
    return employees.find(emp => emp.id === id);
}

export function getLeaveRequests(): LeaveRequest[] {
    return leaveRequests;
}
