import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
  Dumbbell,
  Utensils,
  Target,
  User,
  HeartPulse,
  Activity
} from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [formData, setFormData] = useState({
    // Step 1: Basic
    age: 24,
    gender: 'Male',
    height: 175,
    weight: 70,

    // Step 2: Goal
    goal_type: 'Muscle Gain',
    target_weight: 75,

    // Step 3: Activity
    activity_level: 'Moderately Active',

    // Step 4: Dietary
    dietary_preference: 'Vegetarian',
    allergies: ['Peanuts'],
    dislikes: ['Brinjal'],
    preferred_cuisines: ['Indian'],
    meals_per_day: 5,

    // Step 5: Fitness
    fitness_experience: 'Intermediate',
    workout_location: 'Gym',
    available_equipment: ['Dumbbells', 'Barbell'],
    workout_days_per_week: 4,
    workout_duration_mins: 45,

    // Step 6: Lifestyle
    sleep_hours: 7.5,
    water_intake_liters: 3.0,
    preferred_workout_time: 'Morning',

    // Step 7: Constraints
    health_constraints: 'None'
  });

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 7));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setError('');
    setSubmitting(true);
    try {
      await API.post('/profile/onboarding', formData);
      await refreshUser();
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit onboarding profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 flex flex-col justify-center items-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-10">
        {/* Header & Step Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                {step}/7
              </div>
              <span className="font-bold text-slate-800 text-sm">Profile Setup Wizard</span>
            </div>
            <span className="text-xs font-semibold text-slate-400">NutriFit AI Engine</span>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${(step / 7) * 100}%` }}
            ></div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
            {error}
          </div>
        )}

        {/* Step 1: Basic Profile */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Basic Profile Information</h2>
              <p className="text-slate-500 text-sm mt-1">Used to compute your baseline metabolic rate (BMR).</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Age (Years)</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 20 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) || 170 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 70 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Goal Selection */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Primary Goal Selection</h2>
              <p className="text-slate-500 text-sm mt-1">Determines your caloric surplus/deficit & macronutrient split.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Weight Loss',
                'Weight Gain',
                'Muscle Gain',
                'General Fitness',
                'Maintenance',
                'Endurance'
              ].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setFormData({ ...formData, goal_type: g })}
                  className={`p-4 rounded-xl border text-left font-semibold text-sm transition-all flex items-center justify-between ${
                    formData.goal_type === g
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span>{g}</span>
                  {formData.goal_type === g && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Target Weight (kg) - Optional</label>
              <input
                type="number"
                step="0.1"
                value={formData.target_weight || ''}
                onChange={(e) => setFormData({ ...formData, target_weight: parseFloat(e.target.value) || null })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>
        )}

        {/* Step 3: Activity Level */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Activity Level</h2>
              <p className="text-slate-500 text-sm mt-1">Scales your Total Daily Energy Expenditure (TDEE).</p>
            </div>

            <div className="space-y-3">
              {[
                { name: 'Sedentary', desc: 'Little or no daily exercise, desk job (1.2x multiplier)' },
                { name: 'Lightly Active', desc: 'Light exercise 1-3 days/week (1.375x multiplier)' },
                { name: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week (1.55x multiplier)' },
                { name: 'Very Active', desc: 'Hard exercise 6-7 days/week (1.725x multiplier)' },
              ].map((act) => (
                <button
                  key={act.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, activity_level: act.name })}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    formData.activity_level === act.name
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <p className="font-bold text-sm">{act.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{act.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Dietary Preferences */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Dietary Preferences</h2>
              <p className="text-slate-500 text-sm mt-1">Filters meal generation according to diet type & allergies.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Diet Type</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Vegetarian', 'Vegan', 'Eggetarian', 'Non-Vegetarian'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setFormData({ ...formData, dietary_preference: d })}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold transition-all ${
                      formData.dietary_preference === d
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Food Allergies (Comma separated)</label>
                <input
                  type="text"
                  value={formData.allergies.join(', ')}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value.split(',').map((s) => s.trim()) })}
                  placeholder="Peanuts, Shellfish, Lactose"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Food Dislikes (Comma separated)</label>
                <input
                  type="text"
                  value={formData.dislikes.join(', ')}
                  onChange={(e) => setFormData({ ...formData, dislikes: e.target.value.split(',').map((s) => s.trim()) })}
                  placeholder="Brinjal, Bitter gourd"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Fitness Experience */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Fitness Profile</h2>
              <p className="text-slate-500 text-sm mt-1">Generates custom weekly workout routines.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setFormData({ ...formData, fitness_experience: lvl })}
                  className={`p-3 rounded-xl border text-center font-bold text-sm ${
                    formData.fitness_experience === lvl
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Workout Location</label>
              <div className="grid grid-cols-3 gap-3">
                {['Home', 'Gym', 'Outdoor'].map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setFormData({ ...formData, workout_location: loc })}
                    className={`p-3 rounded-xl border text-center font-bold text-xs ${
                      formData.workout_location === loc
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Days / Week</label>
                <input
                  type="number"
                  min="3"
                  max="6"
                  value={formData.workout_days_per_week}
                  onChange={(e) => setFormData({ ...formData, workout_days_per_week: parseInt(e.target.value) || 4 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Duration (Mins)</label>
                <input
                  type="number"
                  value={formData.workout_duration_mins}
                  onChange={(e) => setFormData({ ...formData, workout_duration_mins: parseInt(e.target.value) || 45 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 6: Lifestyle */}
        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Lifestyle & Habits</h2>
              <p className="text-slate-500 text-sm mt-1">Analyzes sleep and hydration metrics.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Sleep Duration (Hours/Night)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.sleep_hours}
                  onChange={(e) => setFormData({ ...formData, sleep_hours: parseFloat(e.target.value) || 7.5 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Target Water Intake (Liters/Day)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.water_intake_liters}
                  onChange={(e) => setFormData({ ...formData, water_intake_liters: parseFloat(e.target.value) || 3.0 })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 7: Health Constraints & Medical Disclaimer */}
        {step === 7 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Health Constraints & Review</h2>
              <p className="text-slate-500 text-sm mt-1">Final step before AI recommendation generation.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Health Constraints / Injuries</label>
              <textarea
                rows={3}
                value={formData.health_constraints}
                onChange={(e) => setFormData({ ...formData, health_constraints: e.target.value })}
                placeholder="e.g. Mild knee soreness, none, etc."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            {/* Mandated Medical Disclaimer Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-amber-800">
                <ShieldAlert className="w-5 h-5 text-amber-600" />
                <span>Important Capstone & Medical Disclaimer</span>
              </div>
              <p className="text-xs text-amber-700 leading-relaxed">
                The NutriFit AI system provides general wellness, nutrition, and exercise recommendations generated by artificial intelligence algorithms. It is not intended to diagnose diseases, prescribe treatments, or substitute professional medical advice from a licensed physician or registered dietitian.
              </p>
            </div>
          </div>
        )}

        {/* Step Controls */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-sm text-slate-700 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : <div></div>}

          {step < 7 ? (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md flex items-center gap-2 ml-auto"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:opacity-95 text-white font-bold text-sm shadow-lg flex items-center gap-2 ml-auto"
            >
              {submitting ? 'Generating AI Plans...' : 'Generate My Plans'}
              <Sparkles className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
