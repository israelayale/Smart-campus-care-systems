import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, SupportRequest, Announcement, LostFoundItem, ContactMessage, UserRole } from '../types';
import { INITIAL_USERS, INITIAL_REQUESTS, INITIAL_ANNOUNCEMENTS, INITIAL_LOST_FOUND } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  requests: SupportRequest[];
  announcements: Announcement[];
  lostFound: LostFoundItem[];
  contactMessages: ContactMessage[];
  login: (email: string, role?: UserRole) => boolean;
  signup: (userData: Omit<User, 'id'>) => boolean;
  logout: () => void;
  switchUser: (userId: string) => void;
  createRequest: (requestData: any) => string;
  updateRequestStatus: (requestId: string, status: any, staffName?: string, comment?: string) => void;
  addComment: (requestId: string, message: string) => void;
  updateClearanceApproval: (requestId: string, office: string, status: 'Approved' | 'Rejected', comment: string) => void;
  createAnnouncement: (announcement: Omit<Announcement, 'id' | 'date'>) => void;
  createLostFound: (item: Omit<LostFoundItem, 'id'>) => void;
  submitContact: (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cc_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cc_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to student alex johnson for easy demo
  });

  const [requests, setRequests] = useState<SupportRequest[]>(() => {
    const saved = localStorage.getItem('cc_requests');
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('cc_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [lostFound, setLostFound] = useState<LostFoundItem[]>(() => {
    const saved = localStorage.getItem('cc_lost_found');
    return saved ? JSON.parse(saved) : INITIAL_LOST_FOUND;
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('cc_contact_msgs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cc_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cc_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('cc_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('cc_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('cc_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('cc_lost_found', JSON.stringify(lostFound));
  }, [lostFound]);

  useEffect(() => {
    localStorage.setItem('cc_contact_msgs', JSON.stringify(contactMessages));
  }, [contactMessages]);

  const login = (email: string, role?: UserRole): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() || (role && u.role === role));
    if (found) {
      setCurrentUser(found);
      return true;
    }
    // If not found, create a mock student session if email ends with student or similar
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
      email,
      role: role || 'student',
      studentId: `STU-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      department: 'Computer Science',
      yearOfStudy: '3rd Year',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const signup = (userData: Omit<User, 'id'>): boolean => {
    const existing = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      return true;
    }
    const newUser: User = {
      id: `usr-${Date.now()}`,
      ...userData,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchUser = (userId: string) => {
    const found = users.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
    }
  };

  const createRequest = (requestData: any): string => {
    const prefixMap: Record<string, string> = {
      problem: 'CMP',
      complaint: 'CMP-COM',
      clearance: 'CLR',
      document: 'DOC'
    };
    const prefix = prefixMap[requestData.type] || 'REQ';
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const id = `${prefix}-2026-${randomNum}`;

    const newReq: SupportRequest = {
      ...requestData,
      id,
      userId: currentUser?.id || 'usr-guest',
      userName: currentUser?.name || requestData.userName || 'Student',
      studentId: currentUser?.studentId || requestData.studentId || 'STU-2026-0000',
      department: currentUser?.department || requestData.department || 'General',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: requestData.type === 'clearance' ? 'Pending' : 'Submitted',
      lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      comments: [],
      ...(requestData.type === 'clearance' ? {
        approvals: [
          { office: 'library', officeName: 'University Library', status: 'Pending', comment: 'Awaiting review' },
          { office: 'dorm', officeName: 'Dormitory Office', status: 'Pending', comment: 'Awaiting review' },
          { office: 'finance', officeName: 'Finance Office', status: 'Pending', comment: 'Awaiting review' },
          { office: 'department', officeName: 'Department Office', status: 'Pending', comment: 'Awaiting review' }
        ]
      } : {})
    };

    setRequests(prev => [newReq, ...prev]);
    return id;
  };

  const updateRequestStatus = (requestId: string, status: any, staffName?: string, comment?: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const updatedComments = comment ? [
          ...req.comments,
          {
            id: `c-${Date.now()}`,
            authorName: staffName || currentUser?.name || 'Staff Member',
            authorRole: currentUser?.role || 'Staff',
            message: comment,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
          }
        ] : req.comments;

        return {
          ...req,
          status,
          ...(staffName ? { assignedStaff: staffName } : {}),
          lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
          comments: updatedComments
        };
      }
      return req;
    }));
  };

  const addComment = (requestId: string, message: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const newComment = {
          id: `c-${Date.now()}`,
          authorName: currentUser?.name || 'User',
          authorRole: currentUser?.role === 'student' ? 'Student' : 'Staff / Admin',
          message,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
        return {
          ...req,
          lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16),
          comments: [...req.comments, newComment]
        };
      }
      return req;
    }));
  };

  const updateClearanceApproval = (requestId: string, office: string, status: 'Approved' | 'Rejected', comment: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId && req.type === 'clearance') {
        const clearance = req as any;
        const updatedApprovals = clearance.approvals.map((app: any) => {
          if (app.office === office) {
            return {
              ...app,
              status,
              comment,
              updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
            };
          }
          return app;
        });

        // Check if all approved
        const allApproved = updatedApprovals.every((a: any) => a.status === 'Approved');
        const anyRejected = updatedApprovals.some((a: any) => a.status === 'Rejected');
        const newStatus = anyRejected ? 'Rejected' : (allApproved ? 'Approved' : 'Pending');

        return {
          ...clearance,
          status: newStatus,
          approvals: updatedApprovals,
          lastUpdate: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
      }
      return req;
    }));
  };

  const createAnnouncement = (announcement: Omit<Announcement, 'id' | 'date'>) => {
    const newAnn: Announcement = {
      ...announcement,
      id: `ann-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      author: currentUser?.name || 'Campus Administration'
    };
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const createLostFound = (item: Omit<LostFoundItem, 'id'>) => {
    const newItem: LostFoundItem = {
      ...item,
      id: `lf-${Date.now()}`,
      reportedBy: currentUser?.name || 'Student'
    };
    setLostFound(prev => [newItem, ...prev]);
  };

  const submitContact = (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 10),
      status: 'Unread'
    };
    setContactMessages(prev => [newMsg, ...prev]);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      requests,
      announcements,
      lostFound,
      contactMessages,
      login,
      signup,
      logout,
      switchUser,
      createRequest,
      updateRequestStatus,
      addComment,
      updateClearanceApproval,
      createAnnouncement,
      createLostFound,
      submitContact
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
