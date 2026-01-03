import React from "react";

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-screen-2xl mx-auto text-white">
      <div className="mb-6 lg:mb-8">
        <h2 className="text-2xl font-bold">Pulpit</h2>
        <p className="text-slate-400 text-sm">
          Witaj w BandSpace. To jest Twój szkielet aplikacji.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder Widget 1 */}
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 min-h-50 flex items-center justify-center text-slate-500">
          Widget: Nadchodzące wydarzenia
        </div>

        {/* Placeholder Widget 2 */}
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 min-h-50 flex items-center justify-center text-slate-500">
          Widget: Ostatnia aktywność
        </div>

        {/* Placeholder Widget 3 */}
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 min-h-50 flex items-center justify-center text-slate-500">
          Widget: Skróty
        </div>
      </div>
    </div>
  );
};
