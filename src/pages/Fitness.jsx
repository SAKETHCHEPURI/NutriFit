import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Dumbbell, CheckCircle2, Clock, Flame, ShieldAlert, RefreshCw } from 'lucide-react';

export default function Fitness() {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState(null);
  const [todayData, setTodayData] = useState(null);
  const [logging, setLogging] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Monday');

  const fetchFitnessData = async () => {
    setLoading(true);
    try {
      const [pRes, tRes] = await Promise.all([
        API.get('/fitness/plan'),
        API.get('/fitness/today')
      ]);
      setPlan(pRes.data);
      setTodayData(tRes.data);
      if (tRes.data?.day_of_week) {
        setSelectedDay(tRes.data.day_of_week);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFitnessData();
  }, []);

  const handleLogWorkout = async (exerciseName, durationMins) => {
    setLogging(true);
    try {
      await API.post('/fitness/log', {
        exercise_name: exerciseName,
        duration_mins: durationMins,
        calories_burned: durationMins * 7.5,
        completed: True
      });
      fetchFitnessData();
    } catch (err) {
      console.error(err);
    } finally {
      setLogging(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const currentExerciseForDay = plan?.exercises?.find((e) => e.day_of_week === selectedDay);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{plan?.title || 'Personalized Fitness Plan'}</h1>
          <p className="text-sm text-slate-500 mt-1">{plan?.days_per_week}-Day Split • Dynamic AI Routine</p>
        </div>
      </div>

      {/* Days of Week Tab Selector */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
        {daysOfWeek.map((day) => {
          const isSelected = selectedDay === day;
          const isToday = todayData?.day_of_week === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-3 rounded-2xl font-bold text-xs flex-shrink-0 transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{day}</span>
              {isToday && <span className="ml-1.5 px-1.5 py-0.5 bg-emerald-400 text-slate-900 text-[10px] rounded-full">Today</span>}
            </button>
          );
        })}
      </div>

      {/* Selected Day Workout Exercise Details */}
      {currentExerciseForDay ? (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 font-bold text-xs rounded-full uppercase">
                {currentExerciseForDay.focus_area}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{currentExerciseForDay.exercise_name}</h2>
              <p className="text-xs text-slate-500 mt-1">Target Muscle Group: <strong className="text-slate-800">{currentExerciseForDay.target_muscle}</strong></p>
            </div>

            <button
              onClick={() => handleLogWorkout(currentExerciseForDay.exercise_name, currentExerciseForDay.duration_mins)}
              disabled={logging}
              className={`px-6 py-3 rounded-xl font-bold text-xs shadow-md flex items-center gap-2 ${
                todayData?.is_completed && todayData?.day_of_week === selectedDay
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {todayData?.is_completed && todayData?.day_of_week === selectedDay ? 'Completed Today!' : 'Mark Workout Complete'}
            </button>
          </div>

          {/* Exercise Parameters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase block">Sets</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">{currentExerciseForDay.sets} Sets</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase block">Target Reps</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">{currentExerciseForDay.reps}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase block">Rest Interval</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">{currentExerciseForDay.rest_seconds} sec</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase block">Est. Duration</span>
              <span className="text-xl font-extrabold text-slate-900 mt-1 block">{currentExerciseForDay.duration_mins} mins</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-500">
          <Dumbbell className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="font-semibold text-base">Rest & Recovery Day</p>
          <p className="text-xs text-slate-400 mt-1">Light walking, hydration, and muscle repair recommended.</p>
        </div>
      )}
    </div>
  );
}
