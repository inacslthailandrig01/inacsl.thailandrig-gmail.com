import React from 'react';
import { DifficultyLevel, ScenarioInput } from '../types';
import { Stethoscope, Activity, FileText, BarChart, Sparkles } from 'lucide-react';

interface InputFormProps {
  input: ScenarioInput;
  setInput: React.Dispatch<React.SetStateAction<ScenarioInput>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ input, setInput, onSubmit, isLoading }) => {
  const handleChange = (field: keyof ScenarioInput, value: string) => {
    setInput(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 md:p-8 border-l-4 border-teal-500 mb-8">
      <div className="flex items-center gap-2 mb-6 text-teal-800">
        <Sparkles className="w-6 h-6" />
        <h2 className="text-xl font-bold uppercase tracking-wide">ตั้งค่าสถานการณ์ (Case Configuration)</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Diagnosis */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Stethoscope className="w-4 h-4 text-teal-600" />
            ชื่อโรค (Diagnosis)
          </label>
          <input
            type="text"
            value={input.diagnosis}
            onChange={(e) => handleChange('diagnosis', e.target.value)}
            placeholder="เช่น กล้ามเนื้อหัวใจตายเฉียบพลัน (Acute MI)"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Symptoms */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Activity className="w-4 h-4 text-teal-600" />
            อาการสำคัญ (Chief Complaint / Symptoms)
          </label>
          <input
            type="text"
            value={input.symptoms}
            onChange={(e) => handleChange('symptoms', e.target.value)}
            placeholder="เช่น เจ็บแน่นหน้าอกร้าวไปแขนซ้าย เหงื่อแตก"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Procedures */}
        <div className="space-y-2 md:col-span-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <FileText className="w-4 h-4 text-teal-600" />
            หัตถการทางการพยาบาล (Required Procedures)
          </label>
          <input
            type="text"
            value={input.procedures}
            onChange={(e) => handleChange('procedures', e.target.value)}
            placeholder="เช่น ทำ EKG 12 Leads, ให้ออกซิเจน, เปิดเส้นเลือดดำ"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
          />
        </div>

        {/* Difficulty */}
        <div className="space-y-2 md:col-span-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <BarChart className="w-4 h-4 text-teal-600" />
            ระดับความยาก (Difficulty Level)
          </label>
          <select
            value={input.difficulty}
            onChange={(e) => handleChange('difficulty', e.target.value as DifficultyLevel)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition bg-white"
          >
            {Object.values(DifficultyLevel).map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isLoading || !input.diagnosis}
          className={`
            px-8 py-3 rounded-lg font-bold text-white shadow-lg transition-all
            ${isLoading || !input.diagnosis 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-teal-600 hover:bg-teal-700 hover:shadow-xl active:scale-95'}
          `}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              กำลังสร้าง Scenario...
            </span>
          ) : (
            'สร้าง Scenario อัตโนมัติ'
          )}
        </button>
      </div>
    </div>
  );
};

export default InputForm;