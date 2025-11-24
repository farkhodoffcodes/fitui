import React from 'react';
import { ResponsiveContainer, BarChart, Bar, Cell, Tooltip, XAxis } from 'recharts';
import { Card } from '../components/Shared';
import { ArrowLeft, MoreHorizontal } from 'lucide-react';

interface StatsProps {
  onBack: () => void;
}

const data = [
  { name: 'Sat', steps: 4000 },
  { name: 'Sun', steps: 3000 },
  { name: 'Mon', steps: 2000 },
  { name: 'Tue', steps: 2780 },
  { name: 'Wed', steps: 8000 },
  { name: 'Thu', steps: 2390 },
  { name: 'Fri', steps: 3490 },
];

export const Stats: React.FC<StatsProps> = ({ onBack }) => {
  const [activeData, setActiveData] = React.useState(4); // Wed selected by default

  return (
    <div className="pb-24 px-6 pt-8 animate-fade-in h-full flex flex-col">
       <div className="flex items-center justify-between mb-8">
           <button onClick={onBack} className="p-3 bg-white/10 rounded-full hover:bg-white/20">
               <ArrowLeft size={20} />
           </button>
           <h1 className="text-lg font-semibold">Statistic</h1>
           <button className="p-3 bg-white/10 rounded-full hover:bg-white/20">
               <MoreHorizontal size={20} />
           </button>
       </div>

       <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
           {['Steps', 'Heart', 'Sleep'].map((tab, i) => (
               <button 
                key={tab}
                className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${i === 0 ? 'bg-white text-[#0f292c]' : 'bg-white/5 text-white/60 border border-white/10'}`}
               >
                   {tab}
               </button>
           ))}
       </div>

       <Card className="mb-8 bg-gradient-to-b from-white/10 to-white/5 border-white/10">
           <div className="flex justify-between items-center mb-6">
               <div>
                   <h2 className="text-3xl font-bold">{data[activeData].steps.toLocaleString()} <span className="text-xs font-normal text-gray-400">steps</span></h2>
                   <p className="text-xs text-gray-400 mt-1">average steps</p>
               </div>
               <button className="px-3 py-1 rounded-full bg-white/10 text-xs flex items-center gap-1">
                   This Week
               </button>
           </div>

           <div className="h-48 w-full">
               <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={data}>
                       <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#9ca3af', fontSize: 10}} 
                        dy={10}
                       />
                       <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ backgroundColor: '#0f292c', borderRadius: '8px', border: 'none' }}
                        itemStyle={{ color: '#fff' }}
                       />
                       <Bar dataKey="steps" radius={[10, 10, 10, 10]}>
                           {data.map((entry, index) => (
                               <Cell 
                                key={`cell-${index}`} 
                                fill={index === activeData ? '#2dd4bf' : 'rgba(255,255,255,0.1)'} 
                                onClick={() => setActiveData(index)}
                                style={{ cursor: 'pointer', transition: 'all 0.3s' }}
                               />
                           ))}
                       </Bar>
                   </BarChart>
               </ResponsiveContainer>
           </div>
       </Card>

       <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Recent workout</h2>
          <button className="text-xs text-white/60 hover:text-white">See all</button>
       </div>

       <div className="grid grid-cols-2 gap-4">
           <Card className="bg-[#134e4a]/40 border-none">
               <div className="bg-white/10 w-8 h-8 rounded-full flex items-center justify-center mb-4">
                   <span className="text-xs">❤️</span>
               </div>
               <div className="h-12 mb-2 relative">
                    {/* Tiny simulated line chart */}
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <path d="M0,30 Q20,10 40,25 T100,20" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                        <path d="M0,30 Q20,10 40,25 T100,20 L100,40 L0,40 Z" fill="rgba(255,255,255,0.1)" />
                        <circle cx="40" cy="25" r="3" fill="white" />
                    </svg>
               </div>
               <h3 className="text-sm text-gray-400">Heart rate</h3>
               <p className="text-xl font-bold">120 <span className="text-xs font-normal">Bpm</span></p>
           </Card>

           <Card className="bg-white/5 border-none">
                <div className="bg-white/10 w-8 h-8 rounded-full flex items-center justify-center mb-4">
                   <span className="text-xs">🔥</span>
               </div>
               <p className="text-sm text-gray-400">Calories</p>
               <p className="text-xl font-bold mb-4">143 <span className="text-xs font-normal">kcal</span></p>
               
               <div className="border-t border-white/10 pt-4">
                 <p className="text-sm text-gray-400">Duration</p>
                 <p className="text-xl font-bold">130 <span className="text-xs font-normal">min</span></p>
               </div>
           </Card>
       </div>
    </div>
  );
};
