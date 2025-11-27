import React, { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import InputForm from './components/InputForm';
import ScenarioDisplay from './components/ScenarioDisplay';
import { ScenarioInput, DifficultyLevel, GeneratedScenarioData } from './types';
import { generateScenario } from './services/geminiService';

function App() {
  const [input, setInput] = useState<ScenarioInput>({
    diagnosis: '',
    procedures: '',
    symptoms: '',
    difficulty: DifficultyLevel.STUDENT
  });

  const [scenarioData, setScenarioData] = useState<GeneratedScenarioData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setScenarioData(null);
    
    try {
      const data = await generateScenario(input);
      setScenarioData(data);
    } catch (err) {
      setError("ไม่สามารถสร้าง Scenario ได้ กรุณาลองใหม่อีกครั้ง (Failed to generate scenario)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-teal-600 p-2 rounded-lg">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-none">Scenario of Nursing</h1>
              <p className="text-xs text-teal-600 font-medium tracking-wider">ระบบเขียน Scenario อัตโนมัติ</p>
            </div>
          </div>
          <div className="text-xs font-semibold text-slate-400 hidden sm:block">
            INACSL Compliant V.2 (Thailand RIG)
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-slate-50 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          
          <InputForm 
            input={input} 
            setInput={setInput} 
            onSubmit={handleSubmit} 
            isLoading={loading}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-8 text-center animate-pulse">
              {error}
            </div>
          )}

          {scenarioData && (
            <ScenarioDisplay data={scenarioData} />
          )}

          {!scenarioData && !loading && !error && (
             <div className="text-center text-slate-400 mt-20">
                <p className="text-lg">กรุณากรอกข้อมูลโรคและอาการด้านบน เพื่อเริ่มสร้าง Scenario ทางการพยาบาลแบบมืออาชีพ</p>
             </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 mt-auto print:hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-semibold text-slate-200 mb-2">Scenario of Nursing – Auto Writing</p>
          <p className="text-sm">© INACSL Thailand RIG 2023. สงวนลิขสิทธิ์</p>
          <p className="text-sm mt-2 text-slate-500">Developed by: Bank - Chair of IT - INACSL Thailand RIG</p>
          <p className="text-xs mt-4 text-slate-600">Powered by Google Gemini 2.5 Flash</p>
        </div>
      </footer>
    </div>
  );
}

export default App;