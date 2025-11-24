import React from 'react';
import { Home, BarChart2, User, ClipboardList } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  onChange: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChange }) => {
  // Only show on main views
  if (currentView === AppView.ONBOARDING) return null;

  const navItems = [
    { id: AppView.HOME, icon: Home, label: 'Home' },
    { id: AppView.WORKOUT, icon: ClipboardList, label: 'Workout' },
    { id: AppView.STATS, icon: BarChart2, label: 'Stats' },
    { id: AppView.PROFILE, icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-6 left-6 right-6 z-50">
      <div className="bg-[#0f172a] rounded-full p-2 shadow-2xl border border-white/10 flex justify-between items-center">
         {navItems.map((item) => {
             const isActive = currentView === item.id;
             const Icon = item.icon;
             
             return (
                 <button
                    key={item.id}
                    onClick={() => onChange(item.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 ${isActive ? 'bg-white text-[#0f172a]' : 'text-white/50 hover:text-white'}`}
                 >
                     <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                     {isActive && <span className="text-sm font-bold">{item.label}</span>}
                 </button>
             );
         })}
      </div>
    </div>
  );
};
