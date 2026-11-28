import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { TrendingUp, Plus, Scale, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Progress() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [adaptiveRec, setAdaptiveRec] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newWeight, setNewWeight] = useState(70.0);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const fetchProgress = async () => {
    setLoading(true);
    try {
      const [sumRes, adRes] = await Promise.all([
        API.get('/progress/summary'),
        API.post('/ai/adaptive')
      ]);
      setSummary(sumRes.data);
      setAdaptiveRec(adRes.data);
      if (sumRes.data?.current_weight) {
        setNewWeight(sumRes.data.current_weight);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleAddWeightLog = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await API.post('/progress', {
        weight: parseFloat(newWeight),
        notes
      });
      setModalOpen(false);
      setNotes('');
      fetchProgress();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTriggerAdaptiveAI = async () => {
    setAnalyzing(true);
    try {
      const res = await API.post('/ai/adaptive');
      setAdaptiveRec(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Progress Analytics & Adherence</h1>
          <p className="text-sm text-slate-500 mt-1">Track body weight trends and habit adherence over time</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleTriggerAdaptiveAI}
            disabled={analyzing}
            className="px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs border border-indigo-200 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            {analyzing ? 'Analyzing...' : 'Run Adaptive AI'}
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Log Weight Entry
          </button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase block">Current Weight</span>
          <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{summary?.current_weight} kg</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase block">Net Weight Change</span>
          <span className={`text-2xl font-extrabold mt-1 block ${summary?.weight_change < 0 ? 'text-emerald-600' : 'text-indigo-600'}`}>
            {summary?.weight_change > 0 ? `+${summary?.weight_change}` : summary?.weight_change} kg
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase block">Nutrition Adherence</span>
          <span className="text-2xl font-extrabold text-emerald-600 mt-1 block">{summary?.nutrition_adherence_pct}%</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase block">Workout Adherence</span>
          <span className="text-2xl font-extrabold text-indigo-600 mt-1 block">{summary?.workout_adherence_pct}%</span>
        </div>
      </div>

      {/* Adaptive AI Analysis Summary Card */}
      {adaptiveRec && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white shadow-xl space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-400">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Adaptive AI Evaluation Output</span>
          </div>
          <p className="text-base font-semibold leading-relaxed">{adaptiveRec.summary}</p>
          <div className="text-xs text-indigo-200 italic">Reason: {adaptiveRec.reason}</div>
        </div>
      )}

      {/* Weight History Line Chart */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Historical Weight Curve</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={summary?.recent_logs || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="weight" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5, fill: '#4f46e5' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Modal to log weight */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">Log Weight Entry</h3>

            <form onSubmit={handleAddWeightLog} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Notes (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Morning weighing"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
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
