import React from 'react';
import { Certificate } from '../../types';
import { sounds } from '../../utils/audio';
import { X, Printer, Download, Award, ShieldCheck, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const handlePrint = () => {
    sounds.playPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border-4 border-amber-400 dark:border-amber-600 shadow-2xl p-6 md:p-10 my-auto text-center">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Border Inner Styling */}
        <div className="border-2 border-dashed border-amber-300 dark:border-amber-700/80 p-6 md:p-8 rounded-2xl bg-gradient-to-b from-amber-50/50 via-white to-amber-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          <div className="flex items-center justify-center gap-2 text-amber-600 dark:text-amber-400 mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs uppercase tracking-widest font-black">
              Official LuminaLearn Academy Diploma
            </span>
            <Sparkles className="w-5 h-5" />
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-fun mb-2">
            Certificate of Achievement
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 italic mb-6">
            This certifies that the recipient has demonstrated outstanding dedication and mastery in:
          </p>

          {/* Student Name */}
          <div className="my-6">
            <div className="text-3xl md:text-5xl font-black text-amber-600 dark:text-amber-400 font-fun tracking-wide">
              {certificate.studentName}
            </div>
            <div className="w-48 h-0.5 bg-amber-400 mx-auto mt-2" />
          </div>

          {/* Course Title */}
          <div className="my-4 text-base md:text-xl font-bold text-slate-800 dark:text-slate-200">
            {certificate.courseTitle}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
            Having successfully completed all required adaptive modules, interactive quizzes, and foundational milestones with stellar excellence.
          </p>

          {/* Bottom signatures and seal */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700 gap-4">
            <div className="text-left text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-200">{certificate.instructorName}</div>
              <div className="text-slate-500">Certified Academic Director</div>
            </div>

            {/* Gold Seal */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 shadow-md flex items-center justify-center text-white border-2 border-amber-600">
              <Award className="w-8 h-8" />
            </div>

            <div className="text-right text-xs">
              <div className="font-bold text-slate-800 dark:text-slate-200">{certificate.issuedDate}</div>
              <div className="text-slate-500 flex items-center gap-1 justify-end">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Verified Credential
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700 shadow-md transition"
          >
            <Printer className="w-4 h-4" />
            <span>Print Diploma</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
