import React, { useState, useMemo } from 'react';
import { Download, Info, ChevronDown, ChevronUp, CheckCircle2, AlertCircle } from 'lucide-react';
import ThemeToggle from './components/ThemeToggle';
import InputGroup from './components/InputGroup';
import ResultsChart from './components/ResultsChart';
import Accelerator from './components/Accelerator';
import { calculateProjections, formatCurrency } from './utils/calculations';
import { FinancialInputs } from './types';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<FinancialInputs>({
    targetFireAmount: 1500000,
    currentAge: 30,
    retirementAge: 55,
    currentNetWorth: 100000,
    monthlyContribution: 2000,
    annualReturnRate: 7,
  });

  const [showTable, setShowTable] = useState(false);

  const results = useMemo(() => calculateProjections(inputs), [inputs]);

  const handleInputChange = (field: keyof FinancialInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const exportCSV = () => {
    const headers = ['Age', 'Year', 'Net Worth', 'Coast Threshold', 'Total Contributions', 'Interest Earned', 'Coast Achieved'];
    const rows = results.data.map(d => [
      d.age,
      d.year,
      d.netWorth,
      d.coastThreshold,
      d.totalContributions,
      d.interestEarned,
      d.isCoastAchieved ? 'Yes' : 'No'
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "coast_fire_projections.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isCoastReachedAlready = results.coastReachedAge !== null && results.coastReachedAge <= inputs.currentAge;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-accent-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/30">
               <span className="text-white font-bold text-lg">C</span>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
              Coast FIRE Planner
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar - Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg shadow-slate-200/50 dark:shadow-black/20 border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700">
                <Info size={20} className="text-brand-500" />
                <h2 className="text-lg font-semibold">Your Parameters</h2>
              </div>

              <InputGroup 
                label="Target FIRE Amount"
                value={inputs.targetFireAmount}
                onChange={(v) => handleInputChange('targetFireAmount', v)}
                min={100000} max={5000000} step={10000}
                prefix="$"
              />
               <div className="grid grid-cols-2 gap-4">
                <InputGroup 
                  label="Current Age"
                  value={inputs.currentAge}
                  onChange={(v) => handleInputChange('currentAge', v)}
                  min={18} max={80}
                  suffix=" yrs"
                />
                <InputGroup 
                  label="Retire Age"
                  value={inputs.retirementAge}
                  onChange={(v) => handleInputChange('retirementAge', v)}
                  min={inputs.currentAge + 1} max={90}
                  suffix=" yrs"
                />
              </div>
              <InputGroup 
                label="Current Net Worth"
                value={inputs.currentNetWorth}
                onChange={(v) => handleInputChange('currentNetWorth', v)}
                min={0} max={2000000} step={1000}
                prefix="$"
              />
              <InputGroup 
                label="Monthly Contribution"
                value={inputs.monthlyContribution}
                onChange={(v) => handleInputChange('monthlyContribution', v)}
                min={0} max={20000} step={100}
                prefix="$"
              />
              <InputGroup 
                label="Annual Return"
                value={inputs.annualReturnRate}
                onChange={(v) => handleInputChange('annualReturnRate', v)}
                min={1} max={15} step={0.1}
                suffix="%"
                helperText="Inflation-adjusted expected return"
              />
            </div>

            {/* Explanation Card */}
            <div className="bg-accent-50 dark:bg-slate-800/50 rounded-xl p-6 border border-accent-100 dark:border-slate-700">
              <h3 className="font-bold text-accent-900 dark:text-accent-100 mb-2">What is Coast FIRE?</h3>
              <p className="text-sm text-accent-700 dark:text-slate-300">
                Coast FIRE is the point where you have enough invested that, without contributing another penny, compound interest alone will grow your portfolio to your retirement target by your desired age.
              </p>
            </div>
          </div>

          {/* Main Content - Results */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Status Banner */}
            <div className={`rounded-xl p-6 shadow-lg border flex items-start gap-4 transition-all duration-500 ${
                results.coastReachedAge !== null 
                ? 'bg-gradient-to-r from-brand-600 to-accent-600 text-white border-transparent' 
                : 'bg-white dark:bg-slate-800 border-orange-200 dark:border-orange-900/50'
            }`}>
                <div className={`p-3 rounded-full ${results.coastReachedAge ? 'bg-white/20' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600'}`}>
                    {results.coastReachedAge !== null ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                </div>
                <div>
                  <h2 className={`text-2xl font-bold mb-1 ${!results.coastReachedAge && 'text-slate-900 dark:text-slate-100'}`}>
                    {isCoastReachedAlready 
                      ? "You are Coast FIRE!" 
                      : results.coastReachedAge 
                        ? `Coast FIRE by Age ${results.coastReachedAge}` 
                        : "Keep Pushing!"}
                  </h2>
                  <p className={`text-sm opacity-90 ${!results.coastReachedAge && 'text-slate-600 dark:text-slate-400'}`}>
                    {results.coastReachedAge 
                      ? `If you stop saving at age ${results.coastReachedAge}, your $${formatCurrency(results.data.find(d => d.age === results.coastReachedAge)?.netWorth || 0)} will grow to hit your target of ${formatCurrency(inputs.targetFireAmount)}.`
                      : `With current inputs, you won't hit your exact target by ${inputs.retirementAge} purely by coasting. Consider increasing contributions or extending your timeline.`}
                  </p>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold tracking-wider">Projected at {inputs.retirementAge}</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{formatCurrency(results.projectedRetirementNetWorth)}</p>
                <p className={`text-xs mt-2 ${results.projectedRetirementNetWorth >= inputs.targetFireAmount ? 'text-green-600' : 'text-red-500'}`}>
                  {results.projectedRetirementNetWorth >= inputs.targetFireAmount ? 'Target Reached' : 'Short of Target'}
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold tracking-wider">Coast Threshold (Today)</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{formatCurrency(results.data[0].coastThreshold)}</p>
                <p className="text-xs mt-2 text-slate-500">Required to stop saving now</p>
              </div>
               <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold tracking-wider">Years to Coast</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {results.coastReachedAge ? Math.max(0, results.coastReachedAge - inputs.currentAge) : 'N/A'}
                </p>
                <p className="text-xs mt-2 text-slate-500">Years of contribution needed</p>
              </div>
            </div>

            {/* Chart Area */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 dark:text-slate-100">Wealth Projection</h3>
                <div className="flex items-center gap-2">
                   <span className="flex items-center text-xs text-slate-500">
                     <div className="w-3 h-3 bg-brand-600 rounded-full mr-1"></div> Net Worth
                   </span>
                   <span className="flex items-center text-xs text-slate-500">
                     <div className="w-3 h-3 border border-accent-500 border-dashed mr-1"></div> Coast Line
                   </span>
                </div>
              </div>
              <ResultsChart data={results.data} inputs={inputs} coastReachedAge={results.coastReachedAge} />
            </div>

            {/* Accelerator */}
            <Accelerator 
                inputs={inputs} 
                currentCoastAge={results.coastReachedAge}
                onApply={setInputs}
            />

            {/* Data Table Toggle */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700 overflow-hidden">
              <button 
                onClick={() => setShowTable(!showTable)}
                className="w-full p-4 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                 <span className="font-semibold text-slate-700 dark:text-slate-200">Detailed Yearly Breakdown</span>
                 <div className="flex items-center gap-3">
                    <button 
                        onClick={(e) => { e.stopPropagation(); exportCSV(); }}
                        className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 px-3 py-1 rounded border border-brand-200 bg-white"
                    >
                        <Download size={14} /> CSV
                    </button>
                    {showTable ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                 </div>
              </button>
              
              {showTable && (
                <div className="overflow-x-auto p-4">
                  <table className="min-w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900/50">
                      <tr>
                        <th className="px-4 py-3">Age</th>
                        <th className="px-4 py-3">Year</th>
                        <th className="px-4 py-3 text-right">Net Worth</th>
                        <th className="px-4 py-3 text-right">Coast Threshold</th>
                        <th className="px-4 py-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {results.data.map((row) => (
                        <tr key={row.age} className={`hover:bg-slate-50 dark:hover:bg-slate-750 ${row.age === results.coastReachedAge ? 'bg-brand-50 dark:bg-brand-900/20' : ''}`}>
                          <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{row.age}</td>
                          <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{row.year}</td>
                          <td className="px-4 py-3 text-right font-medium text-brand-600 dark:text-brand-400">{formatCurrency(row.netWorth)}</td>
                          <td className="px-4 py-3 text-right text-slate-500">{formatCurrency(row.coastThreshold)}</td>
                          <td className="px-4 py-3 text-center">
                            {row.isCoastAchieved ? (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                    Coasting
                                </span>
                            ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                                    Building
                                </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
