import React from 'react';
import { GeneratedScenarioData } from '../types';
import { Clock, Users, BookOpen, AlertCircle, Download } from 'lucide-react';
import GordonAssessment from './GordonAssessment';

interface ScenarioDisplayProps {
  data: GeneratedScenarioData;
}

const ScenarioDisplay: React.FC<ScenarioDisplayProps> = ({ data }) => {
  
  const handleDownloadPDF = () => {
    // เก็บชื่อ Title เดิมไว้
    const originalTitle = document.title;
    
    // ตั้งชื่อไฟล์ใหม่ตามชื่อ Scenario เพื่อให้เวลา Save PDF ได้ชื่อไฟล์ที่ถูกต้อง
    // แทนที่อักขระพิเศษด้วย _
    const sanitizedTitle = data.title ? data.title.replace(/[\\/:*?"<>|]/g, '_') : 'Nursing_Scenario';
    document.title = sanitizedTitle;
    
    // เรียกคำสั่ง Print (ผู้ใช้สามารถเลือก Save as PDF ได้จากหน้าต่างนี้ ซึ่งรองรับภาษาไทยได้ดีที่สุด)
    window.print();
    
    // คืนค่าชื่อ Title เดิมหลังจากผ่านไปสักครู่
    setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-end gap-3 mb-6 no-print">
        <button 
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-bold shadow-md transition hover:shadow-lg transform active:scale-95"
        >
          <Download className="w-5 h-5" />
          ดาวน์โหลด PDF
        </button>
      </div>

      <div className="bg-white shadow-xl rounded-xl overflow-hidden print:shadow-none print:rounded-none">
        
        {/* Header Section */}
        <div className="bg-teal-700 text-white p-8 print:p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-teal-200 font-semibold uppercase tracking-wider text-sm mb-2">INACSL Thailand RIG Scenario Template V.2</p>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">{data.title}</h1>
              <div className="flex flex-wrap gap-4 mt-4 text-sm font-medium opacity-90">
                <span className="bg-teal-800 px-3 py-1 rounded-full">{data.department}</span>
                <span className="bg-teal-800 px-3 py-1 rounded-full">{data.targetGroup}</span>
                <span className="bg-teal-800 px-3 py-1 rounded-full">{data.date}</span>
              </div>
            </div>
            <div className="hidden md:block text-right opacity-80">
               <p>ผู้พัฒนา: {data.developer}</p>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-10 print:p-6 print:space-y-6">
          
          {/* Section 1-5: Overview */}
          <div className="grid md:grid-cols-2 gap-8 print:grid-cols-2">
            <div className="space-y-6">
              <section>
                <h3 className="section-title"><BookOpen className="icon" /> เป้าหมายการเรียนรู้ (Goal)</h3>
                <p className="text-slate-700 leading-relaxed">{data.goal}</p>
              </section>
              <section>
                <h3 className="section-title"><Clock className="icon" /> ระยะเวลา (Duration)</h3>
                <ul className="text-slate-700 space-y-1 text-sm">
                  <li><span className="font-semibold">Briefing (นำเข้า):</span> {data.duration.briefing}</li>
                  <li><span className="font-semibold">Running (ดำเนินบท):</span> {data.duration.running}</li>
                  <li><span className="font-semibold">Debriefing (สะท้อนคิด):</span> {data.duration.debriefing}</li>
                </ul>
              </section>
            </div>
            <div className="space-y-6">
              <section>
                 <h3 className="section-title"><Users className="icon" /> บทบาท (Roles)</h3>
                 <div className="flex flex-wrap gap-2">
                    {data.roles.map((role, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-md text-sm border border-slate-200">{role}</span>
                    ))}
                 </div>
              </section>
              <section>
                <h3 className="section-title"><AlertCircle className="icon" /> วัตถุประสงค์ (Objectives)</h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-700 text-sm">
                  {data.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                </ul>
              </section>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Section 6: Patient Profile */}
          <section className="print-break-inside-avoid">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 text-sm">6</span>
              ข้อมูลผู้ป่วย (Patient Profile)
            </h3>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 grid md:grid-cols-2 gap-x-8 gap-y-4">
               <div><span className="font-bold text-slate-700">ชื่อ:</span> {data.patientProfile.name}</div>
               <div><span className="font-bold text-slate-700">อายุ/เพศ:</span> {data.patientProfile.age}, {data.patientProfile.gender}</div>
               <div className="md:col-span-2"><span className="font-bold text-slate-700">อาการสำคัญ (CC):</span> {data.patientProfile.chiefComplaint}</div>
               <div className="md:col-span-2"><span className="font-bold text-slate-700">ประวัติปัจจุบัน (PI):</span> {data.patientProfile.presentIllness}</div>
               <div className="md:col-span-2"><span className="font-bold text-slate-700">ประวัติอดีต (PH):</span> {data.patientProfile.pastHistory}</div>
               <div className="md:col-span-2"><span className="font-bold text-slate-700">การตรวจร่างกาย (PE):</span> {data.patientProfile.physicalExam}</div>
               <div><span className="font-bold text-slate-700">การแพ้ยา:</span> {data.patientProfile.allergies}</div>
               <div><span className="font-bold text-slate-700">อื่นๆ:</span> {data.patientProfile.otherInfo}</div>
            </div>
          </section>

          {/* Section 7: Equipment */}
          <section className="print-break-inside-avoid">
             <h3 className="text-xl font-bold text-slate-800 mb-4">7. อุปกรณ์และสิ่งแวดล้อม (Equipment / Environment)</h3>
             <p className="text-slate-600 bg-white border border-slate-200 p-4 rounded-lg text-sm">
                {data.equipment.join(', ')}
             </p>
          </section>

          {/* Section 8: Scenario States Table */}
          <section className="overflow-x-auto print-break-inside-avoid">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 text-sm">8</span>
              ตารางการดำเนินสถานการณ์ (Scenario States)
            </h3>
            <table className="w-full text-sm text-left border-collapse min-w-[800px]">
              <thead className="text-xs text-slate-700 uppercase bg-teal-50 border-b-2 border-teal-200">
                <tr>
                  <th className="px-4 py-3 font-bold w-1/12">State (ขั้นตอน)</th>
                  <th className="px-4 py-3 font-bold w-2/12">สภาวะผู้ป่วย</th>
                  <th className="px-4 py-3 font-bold w-2/12">สัญญาณชีพ</th>
                  <th className="px-4 py-3 font-bold w-3/12">การพยาบาลที่คาดหวัง</th>
                  <th className="px-4 py-3 font-bold w-2/12">Trigger (จุดเปลี่ยน)</th>
                  <th className="px-4 py-3 font-bold w-2/12">บันทึกสำหรับผู้สอน</th>
                </tr>
              </thead>
              <tbody>
                {data.states.map((state, index) => (
                  <tr key={index} className="bg-white border-b hover:bg-slate-50 align-top">
                    <td className="px-4 py-4 font-medium text-teal-700">{state.stateName}</td>
                    <td className="px-4 py-4">{state.patientStatus}</td>
                    <td className="px-4 py-4 whitespace-pre-line font-mono text-xs">{state.vitalSigns}</td>
                    <td className="px-4 py-4 whitespace-pre-line">{state.nursingCare}</td>
                    <td className="px-4 py-4 text-amber-700 font-medium">{state.trigger}</td>
                    <td className="px-4 py-4 italic text-slate-500">{state.facilitatorNotes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Section 9: Debriefing */}
          <section className="print-break-inside-avoid">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 text-sm">9</span>
              การสะท้อนคิด (Debriefing - GAS Model)
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-800 mb-3">Gathering (รวบรวมข้อมูล)</h4>
                <ul className="list-disc pl-4 space-y-2 text-sm text-blue-900">
                  {data.debriefing.gathering.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                <h4 className="font-bold text-purple-800 mb-3">Analyzing (วิเคราะห์)</h4>
                <ul className="list-disc pl-4 space-y-2 text-sm text-purple-900">
                  {data.debriefing.analysis.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                <h4 className="font-bold text-emerald-800 mb-3">Summarizing (สรุปผล)</h4>
                <ul className="list-disc pl-4 space-y-2 text-sm text-emerald-900">
                  {data.debriefing.summary.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>
            </div>
          </section>

           {/* Gordon's 11 Patterns */}
           <GordonAssessment />

           {/* References */}
           <section className="pt-8 border-t border-slate-200 text-sm text-slate-500 print-break-inside-avoid">
              <h4 className="font-bold text-slate-700 mb-2">เอกสารอ้างอิง (References - APA Style)</h4>
              <ul className="list-decimal pl-5 space-y-1">
                 {data.references.map((ref, i) => <li key={i}>{ref}</li>)}
              </ul>
           </section>

        </div>
      </div>

      <style>{`
        .section-title {
          @apply text-lg font-bold text-slate-800 mb-2 flex items-center gap-2;
        }
        .icon {
          @apply w-5 h-5 text-teal-600;
        }
      `}</style>
    </div>
  );
};

export default ScenarioDisplay;