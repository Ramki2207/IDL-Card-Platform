import React from 'react';
import { useState, useEffect } from 'react';
import { supabaseAdmin } from '../../lib/supabase';
import { Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface EngagementChartProps {
  timeRange: string;
}

const EngagementChart: React.FC<EngagementChartProps> = ({ timeRange }) => {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEngagementData();
  }, [timeRange]);

  const loadEngagementData = async () => {
    try {
      setIsLoading(true);

      // Calculate date range
      const now = new Date();
      const daysBack = timeRange === '24h' ? 1 : timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      const startDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000));

      // Get daily engagement data
      const engagementData = [];
      
      for (let i = daysBack - 1; i >= 0; i--) {
        const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
        const nextDate = new Date(date.getTime() + (24 * 60 * 60 * 1000));
        
        // Get sessions for this day
        const { data: sessionsData } = await supabaseAdmin
          .from('user_sessions')
          .select('duration_minutes')
          .gte('created_at', date.toISOString())
          .lt('created_at', nextDate.toISOString());

        // Get new users for this day
        const { count: newUsers } = await supabaseAdmin
          .from('users')
          .select('*', { count: 'exact', head: true })
          .gte('created_at', date.toISOString())
          .lt('created_at', nextDate.toISOString());

        const sessions = sessionsData?.length || 0;
        const avgDuration = sessionsData && sessionsData.length > 0
          ? sessionsData.reduce((sum, s) => sum + (s.duration_minutes || 0), 0) / sessionsData.length
          : 0;

        engagementData.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          sessions,
          avgDuration: Math.round(avgDuration * 10) / 10,
          newUsers: newUsers || 0
        });
      }

      setData(engagementData);
    } catch (error) {
      console.error('Failed to load engagement data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">User Engagement Trends</h3>
          <p className="text-white/60 text-sm">Daily sessions and average duration</p>
        </div>
        <Activity className="w-6 h-6 text-purple-400" />
      </div>
      
      {isLoading ? (
        <div className="h-80 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
        </div>
      ) : (
        <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis 
              dataKey="date" 
              stroke="#ffffff60"
              fontSize={12}
            />
            <YAxis 
              stroke="#ffffff60"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1a1a4d',
                border: '1px solid #ffffff20',
                borderRadius: '8px',
                color: '#ffffff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="sessions" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              name="Daily Sessions"
            />
            <Line 
              type="monotone" 
              dataKey="avgDuration" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
              name="Avg Duration (min)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      )}
      
      <div className="flex justify-center mt-4 space-x-6">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-white/60 text-sm">Daily Sessions</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
          <span className="text-white/60 text-sm">Avg Duration (min)</span>
        </div>
      </div>
    </div>
  );
};

export default EngagementChart;