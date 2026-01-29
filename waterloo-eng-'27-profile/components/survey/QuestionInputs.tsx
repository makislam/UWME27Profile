import React from 'react';
import { Question } from '@/data/surveyConfig';

interface QuestionProps {
    question: Question;
    value: unknown;
    onChange: (value: unknown) => void;
    isDark?: boolean;
}

// Base input styles
const inputClass = `w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 
  bg-white dark:bg-slate-800 text-slate-900 dark:text-white 
  focus:ring-2 focus:ring-amber-500 focus:border-transparent 
  transition-all duration-200 outline-none`;

const selectClass = `${inputClass} appearance-none cursor-pointer`;

// TEXT QUESTION
export const TextQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => (
    <input
        type="text"
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.placeholder}
        className={inputClass}
    />
);

// TEXTAREA QUESTION
export const TextareaQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => (
    <textarea
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.placeholder}
        rows={3}
        className={`${inputClass} resize-none`}
    />
);

// NUMBER QUESTION
export const NumberQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => (
    <input
        type="number"
        value={(value as number) ?? ''}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
        min={question.min}
        max={question.max}
        step={question.step || 1}
        placeholder={question.placeholder}
        className={inputClass}
    />
);

// YEAR QUESTION  
export const YearQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => {
    const years = [];
    const min = question.min || 1990;
    const max = question.max || new Date().getFullYear();
    for (let y = max; y >= min; y--) {
        years.push(y);
    }

    return (
        <select
            value={(value as number) || ''}
            onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
            className={selectClass}
        >
            <option value="">Select year...</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
    );
};

// SELECT QUESTION
export const SelectQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => (
    <select
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
        className={selectClass}
    >
        <option value="">Select an option...</option>
        {question.options?.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
    </select>
);

// MULTISELECT QUESTION
export const MultiSelectQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => {
    const selected = (value as string[]) || [];

    const toggle = (optValue: string) => {
        if (selected.includes(optValue)) {
            onChange(selected.filter(v => v !== optValue));
        } else {
            onChange([...selected, optValue]);
        }
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {question.options?.map(opt => (
                <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggle(opt.value)}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200
            ${selected.includes(opt.value)
                            ? 'bg-amber-500 border-amber-500 text-white'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                        }`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
};

// SLIDER QUESTION
export const SliderQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => {
    const min = question.min || 0;
    const max = question.max || 100;
    const current = (value as number) ?? min;

    return (
        <div className="space-y-2">
            <input
                type="range"
                min={min}
                max={max}
                step={question.step || 1}
                value={current}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-sm text-slate-500">
                <span>{min}</span>
                <span className="font-medium text-amber-600 dark:text-amber-400">{current}</span>
                <span>{max}</span>
            </div>
        </div>
    );
};

// RATING QUESTION
export const RatingQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => {
    const min = question.min || 1;
    const max = question.max || 5;
    const current = (value as number) || 0;
    const options = [];
    for (let i = min; i <= max; i++) options.push(i);

    return (
        <div className="flex gap-2 flex-wrap">
            {options.map(n => (
                <button
                    key={n}
                    type="button"
                    onClick={() => onChange(n)}
                    className={`w-12 h-12 rounded-xl font-semibold transition-all duration-200
            ${current === n
                            ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-amber-400'
                        }`}
                >
                    {n}
                </button>
            ))}
        </div>
    );
};

// HEX COLOR QUESTION
export const HexColorQuestion: React.FC<QuestionProps> = ({ question, value, onChange }) => {
    const color = (value as string) || '#f59e0b';

    return (
        <div className="flex gap-4 items-center">
            <input
                type="color"
                value={color}
                onChange={(e) => onChange(e.target.value)}
                className="w-16 h-16 rounded-xl cursor-pointer border-0"
            />
            <input
                type="text"
                value={color}
                onChange={(e) => onChange(e.target.value)}
                placeholder="#FFFFFF"
                className={`${inputClass} flex-1`}
                pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
            />
        </div>
    );
};

// QUESTION RENDERER
export const QuestionInput: React.FC<QuestionProps> = (props) => {
    switch (props.question.type) {
        case 'text':
            return <TextQuestion {...props} />;
        case 'textarea':
            return <TextareaQuestion {...props} />;
        case 'number':
            return <NumberQuestion {...props} />;
        case 'year':
            return <YearQuestion {...props} />;
        case 'select':
            return <SelectQuestion {...props} />;
        case 'multiselect':
            return <MultiSelectQuestion {...props} />;
        case 'slider':
            return <SliderQuestion {...props} />;
        case 'rating':
            return <RatingQuestion {...props} />;
        case 'hexcolor':
            return <HexColorQuestion {...props} />;
        default:
            return <TextQuestion {...props} />;
    }
};

export default QuestionInput;
