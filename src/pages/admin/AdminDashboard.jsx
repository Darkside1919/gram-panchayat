import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaNewspaper, FaProjectDiagram, FaServicestack, FaSignOutAlt } from 'react-icons/fa';
import StaffManagement from './components/StaffManagement';
import NewsManagement from './components/NewsManagement';
import ProjectManagement from './components/ProjectManagement';
import ServiceManagement from './components/ServiceManagement';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('staff');
  const [adminInfo, setAdminInfo] = useState(null);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    const admin = localStorage.getItem('admin');
    
    if (!token || !admin) {
      navigate('/admin/login');
      return;
    }
    
    setAdminInfo(JSON.parse(admin));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  const tabs = [
    { id: 'staff', name: 'Staff', icon: FaUsers, label: 'कर्मचारी' },
    { id: 'news', name: 'News', icon: FaNewspaper, label: 'बातम्या/सूचना' },
    { id: 'projects', name: 'Projects', icon: FaProjectDiagram, label: 'प्रकल्प' },
    { id: 'services', name: 'Services', icon: FaServicestack, label: 'सेवा' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'staff':
        return <StaffManagement />;
      case 'news':
        return <NewsManagement />;
      case 'projects':
        return <ProjectManagement />;
      case 'services':
        return <ServiceManagement />;
      default:
        return <StaffManagement />;
    }
  };

  if (!adminInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">GP</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="text-sm text-gray-600 marathi-text">
                  ग्रामपंचायत व्यवस्थापन प्रणाली
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{adminInfo.username}</p>
                <p className="text-xs text-gray-600">{adminInfo.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b">
        <div className="container-custom">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Icon />
                  <span>{tab.name}</span>
                  <span className="marathi-text text-sm">({tab.label})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
