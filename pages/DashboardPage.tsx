
import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../services/api';
import { BlockedLink, PieChartData, BarChartData } from '../types';
import { MOCK_PIE_CHART_DATA, MOCK_BAR_CHART_DATA } from '../constants';
import Card from '../components/Card';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const TimeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1.5 text-gray-500"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [blockedLinks, setBlockedLinks] = useState<BlockedLink[]>([]);
  const [safeMode, setSafeMode] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const links = await api.getBlockedHistory();
      setBlockedLinks(links);
      setLoading(false);
    };
    fetchData();
  }, []);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 mt-1">Here's an overview of the recent activity.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 p-6 flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-bold mb-4">Protection Status</h2>
                <p className="text-gray-600 mb-6">Enable or disable real-time protection across all connected devices.</p>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg" style={{ background: safeMode ? 'rgba(52, 211, 153, 0.1)' : 'rgba(239, 68, 68, 0.1)' }}>
                <span className={`font-bold ${safeMode ? 'text-green-600' : 'text-red-600'}`}>
                    {safeMode ? 'Safe Mode is ON' : 'Safe Mode is OFF'}
                </span>
                <button onClick={() => setSafeMode(!safeMode)} className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${safeMode ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${safeMode ? 'translate-x-5' : 'translate-x-0'}`}/>
                </button>
            </div>
        </Card>

        <Card className="md:col-span-2 p-6">
          <h2 className="text-xl font-bold mb-4">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MOCK_BAR_CHART_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{fill: '#6b7280', fontSize: 12}}/>
              <YAxis tick={{fill: '#6b7280', fontSize: 12}}/>
              <Tooltip cursor={{fill: 'rgba(243, 244, 246, 0.5)'}} />
              <Legend />
              <Bar dataKey="blocked" fill="#3b82f6" name="Blocked Attempts" barSize={20} radius={[4, 4, 0, 0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card className="md:col-span-2 p-6">
          <h2 className="text-xl font-bold mb-4">Recent Blocked Activity</h2>
          {loading ? <p>Loading history...</p> :
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {blockedLinks.slice(0, 5).map(link => (
                    <tr key={link.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-xs">{link.url}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{link.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center"><TimeIcon />{formatTimeAgo(link.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          }
        </Card>
        
        <Card className="md:col-span-1 p-6">
            <h2 className="text-xl font-bold mb-4">Blocked Content by Category</h2>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={MOCK_PIE_CHART_DATA}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {MOCK_PIE_CHART_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
