import React, { useState } from 'react';
import { useEffect } from 'react';
import { supabaseAdmin } from '../../lib/supabase';
import { Search, Filter, Eye, Download, MoreVertical } from 'lucide-react';

const UserTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setIsLoading(true);

      // Get all users with their progress data
      const { data: usersData, error: usersError } = await supabaseAdmin
        .from('users')
        .select(`
          *,
          course_progress(step_id, status, progress_percentage),
          assignment_submissions(id),
          user_sessions(duration_minutes, created_at),
          video_analytics(watch_duration_seconds)
        `)
        .order('created_at', { ascending: false });

      if (usersError) throw usersError;

      // Process user data for display
      const processedUsers = usersData?.map(user => {
        const completedSteps = user.course_progress?.filter(p => p.status === 'completed').length || 0;
        const currentStep = user.course_progress?.find(p => p.status === 'in_progress')?.step_id || 
                           (completedSteps < 9 ? completedSteps + 1 : 9);
        
        const totalAssignments = user.assignment_submissions?.length || 0;
        const sessionCount = user.user_sessions?.length || 0;
        const totalWatchTime = user.video_analytics?.reduce((sum, v) => sum + (v.watch_duration_seconds || 0), 0) || 0;
        const lastSession = user.user_sessions?.[0];

        return {
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          email: user.email,
          country: user.country,
          cardNumber: user.identity_card_number || 'Not provided',
          registeredAt: new Date(user.created_at).toLocaleDateString(),
          lastActive: lastSession ? new Date(lastSession.created_at).toLocaleDateString() : 'Never',
          currentStep,
          completedSteps,
          totalAssignments,
          sessionCount,
          totalWatchTime: Math.round(totalWatchTime / 60) // Convert to minutes
        };
      }) || [];

      setUsers(processedUsers);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const getProgressColor = (completedSteps: number) => {
    if (completedSteps === 9) return 'text-green-400';
    if (completedSteps >= 5) return 'text-blue-400';
    if (completedSteps >= 2) return 'text-yellow-400';
    return 'text-gray-400';
  };

  const getProgressPercentage = (completedSteps: number) => {
    return Math.round((completedSteps / 9) * 100);
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.cardNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    if (filterStatus === 'active') return matchesSearch && user.completedSteps > 0;
    if (filterStatus === 'completed') return matchesSearch && user.completedSteps === 9;
    if (filterStatus === 'new') return matchesSearch && user.completedSteps === 0;
    
    return matchesSearch;
  });

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">User Management</h3>
          <p className="text-white/60 text-sm">Detailed view of all registered users and their progress</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 w-full sm:w-64"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Users</option>
            <option value="active">Active Users</option>
            <option value="completed">Completed Course</option>
            <option value="new">New Users</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading user data...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[200px]">User</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[120px]">Card Number</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[100px]">Country</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[120px]">Progress</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[100px]">Assignments</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[100px]">Watch Time</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[100px]">Last Active</th>
              <th className="text-left text-white/80 font-medium py-3 px-2 min-w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 px-2">
                  <div className="min-w-0">
                    <div className="font-medium text-white truncate">{user.name}</div>
                    <div className="text-white/60 text-sm truncate">{user.email}</div>
                  </div>
                </td>
                <td className="py-4 px-2">
                  <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs font-mono truncate block">
                    {user.cardNumber}
                  </span>
                </td>
                <td className="py-4 px-2">
                  <span className="text-white/80 truncate block">{user.country}</span>
                </td>
                <td className="py-4 px-2">
                  <div className="flex items-center">
                    <div className="w-12 sm:w-16 bg-white/10 rounded-full h-2 mr-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        style={{ width: `${getProgressPercentage(user.completedSteps)}%` }}
                      />
                    </div>
                    <span className={`text-xs sm:text-sm font-medium ${getProgressColor(user.completedSteps)}`}>
                      {user.completedSteps}/9
                    </span>
                  </div>
                </td>
                <td className="py-4 px-2">
                  <span className="text-white/80 text-sm">{user.totalAssignments}/27</span>
                </td>
                <td className="py-4 px-2">
                  <span className="text-white/80 text-sm">{Math.round(user.totalWatchTime / 60)}h</span>
                </td>
                <td className="py-4 px-2">
                  <span className="text-white/60 text-xs">{user.lastActive}</span>
                </td>
                <td className="py-4 px-2">
                  <div className="flex items-center space-x-2">
                    <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                      <Eye size={16} />
                    </button>
                    <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                      <Download size={16} />
                    </button>
                    <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
      
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm text-white/60">
        <span>Showing {filteredUsers.length} of {users.length} users</span>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-white/10 rounded hover:bg-white/20 transition-colors">
            Previous
          </button>
          <span className="px-2 py-1 text-xs sm:text-sm">Page 1 of 1</span>
          <button className="px-3 py-1 bg-white/10 rounded hover:bg-white/20 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserTable;