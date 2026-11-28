import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  Flame,
  Dumbbell,
  Droplets,
  Scale,
  Target,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  RefreshCw,
  Utensils
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState(null);
  const [todayNutrition, setTodayNutrition] = useState(null);
  const [todayFitness, setTodayFitness] = useState(null);
  const [progressSummary, setProgressSummary] = useState(null);
  const [adaptiveRec, setAdaptiveRec] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [pRes, nRes, fRes, prRes] = await Promise.all([
        API.get('/profile'),
        API.get('/nutrition/today'),
        API.get('/fitness/today'),
        API.get('/progress/summary')
      ]);

      setProfileData(pRes.data);
      setTodayNutrition(nRes.data);
      setTodayFitness(fRes.data);
      setProgressSummary(prRes.data);

      // Fetch latest adaptive rec
      try {
        const adRes = await API.post('/ai/adaptive');
        setAdaptiveRec(adRes.data);
      } catch (err) {
        console.error("Adaptive fetch error", err);
      }
    } catch (err) {
      console.error("Failed to load dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
          <p className="text-sm font-semibold text-slate-600">Loading your AI Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 p-6 sm:p-8 rounded-3xl text-white shadow-xl">
        <div>
          <span className="px-3 py-1 bg-white/10 text-emerald-300 text-xs font-semibold rounded-full border border-white/10">
            {profileData?.goal_type || 'Wellness Journey'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
            Good day, {user?.full_name?.split(' ')[0] || 'Member'} 👋
          </h1>
          <p className="text-indigo-200 text-sm mt-1 max-w-xl">
            Your personalized AI ecosystem is active. Daily calories target: <span className="font-bold text-white">{todayNutrition?.targets?.calories || 2000} kcal</span>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/ai-assistant"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-95 text-white font-bold text-sm shadow-md flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            AI Assistant
          </Link>
        </div>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Weight & BMI Card */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase text-slate-500">Weight & BMI</span>
            <Scale className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {profileData?.weight} <span className="text-sm font-normal text-slate-500">kg</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
              <span>BMI: <strong className="text-slate-800">{profileData?.bmi}</strong></span>
              <span className="px-2 py-0.5 bg-slate-100 rounded text-indigo-700 font-medium">
                {profileData?.bmi_category}
              </span>
            </div>
          </div>
        </div>

        {/* Calories Progress Card */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase text-slate-500">Calories Budget</span>
            <Flame className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {todayNutrition?.consumed?.calories || 0} <span className="text-sm font-normal text-slate-500">/ {todayNutrition?.targets?.calories} kcal</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${todayNutrition?.progress_pct?.calories || 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Protein Target Card */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase text-slate-500">Protein Intake</span>
            <Utensils className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {todayNutrition?.consumed?.protein || 0}g <span className="text-sm font-normal text-slate-500">/ {todayNutrition?.targets?.protein}g</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${todayNutrition?.progress_pct?.protein || 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Water Target Card */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase text-slate-500">Daily Water</span>
            <Droplets className="w-5 h-5 text-blue-500" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {todayNutrition?.consumed?.water_l || 0}L <span className="text-sm font-normal text-slate-500">/ {todayNutrition?.targets?.water_l}L</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${todayNutrition?.progress_pct?.water || 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2/3): Today's Plan & Visualizations */}
        <div className="lg:col-span-2 space-y-8">
          {/* Today's Workout Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Today's Workout Plan</h3>
                  <p className="text-xs text-slate-500">{todayFitness?.day_of_week} Session</p>
                </div>
              </div>
              <Link to="/fitness" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                View Routine <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {todayFitness?.today_exercise ? (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 font-semibold text-xs rounded-full">
                    {todayFitness.today_exercise.focus_area}
                  </span>
                  <h4 className="font-bold text-slate-900 text-lg mt-2">{todayFitness.today_exercise.exercise_name}</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    {todayFitness.today_exercise.sets} Sets × {todayFitness.today_exercise.reps} • Target: {todayFitness.today_exercise.target_muscle}
                  </p>
                </div>

                <Link
                  to="/fitness"
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 ${
                    todayFitness?.is_completed
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {todayFitness?.is_completed ? 'Session Logged' : 'Log Workout'}
                </Link>
              </div>
            ) : (
              <p className="text-sm text-slate-500 italic">No exercise scheduled for today. Rest and recover!</p>
            )}
          </div>

          {/* Weight Progress Chart */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Weight Progress Trend</h3>
                <p className="text-xs text-slate-500">Recorded history vs target objective</p>
              </div>
              <Link to="/progress" className="text-xs font-bold text-indigo-600 hover:underline">
                Full Analytics
              </Link>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressSummary?.recent_logs || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Line type="monotone" dataKey="weight" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column (1/3): Adaptive AI Recommendations */}
        <div className="space-y-6">
          {/* Adaptive AI Insights Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-indigo-50 to-white border border-indigo-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Adaptive AI Recommendation</h3>
                <p className="text-xs text-slate-500">Real-time progress analysis</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-indigo-100/80 shadow-sm text-xs text-slate-700 space-y-3">
              <p className="font-semibold text-slate-900 leading-snug">{adaptiveRec?.summary || 'Analyzing historical logs...'}</p>

              {adaptiveRec?.nutrition_adjustments?.length > 0 && (
                <div className="space-y-1">
                  <span className="font-bold text-emerald-700 uppercase">Nutrition Adjustment:</span>
                  <p className="text-slate-600">{adaptiveRec.nutrition_adjustments[0]}</p>
                </div>
              )}

              {adaptiveRec?.fitness_adjustments?.length > 0 && (
                <div className="space-y-1">
                  <span className="font-bold text-indigo-700 uppercase">Fitness Suggestion:</span>
                  <p className="text-slate-600">{adaptiveRec.fitness_adjustments[0]}</p>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 italic">
                Reason: {adaptiveRec?.reason}
              </div>
            </div>
          </div>

          {/* Adherence Overview */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base">7-Day Adherence Rates</h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Nutrition Goal Adherence</span>
                  <span className="text-emerald-600 font-bold">{progressSummary?.nutrition_adherence_pct || 0}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${progressSummary?.nutrition_adherence_pct || 0}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Workout Schedule Adherence</span>
                  <span className="text-indigo-600 font-bold">{progressSummary?.workout_adherence_pct || 0}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600" style={{ width: `${progressSummary?.workout_adherence_pct || 0}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">Water Target Adherence</span>
                  <span className="text-blue-600 font-bold">{progressSummary?.water_adherence_pct || 0}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${progressSummary?.water_adherence_pct || 0}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
