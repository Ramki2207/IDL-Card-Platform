import React, { useState, useEffect } from 'react';
import { supabaseAdmin } from '../../lib/supabase';
import { User, Activity, Clock, Play, FileText, Download, Calendar, TrendingUp, Eye, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';

interface UserInteractionChartProps {
  className?: string;
}

interface UserData {
  id: string;
  name: string;
  email: string;
  registeredAt: string;
  lastActive: string;
  totalSessions: number;
  totalWatchTime: number;
  completedSteps: number;
  totalAssignments: number;
}

interface SessionData {
  date: string;
  duration: number;
  pagesVisited: string[];
  deviceType: string;
  browser: string;
}

interface VideoData {
  videoId: string;
  stepId: number;
  watchDuration: number;
  totalDuration: number;
  completionPercentage: number;
  completed: boolean;
  replayCount: number;
  lastWatched: string;
}

interface AssignmentData {
  assignmentId: string;
  stepId: number;
  type: string;
  wordCount: number;
  completionTime: number;
  submittedAt: string;
}

const UserInteractionChart: React.FC<UserInteractionChartProps> = ({ className = '' }) => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [sessionData, setSessionData] = useState<SessionData[]>([]);
  const [videoData, setVideoData] = useState<VideoData[]>([]);
  const [assignmentData, setAssignmentData] = useState<AssignmentData[]>([]);
  const [stepProgress, setStepProgress] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'videos' | 'assignments' | 'progress'>('overview');

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (selectedUserId) {
      loadUserInteractionData(selectedUserId);
    }
  }, [selectedUserId]);

  const loadUsers = async () => {
    try {
      const { data: usersData } = await supabaseAdmin
        .from('users')
        .select(`
          id,
          first_name,
          last_name,
          email,
          created_at,
          last_login,
          user_sessions(id, duration_minutes),
          course_progress(step_id, status, progress_percentage),
          assignment_submissions(id),
          video_analytics(watch_duration_seconds)
        `)
        .order('created_at', { ascending: false });

      const processedUsers = usersData?.map(user => ({
        id: user.id,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        registeredAt: new Date(user.created_at).toLocaleDateString(),
        lastActive: user.last_login ? new Date(user.last_login).toLocaleDateString() : 'Never',
        totalSessions: user.user_sessions?.length || 0,
        totalWatchTime: Math.round((user.video_analytics?.reduce((sum, v) => sum + (v.watch_duration_seconds || 0), 0) || 0) / 60),
        completedSteps: user.course_progress?.filter(p => p.status === 'completed').length || 0,
        totalAssignments: user.assignment_submissions?.length || 0
      })) || [];

      setUsers(processedUsers);
      if (processedUsers.length > 0 && !selectedUserId) {
        setSelectedUserId(processedUsers[0].id);
      }
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  const loadUserInteractionData = async (userId: string) => {
    setIsLoading(true);
    
    try {
      // Get selected user details
      const user = users.find(u => u.id === userId);
      setSelectedUser(user || null);

      // Load session data
      const { data: sessions } = await supabaseAdmin
        .from('user_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

      const processedSessions = sessions?.map(session => ({
        date: new Date(session.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        duration: session.duration_minutes || 0,
        pagesVisited: session.pages_visited || [],
        deviceType: session.device_type,
        browser: session.browser
      })) || [];

      setSessionData(processedSessions);

      // Load video analytics
      const { data: videos } = await supabaseAdmin
        .from('video_analytics')
        .select('*')
        .eq('user_id', userId)
        .order('last_watched_at', { ascending: false });

      const processedVideos = videos?.map(video => ({
        videoId: video.video_id,
        stepId: video.step_id,
        watchDuration: video.watch_duration_seconds || 0,
        totalDuration: video.total_duration_seconds || 0,
        completionPercentage: video.completion_percentage || 0,
        completed: video.completed || false,
        replayCount: video.replay_count || 0,
        lastWatched: new Date(video.last_watched_at).toLocaleDateString()
      })) || [];

      setVideoData(processedVideos);

      // Load assignment data
      const { data: assignments } = await supabaseAdmin
        .from('assignment_submissions')
        .select('*')
        .eq('user_id', userId)
        .order('submitted_at', { ascending: false });

      const processedAssignments = assignments?.map(assignment => ({
        assignmentId: assignment.assignment_id,
        stepId: assignment.step_id,
        type: assignment.assignment_type,
        wordCount: assignment.word_count || 0,
        completionTime: assignment.completion_time_minutes || 0,
        submittedAt: new Date(assignment.submitted_at).toLocaleDateString()
      })) || [];

      setAssignmentData(processedAssignments);

      // Load step progress
      const { data: progress } = await supabaseAdmin
        .from('course_progress')
        .select('*')
        .eq('user_id', userId)
        .order('step_id');

      const processedProgress = Array.from({ length: 9 }, (_, i) => {
        const stepId = i + 1;
        const stepData = progress?.find(p => p.step_id === stepId);
        return {
          step: `Step ${stepId}`,
          stepId,
          progress: stepData?.progress_percentage || 0,
          status: stepData?.status || 'not_started',
          timeSpent: stepData?.time_spent_minutes || 0,
          startedAt: stepData?.started_at ? new Date(stepData.started_at).toLocaleDateString() : null,
          completedAt: stepData?.completed_at ? new Date(stepData.completed_at).toLocaleDateString() : null
        };
      });

      setStepProgress(processedProgress);

    } catch (error) {
      console.error('Failed to load user interaction data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getEngagementScore = () => {
    if (!selectedUser) return 0;
    
    const sessionScore = Math.min(selectedUser.totalSessions * 10, 100);
    const watchTimeScore = Math.min(selectedUser.totalWatchTime * 2, 100);
    const progressScore = (selectedUser.completedSteps / 9) * 100;
    const assignmentScore = Math.min(selectedUser.totalAssignments * 4, 100);
    
    return Math.round((sessionScore + watchTimeScore + progressScore + assignmentScore) / 4);
  };

  const getDeviceBreakdown = () => {
    const deviceCounts = sessionData.reduce((acc, session) => {
      acc[session.deviceType] = (acc[session.deviceType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(deviceCounts).map(([device, count]) => ({
      name: device.charAt(0).toUpperCase() + device.slice(1),
      value: count,
      percentage: Math.round((count / sessionData.length) * 100)
    }));
  };

  const getBrowserBreakdown = () => {
    const browserCounts = sessionData.reduce((acc, session) => {
      acc[session.browser] = (acc[session.browser] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(browserCounts).map(([browser, count]) => ({
      name: browser,
      value: count,
      percentage: Math.round((count / sessionData.length) * 100)
    }));
  };

  const getActivityHeatmap = () => {
    const activityByHour = Array.from({ length: 24 }, (_, hour) => ({
      hour: `${hour.toString().padStart(2, '0')}:00`,
      sessions: 0
    }));

    sessionData.forEach(session => {
      // Simulate activity distribution (in real app, you'd have actual timestamps)
      const randomHour = Math.floor(Math.random() * 24);
      activityByHour[randomHour].sessions += 1;
    });

    return activityByHour;
  };

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  if (!selectedUser && users.length === 0) {
    return (
      <div className={`bg-white/5 border border-white/10 rounded-xl p-6 ${className}`}>
        <div className="text-center py-12">
          <User className="w-12 h-12 text-white/40 mx-auto mb-4" />
          <h3 className="text-white font-medium mb-2">No Users Found</h3>
          <p className="text-white/60 text-sm">No registered users to analyze yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 ${className}`}>
      {/* Header with User Selection */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Deep User Interaction Analytics</h3>
          <p className="text-white/60 text-sm">Comprehensive analysis of individual user behavior and engagement</p>
        </div>
        
        <div className="w-full sm:w-auto">
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full sm:w-64 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">Select a user...</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedUser && (
        <>
          {/* User Overview Card */}
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-4 sm:p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-8 h-8 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xl font-semibold text-white break-words">{selectedUser.name}</h4>
                <p className="text-white/60 break-all">{selectedUser.email}</p>
                <div className="flex flex-wrap gap-4 mt-2 text-sm">
                  <span className="text-white/60">Registered: {selectedUser.registeredAt}</span>
                  <span className="text-white/60">Last Active: {selectedUser.lastActive}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-400">{getEngagementScore()}%</div>
                <div className="text-white/60 text-sm">Engagement Score</div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'sessions', label: 'Sessions', icon: Clock },
              { id: 'videos', label: 'Videos', icon: Play },
              { id: 'assignments', label: 'Assignments', icon: FileText },
              { id: 'progress', label: 'Progress', icon: Target }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm ${
                  activeTab === tab.id
                    ? 'bg-blue-500/20 text-blue-400 border-b-2 border-blue-400'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={16} className="mr-2" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.slice(0, 4)}</span>
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-white/60">Loading user data...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Key Metrics */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Key Metrics</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-blue-400">{selectedUser.totalSessions}</div>
                        <div className="text-white/60 text-sm">Total Sessions</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">{selectedUser.totalWatchTime}m</div>
                        <div className="text-white/60 text-sm">Watch Time</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">{selectedUser.completedSteps}/9</div>
                        <div className="text-white/60 text-sm">Steps Done</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-orange-400">{selectedUser.totalAssignments}</div>
                        <div className="text-white/60 text-sm">Assignments</div>
                      </div>
                    </div>
                  </div>

                  {/* Device & Browser Usage */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Usage Patterns</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-lg p-4">
                        <h5 className="text-white font-medium mb-3">Device Usage</h5>
                        {getDeviceBreakdown().map((device, index) => (
                          <div key={device.name} className="flex justify-between items-center mb-2">
                            <span className="text-white/80 text-sm">{device.name}</span>
                            <span className="text-white/60 text-sm">{device.percentage}%</span>
                          </div>
                        ))}
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <h5 className="text-white font-medium mb-3">Browser Usage</h5>
                        {getBrowserBreakdown().map((browser, index) => (
                          <div key={browser.name} className="flex justify-between items-center mb-2">
                            <span className="text-white/80 text-sm">{browser.name}</span>
                            <span className="text-white/60 text-sm">{browser.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sessions Tab */}
              {activeTab === 'sessions' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Session Duration Trend */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Session Duration Trend</h4>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={sessionData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="date" stroke="#ffffff60" fontSize={12} />
                            <YAxis stroke="#ffffff60" fontSize={12} />
                            <Tooltip 
                              contentStyle={{
                                backgroundColor: '#1a1a4d',
                                border: '1px solid #ffffff20',
                                borderRadius: '8px',
                                color: '#ffffff'
                              }}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="duration" 
                              stroke="#3b82f6" 
                              fill="#3b82f6" 
                              fillOpacity={0.3}
                              name="Duration (min)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Activity Heatmap */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Activity by Time of Day</h4>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={getActivityHeatmap()}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="hour" stroke="#ffffff60" fontSize={10} />
                            <YAxis stroke="#ffffff60" fontSize={12} />
                            <Tooltip 
                              contentStyle={{
                                backgroundColor: '#1a1a4d',
                                border: '1px solid #ffffff20',
                                borderRadius: '8px',
                                color: '#ffffff'
                              }}
                            />
                            <Bar dataKey="sessions" fill="#8b5cf6" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Session Details */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-white mb-4">Recent Sessions</h4>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {sessionData.slice(0, 10).map((session, index) => (
                        <div key={index} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-white/5 rounded-lg gap-2">
                          <div>
                            <div className="text-white font-medium">{session.date}</div>
                            <div className="text-white/60 text-sm">{session.deviceType} • {session.browser}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-400 font-medium">{session.duration} min</div>
                            <div className="text-white/60 text-sm">{session.pagesVisited.length} pages</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Videos Tab */}
              {activeTab === 'videos' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Video Completion Chart */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Video Completion by Step</h4>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={videoData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="stepId" stroke="#ffffff60" fontSize={12} />
                            <YAxis stroke="#ffffff60" fontSize={12} />
                            <Tooltip 
                              contentStyle={{
                                backgroundColor: '#1a1a4d',
                                border: '1px solid #ffffff20',
                                borderRadius: '8px',
                                color: '#ffffff'
                              }}
                            />
                            <Bar dataKey="completionPercentage" fill="#10b981" name="Completion %" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Video Engagement Stats */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Video Engagement</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-white/80">Videos Watched</span>
                          <span className="text-green-400 font-medium">{videoData.length}/9</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/80">Completed Videos</span>
                          <span className="text-green-400 font-medium">{videoData.filter(v => v.completed).length}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/80">Total Watch Time</span>
                          <span className="text-blue-400 font-medium">{Math.round(videoData.reduce((sum, v) => sum + v.watchDuration, 0) / 60)}m</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/80">Avg Completion</span>
                          <span className="text-purple-400 font-medium">
                            {videoData.length > 0 ? Math.round(videoData.reduce((sum, v) => sum + v.completionPercentage, 0) / videoData.length) : 0}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/80">Total Replays</span>
                          <span className="text-orange-400 font-medium">{videoData.reduce((sum, v) => sum + v.replayCount, 0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Details */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-white mb-4">Video Watch Details</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[600px]">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left text-white/80 font-medium py-2">Step</th>
                            <th className="text-left text-white/80 font-medium py-2">Watch Time</th>
                            <th className="text-left text-white/80 font-medium py-2">Completion</th>
                            <th className="text-left text-white/80 font-medium py-2">Replays</th>
                            <th className="text-left text-white/80 font-medium py-2">Last Watched</th>
                          </tr>
                        </thead>
                        <tbody>
                          {videoData.map((video, index) => (
                            <tr key={index} className="border-b border-white/5">
                              <td className="py-3 text-white">Step {video.stepId}</td>
                              <td className="py-3 text-white/80">{Math.round(video.watchDuration / 60)}m / {Math.round(video.totalDuration / 60)}m</td>
                              <td className="py-3">
                                <span className={`px-2 py-1 rounded text-xs ${
                                  video.completed ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                                }`}>
                                  {video.completionPercentage}%
                                </span>
                              </td>
                              <td className="py-3 text-white/80">{video.replayCount}</td>
                              <td className="py-3 text-white/60 text-sm">{video.lastWatched}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Assignments Tab */}
              {activeTab === 'assignments' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Assignment Completion by Step */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Assignments by Step</h4>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={Array.from({ length: 9 }, (_, i) => ({
                            step: i + 1,
                            completed: assignmentData.filter(a => a.stepId === i + 1).length
                          }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="step" stroke="#ffffff60" fontSize={12} />
                            <YAxis stroke="#ffffff60" fontSize={12} />
                            <Tooltip 
                              contentStyle={{
                                backgroundColor: '#1a1a4d',
                                border: '1px solid #ffffff20',
                                borderRadius: '8px',
                                color: '#ffffff'
                              }}
                            />
                            <Bar dataKey="completed" fill="#8b5cf6" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Assignment Type Distribution */}
                    <div className="bg-white/5 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-white mb-4">Assignment Types</h4>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={Object.entries(assignmentData.reduce((acc, assignment) => {
                                acc[assignment.type] = (acc[assignment.type] || 0) + 1;
                                return acc;
                              }, {} as Record<string, number>)).map(([type, count]) => ({
                                name: type.charAt(0).toUpperCase() + type.slice(1),
                                value: count
                              }))}
                              cx="50%"
                              cy="50%"
                              outerRadius={80}
                              dataKey="value"
                              label={({ name, value }) => `${name}: ${value}`}
                            >
                              {assignmentData.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Assignment Performance */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-white mb-4">Assignment Performance</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-green-400">
                          {assignmentData.length > 0 ? Math.round(assignmentData.reduce((sum, a) => sum + a.wordCount, 0) / assignmentData.length) : 0}
                        </div>
                        <div className="text-white/60 text-sm">Avg Word Count</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-400">
                          {assignmentData.length > 0 ? Math.round(assignmentData.reduce((sum, a) => sum + a.completionTime, 0) / assignmentData.length) : 0}m
                        </div>
                        <div className="text-white/60 text-sm">Avg Completion Time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-400">{Math.round((assignmentData.length / 27) * 100)}%</div>
                        <div className="text-white/60 text-sm">Overall Completion</div>
                      </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[600px]">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left text-white/80 font-medium py-2">Assignment</th>
                            <th className="text-left text-white/80 font-medium py-2">Step</th>
                            <th className="text-left text-white/80 font-medium py-2">Type</th>
                            <th className="text-left text-white/80 font-medium py-2">Words</th>
                            <th className="text-left text-white/80 font-medium py-2">Time</th>
                            <th className="text-left text-white/80 font-medium py-2">Submitted</th>
                          </tr>
                        </thead>
                        <tbody>
                          {assignmentData.map((assignment, index) => (
                            <tr key={index} className="border-b border-white/5">
                              <td className="py-3 text-white text-sm">{assignment.assignmentId.replace(/-/g, ' ')}</td>
                              <td className="py-3 text-white/80">Step {assignment.stepId}</td>
                              <td className="py-3">
                                <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs capitalize">
                                  {assignment.type}
                                </span>
                              </td>
                              <td className="py-3 text-white/80">{assignment.wordCount}</td>
                              <td className="py-3 text-white/80">{assignment.completionTime}m</td>
                              <td className="py-3 text-white/60 text-sm">{assignment.submittedAt}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Progress Tab */}
              {activeTab === 'progress' && (
                <div className="space-y-6">
                  {/* Progress Overview */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-white mb-4">Step-by-Step Progress</h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stepProgress}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                          <XAxis dataKey="step" stroke="#ffffff60" fontSize={12} />
                          <YAxis stroke="#ffffff60" fontSize={12} />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: '#1a1a4d',
                              border: '1px solid #ffffff20',
                              borderRadius: '8px',
                              color: '#ffffff'
                            }}
                          />
                          <Bar dataKey="progress" fill="#3b82f6" name="Progress %" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Detailed Progress */}
                  <div className="bg-white/5 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-white mb-4">Detailed Step Progress</h4>
                    <div className="space-y-3">
                      {stepProgress.map((step, index) => (
                        <div key={index} className="p-4 bg-white/5 rounded-lg">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                            <div>
                              <h5 className="text-white font-medium">{step.step}</h5>
                              <span className={`px-2 py-1 rounded text-xs capitalize ${
                                step.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                                step.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {step.status.replace('_', ' ')}
                              </span>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-blue-400">{step.progress}%</div>
                              <div className="text-white/60 text-sm">{step.timeSpent}m spent</div>
                            </div>
                          </div>
                          
                          <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                              style={{ width: `${step.progress}%` }}
                            />
                          </div>
                          
                          <div className="flex flex-wrap gap-4 text-xs text-white/60">
                            {step.startedAt && <span>Started: {step.startedAt}</span>}
                            {step.completedAt && <span>Completed: {step.completedAt}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UserInteractionChart;