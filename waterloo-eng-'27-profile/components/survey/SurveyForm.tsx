import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';
import surveyConfig, { SurveySection, Question } from '@/data/surveyConfig';
import { QuestionInput } from './QuestionInputs';

interface SurveyFormProps {
    cohortCode: string;
    onComplete?: () => void;
}

type Answers = Record<string, unknown>;

// Generate a session ID for anonymous tracking
const generateSessionId = () => {
    return crypto.randomUUID ? crypto.randomUUID() :
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
};

const SurveyForm: React.FC<SurveyFormProps> = ({ cohortCode, onComplete }) => {
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
    const [answers, setAnswers] = useState<Answers>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [sessionId, setSessionId] = useState<string>('');

    const sections = surveyConfig.sections;
    const currentSection = sections[currentSectionIndex];
    const isFirstSection = currentSectionIndex === 0;
    const isLastSection = currentSectionIndex === sections.length - 1;

    // Initialize session
    useEffect(() => {
        const stored = localStorage.getItem(`survey_session_${cohortCode}`);
        if (stored) {
            const data = JSON.parse(stored);
            setSessionId(data.sessionId);
            setAnswers(data.answers || {});
            setCurrentSectionIndex(data.sectionIndex || 0);
        } else {
            const newId = generateSessionId();
            setSessionId(newId);
            localStorage.setItem(`survey_session_${cohortCode}`, JSON.stringify({
                sessionId: newId,
                answers: {},
                sectionIndex: 0
            }));
        }
    }, [cohortCode]);

    // Save progress to localStorage
    const saveProgress = useCallback(() => {
        if (!sessionId) return;
        localStorage.setItem(`survey_session_${cohortCode}`, JSON.stringify({
            sessionId,
            answers,
            sectionIndex: currentSectionIndex
        }));
    }, [cohortCode, sessionId, answers, currentSectionIndex]);

    useEffect(() => {
        saveProgress();
    }, [saveProgress]);

    // Check if a question should be shown based on conditions
    const shouldShowQuestion = (question: Question): boolean => {
        if (!question.condition) return true;
        const { questionKey, value } = question.condition;
        return answers[questionKey] === value;
    };

    const handleAnswerChange = (key: string, value: unknown) => {
        setAnswers(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleNext = () => {
        if (isLastSection) {
            handleSubmit();
        } else {
            setCurrentSectionIndex(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePrev = () => {
        if (!isFirstSection) {
            setCurrentSectionIndex(prev => prev - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            // TODO: Submit to API
            console.log('Submitting survey:', { cohortCode, sessionId, answers });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Clear local storage on success
            localStorage.removeItem(`survey_session_${cohortCode}`);

            onComplete?.();
        } catch (error) {
            console.error('Error submitting survey:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Calculate progress
    const progress = ((currentSectionIndex + 1) / sections.length) * 100;

    return (
        <div className="max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Section {currentSectionIndex + 1} of {sections.length}
                    </span>
                    <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
                        {Math.round(progress)}% complete
                    </span>
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                {/* Section dots */}
                <div className="flex justify-center gap-1 mt-4">
                    {sections.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSectionIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${idx === currentSectionIndex
                                ? 'w-6 bg-amber-500'
                                : idx < currentSectionIndex
                                    ? 'bg-amber-400'
                                    : 'bg-slate-300 dark:bg-slate-600'
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* Section Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSection.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Section Header */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                            {currentSection.title}
                        </h2>
                        {currentSection.description && (
                            <p className="text-slate-600 dark:text-slate-400">
                                {currentSection.description}
                            </p>
                        )}
                    </div>

                    {/* Questions */}
                    <div className="space-y-6">
                        {currentSection.questions
                            .filter(shouldShowQuestion)
                            .map((question) => (
                                <div
                                    key={question.key}
                                    className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
                                >
                                    <label className="block mb-3">
                                        <span className="text-slate-900 dark:text-white font-medium">
                                            {question.label}
                                        </span>
                                        {question.required && (
                                            <span className="text-red-500 ml-1">*</span>
                                        )}
                                    </label>
                                    {question.helpText && (
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                                            {question.helpText}
                                        </p>
                                    )}
                                    <QuestionInput
                                        question={question}
                                        value={answers[question.key]}
                                        onChange={(value) => handleAnswerChange(question.key, value)}
                                    />
                                </div>
                            ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                <button
                    onClick={handlePrev}
                    disabled={isFirstSection}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200
            ${isFirstSection
                            ? 'opacity-50 cursor-not-allowed text-slate-400'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                >
                    <ChevronLeft className="w-5 h-5" />
                    Previous
                </button>

                <button
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-all duration-200 shadow-lg shadow-amber-500/20"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Submitting...
                        </>
                    ) : isLastSection ? (
                        <>
                            <Check className="w-5 h-5" />
                            Submit Survey
                        </>
                    ) : (
                        <>
                            Next
                            <ChevronRight className="w-5 h-5" />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default SurveyForm;
