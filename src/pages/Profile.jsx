import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { User, Scale, Activity, Utensils, Dumbbell, Save, CheckCircle2, RefreshCw } from 'lucide-react';

export default function Profile() {
  const { refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await API.get('/profile');
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const res = await API.put('/profile', {
        full_name: profile.full_name,
        age: profile.age,
        gender: profile.gender,
        height: profile.height,
        weight: profile.weight,
        goal_type: profile.goal_type,
        activity_level: profile.activity_level,
        dietary_preference: profile.dietary_preference,
        fitness_experience: profile.fitness_experience,
        workout_location: profile.workout_location,
        workout_days_per_week: profile.workout_days_per_week,
        sleep_hours: profile.sleep_hours,
        water_intake_liters: profile.water_intake_liters
      });
      setProfile(res.data);
      await refreshUser();
      setMessage('Profile & AI targets updated successfully!');
      setEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
            {profile?.full_name ? profile.full_name[0] : 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{profile?.full_name}</h1>
            <p className="text-sm text-slate-500">{profile?.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
                {profile?.goal_type}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                BMI {profile?.bmi} ({profile?.bmi_category})
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setEditing(!editing)}
          className="px-5 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-50"
        >
          {editing ? 'Cancel Editing' : 'Edit Profile'}
        </button>
      </div>

      {message && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{message}</span>
        </div>
      )}

      {/* Main Form/Grid */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Personal & Physical Metrics</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
            <input
              type="text"
              disabled={!editing}
              value={profile?.full_name || ''}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Age (Years)</label>
            <input
              type="number"
              disabled={!editing}
              value={profile?.age || 20}
              onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 20 })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Gender</label>
            <input
              type="text"
              disabled={!editing}
              value={profile?.gender || ''}
              onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Height (cm)</label>
            <input
              type="number"
              disabled={!editing}
              value={profile?.height || 170}
              onChange={(e) => setProfile({ ...profile, height: parseFloat(e.target.value) || 170 })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              disabled={!editing}
              value={profile?.weight || 70}
              onChange={(e) => setProfile({ ...profile, weight: parseFloat(e.target.value) || 70 })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Auto Calculated BMI</label>
            <div className="px-4 py-2.5 rounded-xl bg-slate-100 font-bold text-sm text-slate-800">
              {profile?.bmi} ({profile?.bmi_category})
            </div>
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 pt-4">Lifestyle & Fitness Parameters</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Primary Goal</label>
            <select
              disabled={!editing}
              value={profile?.goal_type}
              onChange={(e) => setProfile({ ...profile, goal_type: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600 bg-white"
            >
              {['Weight Loss', 'Weight Gain', 'Muscle Gain', 'General Fitness', 'Maintenance', 'Endurance'].map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Activity Level</label>
            <select
              disabled={!editing}
              value={profile?.activity_level}
              onChange={(e) => setProfile({ ...profile, activity_level: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600 bg-white"
            >
              {['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active'].map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Dietary Preference</label>
            <select
              disabled={!editing}
              value={profile?.dietary_preference}
              onChange={(e) => setProfile({ ...profile, dietary_preference: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600 bg-white"
            >
              {['Vegetarian', 'Vegan', 'Eggetarian', 'Non-Vegetarian'].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Fitness Experience</label>
            <select
              disabled={!editing}
              value={profile?.fitness_experience}
              onChange={(e) => setProfile({ ...profile, fitness_experience: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600 bg-white"
            >
              {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Workout Days / Week</label>
            <input
              type="number"
              disabled={!editing}
              value={profile?.workout_days_per_week || 4}
              onChange={(e) => setProfile({ ...profile, workout_days_per_week: parseInt(e.target.value) || 4 })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Water Target (L/Day)</label>
            <input
              type="number"
              step="0.1"
              disabled={!editing}
              value={profile?.water_intake_liters || 3.0}
              onChange={(e) => setProfile({ ...profile, water_intake_liters: parseFloat(e.target.value) || 3.0 })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm disabled:bg-slate-50 disabled:text-slate-600"
            />
          </div>
        </div>

        {editing && (
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Updating Plan & Targets...' : 'Save Profile Changes'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
