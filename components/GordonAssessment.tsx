import React, { useState } from 'react';
import { ClipboardList, CheckCircle } from 'lucide-react';

const patterns = [
  "การรับรู้สุขภาพและการดูแลสุขภาพ (Health Perception – Health Management)",
  "โภชนาการและการเผาผลาญสารอาหาร (Nutritional – Metabolic)",
  "การขับถ่าย (Elimination)",
  "กิจกรรมและการออกกำลังกาย (Activity – Exercise)",
  "สติปัญญาและการรับรู้ (Cognitive – Perceptual)",
  "การนอนหลับและการพักผ่อน (Sleep – Rest)",
  "อัตมโนทัศน์และการรับรู้ตนเอง (Self-Perception – Self-Concept)",
  "บทบาทและสัมพันธภาพ (Role – Relationship)",
  "เพศและเจริญพันธุ์ (Sexuality – Reproductive)",
  "การปรับตัวและความทนทานต่อความเครียด (Coping – Stress Tolerance)",
  "คุณค่าและความเชื่อ (Value – Belief)"
];

const GordonAssessment: React.FC = () => {
  const [scores, setScores] = useState<Record<string, number>>({});

  const handleScore = (pattern: string, score: number) => {
    setScores(prev => ({ ...prev, [pattern]: score }));
  };

  return (
    <div className="mt-8 bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden print-break-inside-avoid">
      <div className="bg-teal-50 px-6 py-4 border-b border-teal-100 flex items-center justify-between">
        <h3 className="text-lg font-bold text-teal-900 flex items-center gap-2">
          <ClipboardList className="w-5 h-5" />
          แบบประเมิน 11 แพทเทิร์นกอร์ดอน (Gordon’s 11 Functional Health Patterns)
        </h3>
        <span className="text-xs font-medium text-teal-600 bg-teal-100 px-2 py-1 rounded">สำหรับผู้เรียน</span>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-12 gap-4 pb-2 border-b border-slate-200 text-sm font-semibold text-slate-500 uppercase">
            <div className="col-span-6 md:col-span-7">แบบแผนสุขภาพ (Pattern)</div>
            <div className="col-span-6 md:col-span-5 flex justify-between text-center gap-1">
              <span className="flex-1 text-xs md:text-sm">ปกติ (0)</span>
              <span className="flex-1 text-xs md:text-sm">เสี่ยง (1)</span>
              <span className="flex-1 text-xs md:text-sm">มีปัญหา (2)</span>
            </div>
          </div>

          {patterns.map((pattern, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-4 items-center py-2 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
              <div className="col-span-6 md:col-span-7 text-slate-800 font-medium text-sm">
                {idx + 1}. {pattern}
              </div>
              <div className="col-span-6 md:col-span-5 flex justify-between gap-2">
                {[0, 1, 2].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleScore(pattern, val)}
                    className={`
                      flex-1 py-1 rounded-md text-sm font-bold transition-all border
                      ${scores[pattern] === val 
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm' 
                        : 'bg-white text-slate-400 border-slate-200 hover:border-teal-300'}
                    `}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex justify-end">
             <div className="text-sm text-slate-500 italic flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                ประเมินโดยผู้เรียน (Assessment completed by learner)
             </div>
        </div>
      </div>
    </div>
  );
};

export default GordonAssessment;