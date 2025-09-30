import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';

const CompanyUsers = () => {
  console.log('CompanyUsers component is rendering');
  const [users] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@techcorp.com',
      role: 'HR Manager',
      department: 'Human Resources',
      status: 'Active',
      lastActive: '2024-01-20',
      avatar: null,
      phone: '+91 98765 43210',
      joinDate: '2023-01-15',
      permissions: ['view_jobs', 'manage_applications', 'view_analytics']
    },
    {
      id: 2,
      name: 'Jane Doe',
      email: 'jane.doe@techcorp.com',
      role: 'Recruiter',
      department: 'Human Resources',
      status: 'Active',
      lastActive: '2024-01-19',
      avatar: null,
      phone: '+91 98765 43211',
      joinDate: '2023-03-10',
      permissions: ['view_jobs', 'manage_applications']
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@techcorp.com',
      role: 'Hiring Manager',
      department: 'Engineering',
      status: 'Active',
      lastActive: '2024-01-18',
      avatar: null,
      phone: '+91 98765 43212',
      joinDate: '2022-11-20',
      permissions: ['view_jobs', 'manage_applications', 'create_jobs']
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@techcorp.com',
      role: 'Admin',
      department: 'Administration',
      status: 'Inactive',
      lastActive: '2024-01-10',
      avatar: null,
      phone: '+91 98765 43213',
      joinDate: '2022-08-05',
      permissions: ['all_permissions']
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@techcorp.com',
      role: 'Viewer',
      department: 'Marketing',
      status: 'Pending',
      lastActive: 'Never',
      avatar: null,
      phone: '+91 98765 43214',
      joinDate: '2024-01-20',
      permissions: ['view_jobs']
    }
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteData, setInviteData] = useState({
    email: '',
    role: '',
    department: '',
    permissions: []
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-gray-100 text-gray-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleInviteUser = (e) => {
    e.preventDefault();
    console.log('Inviting user:', inviteData);
    setShowInviteModal(false);
    setInviteData({ email: '', role: '', department: '', permissions: [] });
  };

  const handlePermissionChange = (permission) => {
    setInviteData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const permissions = [
    { id: 'view_jobs', name: 'View Jobs', description: 'Can view all job postings' },
    { id: 'create_jobs', name: 'Create Jobs', description: 'Can create new job postings' },
    { id: 'edit_jobs', name: 'Edit Jobs', description: 'Can edit existing job postings' },
    { id: 'manage_applications', name: 'Manage Applications', description: 'Can view and manage job applications' },
    { id: 'view_analytics', name: 'View Analytics', description: 'Can access company analytics and reports' },
    { id: 'manage_users', name: 'Manage Users', description: 'Can invite and manage team members' },
    { id: 'company_settings', name: 'Company Settings', description: 'Can modify company profile and settings' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-red-100 p-4 rounded-lg mb-4">
        <h2 className="text-lg font-semibold text-red-800">DEBUG: CompanyUsers Component is Working!</h2>
        <p className="text-red-700">If you can see this, the component is rendering correctly.</p>
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
          <p className="text-gray-600">Manage your team members and their permissions</p>
        </div>
        <Button onClick={() => setShowInviteModal(true)}>
          Invite Team Member
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Total Members</div>
          <div className="text-2xl font-bold text-gray-900">{users.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Active Members</div>
          <div className="text-2xl font-bold text-green-600">
            {users.filter(user => user.status === 'Active').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Pending Invites</div>
          <div className="text-2xl font-bold text-yellow-600">
            {users.filter(user => user.status === 'Pending').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Departments</div>
          <div className="text-2xl font-bold text-blue-600">
            {new Set(users.map(user => user.department)).size}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">All Team Members</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Avatar
                        name={user.name}
                        size="md"
                        src={user.avatar}
                      />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge className={getStatusColor(user.status)}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.lastActive}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        Permissions
                      </Button>
                      {user.status === 'Active' && (
                        <Button size="sm" variant="outline">
                          Deactivate
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Invite Team Member</h3>
              
              <form onSubmit={handleInviteUser} className="space-y-4">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={inviteData.email}
                  onChange={(e) => setInviteData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="colleague@company.com"
                  required
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={inviteData.role}
                    onChange={(e) => setInviteData(prev => ({ ...prev, role: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select role</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Recruiter">Recruiter</option>
                    <option value="Hiring Manager">Hiring Manager</option>
                    <option value="Admin">Admin</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select
                    value={inviteData.department}
                    onChange={(e) => setInviteData(prev => ({ ...prev, department: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select department</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Administration">Administration</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {permissions.map((permission) => (
                      <div key={permission.id} className="flex items-start">
                        <input
                          id={permission.id}
                          type="checkbox"
                          checked={inviteData.permissions.includes(permission.id)}
                          onChange={() => handlePermissionChange(permission.id)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                        />
                        <label htmlFor={permission.id} className="ml-2">
                          <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                          <div className="text-xs text-gray-500">{permission.description}</div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowInviteModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Send Invite
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyUsers;