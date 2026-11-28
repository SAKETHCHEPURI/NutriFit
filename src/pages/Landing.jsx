import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Activity,
  Utensils,
  Dumbbell,
  LineChart,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
  Sliders
} from 'lucide-react';

export default function Landing() {
  const { loginDemoUser } = useAuth();
  const navigate = useNavigate();

  const handleDemoClick = async () => {
    try {
      await loginDemoUser();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-slate-900">NutriFit <span className="text-indigo-600">AI</span></span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleDemoClick}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors"
            >
              <Zap className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              Demo Mode
            </button>
            <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-100 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-indigo-50/30 to-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-800 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI-Driven Capstone Project System</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
            Your Personalized <span className="gradient-text">Nutrition & Fitness Journey</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            AI-powered nutrition and fitness recommendations tailored to your goals, lifestyle, dietary preferences, and real-time progress tracking.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button
              onClick={handleDemoClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-200 shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Zap className="w-5 h-5 text-emerald-500 fill-emerald-500" />
              Instant Capstone Demo
            </button>
          </div>

          {/* SaaS Preview Card */}
          <div className="mt-14 max-w-5xl mx-auto rounded-2xl bg-white p-4 sm:p-6 shadow-2xl border border-slate-200/80 glass-card">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
              <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <p className="text-xs font-medium text-indigo-600 uppercase">Target Caloric Intake</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">2,350 <span className="text-sm font-normal text-slate-500">kcal/day</span></p>
                <p className="text-xs text-indigo-700 mt-2">Mifflin-St Jeor AI Engine</p>
              </div>
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <p className="text-xs font-medium text-emerald-600 uppercase">Daily Protein Target</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">165g <span className="text-sm font-normal text-slate-500">protein</span></p>
                <p className="text-xs text-emerald-700 mt-2">Goal: Muscle Gain</p>
              </div>
              <div className="p-4 bg-purple-50/50 rounded-xl border border-purple-100">
                <p className="text-xs font-medium text-purple-600 uppercase">Weekly Workout Split</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">4 Days <span className="text-sm font-normal text-slate-500">/ week</span></p>
                <p className="text-xs text-purple-700 mt-2">Gym Strength Split</p>
              </div>
              <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <p className="text-xs font-medium text-amber-600 uppercase">Adaptive AI Feedback</p>
                <p className="text-sm font-semibold text-slate-800 mt-1 leading-snug">Plan optimized based on adherence logs</p>
                <p className="text-xs text-amber-700 mt-1">Real-time analysis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How NutriFit AI Works</h2>
            <p className="text-slate-600 mt-3">An end-to-end intelligent pipeline connecting user profile analysis to adaptive recommendations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'User Onboarding', desc: 'Collect age, weight, goal, activity level, dietary preferences, and equipment.', icon: Sliders },
              { step: '02', title: 'AI Processing', desc: 'Compute exact BMR, TDEE, macro split, water needs, and exercise routines.', icon: BrainCircuit },
              { step: '03', title: 'Personalized Plans', desc: 'Receive structured 5-meal daily plans with alternatives and weekly workout schedules.', icon: Utensils },
              { step: '04', title: 'Adaptive Loop', desc: 'Log daily food and workouts. The system dynamically updates recommendations.', icon: Activity },
            ].map((st, idx) => {
              const Icon = st.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group hover:shadow-lg transition-all">
                  <span className="text-3xl font-extrabold text-indigo-200 group-hover:text-indigo-400 transition-colors">{st.step}</span>
                  <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center my-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900">{st.title}</h3>
                  <p className="text-sm text-slate-600 mt-2">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Comprehensive AI Health Suite</h2>
            <p className="text-slate-600 mt-3">Everything required for a modern personalized health ecosystem in one platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-slate-900">Personalized Nutrition</h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                Respects vegetarian, vegan, eggetarian, or non-veg preferences, food allergies, and dislikes with instant alternative meal options.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-slate-900">AI Fitness Planning</h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                Custom workout splits according to fitness experience (Beginner to Advanced), location (Home/Gym/Outdoor), and available equipment.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-slate-900">Adaptive Progress Feedback</h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                Analyzes weight trends and adherence rates to automatically suggest plan adjustments, calorie tweaks, or workout schedule changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="font-semibold text-slate-800">NutriFit AI Project</span> — B.Tech CSE Capstone Implementation
          </div>
          <p>© 2026 NutriFit AI. Educational Wellness Platform.</p>
        </div>
      </footer>
    </div>
  );
}
