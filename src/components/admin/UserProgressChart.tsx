import React from 'react';
import { useState, useEffect } from 'react';
import { supabaseAdmin } from '../../lib/supabase';
import { BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UserProgressChartProps {
  timeRange: string;
}

const UserProgressChart: React.FC<UserProgressChartProps> = ({ timeRange }) => {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProgressData();
  }, [timeRange]);

  const loadProgressData = async () => {
    try {
      setIsLoading(true);

      // Get total users count
      const { count: totalUsers } = await supabaseAdmin
        .from('users')
        .select('*', { count: 'exact', head: true });

      // Get progress data for all steps
      const progressData = [];
      
      for (let stepId = 1; stepId <= 9; stepId++) {
        const { data: stepProgress } = await supabaseAdmin
          .from('course_progress')
          .select('status')
          .eq('step_id', stepId);

        const completed = stepProgress?.filter(p => p.status === 'completed').length || 0;
        const inProgress = stepProgress?.filter(p => p.status === 'in_progress').length || 0;
        const notStarted = (totalUsers || 0) - completed - inProgress;

        progressData.push({
          step: `Step ${stepId}`,
          completed,
          inProgress,
          notStarted: Math.max(0, notStarted)
        });
      }

      setData(progressData);
    } catch (error) {
      console.error('Failed to load progress data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Course Progress by Step</h3>
          <p className="text-white/60 text-sm">User completion rates across all 9 steps</p>
        </div>
        <BarChart3 className="w-6 h-6 text-blue-400" />
      </div>
      
      {isLoading ? (
        <div className="h-80 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis 
              dataKey="step" 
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
            <Bar dataKey="completed" stackId="a" fill="#10b981" name="Completed" />
            <Bar dataKey="inProgress" stackId="a" fill="#3b82f6" name="In Progress" />
            <Bar dataKey="notStarted" stackId="a" fill="#6b7280" name="Not Started" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      )}
      
      <div className="flex justify-center mt-4 space-x-6">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
          <span className="text-white/60 text-sm">Completed</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-white/60 text-sm">In Progress</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
          <span className="text-white/60 text-sm">Not Started</span>
        </div>
      </div>
    </div>
  );
};

export default UserProgressChart;