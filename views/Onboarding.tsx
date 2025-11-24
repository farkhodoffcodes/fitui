import React, { useState } from 'react';
import { UserData } from '../types';
import { Button, Card, Ruler, ArcSlider } from '../components/Shared';
import { ChevronLeft } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<UserData>({
    name: 'Alex',
    gender: null,
    weight: 70,
    height: 170,
    age: 25,
    stressLevel: 5,
    sleepDuration: 7,
  });

  const nextStep = () => {
    if (step < 6) setStep(s => s + 1);
    else onComplete(data);
  };

  const prevStep = () => {
    if (step > 1) setStep(s => s - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1: // Gender
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-[#0f292c] mb-2">Introduce Yourself</h2>
            <p className="text-gray-500 mb-10 text-sm">To give you a better experience we need to know your gender.</p>
            <div className="grid grid-cols-2 gap-6 mb-12">
              <button 
                onClick={() => setData({...data, gender: 'male'})}
                className={`p-8 rounded-3xl transition-all ${data.gender === 'male' ? 'bg-[#0f292c] text-white shadow-xl scale-105' : 'bg-white text-[#0f292c]'}`}
              >
                <div className="text-4xl mb-4">👨</div>
                <div className="font-medium">Male</div>
              </button>
              <button 
                onClick={() => setData({...data, gender: 'female'})}
                className={`p-8 rounded-3xl transition-all ${data.gender === 'female' ? 'bg-[#0f292c] text-white shadow-xl scale-105' : 'bg-white text-[#0f292c]'}`}
              >
                <div className="text-4xl mb-4">👩</div>
                <div className="font-medium">Female</div>
              </button>
            </div>
          </div>
        );
      case 2: // Weight
        return (
          <div className="animate-fade-in text-center">
             <h2 className="text-3xl font-bold text-[#0f292c] mb-2">What's Your Weight?</h2>
             <p className="text-gray-500 mb-8 text-sm">You can always change this later.</p>
             
             <div className="flex justify-center mb-8 gap-2">
                 <span className="px-6 py-2 bg-[#0f292c] text-white rounded-full text-sm">kg</span>
                 <span className="px-6 py-2 bg-gray-200 text-gray-500 rounded-full text-sm">lb</span>
             </div>

             <Card className="bg-[#dcfce7] border-none text-black py-12 mb-8">
                <Ruler 
                  min={30} 
                  max={150} 
                  value={data.weight} 
                  unit="Kg" 
                  onChange={(v) => setData({...data, weight: v})} 
                />
             </Card>
          </div>
        );
      case 3: // Height
        return (
            <div className="animate-fade-in text-center">
               <h2 className="text-3xl font-bold text-[#0f292c] mb-2">What's Your Height?</h2>
               <p className="text-gray-500 mb-8 text-sm">Height in cm. Don't worry you can always change it later.</p>
               
               <div className="flex justify-center mb-8 gap-2">
                   <span className="px-6 py-2 bg-gray-200 text-gray-500 rounded-full text-sm">Inches</span>
                   <span className="px-6 py-2 bg-[#0f292c] text-white rounded-full text-sm">cm</span>
               </div>
  
               <Card className="bg-[#dcfce7] border-none text-black py-12 mb-8">
                  <Ruler 
                    min={100} 
                    max={250} 
                    value={data.height} 
                    unit="Cm" 
                    onChange={(v) => setData({...data, height: v})} 
                  />
               </Card>
            </div>
          );
        case 4: // Age
            return (
                <div className="animate-fade-in text-center">
                <h2 className="text-3xl font-bold text-[#0f292c] mb-2">What's Your Age?</h2>
                <p className="text-gray-500 mb-8 text-sm">Your age determines your baseline metrics.</p>
                
                <Card className="bg-[#dcfce7] border-none text-black py-12 mb-8">
                    <Ruler 
                        min={10} 
                        max={100} 
                        value={data.age} 
                        unit="Years" 
                        onChange={(v) => setData({...data, age: v})} 
                    />
                </Card>
                </div>
            );
        case 5: // Stress
             return (
                <div className="animate-fade-in text-center">
                    <h2 className="text-3xl font-bold text-[#0f292c] mb-2">Stress Level</h2>
                    <p className="text-gray-500 mb-12 text-sm">How stressed do you feel today?</p>
                    
                    <div className="mb-12">
                        <ArcSlider 
                            min={1} 
                            max={10} 
                            value={data.stressLevel} 
                            label="Moderate"
                            subLabel="4-7 level of stress"
                            onChange={(v) => setData({...data, stressLevel: v})}
                        />
                    </div>
                </div>
             );
        case 6: // Sleep
             return (
                <div className="animate-fade-in text-center">
                    <h2 className="text-3xl font-bold text-[#0f292c] mb-2">Sleep Duration</h2>
                    <p className="text-gray-500 mb-12 text-sm">How many hours did you sleep?</p>
                    
                    <div className="mb-12">
                        <ArcSlider 
                            min={1} 
                            max={12} 
                            value={data.sleepDuration} 
                            label="Hours"
                            subLabel="Good sleep is crucial"
                            onChange={(v) => setData({...data, sleepDuration: v})}
                        />
                    </div>
                </div>
             );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-[#e0f2f1] text-[#0f292c] flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 mt-4">
         {step > 1 ? (
             <button onClick={prevStep} className="p-2 bg-white rounded-full shadow-sm">
                 <ChevronLeft size={24} />
             </button>
         ) : <div className="w-10" />}
         <div className="text-sm font-semibold">{step === 1 ? 'Gender' : step === 2 ? 'Weight' : step === 3 ? 'Height' : step === 4 ? 'Age' : step === 5 ? 'Stress' : 'Sleep'}</div>
         <div className="text-sm text-gray-400">{step}/6</div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-200 rounded-full mb-10">
          <div 
            className="h-full bg-[#0f292c] rounded-full transition-all duration-500" 
            style={{ width: `${(step/6)*100}%` }}
          />
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {renderStep()}
      </div>

      <div className="mt-auto">
        <Button fullWidth onClick={nextStep} disabled={step === 1 && !data.gender}>
          {step === 6 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
};
