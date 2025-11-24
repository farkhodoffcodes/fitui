import React, { useState, useEffect } from 'react';
import { AppView, UserData } from './types';
import { Onboarding } from './views/Onboarding';
import { Home } from './views/Home';
import { Stats } from './views/Stats';
import { BottomNav } from './components/BottomNav';
import { ArrowLeft, Settings, ChevronRight, Volume2 } from 'lucide-react';

// Placeholder components for views not fully detailed in screenshots but needed for navigation flow
const WorkoutView = ({ onBack }: { onBack: () => void }) => (
    <div className="pb-24 pt-0 animate-slide-up h-screen relative">
         {/* Hero Video/Image */}
         <div className="h-1/2 w-full relative">
             <img src="https://picsum.photos/800/600" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center pl-1 cursor-pointer hover:scale-110 transition-transform">
                     <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-black border-b-8 border-b-transparent ml-1"></div>
                 </div>
             </div>
             <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-2 rounded-full" onClick={onBack}>
                 <ArrowLeft className="text-white" />
             </div>
         </div>

         <div className="bg-[#0f1e24] -mt-8 rounded-t-3xl relative z-10 p-6 min-h-[50%]">
             <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto mb-6"></div>
             
             <div className="flex gap-3 mb-6">
                 <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">Strength</span>
             </div>

             <h1 className="text-2xl font-bold text-white mb-2">Full Body Workout</h1>
             <div className="flex items-center gap-4 text-gray-400 text-sm mb-8">
                 <span>⏱ 50 mins</span>
                 <span>|</span>
                 <span>8 exercises</span>
                 <span>|</span>
                 <span>4 rounds</span>
             </div>

             <div className="space-y-4">
                 {[1,2,3].map((i) => (
                     <div key={i} className="bg-white/5 rounded-2xl p-4 flex items-center justify-between border border-white/5">
                         <div className="flex items-center gap-4">
                             <div className="w-12 h-12 rounded-lg bg-gray-700 overflow-hidden">
                                 <img src={`https://picsum.photos/100?random=${i}`} className="w-full h-full object-cover" />
                             </div>
                             <div>
                                 <h3 className="text-white font-medium">Exercise {i}</h3>
                                 <p className="text-gray-400 text-xs">4 minutes</p>
                             </div>
                         </div>
                         <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                            <div className="w-0 h-0 border-t-4 border-t-transparent border-l-[8px] border-l-black border-b-4 border-b-transparent ml-0.5"></div>
                         </button>
                     </div>
                 ))}
             </div>
         </div>
    </div>
);

const ProfileView = ({ user, onBack }: { user: UserData, onBack: () => void }) => (
    <div className="pb-24 px-6 pt-8 animate-fade-in">
        <div className="flex justify-between items-center mb-8">
            <button onClick={onBack}><ArrowLeft className="text-white" /></button>
            <h1 className="text-lg font-semibold">Profile</h1>
            <button><div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"><span className="text-xs">✎</span></div></button>
        </div>

        <div className="flex items-center gap-4 mb-8 bg-white/5 p-4 rounded-3xl border border-white/10">
            <img src="https://picsum.photos/200" className="w-16 h-16 rounded-full border-2 border-white/20" />
            <div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-gray-400 text-sm">Premium Member</p>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">Age</p>
                <p className="text-xl font-bold">{user.age} <span className="text-xs font-normal">y.o</span></p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">Height</p>
                <p className="text-xl font-bold">{user.height} <span className="text-xs font-normal">cm</span></p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">Weight</p>
                <p className="text-xl font-bold">{user.weight} <span className="text-xs font-normal">kg</span></p>
            </div>
        </div>

        <h3 className="text-lg font-semibold mb-4">Account settings</h3>
        <div className="space-y-3 mb-8">
            {['Personal Information', 'Reminder', 'Health Data'].map((item) => (
                <button key={item} className="w-full bg-white/5 p-4 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-colors">
                    <span className="text-sm">{item}</span>
                    <ChevronRight size={16} className="text-gray-500" />
                </button>
            ))}
             <div className="w-full bg-white/5 p-4 rounded-2xl flex justify-between items-center">
                    <span className="text-sm">Sound</span>
                    <div className="w-10 h-6 bg-white rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-[#0f292c] rounded-full"></div>
                    </div>
            </div>
        </div>
    </div>
);

export default function App() {
  const [view, setView] = useState<AppView>(AppView.ONBOARDING);
  const [user, setUser] = useState<UserData>({
      name: 'Guest',
      age: 25,
      weight: 70,
      height: 170,
      gender: null,
      stressLevel: 5,
      sleepDuration: 7
  });

  const handleOnboardingComplete = (data: UserData) => {
    setUser(data);
    setView(AppView.HOME);
  };

  const renderView = () => {
    switch (view) {
      case AppView.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case AppView.HOME:
        return <Home user={user} onNavigate={setView} />;
      case AppView.STATS:
        return <Stats onBack={() => setView(AppView.HOME)} />;
      case AppView.WORKOUT:
        return <WorkoutView onBack={() => setView(AppView.HOME)} />;
      case AppView.PROFILE:
        return <ProfileView user={user} onBack={() => setView(AppView.HOME)} />;
      default:
        return <Home user={user} onNavigate={setView} />;
    }
  };

  // Main gradient background wrapper
  return (
    <div className="min-h-screen w-full bg-[#0f1e24] text-white font-sans relative overflow-hidden selection:bg-[#2dd4bf] selection:text-black">
      {/* Abstract Background Blobs for "Aurora" effect */}
      {view !== AppView.ONBOARDING && (
        <>
            <div className="absolute top-[-10%] left-[-20%] w-[500px] h-[500px] bg-[#134e4a] rounded-full blur-[120px] opacity-40 pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-[#2dd4bf] rounded-full blur-[100px] opacity-20 pointer-events-none mix-blend-overlay"></div>
        </>
      )}

      <div className="max-w-md mx-auto min-h-screen relative shadow-2xl overflow-hidden bg-white/5 backdrop-blur-sm">
        {renderView()}
        <BottomNav currentView={view} onChange={setView} />
      </div>
    </div>
  );
}
