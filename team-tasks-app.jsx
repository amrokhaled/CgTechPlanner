import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Clock, Users, BarChart3, Plus, FileText, Upload, AlertCircle, LogOut, ChevronRight, TrendingUp, Target, ArrowRight } from 'lucide-react';

// Utility functions for date calculations
const getToday = () => new Date().toISOString().split('T')[0];
const getYesterday = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().split('T')[0];
};
const getTomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
};
const getMonthStart = () => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), 1).toISOString().split('T')[0];
};

// Updated Users with all team members
const initialUsers = [
  { id: 1, name: 'Mohamed Abdelkhalek', email: 'mohamed.a@agency.com', role: 'Member', position: 'Video Editor', password: 'member123' },
  { id: 2, name: 'Mohamed Yasser', email: 'mohamed.y@agency.com', role: 'Member', position: 'Video Editor', password: 'member123' },
  { id: 3, name: 'Alyasso', email: 'alyasso@agency.com', role: 'Member', position: 'Graphic Designer', password: 'member123' },
  { id: 4, name: 'Elhashmy', email: 'elhashmy@agency.com', role: 'Member', position: 'Graphic Designer', password: 'member123' },
  { id: 5, name: 'Hatem', email: 'hatem@agency.com', role: 'Member', position: 'Content Creator', password: 'member123' },
  { id: 6, name: 'Hadeer Elnagar', email: 'hadeer@agency.com', role: 'Member', position: 'Social Media Specialist', password: 'member123' },
  { id: 7, name: 'Amr Khaled', email: 'amr@agency.com', role: 'Creative Director', position: 'Creative Director', password: 'director123' },
  { id: 8, name: 'Anas Faheem', email: 'anas@agency.com', role: 'Leader', position: 'Marketing Team Leader', password: 'leader123' },
  { id: 9, name: 'Tarek', email: 'tarek@agency.com', role: 'Manager', position: 'Marketing Manager', password: 'manager123' }
];

// Sample tasks with different dates for testing
const initialTasks = [
  // Today's tasks
  { id: 1, title: 'Edit Product Launch Video', description: 'Create 60-second promotional video', assignedTo: 1, createdBy: 8, deadline: getToday(), priority: 'High', status: 'In Progress', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-10', comments: [] },
  { id: 2, title: 'Design Instagram Story Templates', description: 'Create 5 story templates for campaign', assignedTo: 3, createdBy: 8, deadline: getToday(), priority: 'High', status: 'Not Started', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-14', comments: [] },
  { id: 3, title: 'Social Media Content Calendar', description: 'Plan next week content', assignedTo: 6, createdBy: 8, deadline: getToday(), priority: 'Medium', status: 'Completed', approvalStatus: 'Submitted', attachmentURL: 'calendar.pdf', dateCreated: '2025-11-13', comments: [] },
  
  // Yesterday's tasks (carryover/overdue)
  { id: 4, title: 'Client Presentation Video', description: 'Edit client meeting presentation', assignedTo: 2, createdBy: 8, deadline: getYesterday(), priority: 'High', status: 'In Progress', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-12', comments: [] },
  { id: 5, title: 'Brand Guidelines Update', description: 'Update brand visual guidelines', assignedTo: 4, createdBy: 7, deadline: getYesterday(), priority: 'Medium', status: 'Not Started', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-13', comments: [] },
  
  // Tomorrow's tasks
  { id: 6, title: 'Weekly Newsletter Design', description: 'Design email newsletter template', assignedTo: 3, createdBy: 8, deadline: getTomorrow(), priority: 'Medium', status: 'Not Started', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-15', comments: [] },
  { id: 7, title: 'Blog Post Content', description: 'Write blog post about digital marketing', assignedTo: 5, createdBy: 7, deadline: getTomorrow(), priority: 'Low', status: 'Not Started', approvalStatus: 'Pending', attachmentURL: null, dateCreated: '2025-11-15', comments: [] },
  
  // Completed this month
  { id: 8, title: 'November Campaign Graphics', description: 'All graphics for November campaign', assignedTo: 3, createdBy: 8, deadline: '2025-11-10', priority: 'High', status: 'Completed', approvalStatus: 'Approved', attachmentURL: 'graphics.zip', dateCreated: '2025-11-05', comments: ['Excellent work!'] },
  { id: 9, title: 'Product Demo Video', description: 'Demo video for new product', assignedTo: 1, createdBy: 7, deadline: '2025-11-08', priority: 'High', status: 'Completed', approvalStatus: 'Approved', attachmentURL: 'demo.mp4', dateCreated: '2025-11-03', comments: ['Great job!'] },
  { id: 10, title: 'Social Media Posts - Week 1', description: 'First week social posts', assignedTo: 6, createdBy: 8, deadline: '2025-11-05', priority: 'Medium', status: 'Completed', approvalStatus: 'Approved', attachmentURL: null, dateCreated: '2025-11-01', comments: [] },
];

const initialCheckIns = [
  { userId: 1, date: getToday(), time: '09:15', status: 'Checked in' },
  { userId: 3, date: getToday(), time: '09:22', status: 'Checked in' },
  { userId: 6, date: getToday(), time: '09:10', status: 'Checked in' },
  { userId: 8, date: getToday(), time: '08:45', status: 'Checked in' },
  { userId: 1, date: getYesterday(), time: '09:10', status: 'Checked in' },
  { userId: 2, date: getYesterday(), time: '09:30', status: 'Checked in' },
];

export default function TeamTasksApp() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialUsers);
  const [tasks, setTasks] = useState(initialTasks);
  const [checkIns, setCheckIns] = useState(initialCheckIns);
  const [currentScreen, setCurrentScreen] = useState('login');
  const [selectedTask, setSelectedTask] = useState(null);
  const [approvalNote, setApprovalNote] = useState('');
  
  // Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Task Creation
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    deadline: '',
    priority: 'Medium'
  });

  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      alert('Please enter both email and password');
      return;
    }
    
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    
    if (user) {
      setCurrentUser(user);
      if (user.role === 'Member') {
        setCurrentScreen('checkin');
      } else {
        setCurrentScreen('dashboard');
      }
      setLoginEmail('');
      setLoginPassword('');
    } else {
      alert('Invalid credentials. Please check email and password.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('login');
  };

  const handleCheckIn = () => {
    const today = getToday();
    const now = new Date().toTimeString().split(' ')[0].substring(0, 5);
    const existingCheckIn = checkIns.find(ci => ci.userId === currentUser.id && ci.date === today);
    
    if (existingCheckIn) {
      alert('You have already checked in today!');
    } else {
      setCheckIns([...checkIns, {
        userId: currentUser.id,
        date: today,
        time: now,
        status: 'Checked in'
      }]);
      setCurrentScreen('tasks');
    }
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const submitTaskForApproval = (taskId, file = null) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { 
        ...task, 
        status: 'Completed',
        approvalStatus: 'Submitted',
        attachmentURL: file || `file_${taskId}.pdf`
      } : task
    ));
    alert('Task submitted for approval!');
  };

  const approveTask = (taskId, note = '') => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const newComments = note ? [...task.comments, `Approved: ${note}`] : task.comments;
        return { ...task, approvalStatus: 'Approved', comments: newComments };
      }
      return task;
    }));
    setSelectedTask(null);
    setApprovalNote('');
    alert('Task approved successfully!');
  };

  const rejectTask = (taskId, note) => {
    if (!note) {
      alert('Please provide a reason for rejection');
      return;
    }
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return { 
          ...task, 
          approvalStatus: 'Rejected',
          status: 'In Progress',
          comments: [...task.comments, `Rejected: ${note}`]
        };
      }
      return task;
    }));
    setSelectedTask(null);
    setApprovalNote('');
    alert('Task rejected with feedback');
  };

  const createTask = (e) => {
    e.preventDefault();
    const newTaskObj = {
      id: tasks.length + 1,
      title: newTask.title,
      description: newTask.description,
      assignedTo: parseInt(newTask.assignedTo),
      createdBy: currentUser.id,
      deadline: newTask.deadline,
      priority: newTask.priority,
      status: 'Not Started',
      approvalStatus: 'Pending',
      attachmentURL: null,
      dateCreated: getToday(),
      comments: []
    };
    setTasks([...tasks, newTaskObj]);
    setNewTask({ title: '', description: '', assignedTo: '', deadline: '', priority: 'Medium' });
    setCurrentScreen('dashboard');
    alert('Task created successfully!');
  };

  // Dashboard Calculations
  const getMyTasks = () => {
    if (!currentUser) return [];
    if (currentUser.role === 'Member') {
      return tasks.filter(task => task.assignedTo === currentUser.id);
    }
    return tasks; // For managers/leaders
  };

  const getTodayTasks = (userId = null) => {
    const today = getToday();
    if (userId) {
      return tasks.filter(task => task.assignedTo === userId && task.deadline === today);
    }
    if (currentUser?.role === 'Member') {
      return tasks.filter(task => task.assignedTo === currentUser.id && task.deadline === today);
    }
    return tasks.filter(task => task.deadline === today);
  };

  const getMonthlyCompletedTasks = (userId = null) => {
    const monthStart = getMonthStart();
    if (userId) {
      return tasks.filter(task => 
        task.assignedTo === userId && 
        task.approvalStatus === 'Approved' && 
        task.dateCreated >= monthStart
      );
    }
    if (currentUser?.role === 'Member') {
      return tasks.filter(task => 
        task.assignedTo === currentUser.id && 
        task.approvalStatus === 'Approved' && 
        task.dateCreated >= monthStart
      );
    }
    return tasks.filter(task => 
      task.approvalStatus === 'Approved' && 
      task.dateCreated >= monthStart
    );
  };

  const getYesterdayCarryover = (userId = null) => {
    const yesterday = getYesterday();
    if (userId) {
      return tasks.filter(task => 
        task.assignedTo === userId && 
        task.deadline < getToday() && 
        task.approvalStatus !== 'Approved'
      );
    }
    if (currentUser?.role === 'Member') {
      return tasks.filter(task => 
        task.assignedTo === currentUser.id && 
        task.deadline < getToday() && 
        task.approvalStatus !== 'Approved'
      );
    }
    return tasks.filter(task => 
      task.deadline < getToday() && 
      task.approvalStatus !== 'Approved'
    );
  };

  const getTomorrowTasks = (userId = null) => {
    const tomorrow = getTomorrow();
    if (userId) {
      return tasks.filter(task => task.assignedTo === userId && task.deadline === tomorrow);
    }
    if (currentUser?.role === 'Member') {
      return tasks.filter(task => task.assignedTo === currentUser.id && task.deadline === tomorrow);
    }
    return tasks.filter(task => task.deadline === tomorrow);
  };

  const getPendingApprovals = () => {
    return tasks.filter(task => task.approvalStatus === 'Submitted');
  };

  const hasCheckedInToday = () => {
    return checkIns.some(ci => ci.userId === currentUser?.id && ci.date === getToday());
  };

  const getTodayCheckIns = () => {
    return checkIns.filter(ci => ci.date === getToday());
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Not Started': return 'bg-gray-100 text-gray-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Submitted': return 'bg-purple-100 text-purple-700';
      case 'Approved': return 'bg-emerald-100 text-emerald-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Navigation Component
  const Navigation = () => {
    const isMember = currentUser?.role === 'Member';
    const isCreativeDirector = currentUser?.role === 'Creative Director';
    const isLeader = currentUser?.role === 'Leader';
    const isManager = currentUser?.role === 'Manager';

    return (
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Task Manager</h1>
            <p className="text-xs text-gray-500">{currentUser?.name} - {currentUser?.position}</p>
          </div>
          <button onClick={handleLogout} className="px-3 py-1.5 bg-red-50 text-red-600 rounded text-sm flex items-center gap-1">
            <LogOut size={14} /> Logout
          </button>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {isMember && (
            <>
              <button onClick={() => setCurrentScreen('dashboard')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Dashboard
              </button>
              <button onClick={() => setCurrentScreen('checkin')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'checkin' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Check-In
              </button>
              <button onClick={() => setCurrentScreen('tasks')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'tasks' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                My Tasks
              </button>
            </>
          )}
          
          {isCreativeDirector && (
            <>
              <button onClick={() => setCurrentScreen('dashboard')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Dashboard
              </button>
              <button onClick={() => setCurrentScreen('allTasks')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'allTasks' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                All Tasks
              </button>
              <button onClick={() => setCurrentScreen('createTask')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'createTask' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Create Task
              </button>
              <button onClick={() => setCurrentScreen('teamActivity')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'teamActivity' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Team Activity
              </button>
            </>
          )}
          
          {(isLeader || isManager) && (
            <>
              <button onClick={() => setCurrentScreen('dashboard')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Dashboard
              </button>
              <button onClick={() => setCurrentScreen('approvals')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'approvals' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Approvals {getPendingApprovals().length > 0 && <span className="ml-1 bg-red-500 text-white rounded-full px-1.5 text-xs">{getPendingApprovals().length}</span>}
              </button>
              <button onClick={() => setCurrentScreen('createTask')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'createTask' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Create Task
              </button>
              <button onClick={() => setCurrentScreen('teamActivity')} className={`px-3 py-1.5 rounded text-sm ${currentScreen === 'teamActivity' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                Team Overview
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  // Login Screen
  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Team Task Manager</h1>
            <p className="text-gray-500 text-sm mt-2">Marketing Agency Workflow System</p>
          </div>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Sign In
            </button>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 mb-3">Quick Demo Login:</p>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setLoginEmail('mohamed.a@agency.com');
                  setLoginPassword('member123');
                  setTimeout(() => handleLogin(), 100);
                }}
                className="w-full bg-blue-50 text-blue-700 py-2 px-3 rounded text-sm font-medium hover:bg-blue-100 transition text-left"
              >
                <strong>Team Member:</strong> Mohamed Abdelkhalek (Video Editor)
              </button>
              <button
                onClick={() => {
                  setLoginEmail('amr@agency.com');
                  setLoginPassword('director123');
                  setTimeout(() => handleLogin(), 100);
                }}
                className="w-full bg-purple-50 text-purple-700 py-2 px-3 rounded text-sm font-medium hover:bg-purple-100 transition text-left"
              >
                <strong>Creative Director:</strong> Amr Khaled
              </button>
              <button
                onClick={() => {
                  setLoginEmail('anas@agency.com');
                  setLoginPassword('leader123');
                  setTimeout(() => handleLogin(), 100);
                }}
                className="w-full bg-green-50 text-green-700 py-2 px-3 rounded text-sm font-medium hover:bg-green-100 transition text-left"
              >
                <strong>Team Leader:</strong> Anas Faheem
              </button>
              <button
                onClick={() => {
                  setLoginEmail('tarek@agency.com');
                  setLoginPassword('manager123');
                  setTimeout(() => handleLogin(), 100);
                }}
                className="w-full bg-orange-50 text-orange-700 py-2 px-3 rounded text-sm font-medium hover:bg-orange-100 transition text-left"
              >
                <strong>Manager:</strong> Tarek
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Screen (All Roles - Custom per role)
  if (currentScreen === 'dashboard') {
    const isMember = currentUser?.role === 'Member';
    const isCreativeDirector = currentUser?.role === 'Creative Director';
    const isLeader = currentUser?.role === 'Leader';
    const isManager = currentUser?.role === 'Manager';

    const todayTasks = getTodayTasks();
    const monthlyCompleted = getMonthlyCompletedTasks();
    const carryoverTasks = getYesterdayCarryover();
    const tomorrowTasks = getTomorrowTasks();
    const pendingApprovals = getPendingApprovals();

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">
              {isMember ? 'My Dashboard' : isCreativeDirector ? 'Creative Overview' : isLeader ? 'Team Dashboard' : 'Manager Dashboard'}
            </h2>
            <p className="text-gray-600">
              {isMember ? 'Your personal task metrics' : 'Team performance and task overview'}
            </p>
          </div>

          {/* Main Metrics */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-500">
              <div className="flex items-center justify-between mb-2">
                <Target className="text-blue-600" size={24} />
                <span className="text-xs text-gray-500">Today</span>
              </div>
              <div className="text-3xl font-bold text-gray-800">{todayTasks.length}</div>
              <div className="text-sm text-gray-600">
                {isMember ? 'My Tasks Today' : 'Team Tasks Today'}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-500">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle className="text-green-600" size={24} />
                <span className="text-xs text-gray-500">This Month</span>
              </div>
              <div className="text-3xl font-bold text-gray-800">{monthlyCompleted.length}</div>
              <div className="text-sm text-gray-600">Completed Tasks</div>
            </div>

            <div className="bg-white rounded-lg shadow p-5 border-l-4 border-orange-500">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="text-orange-600" size={24} />
                <span className="text-xs text-gray-500">Carryover</span>
              </div>
              <div className="text-3xl font-bold text-gray-800">{carryoverTasks.length}</div>
              <div className="text-sm text-gray-600">From Yesterday</div>
            </div>

            <div className="bg-white rounded-lg shadow p-5 border-l-4 border-purple-500">
              <div className="flex items-center justify-between mb-2">
                <ArrowRight className="text-purple-600" size={24} />
                <span className="text-xs text-gray-500">Tomorrow</span>
              </div>
              <div className="text-3xl font-bold text-gray-800">{tomorrowTasks.length}</div>
              <div className="text-sm text-gray-600">Scheduled Tasks</div>
            </div>
          </div>

          {/* Additional metrics for Leaders and Managers */}
          {(isLeader || isManager) && (
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-yellow-50 rounded-lg shadow p-5 border border-yellow-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-yellow-700">{pendingApprovals.length}</div>
                    <div className="text-sm text-yellow-600">Pending Approvals</div>
                  </div>
                  <Clock className="text-yellow-600" size={32} />
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg shadow p-5 border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-blue-700">{getTodayCheckIns().length}/{users.filter(u => u.role === 'Member').length}</div>
                    <div className="text-sm text-blue-600">Team Check-ins</div>
                  </div>
                  <Users className="text-blue-600" size={32} />
                </div>
              </div>

              <div className="bg-green-50 rounded-lg shadow p-5 border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-green-700">
                      {monthlyCompleted.length > 0 ? Math.round((monthlyCompleted.filter(t => t.approvalStatus === 'Approved').length / monthlyCompleted.length) * 100) : 0}%
                    </div>
                    <div className="text-sm text-green-600">Approval Rate</div>
                  </div>
                  <TrendingUp className="text-green-600" size={32} />
                </div>
              </div>
            </div>
          )}

          {/* Task breakdown */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Today's Tasks Breakdown</h3>
              <div className="space-y-3">
                {todayTasks.slice(0, 5).map(task => {
                  const assignee = users.find(u => u.id === task.assignedTo);
                  return (
                    <div key={task.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-sm">{task.title}</div>
                        {!isMember && <div className="text-xs text-gray-500">{assignee?.name}</div>}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  );
                })}
                {todayTasks.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No tasks for today</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Carryover Tasks</h3>
              <div className="space-y-3">
                {carryoverTasks.slice(0, 5).map(task => {
                  const assignee = users.find(u => u.id === task.assignedTo);
                  return (
                    <div key={task.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div className="flex-1">
                        <div className="font-medium text-gray-800 text-sm">{task.title}</div>
                        {!isMember && <div className="text-xs text-gray-500">{assignee?.name}</div>}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  );
                })}
                {carryoverTasks.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No carryover tasks</p>
                )}
              </div>
            </div>
          </div>

          {/* Manager Analytics */}
          {isManager && (
            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 size={20} /> Team Performance Analytics
              </h3>
              <div className="space-y-4">
                {users.filter(u => u.role === 'Member').map(member => {
                  const memberTodayTasks = getTodayTasks(member.id);
                  const memberMonthlyCompleted = getMonthlyCompletedTasks(member.id);
                  const memberCarryover = getYesterdayCarryover(member.id);
                  const totalTasks = tasks.filter(t => t.assignedTo === member.id).length;
                  const completionRate = totalTasks > 0 ? Math.round((memberMonthlyCompleted.length / totalTasks) * 100) : 0;

                  return (
                    <div key={member.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <div className="font-medium text-gray-800">{member.name}</div>
                          <div className="text-xs text-gray-500">{member.position}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">{completionRate}%</div>
                          <div className="text-xs text-gray-500">Completion Rate</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-blue-50 rounded p-2">
                          <div className="text-lg font-bold text-blue-700">{memberTodayTasks.length}</div>
                          <div className="text-xs text-gray-600">Today</div>
                        </div>
                        <div className="bg-green-50 rounded p-2">
                          <div className="text-lg font-bold text-green-700">{memberMonthlyCompleted.length}</div>
                          <div className="text-xs text-gray-600">Completed</div>
                        </div>
                        <div className="bg-orange-50 rounded p-2">
                          <div className="text-lg font-bold text-orange-700">{memberCarryover.length}</div>
                          <div className="text-xs text-gray-600">Overdue</div>
                        </div>
                        <div className="bg-purple-50 rounded p-2">
                          <div className="text-lg font-bold text-purple-700">{getTomorrowTasks(member.id).length}</div>
                          <div className="text-xs text-gray-600">Tomorrow</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Check-In Screen (Team Members)
  if (currentScreen === 'checkin' && currentUser?.role === 'Member') {
    const checkedIn = hasCheckedInToday();
    const todayCheckIn = checkIns.find(ci => ci.userId === currentUser.id && ci.date === getToday());

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-2xl mx-auto p-6">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Calendar className="mx-auto mb-4 text-blue-600" size={64} />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Daily Check-In</h2>
            <p className="text-gray-600 mb-6">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            {checkedIn ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <CheckCircle className="mx-auto mb-3 text-green-600" size={48} />
                <h3 className="text-xl font-semibold text-green-800 mb-2">You're Checked In!</h3>
                <p className="text-green-700">Check-in time: {todayCheckIn?.time}</p>
                <button
                  onClick={() => setCurrentScreen('tasks')}
                  className="mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  View My Tasks
                </button>
              </div>
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <Clock className="mx-auto mb-3 text-blue-600" size={48} />
                <h3 className="text-xl font-semibold text-blue-800 mb-2">Ready to Start Your Day?</h3>
                <p className="text-blue-700 mb-6">Click below to check in and view your tasks</p>
                <button
                  onClick={handleCheckIn}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition shadow-lg"
                >
                  Check In Now
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Clock size={20} /> Your Recent Check-Ins
            </h3>
            <div className="space-y-2">
              {checkIns
                .filter(ci => ci.userId === currentUser.id)
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 7)
                .map((ci, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-600">
                      {new Date(ci.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    <span className="text-sm font-medium text-gray-800">{ci.time}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tasks Screen (Team Members)
  if (currentScreen === 'tasks' && currentUser?.role === 'Member') {
    const myTasks = getMyTasks().filter(task => task.approvalStatus !== 'Approved');

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">My Tasks</h2>
            <p className="text-gray-600">Manage and update your assigned tasks</p>
          </div>

          <div className="space-y-4">
            {myTasks.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <CheckCircle className="mx-auto mb-3 text-gray-400" size={48} />
                <p className="text-gray-600">No active tasks. Great job!</p>
              </div>
            ) : (
              myTasks.map(task => (
                <div key={task.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800 mb-1">{task.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-500">Deadline:</span>
                      <span className="ml-2 font-medium text-gray-800">
                        {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Status:</span>
                      <span className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(task.approvalStatus === 'Submitted' ? 'Submitted' : task.status)}`}>
                        {task.approvalStatus === 'Submitted' ? 'Waiting Approval' : task.status}
                      </span>
                    </div>
                  </div>

                  {task.comments.length > 0 && (
                    <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded p-3">
                      <p className="text-xs font-medium text-yellow-800 mb-1">Latest Comment:</p>
                      <p className="text-sm text-yellow-700">{task.comments[task.comments.length - 1]}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {task.status === 'Not Started' && (
                      <button
                        onClick={() => updateTaskStatus(task.id, 'In Progress')}
                        className="flex-1 bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 transition"
                      >
                        Start Task
                      </button>
                    )}
                    {task.status === 'In Progress' && task.approvalStatus !== 'Submitted' && (
                      <button
                        onClick={() => submitTaskForApproval(task.id, 'file_upload.pdf')}
                        className="flex-1 bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
                      >
                        <Upload size={16} /> Submit for Approval
                      </button>
                    )}
                    {task.approvalStatus === 'Submitted' && (
                      <div className="flex-1 bg-purple-100 text-purple-700 py-2 rounded font-medium text-center">
                        Waiting for approval...
                      </div>
                    )}
                    {task.approvalStatus === 'Rejected' && (
                      <button
                        onClick={() => submitTaskForApproval(task.id)}
                        className="flex-1 bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 transition"
                      >
                        Resubmit Task
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Approvals Screen (Team Leader & Manager) - FIXED
  if (currentScreen === 'approvals' && (currentUser?.role === 'Leader' || currentUser?.role === 'Manager')) {
    const pendingApprovals = getPendingApprovals();

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-5xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Task Approvals</h2>
            <p className="text-gray-600">Review and approve submitted tasks</p>
          </div>

          {pendingApprovals.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <CheckCircle className="mx-auto mb-4 text-gray-400" size={64} />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">All Caught Up!</h3>
              <p className="text-gray-500">No tasks pending approval at the moment.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingApprovals.map(task => {
                const assignee = users.find(u => u.id === task.assignedTo);
                const isSelected = selectedTask?.id === task.id;

                return (
                  <div key={task.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-800 mb-1">{task.title}</h3>
                          <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Submitted by: <strong className="text-gray-700">{assignee?.name}</strong></span>
                            <span>•</span>
                            <span>Deadline: <strong className="text-gray-700">{new Date(task.deadline).toLocaleDateString()}</strong></span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                          {task.priority} Priority
                        </span>
                      </div>

                      {task.attachmentURL && (
                        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 flex items-center gap-2">
                          <FileText className="text-blue-600" size={16} />
                          <span className="text-sm text-blue-700">Attachment: {task.attachmentURL}</span>
                        </div>
                      )}

                      <button
                        onClick={() => setSelectedTask(isSelected ? null : task)}
                        className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center gap-1"
                      >
                        {isSelected ? 'Hide Actions' : 'Review & Approve'}
                        <ChevronRight size={16} className={`transform transition ${isSelected ? 'rotate-90' : ''}`} />
                      </button>
                    </div>

                    {isSelected && (
                      <div className="bg-gray-50 border-t border-gray-200 p-6">
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Add Note (Optional for approval, Required for rejection)
                          </label>
                          <textarea
                            value={approvalNote}
                            onChange={(e) => setApprovalNote(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows="3"
                            placeholder="Add feedback or comments..."
                          ></textarea>
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={() => {
                              approveTask(task.id, approvalNote);
                            }}
                            className="flex-1 bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
                          >
                            <CheckCircle size={18} /> Approve Task
                          </button>
                          <button
                            onClick={() => {
                              if (approvalNote.trim()) {
                                rejectTask(task.id, approvalNote);
                              } else {
                                alert('Please add a note explaining why this task is being rejected');
                              }
                            }}
                            className="flex-1 bg-red-600 text-white py-2.5 rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center gap-2"
                          >
                            <AlertCircle size={18} /> Reject Task
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Create Task Screen (Team Leader, Manager, Creative Director)
  if (currentScreen === 'createTask' && (currentUser?.role === 'Leader' || currentUser?.role === 'Manager' || currentUser?.role === 'Creative Director')) {
    const teamMembers = users.filter(u => u.role === 'Member');

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-3xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Create New Task</h2>
            <p className="text-gray-600">Assign a new task to a team member</p>
          </div>

          <form onSubmit={createTask} className="bg-white rounded-lg shadow-md p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Task Title *</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Design Instagram Carousel"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="4"
                placeholder="Provide detailed instructions for this task..."
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assign To *</label>
                <select
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select team member</option>
                  {teamMembers.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.position}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Deadline *</label>
              <input
                type="date"
                value={newTask.deadline}
                onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={getToday()}
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <Plus size={20} /> Create Task
              </button>
              <button
                type="button"
                onClick={() => {
                  setNewTask({ title: '', description: '', assignedTo: '', deadline: '', priority: 'Medium' });
                  setCurrentScreen('dashboard');
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Team Activity Screen (Creative Director, Leader, Manager)
  if (currentScreen === 'teamActivity' && (currentUser?.role === 'Creative Director' || currentUser?.role === 'Leader' || currentUser?.role === 'Manager')) {
    const todayCheckIns = getTodayCheckIns();
    const teamMembers = users.filter(u => u.role === 'Member');

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Team Activity Overview</h2>
            <p className="text-gray-600">Monitor team check-ins and task progress</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users size={20} /> Team Check-Ins Today
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {teamMembers.map(member => {
                const checkIn = todayCheckIns.find(ci => ci.userId === member.id);
                const memberTasks = getTodayTasks(member.id);
                return (
                  <div key={member.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-medium text-gray-800">{member.name}</div>
                        <div className="text-xs text-gray-500">{member.position}</div>
                      </div>
                      {checkIn ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="text-green-600" size={18} />
                          <span className="text-sm text-green-600 font-medium">{checkIn.time}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-red-500 font-medium">Not checked in</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600">
                      Today's Tasks: <strong className="text-gray-800">{memberTasks.length}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 size={20} /> All Tasks Overview
            </h3>
            <div className="space-y-3">
              {tasks.slice().sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated)).slice(0, 10).map(task => {
                const assignee = users.find(u => u.id === task.assignedTo);
                return (
                  <div key={task.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{task.title}</div>
                      <div className="text-xs text-gray-500">Assigned to {assignee?.name} • Due: {new Date(task.deadline).toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.approvalStatus === 'Submitted' ? 'Submitted' : task.approvalStatus)}`}>
                        {task.approvalStatus}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // All Tasks Screen (Creative Director only)
  if (currentScreen === 'allTasks' && currentUser?.role === 'Creative Director') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">All Tasks</h2>
            <p className="text-gray-600">Complete list of all team tasks</p>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Task</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deadline</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tasks.map(task => {
                    const assignee = users.find(u => u.id === task.assignedTo);
                    return (
                      <tr key={task.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-800">{task.title}</div>
                          <div className="text-sm text-gray-500">{task.description.substring(0, 50)}...</div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">{assignee?.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{new Date(task.deadline).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.approvalStatus)}`}>
                            {task.approvalStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
