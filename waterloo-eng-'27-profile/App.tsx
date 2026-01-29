import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Section from './components/Section';
import Assistant from './components/Assistant';
import { CustomPieChart, CustomBarChart, CustomAreaChart } from './components/Charts';
import {
  demographicsData, genderData, ethnicityData, religionData,
  gradesData, enrichmentData, extracurricularsData, firstProgLangData,
  termAveragesData, hardestTermData,
  coopData, coopSalariesData, coopCompaniesData, coopRolesData,
  lifestyleData, studySpotData, sleepTimeData,
  exerciseData, mentalHealthData,
  closeFriendsData, relationshipsData,
  studentLoansData, netWorthData,
  postGradPlansData, fullTimeCompData, workLocationData,
  favProgLangData, ideData, osData, browserData,
  TOTAL_RESPONSES
} from './data/mockData';
import { Github, Linkedin, ExternalLink, Sun, Moon, ClipboardList, Users, GraduationCap, Briefcase, Heart, DollarSign, Rocket, Code } from 'lucide-react';
import SurveyPage from '@/pages/SurveyPage';

// Cohort configuration
const COHORT = {
  code: 'ME27',
  name: "Mechanical '27",
  fullName: 'Waterloo Mechanical Engineering Class of 2027',
  program: 'Mechanical Engineering',
  graduationYear: 2027,
};

type View = 'profile' | 'survey';

// Stat Card Component
const StatCard = ({ value, label, color = 'amber' }: { value: string | number; label: string; color?: string }) => {
  const colorClasses: Record<string, string> = {
    amber: 'text-amber-600 dark:text-amber-500',
    indigo: 'text-indigo-600 dark:text-indigo-500',
    emerald: 'text-emerald-600 dark:text-emerald-500',
    rose: 'text-rose-600 dark:text-rose-500',
    sky: 'text-sky-600 dark:text-sky-500',
  };
  return (
    <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
      <div className={`text-3xl font-bold ${colorClasses[color] || colorClasses.amber}`}>{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
};

// Mini Bar Chart for simple horizontal bars
const MiniBarChart = ({ data, maxValue }: { data: { name: string; value: number }[]; maxValue?: number }) => {
  const max = maxValue || Math.max(...data.map(d => d.value));
  return (
    <div className="space-y-3">
      {data.slice(0, 6).map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-700 dark:text-slate-300">{item.name}</span>
            <span className="text-slate-500">{item.value}%</span>
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-500"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [currentView, setCurrentView] = useState<View>('profile');

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (currentView === 'survey') {
    return (
      <SurveyPage
        cohortCode={COHORT.code}
        cohortName={COHORT.name}
        onBack={() => setCurrentView('profile')}
      />
    );
  }

  return (
    <div className="min-h-screen selection:bg-amber-500/30 selection:text-amber-700 dark:selection:text-amber-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
            UW<span className="text-amber-600 dark:text-amber-500">ME</span>'27
          </span>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-400">
              {[
                { id: 'demographics', label: 'Demographics' },
                { id: 'academics', label: 'Academics' },
                { id: 'coop', label: 'Co-op' },
                { id: 'lifestyle', label: 'Lifestyle' },
                { id: 'future', label: 'Future' },
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className="hover:text-amber-600 dark:hover:text-white transition-colors"
                >
                  {section.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentView('survey')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-white font-medium hover:bg-amber-600 transition-colors shadow-sm"
            >
              <ClipboardList className="w-4 h-4" />
              <span className="hidden sm:inline">Take Survey</span>
            </button>

            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />

        {/* About Section */}
        <Section id="about" title="About This Profile">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">About the Program</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  The University of Waterloo's Engineering program is one of Canada's largest and most prestigious,
                  featuring the world's largest co-op program. Students complete 6 work terms throughout their degree.
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">About This Profile</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  This class profile showcases the {COHORT.fullName}. Data is self-reported through anonymous surveys.
                </p>
                <button onClick={() => setCurrentView('survey')} className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-medium hover:underline">
                  Contribute to the profile →
                </button>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/10 rounded-2xl p-6 border border-amber-200 dark:border-amber-800/30">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Survey Responses</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">Data from {TOTAL_RESPONSES} anonymous responses</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{TOTAL_RESPONSES}</div>
                    <div className="text-xs text-slate-500">Responses</div>
                  </div>
                  <button onClick={() => setCurrentView('survey')} className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20">
                    <ClipboardList className="w-5 h-5" />
                    Take Survey
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* DEMOGRAPHICS */}
        <Section id="demographics" title="Demographics" icon={<Users className="w-6 h-6" />}>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Geographic Distribution</h3>
              <CustomPieChart data={demographicsData.data} isDark={isDark} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Gender Distribution</h3>
              <CustomPieChart data={genderData.data} isDark={isDark} />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Ethnicity</h3>
              <MiniBarChart data={ethnicityData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Religious Affiliation</h3>
              <MiniBarChart data={religionData.data} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <StatCard value="65%" label="From Ontario" />
            <StatCard value="72%" label="Men" color="indigo" />
            <StatCard value="38%" label="East Asian" color="emerald" />
            <StatCard value="42%" label="Agnostic/Atheist" color="sky" />
          </div>
        </Section>

        {/* PRE-UNIVERSITY / ACADEMICS */}
        <Section id="academics" title="Academics" icon={<GraduationCap className="w-6 h-6" />} className="bg-slate-50 dark:bg-slate-900/30">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Entrance Averages</h3>
              <CustomBarChart data={gradesData.data} isDark={isDark} />
              <p className="text-slate-500 text-sm mt-4">Average entrance grade: <span className="font-semibold text-amber-600">96.2%</span></p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Hardest Study Term</h3>
              <CustomBarChart data={hardestTermData.data} isDark={isDark} />
              <p className="text-slate-500 text-sm mt-4">Most common: <span className="font-semibold text-amber-600">2A (28%)</span></p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Enrichment Programs</h3>
              <MiniBarChart data={enrichmentData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">HS Extracurriculars</h3>
              <MiniBarChart data={extracurricularsData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">First Programming Language</h3>
              <MiniBarChart data={firstProgLangData.data} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="96.2%" label="Avg Entrance Grade" />
            <StatCard value="80%" label="Cumulative Avg" color="indigo" />
            <StatCard value="32%" label="Did IB" color="emerald" />
            <StatCard value="45%" label="Python First" color="sky" />
          </div>
        </Section>

        {/* CO-OP */}
        <Section id="coop" title="Co-op Experience" icon={<Briefcase className="w-6 h-6" />}>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Co-op Locations</h3>
              <CustomBarChart data={coopData.data} isDark={isDark} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Role Types</h3>
              <CustomPieChart data={coopRolesData.data} isDark={isDark} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 mb-8">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Salary Progression (CAD/hr)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {coopSalariesData.data.map((term, i) => (
                <div key={i} className="text-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
                  <div className="text-xs text-slate-500 mb-1">{term.term}</div>
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-500">${term.median}</div>
                  <div className="text-xs text-slate-400">median</div>
                  <div className="text-xs text-slate-500 mt-1">${term.min} - ${term.max}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Top Companies</h3>
            <div className="flex flex-wrap gap-2">
              {coopCompaniesData.data.slice(0, 10).map((company, i) => (
                <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300">
                  {company.name} ({company.value})
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* LIFESTYLE & HEALTH */}
        <Section id="lifestyle" title="Lifestyle & Health" icon={<Heart className="w-6 h-6" />} className="bg-slate-50 dark:bg-slate-900/30">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Sleep Hours</h3>
              <CustomAreaChart data={lifestyleData.data} isDark={isDark} />
              <p className="text-slate-500 text-sm mt-4">40% average 4-6 hours per night 😴</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Bedtime Distribution</h3>
              <CustomBarChart data={sleepTimeData.data} isDark={isDark} />
              <p className="text-slate-500 text-sm mt-4">Peak bedtime: 1-2 AM 🌙</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Exercise Frequency</h3>
              <MiniBarChart data={exerciseData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Favourite Study Spots</h3>
              <MiniBarChart data={studySpotData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Mental Health Challenges</h3>
              <MiniBarChart data={mentalHealthData.data} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="68%" label="Experienced Burnout" color="rose" />
            <StatCard value="52%" label="Experienced Anxiety" color="indigo" />
            <StatCard value="28%" label="DC Library Enjoyers" color="emerald" />
            <StatCard value="28%" label="Exercise 3-4x/week" color="sky" />
          </div>
        </Section>

        {/* FINANCE & FUTURE */}
        <Section id="future" title="Finance & Future" icon={<Rocket className="w-6 h-6" />}>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Post-Graduation Plans</h3>
              <CustomPieChart data={postGradPlansData.data} isDark={isDark} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Full-Time Work Location</h3>
              <CustomBarChart data={workLocationData.data} isDark={isDark} />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">First-Year Total Comp (CAD)</h3>
              <MiniBarChart data={fullTimeCompData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Student Loans</h3>
              <MiniBarChart data={studentLoansData.data} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="68%" label="Have FT Offers" />
            <StatCard value="$125k" label="Median TC (Y1)" color="emerald" />
            <StatCard value="45%" label="No Student Loans" color="indigo" />
            <StatCard value="$37.5k" label="Median Net Worth" color="sky" />
          </div>
        </Section>

        {/* TECH PREFERENCES */}
        <Section id="tech" title="Tech Preferences" icon={<Code className="w-6 h-6" />} className="bg-slate-50 dark:bg-slate-900/30">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Favourite Language</h3>
              <MiniBarChart data={favProgLangData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Favourite IDE</h3>
              <MiniBarChart data={ideData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Operating System</h3>
              <MiniBarChart data={osData.data} />
            </div>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Daily Browser</h3>
              <MiniBarChart data={browserData.data} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <StatCard value="Python" label="Top Language" />
            <StatCard value="VS Code" label="Top IDE" color="indigo" />
            <StatCard value="macOS" label="Top OS" color="emerald" />
            <StatCard value="72%" label="Use iPhone" color="sky" />
          </div>
        </Section>

        {/* ASSISTANT */}
        <Section id="assistant" title="Data Assistant">
          <div className="max-w-4xl mx-auto">
            <Assistant />
          </div>
        </Section>
      </main>

      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 mt-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="font-bold text-xl block mb-2 text-slate-900 dark:text-white">UW<span className="text-amber-600 dark:text-amber-500">ME</span>'27</span>
            <p className="text-slate-500 text-sm">Class Profile • {TOTAL_RESPONSES} Responses</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-amber-600 dark:hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="text-slate-400 hover:text-amber-600 dark:hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;