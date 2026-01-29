import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import SurveyForm from '@/components/survey/SurveyForm';

interface SurveyPageProps {
    cohortCode: string;
    cohortName: string;
    onBack: () => void;
}

const SurveyPage: React.FC<SurveyPageProps> = ({ cohortCode, cohortName, onBack }) => {
    const [isComplete, setIsComplete] = useState(false);

    if (isComplete) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md text-center"
                >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                        Thank You!
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">
                        Your response has been recorded. You're helping create the {cohortName} class profile!
                    </p>
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-all"
                    >
                        View Class Profile
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="hidden sm:inline">Back to Profile</span>
                    </button>

                    <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                        {cohortName} <span className="text-amber-600 dark:text-amber-500">Survey</span>
                    </span>

                    <div className="w-24" /> {/* Spacer for centering */}
                </div>
            </header>

            {/* Survey Content */}
            <main className="py-12 px-6">
                <div className="max-w-3xl mx-auto mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            {cohortName} Class Profile Survey
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                            Help us build the class profile! All questions are optional and responses are anonymous.
                            Your progress is saved automatically.
                        </p>
                    </motion.div>
                </div>

                <SurveyForm
                    cohortCode={cohortCode}
                    onComplete={() => setIsComplete(true)}
                />
            </main>
        </div>
    );
};

export default SurveyPage;
