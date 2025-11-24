import React, { useEffect, useState } from 'react';
import { UserData, DailyStats } from '../types';
import { Card } from '../components/Shared';
import { Search, Bell, Footprints, Flame, PlayCircle, ChevronRight, Sparkles } from 'lucide-react';
import { generateHealthInsight } from '../services/geminiService';

interface HomeProps {
  user: UserData;
  onNavigate: (view: any) => void;
}

export const Home: React.FC<HomeProps> = ({ user, onNavigate }) => {
  const [insight, setInsight] = useState<string>("");
  const [loadingInsight, setLoadingInsight] = useState(false);

  // Mock Data
  const stats: DailyStats = {
    steps: 5400,
    calories: 312,
    distance: 3.2,
    heartRate: [70, 75, 80, 110, 95, 85, 72]
  };

  useEffect(() => {
    const fetchInsight = async () => {
        setLoadingInsight(true);
        const text = await generateHealthInsight(user, stats);
        setInsight(text);
        setLoadingInsight(false);
    };
    fetchInsight();
  }, []);

  const formattedDate = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="pb-24 px-6 pt-8 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
             <div className="grid grid-cols-2 gap-1 w-6 h-6">
                 <div className="bg-white rounded-full opacity-80"></div>
                 <div className="bg-white rounded-full opacity-40"></div>
                 <div className="bg-white rounded-full opacity-60"></div>
                 <div className="bg-white rounded-full opacity-100"></div>
             </div>
        </div>
        <div className="flex gap-4">
            <button className="p-3 bg-white/10 rounded-full backdrop-blur-md relative">
                <Bell size={20} className="text-white" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-red-400 rounded-full border border-transparent"></span>
            </button>
            <div 
                className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white/20"
                style={{ backgroundImage: 'url(https://picsum.photos/200)' }}
                onClick={() => onNavigate('PROFILE')}
            />
        </div>
      </div>

      {/* Welcome Text */}
      <div className="mb-8">
        <h1 className="text-3xl text-white font-light leading-tight">
          Welcome, <span className="font-bold">{user.name}!</span>
          <br />
          <span className="text-white/70 text-lg">here's your health snapshot</span>
        </h1>
        <p className="text-[#2dd4bf] text-sm mt-2">{formattedDate}</p>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
        <input 
            type="text" 
            placeholder="Search..." 
            className="w-full bg-white/10 backdrop-blur-md border border-white/10 rounded-full py-4 pl-12 pr-4 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition-all"
        />
      </div>

      {/* AI Insight Pill */}
      <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-[#2dd4bf]/20 to-transparent border border-[#2dd4bf]/30 flex items-start gap-3">
        <div className="mt-1 p-1 bg-[#2dd4bf] rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)]">
            <Sparkles size={14} className="text-[#0f172a]" />
        </div>
        <div>
            <h3 className="text-xs font-bold text-[#2dd4bf] uppercase tracking-wider mb-1">Daily Coach</h3>
            <p className="text-sm text-white/90 leading-relaxed">
                {loadingInsight ? "Analyzing your vitals..." : insight}
            </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Today's stats</h2>
          <button onClick={() => onNavigate('STATS')} className="text-xs text-white/60 hover:text-white">View more</button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
         {/* Steps Card */}
         <Card className="relative overflow-hidden group">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-all"></div>
             <div className="relative z-10">
                <p className="text-gray-300 text-xs mb-1">Step to wall</p>
                <h3 className="text-2xl font-bold mb-4">{stats.steps.toLocaleString()} <span className="text-sm font-normal text-gray-400">steps</span></h3>
                
                <div className="flex items-center gap-2">
                    <div className="bg-[#0f292c] rounded-full px-3 py-1 text-[10px] text-[#2dd4bf]">Good</div>
                    <div className="bg-orange-500 rounded-full p-1.5">
                        <Footprints size={14} className="text-white" />
                    </div>
                </div>
             </div>
         </Card>

         {/* Calories Card */}
         <Card className="relative overflow-hidden group">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-all"></div>
             <div className="relative z-10">
                <p className="text-gray-300 text-xs mb-1">Cal burnt</p>
                <h3 className="text-2xl font-bold mb-4">{stats.calories} <span className="text-sm font-normal text-gray-400">KCAL</span></h3>
                
                <div className="flex items-center gap-2">
                    <div className="bg-[#0f292c] rounded-full px-3 py-1 text-[10px] text-white">Average</div>
                    <div className="bg-yellow-500 rounded-full p-1.5">
                        <Flame size={14} className="text-white" />
                    </div>
                </div>
             </div>
         </Card>
      </div>

      {/* Workout Card */}
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Today's workout</h2>
          <button onClick={() => onNavigate('WORKOUT')} className="text-xs text-white/60 hover:text-white">View more</button>
      </div>

      <Card className="p-0 overflow-hidden cursor-pointer" onClick={() => onNavigate('WORKOUT')}>
          <div className="relative h-48">
              <img src="https://picsum.photos/600/300?grayscale" alt="Workout" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1e24] to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-5 w-full">
                  <h3 className="text-xl font-bold mb-1">Upper body strength</h3>
                  <p className="text-gray-400 text-xs mb-3">16 exercises • 45 mins</p>
                  
                  <div className="flex gap-3">
                      <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-xs">
                          <Flame size={12} className="text-orange-400" />
                          <span>350 Cal</span>
                      </div>
                  </div>
              </div>

              <button className="absolute bottom-5 right-5 bg-white text-[#0f1e24] rounded-full p-3 hover:scale-110 transition-transform">
                  <PlayCircle size={24} fill="currentColor" className="text-[#0f1e24]" />
              </button>
          </div>
      </Card>

    </div>
  );
};
