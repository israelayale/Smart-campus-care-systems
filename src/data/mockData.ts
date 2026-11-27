import { User, SupportRequest, Announcement, LostFoundItem } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Alex Johnson',
    email: 'student@campuscare.edu',
    role: 'student',
    studentId: 'STU-2026-0042',
    department: 'Computer Science',
    yearOfStudy: '3rd Year',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    id: 'usr-2',
    name: 'Prof. Robert Vance',
    email: 'admin@campuscare.edu',
    role: 'admin',
    department: 'University Administration',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
  },
  {
    id: 'usr-3',
    name: 'Mark Miller',
    email: 'maintenance@campuscare.edu',
    role: 'maintenance_staff',
    department: 'Campus Facilities & Maintenance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  },
  {
    id: 'usr-4',
    name: 'Dr. Sarah Jenkins',
    email: 'library@campuscare.edu',
    role: 'library_officer',
    department: 'University Library',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
  },
  {
    id: 'usr-5',
    name: 'David Ortiz',
    email: 'finance@campuscare.edu',
    role: 'finance_officer',
    department: 'Bursar & Finance Office',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
  },
  {
    id: 'usr-6',
    name: 'Elena Rostova',
    email: 'dorm@campuscare.edu',
    role: 'dormitory_officer',
    department: 'Student Housing & Dormitories',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150'
  }
];

export const INITIAL_REQUESTS: SupportRequest[] = [
  {
    id: 'CMP-2026-00125',
    type: 'problem',
    userId: 'usr-1',
    userName: 'Alex Johnson',
    studentId: 'STU-2026-0042',
    department: 'Computer Science',
    category: 'Electricity problems',
    title: 'Lab 4 Power Outage & Faulty Sockets',
    description: 'Several power sockets near row 3 in Computer Science Lab 4 are sparking and failing to charge laptops. Urgent inspection required.',
    location: 'Science Building Block B',
    building: 'Science Block B',
    roomNumber: 'Lab 4',
    priority: 'High',
    createdAt: '2026-11-25 14:30',
    status: 'In Progress',
    assignedOffice: 'Campus Facilities & Maintenance',
    assignedStaff: 'Mark Miller',
    lastUpdate: '2026-11-26 09:15',
    comments: [
      {
        id: 'c-1',
        authorName: 'Mark Miller',
        authorRole: 'Maintenance Staff',
        message: 'Inspection scheduled for tomorrow morning.',
        timestamp: '2026-11-25 16:00'
      }
    ]
  },
  {
    id: 'CMP-2026-00126',
    type: 'complaint',
    userId: 'usr-1',
    userName: 'Alex Johnson',
    studentId: 'STU-2026-0042',
    department: 'Computer Science',
    category: 'Cafeteria services',
    title: 'Hygiene concern at North Campus Cafeteria',
    subject: 'Hygiene concern at North Campus Cafeteria',
    description: 'Utensils in the main dining hall were not properly washed during lunch service today.',
    relatedOffice: 'Student Affairs',
    isConfidential: true,
    createdAt: '2026-11-24 12:10',
    status: 'Under Review',
    assignedOffice: 'Student Affairs',
    lastUpdate: '2026-11-24 15:00',
    comments: []
  },
  {
    id: 'CLR-2026-00045',
    type: 'clearance',
    userId: 'usr-1',
    userName: 'Alex Johnson',
    studentId: 'STU-2026-0042',
    department: 'Computer Science',
    clearanceType: 'Graduation',
    reason: 'Final year completion and graduation clearance for Class of 2026.',
    yearOfStudy: '4th Year',
    createdAt: '2026-11-20 10:00',
    status: 'Pending',
    lastUpdate: '2026-11-22 11:30',
    approvals: [
      { office: 'library', officeName: 'University Library', status: 'Approved', comment: 'All books returned.', updatedAt: '2026-11-21 09:00' },
      { office: 'dorm', officeName: 'Dormitory Office', status: 'Approved', comment: 'Room 302 cleared.', updatedAt: '2026-11-21 14:20' },
      { office: 'finance', officeName: 'Finance Office', status: 'Pending', comment: 'Awaiting fee reconciliation.' },
      { office: 'department', officeName: 'Department Office', status: 'Pending', comment: 'Project submission pending.' }
    ],
    comments: []
  },
  {
    id: 'DOC-2026-00089',
    type: 'document',
    userId: 'usr-1',
    userName: 'Alex Johnson',
    studentId: 'STU-2026-0042',
    department: 'Computer Science',
    documentType: 'Student Confirmation Letter',
    reason: 'Required for internship visa application.',
    additionalNotes: 'Please address to Embassy Consulate.',
    createdAt: '2026-11-26 09:00',
    status: 'Completed',
    assignedOffice: 'Registrar Office',
    assignedStaff: 'Prof. Robert Vance',
    lastUpdate: '2026-11-26 14:00',
    downloadUrl: '#',
    comments: [
      {
        id: 'doc-c1',
        authorName: 'Prof. Robert Vance',
        authorRole: 'Admin',
        message: 'Document generated and signed successfully.',
        timestamp: '2026-11-26 14:00'
      }
    ]
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Scheduled Campus Wi-Fi Maintenance Notice',
    category: 'Maintenance',
    content: 'High-speed campus network infrastructure will undergo scheduled maintenance this Saturday from 01:00 AM to 05:00 AM. Internet access across all dormitories may experience intermittent disruptions.',
    date: '2026-11-26',
    author: 'IT Services Directorate',
    isImportant: true
  },
  {
    id: 'ann-2',
    title: 'Final Examination Schedule & Hall Allocations Released',
    category: 'Exam',
    content: 'Fall Semester 2026 final examination timetables are now officially published. Students are advised to verify their seating numbers on the student portal.',
    date: '2026-11-25',
    author: 'Office of the Registrar',
    isImportant: true
  },
  {
    id: 'ann-3',
    title: 'Campus Career & Internship Fair 2026',
    category: 'Event',
    content: 'Join over 65 top technology and engineering employers at the Main Auditorium on December 3rd. Bring updated copies of your academic transcript and resume.',
    date: '2026-11-23',
    author: 'Student Career Services',
    isImportant: false
  },
  {
    id: 'ann-4',
    title: 'Dormitory Room Inspection & Safety Checklist',
    category: 'Deadline',
    content: 'Monthly residential safety and hygiene inspections will take place next Monday across all student residence halls.',
    date: '2026-11-21',
    author: 'Housing & Residential Life',
    isImportant: false
  }
];

export const INITIAL_LOST_FOUND: LostFoundItem[] = [
  {
    id: 'lf-1',
    title: 'MacBook Pro 14-inch Space Gray',
    type: 'Lost',
    category: 'Electronics',
    description: 'Left in Central Library reading room 2B. Has a sticker of campus mascot on lid.',
    location: 'Central Library, Room 2B',
    date: '2026-11-25',
    contactInfo: 'library.desk@campuscare.edu',
    status: 'Open',
    reportedBy: 'Alex Johnson'
  },
  {
    id: 'lf-2',
    title: 'Blue Hydro Flask Water Bottle with Stickers',
    type: 'Found',
    category: 'Personal Items',
    description: 'Found near cafeteria terrace seating. Turned into Campus Security office.',
    location: 'North Campus Cafeteria',
    date: '2026-11-24',
    contactInfo: 'security@campuscare.edu',
    status: 'Open',
    reportedBy: 'Mark Miller'
  },
  {
    id: 'lf-3',
    title: 'Calculus 3 Hardcover Textbook with Notes',
    type: 'Lost',
    category: 'Books & Supplies',
    description: 'Lost between lecture hall 101 and engineering faculty lounge.',
    location: 'Engineering Building',
    date: '2026-11-23',
    contactInfo: 'student.services@campuscare.edu',
    status: 'Open',
    reportedBy: 'Alex Johnson'
  }
];
