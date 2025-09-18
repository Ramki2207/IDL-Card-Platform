import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  BarChart3, 
  TrendingUp, 
  Clock, 
  FileText, 
  Download,
  Calendar,
  Activity,
  Eye,
  LogOut
} from 'lucide-react';
import AdminMetricsCard from '../components/admin/AdminMetricsCard';
import UserTable from '../components/admin/UserTable';
import UserProgressChart from '../components/admin/UserProgressChart';
import EngagementChart from '../components/admin/EngagementChart';
import ExportButton from '../components/admin/ExportButton';
import UserInteractionChart from '../components/admin/UserInteractionChart';
import { supabaseAdmin } from '../lib/supabase';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');
  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    activeUsers: 0,
    courseCompletions: 0,
    avgSessionDuration: 0,
    totalAssignments: 0,
    totalWatchTime: 0,
    resourceDownloads: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAdminAuth();
    loadMetrics();
  }, []);

  const checkAdminAuth = () => {
    const adminAuth = localStorage.getItem('adminAuth');
    if (!adminAuth) {
      navigate('/admin/login');
      return;
    }
    
    try {
      const auth = JSON.parse(adminAuth);
      if (!auth.email || !auth.role) {
        navigate('/admin/login');
      }
    } catch {
      navigate('/admin/login');
    }
  };

  const loadMetrics = async () => {
    try {
      setIsLoading(true);

      // Get total users
      const { count: totalUsers } = await supabaseAdmin
        .from('users')
        .select('*', { count: 'exact', head: true });

      // Get active users (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      const { count: activeUsers } = await supabaseAdmin
        .from('users')
        .select('*', { count: 'exact', head: true })
        .gte('last_login', sevenDaysAgo.toISOString());

      // Get course completions
      const { count: courseCompletions } = await supabaseAdmin
        .from('course_progress')
        .select('*', { count: 'exact', head: true })
        .eq('step_id', 9)
        .eq('status', 'completed');

      // Get session data for average duration
      const { data: sessions } = await supabaseAdmin
        .from('user_sessions')
        .select('duration_minutes')
        .not('duration_minutes', 'is', null);

      const avgSessionDuration = sessions && sessions.length > 0
        ? Math.round(sessions.reduce((sum, s) => sum + (s.duration_minutes || 0), 0) / sessions.length)
        : 0;

      // Get total assignments
      const { count: totalAssignments } = await supabaseAdmin
        .from('assignment_submissions')
        .select('*', { count: 'exact', head: true });

      // Get total watch time
      const { data: videoAnalytics } = await supabaseAdmin
        .from('video_analytics')
        .select('watch_duration_seconds');

      const totalWatchTime = videoAnalytics
        ? Math.round(videoAnalytics.reduce((sum, v) => sum + (v.watch_duration_seconds || 0), 0) / 3600)
        : 0;

      // Get resource downloads
      const { count: resourceDownloads } = await supabaseAdmin
        .from('resource_downloads')
        .select('*', { count: 'exact', head: true });

      setMetrics({
        totalUsers: totalUsers || 0,
        activeUsers: activeUsers || 0,
        courseCompletions: courseCompletions || 0,
        avgSessionDuration,
        totalAssignments: totalAssignments || 0,
        totalWatchTime,
        resourceDownloads: resourceDownloads || 0
      });

    } catch (error) {
      console.error('Failed to load metrics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <AdminMetricsCard
          title="Total Users"
          value={metrics.totalUsers.toLocaleString()}
          change="+12.5%"
          changeType="positive"
          icon={Users}
          color="blue"
          subtitle="Registered members"
        />
        <AdminMetricsCard
          title="Active Users"
          value={metrics.activeUsers.toLocaleString()}
          change="+8.3%"
          changeType="positive"
          icon={Activity}
          color="green"
          subtitle="Last 7 days"
        />
        <AdminMetricsCard
          title="Course Completions"
          value={metrics.courseCompletions.toLocaleString()}
          change="+15.2%"
          changeType="positive"
          icon={BarChart3}
          color="purple"
          subtitle="All 9 steps completed"
        />
        <AdminMetricsCard
          title="Avg Session"
          value={`${metrics.avgSessionDuration}m`}
          change="+5.2%"
          changeType="positive"
          icon={Clock}
          color="orange"
          subtitle="Time per session"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <AdminMetricsCard
          title="Assignments"
          value={metrics.totalAssignments.toLocaleString()}
          change="+18.9%"
          changeType="positive"
          icon={FileText}
          color="blue"
          subtitle="Total submissions"
        />
        <AdminMetricsCard
          title="Watch Time"
          value={`${metrics.totalWatchTime}h`}
          change="+11.4%"
          changeType="positive"
          icon={Eye}
          color="green"
          subtitle="Total video hours"
        />
        <AdminMetricsCard
          title="Downloads"
          value={metrics.resourceDownloads.toLocaleString()}
          change="+9.7%"
          changeType="positive"
          icon={Download}
          color="purple"
          subtitle="Resource downloads"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <EngagementChart timeRange={timeRange} />
        <UserProgressChart timeRange={timeRange} />
      </div>
    </div>
  );

  const renderUsersTab = () => (
    <div className="space-y-8">
      {/* User Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8" />
            <span className="text-blue-100 text-sm">+12.5%</span>
          </div>
          <div className="text-2xl font-bold mb-1">{metrics.totalUsers.toLocaleString()}</div>
          <div className="text-blue-100 text-sm">Total Registered</div>
        </div>

        <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-8 h-8" />
            <span className="text-green-100 text-sm">+8.3%</span>
          </div>
          <div className="text-2xl font-bold mb-1">{metrics.activeUsers.toLocaleString()}</div>
          <div className="text-green-100 text-sm">Active This Week</div>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8" />
            <span className="text-purple-100 text-sm">+15.2%</span>
          </div>
          <div className="text-2xl font-bold mb-1">{Math.round((metrics.courseCompletions / metrics.totalUsers) * 100)}%</div>
          <div className="text-purple-100 text-sm">Completion Rate</div>
        </div>

        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8" />
            <span className="text-orange-100 text-sm">+22.1%</span>
          </div>
          <div className="text-2xl font-bold mb-1">{Math.round((metrics.totalAssignments / metrics.totalUsers) * 100) / 100}</div>
          <div className="text-orange-100 text-sm">Avg Assignments</div>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Weekly User Activity</h3>
            <p className="text-white/60 text-sm">New registrations and engagement over time</p>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-blue-400" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
        </div>
        <EngagementChart timeRange={timeRange} />
      </div>

      {/* User Management */}
      <UserTable />

      {/* User Progress Analysis */}
      <UserProgressChart timeRange={timeRange} />

      {/* Deep User Interaction Analytics */}
      <UserInteractionChart />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000033] flex">
      {/* Sidebar */}
      <div className="w-64 bg-white/5 border-r border-white/10 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex justify-center">
            <img 
              src="/card2.png" 
              alt="Stedman Graham Identity Leadership"
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6">
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'overview'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-5 h-5 mr-3" />
              Overview
            </button>
            
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'users'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-5 h-5 mr-3" />
              Users
            </button>
            
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'analytics'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <TrendingUp className="w-5 h-5 mr-3" />
              Analytics
            </button>
          </div>
        </nav>

        {/* Logout */}
        <div className="p-6 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-b border-white/10 p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">
                {activeTab === 'overview' ? 'Dashboard Overview' : 
                 activeTab === 'users' ? 'User Management' : 'Analytics'}
              </h1>
              <p className="text-white/60">
                {activeTab === 'overview' ? 'Monitor key metrics and platform performance' :
                 activeTab === 'users' ? 'Manage users and track individual progress' : 
                 'Deep dive into user behavior and engagement patterns'}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              
              <ExportButton />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-white/60">Loading dashboard data...</p>
            </div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'overview' && renderOverviewTab()}
              {activeTab === 'users' && renderUsersTab()}
              {activeTab === 'analytics' && (
                <div className="space-y-8">
                  <EngagementChart timeRange={timeRange} />
                  <UserProgressChart timeRange={timeRange} />
                  <UserInteractionChart />
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;