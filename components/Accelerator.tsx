import React from 'react';
import { Zap, TrendingUp, PiggyBank } from 'lucide-react';
import { FinancialInputs } from '../types';
import { calculateProjections } from '../utils/calculations';

interface AcceleratorProps {
  inputs: FinancialInputs;
  currentCoastAge: number | null;
  onApply: (newInputs: FinancialInputs) => void;
}

const Accelerator: React.FC<AcceleratorProps> = ({ inputs, currentCoastAge, onApply }) => {
  const scenarios = [
    {
      id: 'save_more',
      icon: <PiggyBank className="w-5 h-5 text-green-500" />,
      title: 'Boost Savings',
      desc: 'Increase monthly contribution by $500',
      apply: (i: FinancialInputs) => ({ ...i, monthlyContribution: i.monthlyContribution + 500 }),
    },
    {
      id: 'return_rate',
      icon: <TrendingUp className="w-5 h-5 text-blue-500" />,
      title: 'Optimize Portfolio',
      desc: 'Assume 1% higher annual return',
      apply: (i: FinancialInputs) => ({ ...i, annualReturnRate: i.annualReturnRate + 1 }),
    },
    {
      id: 'lower_target',
      icon: <Zap className="w-5 h-5 text-purple-500" />,
      title: 'Lean FIRE',
      desc: 'Reduce target FIRE number by $100k',
      apply: (i: FinancialInputs) => ({ ...i, targetFireAmount: Math.max(0, i.targetFireAmount - 100000) }),
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="text-yellow-500 fill-yellow-500" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Coast Accelerator</h3>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
        See how small changes can speed up your timeline. Click to apply these changes to your plan.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarios.map((scenario) => {
            const hypotheticalInputs = scenario.apply(inputs);
            const result = calculateProjections(hypotheticalInputs);
            const newAge = result.coastReachedAge;
            
            let improvement = '';
            if (currentCoastAge === null && newAge !== null) {
                improvement = `Reach Coast by ${newAge}!`;
            } else if (currentCoastAge !== null && newAge !== null) {
                const diff = currentCoastAge - newAge;
                if (diff > 0) improvement = `${diff} years sooner`;
                else if (diff === 0) improvement = `No change in age`;
                else improvement = `${Math.abs(diff)} years later`;
            } else {
                improvement = "Still not reaching";
            }

            return (
                <button
                    key={scenario.id}
                    onClick={() => onApply(hypotheticalInputs)}
                    className="flex flex-col items-start p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-slate-750 transition-all group text-left"
                >
                    <div className="flex items-center justify-between w-full mb-2">
                        <div className="p-2 bg-slate-100 dark:bg-slate-900 rounded-full group-hover:bg-white dark:group-hover:bg-slate-800">
                            {scenario.icon}
                        </div>
                        <span className="text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 px-2 py-1 rounded-full">
                            {improvement}
                        </span>
                    </div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">{scenario.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{scenario.desc}</p>
                </button>
            );
        })}
      </div>
    </div>
  );
};

export default Accelerator;
