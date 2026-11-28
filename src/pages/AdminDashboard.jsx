import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Users, Activity, Layers, Utensils, Dumbbell, ShieldCheck, RefreshCw, LogOut } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await API.get('/admin/stats');
      setStats(res.data);
    } catch (err) {
      console.error(err);
      navigate('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleAdminLogout = () => {
    localStorage.removeItem('nutrifit_token');
    localStorage.removeItem('nutrifit_user');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
      </div>
    );
  }

  const PIE_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 sm:p-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Platform Control</h1>
            <p className="text-xs text-slate-400">NutriFit AI Real-Time System Analytics</p>
          </div>
        </div>

        <button
          onClick={handleAdminLogout}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 flex items-center gap-2 border border-slate-700"
        >
          <LogOut className="w-4 h-4" />
          Logout Admin
        </button>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
          <span className="text-xs font-semibold text-slate-400 uppercase block">Total Users</span>
          <span className="text-3xl font-extrabold text-white mt-1 block">{stats?.total_users}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
          <span className="text-xs font-semibold text-slate-400 uppercase block">Active Users (7d)</span>
          <span className="text-3xl font-extrabold text-emerald-400 mt-1 block">{stats?.active_users_7d}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
          <span className="text-xs font-semibold text-slate-400 uppercase block">Generated Plans</span>
          <span className="text-3xl font-extrabold text-indigo-400 mt-1 block">{stats?.total_plans_generated}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
          <span className="text-xs font-semibold text-slate-400 uppercase block">Meal Logs</span>
          <span className="text-3xl font-extrabold text-amber-400 mt-1 block">{stats?.total_meal_logs}</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
          <span className="text-xs font-semibold text-slate-400 uppercase block">Workout Logs</span>
          <span className="text-3xl font-extrabold text-purple-400 mt-1 block">{stats?.total_workout_logs}</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Growth Line Chart */}
        <div className="p-6 rounded-3xl bg-slate-800 border border-slate-700 space-y-4">
          <h3 className="font-bold text-white text-base">Cumulative User Growth</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.user_growth || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #475569', color: '#fff' }} />
                <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goal Distribution Pie Chart */}
        <div className="p-6 rounded-3xl bg-slate-800 border border-slate-700 space-y-4">
          <h3 className="font-bold text-white text-base">User Goal Distribution</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.goal_distribution || []}
                  dataKey="count"
                  nameKey="goal"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ goal, count }) => `${goal}: ${count}`}
                >
                  {(stats?.goal_distribution || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #475569', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
