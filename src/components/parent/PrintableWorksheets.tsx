import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PrintableWorksheet, Subject, GradeLevel } from '../../types';
import { sounds } from '../../utils/audio';
import { Printer, Download, BookOpen, CheckCircle, FileText, ArrowLeft } from 'lucide-react';

interface PrintableWorksheetsProps {
  onBack?: () => void;
}

const SAMPLE_WORKSHEETS: PrintableWorksheet[] = [
  {
    id: 'ws-kinder-phonics',
    title: 'Kindergarten Phonics & Alphabet Tracing Sheet',
    subject: 'english',
    gradeLevel: 'pre-primary',
    instructions: 'Trace the uppercase and lowercase letters carefully. Say the phonic sound out loud!',
    items: [
      { prompt: 'A a  -  [ Apple  🍎 ]  .................. Trace: A  A  a  a', spaceLines: 2 },
      { prompt: 'B b  -  [ Bear   🐻 ]  .................. Trace: B  B  b  b', spaceLines: 2 },
      { prompt: 'C c  -  [ Cat    🐱 ]  .................. Trace: C  C  c  c', spaceLines: 2 },
      { prompt: 'D d  -  [ Duck   🦆 ]  .................. Trace: D  D  d  d', spaceLines: 2 },
    ],
  },
  {
    id: 'ws-math-fractions',
    title: 'Primary STEM: Fraction Slices & Mental Math Sprint',
    subject: 'math',
    gradeLevel: 'primary',
    instructions: 'Calculate the shaded fractional part and solve the addition sprints below.',
    items: [
      { prompt: '1) If a pizza has 8 slices and you eat 3, what fraction is left? ______', answerKey: '5/8' },
      { prompt: '2) Simplify: 4/8 = ______', answerKey: '1/2' },
      { prompt: '3) 24 + 18 = ______', answerKey: '42' },
      { prompt: '4) Draw 2 circles and divide each into 4 equal quarters.', spaceLines: 3 },
    ],
  },
  {
    id: 'ws-science-lab',
    title: 'Middle School: Photosynthesis Equation & Variables',
    subject: 'science',
    gradeLevel: 'middle-school',
    instructions: 'Label the reactants and products in the photosynthesis formula and explain chlorophyll function.',
    items: [
      { prompt: '1) Complete the chemical formula: 6 CO₂  +  6 H₂O  +  [ Sunlight ]  ➔  ____________  +  6 O₂', answerKey: 'C₆H₁₂O₆ (Glucose)' },
      { prompt: '2) Which cellular organelle contains chlorophyll in green plant leaves?', answerKey: 'Chloroplast' },
      { prompt: '3) Explain why plants appear green to the human eye.', spaceLines: 3 },
    ],
  },
];

export const PrintableWorksheets: React.FC<PrintableWorksheetsProps> = ({ onBack }) => {
  const { activeStudent } = useApp();
  const [selectedSheetId, setSelectedSheetId] = useState(SAMPLE_WORKSHEETS[0].id);

  const currentSheet = SAMPLE_WORKSHEETS.find((s) => s.id === selectedSheetId) || SAMPLE_WORKSHEETS[0];

  const handlePrint = () => {
    sounds.playPop();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <span>Printable Screen-Free Worksheets</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              High-resolution printable worksheets for offline pencil-and-paper mastery.
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print Worksheet (PDF)</span>
        </button>
      </div>

      {/* Sheet Picker */}
      <div className="flex flex-wrap gap-2 print:hidden">
        {SAMPLE_WORKSHEETS.map((ws) => (
          <button
            key={ws.id}
            onClick={() => {
              sounds.playPop();
              setSelectedSheetId(ws.id);
            }}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition border ${
              ws.id === currentSheet.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {ws.title}
          </button>
        ))}
      </div>

      {/* PRINTABLE SHEET CONTAINER (Clean Paper Style) */}
      <div className="p-8 md:p-12 bg-white text-slate-900 rounded-3xl border border-slate-300 shadow-lg print:border-none print:shadow-none print:p-0">
        {/* Printable Header */}
        <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-start">
          <div>
            <div className="text-xs uppercase tracking-widest font-black text-indigo-700">
              LuminaLearn Adaptive Academy · Official Practice Worksheet
            </div>
            <h1 className="text-2xl md:text-3xl font-black font-fun mt-1">{currentSheet.title}</h1>
            <p className="text-xs text-slate-600 mt-1 italic">{currentSheet.instructions}</p>
          </div>

          <div className="text-right text-xs space-y-1 font-mono">
            <div>Student: <span className="underline font-bold">{activeStudent.name}</span></div>
            <div>Date: _______________</div>
            <div>Score: _____ / 100</div>
          </div>
        </div>

        {/* Exercises List */}
        <div className="space-y-6">
          {currentSheet.items.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="font-bold text-sm md:text-base text-slate-900">{item.prompt}</div>

              {item.spaceLines && (
                <div className="space-y-3 py-2">
                  {Array.from({ length: item.spaceLines }).map((_, lIdx) => (
                    <div key={lIdx} className="w-full border-b border-dashed border-slate-400 h-6" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Paper Footer */}
        <div className="mt-12 pt-4 border-t border-slate-300 text-center text-[10px] text-slate-500 flex justify-between">
          <span>Parent / Teacher Signature: _______________________</span>
          <span>COPPA Safe Non-Digital Learning Practice</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
};
