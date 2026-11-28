import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Utensils, Flame, RefreshCw, Plus, ArrowRightLeft, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function Nutrition() {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState(null);
  const [todayData, setTodayData] = useState(null);
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [submittingLog, setSubmittingLog] = useState(false);

  const [newLog, setNewLog] = useState({
    meal_type: 'Breakfast',
    food_name: '',
    calories: 250,
    protein: 15,
    carbs: 30,
    fat: 8,
    water_ml: 0
  });

  const fetchNutritionData = async () => {
    setLoading(true);
    try {
      const [pRes, tRes] = await Promise.all([
        API.get('/nutrition/plan'),
        API.get('/nutrition/today')
      ]);
      setPlan(pRes.data);
      setTodayData(tRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNutritionData();
  }, []);

  const handleSwapMeal = async (mealId, altIndex) => {
    try {
      await API.post(`/nutrition/swap-meal?meal_id=${mealId}&alt_index=${altIndex}`);
      fetchNutritionData();
    } catch (err) {
      console.error("Swap error", err);
    }
  };

  const handleCreateLog = async (e) => {
    e.preventDefault();
    setSubmittingLog(true);
    try {
      await API.post('/nutrition/log', newLog);
      setLogModalOpen(false);
      setNewLog({ meal_type: 'Breakfast', food_name: '', calories: 250, protein: 15, carbs: 30, fat: 8, water_ml: 0 });
      fetchNutritionData();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingLog(false);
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
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Personalized Nutrition Plan</h1>
          <p className="text-sm text-slate-500 mt-1">Structured 5-meal daily plan tailored to your macro goals</p>
        </div>
        <button
          onClick={() => setLogModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Log Consumed Meal
        </button>
      </div>

      {/* Targets & Progress Bars */}
      <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Today's Nutrition Progress</h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Calories Budget</span>
              <span className="text-amber-600 font-bold">{todayData?.consumed?.calories} / {todayData?.targets?.calories} kcal</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${todayData?.progress_pct?.calories}%` }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Protein Target</span>
              <span className="text-emerald-600 font-bold">{todayData?.consumed?.protein} / {todayData?.targets?.protein} g</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${todayData?.progress_pct?.protein}%` }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Carbs Target</span>
              <span className="text-indigo-600 font-bold">{todayData?.consumed?.carbs} / {todayData?.targets?.carbs} g</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Fats Target</span>
              <span className="text-purple-600 font-bold">{todayData?.consumed?.fat} / {todayData?.targets?.fat} g</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Meal Structure List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Recommended Daily Meals</h2>

        <div className="space-y-4">
          {plan?.meals?.map((meal) => (
            <div key={meal.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 font-bold text-xs rounded-full uppercase">
                    {meal.meal_type}
                  </span>
                  <h3 className="font-bold text-slate-900 text-lg">{meal.food_name}</h3>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Portion: <strong className="text-slate-800">{meal.serving_size}</strong>
                </div>
              </div>

              {/* Meal Macros */}
              <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center bg-slate-50 p-3 rounded-2xl">
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Calories</span>
                  <span className="text-sm font-bold text-slate-800">{meal.calories} kcal</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Protein</span>
                  <span className="text-sm font-bold text-emerald-600">{meal.protein}g</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Carbs</span>
                  <span className="text-sm font-bold text-indigo-600">{meal.carbs}g</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-semibold uppercase">Fat</span>
                  <span className="text-sm font-bold text-amber-600">{meal.fat}g</span>
                </div>
              </div>

              {/* Meal Alternatives Picker */}
              {meal.alternatives?.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-500 uppercase block mb-2">Alternative Options Available:</span>
                  <div className="flex flex-wrap gap-2">
                    {meal.alternatives.map((alt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSwapMeal(meal.id, idx)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-semibold border border-slate-200 transition-colors flex items-center gap-1.5"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-500" />
                        Replace with {alt.food_name} ({alt.calories} kcal)
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Log Meal Modal */}
      {logModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">Log Consumed Food</h3>

            <form onSubmit={handleCreateLog} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Meal Category</label>
                <select
                  value={newLog.meal_type}
                  onChange={(e) => setNewLog({ ...newLog, meal_type: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Mid-Morning Snack">Mid-Morning Snack</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Evening Snack">Evening Snack</option>
                  <option value="Dinner">Dinner</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Food Item Name</label>
                <input
                  type="text"
                  required
                  value={newLog.food_name}
                  onChange={(e) => setNewLog({ ...newLog, food_name: e.target.value })}
                  placeholder="e.g. 2 Roti + Dal"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={newLog.calories}
                    onChange={(e) => setNewLog({ ...newLog, calories: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Protein (g)</label>
                  <input
                    type="number"
                    value={newLog.protein}
                    onChange={(e) => setNewLog({ ...newLog, protein: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setLogModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingLog}
                  className="w-1/2 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md"
                >
                  Save Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
