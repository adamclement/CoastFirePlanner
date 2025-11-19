import React from 'react';

interface InputGroupProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  helperText?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  prefix,
  suffix,
  helperText
}) => {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-1">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
        <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
          {prefix}{value.toLocaleString()}{suffix}
        </span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-brand-600 dark:accent-brand-500"
        />
      </div>

      <div className="flex items-center mt-2 space-x-2">
        <div className="relative w-full">
          {prefix && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-slate-500 dark:text-slate-400 sm:text-sm">{prefix}</span>
            </div>
          )}
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className={`block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm py-2 ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-8' : 'pr-3'}`}
          />
          {suffix && (
             <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
             <span className="text-slate-500 dark:text-slate-400 sm:text-sm">{suffix}</span>
           </div>
          )}
        </div>
      </div>
      {helperText && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>}
    </div>
  );
};

export default InputGroup;
