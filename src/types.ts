export type UserRole = 
  | 'student' 
  | 'admin' 
  | 'maintenance_staff' 
  | 'department_officer' 
  | 'library_officer' 
  | 'dormitory_officer' 
  | 'finance_officer' 
  | 'student_affairs';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentId?: string;
  department?: string;
  yearOfStudy?: string;
  avatar?: string;
}

export type RequestType = 'problem' | 'complaint' | 'clearance' | 'document';

export type RequestStatus = 
  | 'Submitted' 
  | 'Pending' 
  | 'Under Review' 
  | 'Assigned' 
  | 'In Progress' 
  | 'Needs Student Action' 
  | 'Approved' 
  | 'Resolved' 
  | 'Completed' 
  | 'Rejected';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface BaseRequest {
  id: string; // e.g., CMP-2026-00125
  userId: string;
  userName: string;
  studentId: string;
  department: string;
  createdAt: string;
  status: RequestStatus;
  assignedOffice?: string;
  assignedStaff?: string;
  lastUpdate: string;
  comments: RequestComment[];
}

export interface ProblemReport extends BaseRequest {
  type: 'problem';
  category: string;
  title: string;
  description: string;
  location: string;
  building: string;
  roomNumber: string;
  priority: PriorityLevel;
  photoUrl?: string;
}

export interface Complaint extends BaseRequest {
  type: 'complaint';
  category: string;
  subject: string;
  title?: string;
  description: string;
  relatedOffice: string;
  isConfidential: boolean;
  attachments?: string[];
}

export interface ClearanceRequest extends BaseRequest {
  type: 'clearance';
  clearanceType: 'Graduation' | 'Semester Transfer' | 'Withdrawal' | 'Dorm Checkout';
  reason: string;
  title?: string;
  yearOfStudy: string;
  approvals: {
    office: string;
    officeName: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    comment?: string;
    updatedAt?: string;
  }[];
}

export interface DocumentRequest extends BaseRequest {
  type: 'document';
  documentType: 'Student Confirmation Letter' | 'Official Academic Transcript' | 'Degree Certificate' | 'Enrollment Verification' | 'Recommendation Letter' | 'Other';
  reason: string;
  title?: string;
  additionalNotes?: string;
  downloadUrl?: string;
}

export type SupportRequest = ProblemReport | Complaint | ClearanceRequest | DocumentRequest;

export interface RequestComment {
  id: string;
  authorName: string;
  authorRole: string;
  message: string;
  timestamp: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Maintenance' | 'Exam' | 'Registration' | 'Deadline' | 'Event' | 'General';
  content: string;
  date: string;
  author?: string;
  isImportant?: boolean;
}

export interface LostFoundItem {
  id: string;
  title: string;
  type: 'Lost' | 'Found';
  category: string;
  description: string;
  location: string;
  date: string;
  contactInfo: string;
  status: 'Open' | 'Claimed' | 'Resolved';
  imageUrl?: string;
  reportedBy?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  studentId?: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'Unread' | 'Replied';
}
