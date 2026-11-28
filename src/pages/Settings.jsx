import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Database, Check } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Application Settings</h1>
          <p className="text-sm text-slate-500">Manage notifications, data privacy, and system preferences</p>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Notification Preferences</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-800 text-sm">Daily Meal Reminders</p>
              <p className="text-xs text-slate-500">Receive notifications for Breakfast, Lunch & Dinner tracking</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-800 text-sm">Adaptive Plan Adjustments</p>
              <p className="text-xs text-slate-500">Notify when AI recommendation engine generates weekly target tweaks</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded" />
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 pt-4">Data & Privacy</h2>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Shield className="w-4 h-4 text-indigo-600" />
            <span>Capstone Security & Encryption</span>
          </div>
          <p>
            Passwords are hashed using bcrypt before database insertion. All API endpoints require JWT authentication.
          </p>
        </div>
      </div>
    </div>
  );
}
