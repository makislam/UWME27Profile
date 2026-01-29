import { SectionData } from '../types';

// =====================================================
// COMPREHENSIVE MOCK DATA FOR CLASS PROFILE
// Simulates 127 survey responses
// =====================================================

export const TOTAL_RESPONSES = 127;

// DEMOGRAPHICS
export const demographicsData: SectionData = {
  title: "Demographics",
  description: "A diverse cohort from across Canada and the world.",
  type: 'pie',
  data: [
    { name: 'Ontario', value: 65 },
    { name: 'Out of Province', value: 20 },
    { name: 'International', value: 15 },
  ]
};

export const genderData = {
  title: "Gender Distribution",
  data: [
    { name: 'Man', value: 72 },
    { name: 'Woman', value: 24 },
    { name: 'Non-binary', value: 3 },
    { name: 'Prefer not to say', value: 1 },
  ]
};

export const ethnicityData = {
  title: "Ethnicity",
  data: [
    { name: 'East Asian', value: 38 },
    { name: 'South Asian', value: 28 },
    { name: 'White/Caucasian', value: 18 },
    { name: 'Southeast Asian', value: 7 },
    { name: 'Middle Eastern', value: 4 },
    { name: 'Mixed', value: 3 },
    { name: 'Other', value: 2 },
  ]
};

export const religionData = {
  title: "Religious Affiliation",
  data: [
    { name: 'Agnostic/Atheist', value: 42 },
    { name: 'Christian', value: 18 },
    { name: 'Hindu', value: 12 },
    { name: 'Muslim', value: 10 },
    { name: 'Buddhist', value: 5 },
    { name: 'Sikh', value: 4 },
    { name: 'Catholic', value: 4 },
    { name: 'Other', value: 5 },
  ]
};

// PRE-UNIVERSITY
export const gradesData: SectionData = {
  title: "Entrance Averages",
  description: "The academic rigor required to join the class of 2027.",
  type: 'bar',
  data: [
    { name: '90-92%', value: 5 },
    { name: '93-94%', value: 15 },
    { name: '95-96%', value: 30 },
    { name: '97-98%', value: 35 },
    { name: '99%+', value: 15 },
  ]
};

export const enrichmentData = {
  title: "Enrichment Programs",
  data: [
    { name: 'IB', value: 32 },
    { name: 'AP', value: 28 },
    { name: 'Gifted', value: 24 },
    { name: 'TOPS', value: 8 },
    { name: 'MaCS', value: 5 },
    { name: 'None', value: 18 },
  ]
};

export const extracurricularsData = {
  title: "High School Extracurriculars",
  data: [
    { name: 'FIRST Robotics', value: 38 },
    { name: 'Math Club', value: 35 },
    { name: 'CS Club', value: 32 },
    { name: 'DECA', value: 22 },
    { name: 'Student Council', value: 20 },
    { name: 'Band/Orchestra', value: 18 },
    { name: 'Debate', value: 15 },
    { name: 'Sports Team', value: 42 },
  ]
};

export const firstProgLangData = {
  title: "First Programming Language",
  data: [
    { name: 'Python', value: 45 },
    { name: 'Java', value: 22 },
    { name: 'Scratch', value: 12 },
    { name: 'C++', value: 8 },
    { name: 'JavaScript', value: 6 },
    { name: 'Other', value: 7 },
  ]
};

// ACADEMICS
export const termAveragesData = {
  title: "Term Averages Over Time",
  data: [
    { term: '1A', avg: 82, min: 62, max: 98, median: 83 },
    { term: '1B', avg: 79, min: 58, max: 96, median: 80 },
    { term: '2A', avg: 77, min: 55, max: 95, median: 78 },
    { term: '2B', avg: 78, min: 58, max: 94, median: 79 },
    { term: '3A', avg: 80, min: 60, max: 96, median: 81 },
    { term: '3B', avg: 81, min: 62, max: 97, median: 82 },
    { term: '4A', avg: 83, min: 65, max: 98, median: 84 },
    { term: '4B', avg: 85, min: 68, max: 99, median: 86 },
  ]
};

export const hardestTermData = {
  title: "Hardest Study Term",
  data: [
    { name: '1A', value: 8 },
    { name: '1B', value: 22 },
    { name: '2A', value: 28 },
    { name: '2B', value: 18 },
    { name: '3A', value: 12 },
    { name: '3B', value: 8 },
    { name: '4A', value: 3 },
    { name: '4B', value: 1 },
  ]
};

export const favCourseData = {
  title: "Favourite Core Course",
  data: [
    { name: 'ME 100', value: 18 },
    { name: 'ME 321', value: 15 },
    { name: 'ME 269', value: 12 },
    { name: 'ME 351', value: 10 },
    { name: 'ME 481', value: 8 },
  ]
};

// CO-OP
export const coopData: SectionData = {
  title: "Co-op Locations",
  description: "Where our students are working.",
  type: 'bar',
  data: [
    { name: 'Toronto', value: 40 },
    { name: 'Waterloo', value: 25 },
    { name: 'USA (Cali)', value: 15 },
    { name: 'Remote', value: 10 },
    { name: 'Other', value: 10 },
  ]
};

export const coopSalariesData = {
  title: "Co-op Salaries by Term (CAD/hr)",
  data: [
    { term: 'Co-op 1', min: 18, q1: 22, median: 25, q3: 30, max: 45, avg: 26 },
    { term: 'Co-op 2', min: 20, q1: 26, median: 32, q3: 40, max: 55, avg: 33 },
    { term: 'Co-op 3', min: 22, q1: 32, median: 40, q3: 52, max: 70, avg: 42 },
    { term: 'Co-op 4', min: 25, q1: 38, median: 50, q3: 65, max: 85, avg: 52 },
    { term: 'Co-op 5', min: 28, q1: 45, median: 58, q3: 75, max: 95, avg: 60 },
    { term: 'Co-op 6', min: 30, q1: 50, median: 65, q3: 82, max: 110, avg: 68 },
  ]
};

export const coopCompaniesData = {
  title: "Top Co-op Companies",
  data: [
    { name: 'Google', value: 8 },
    { name: 'Amazon', value: 12 },
    { name: 'Meta', value: 5 },
    { name: 'Microsoft', value: 7 },
    { name: 'Shopify', value: 15 },
    { name: 'Tesla', value: 6 },
    { name: 'Apple', value: 4 },
    { name: 'AMD', value: 8 },
    { name: 'Intel', value: 5 },
    { name: 'Nvidia', value: 3 },
    { name: 'Startups', value: 22 },
    { name: 'Banks', value: 18 },
    { name: 'Other', value: 14 },
  ]
};

export const coopRolesData = {
  title: "Co-op Role Types",
  data: [
    { name: 'Mechanical Design', value: 28 },
    { name: 'Manufacturing', value: 18 },
    { name: 'Product Design', value: 15 },
    { name: 'Research', value: 12 },
    { name: 'Software', value: 10 },
    { name: 'QA/Testing', value: 8 },
    { name: 'Project Mgmt', value: 5 },
    { name: 'Other', value: 4 },
  ]
};

// LIFESTYLE
export const lifestyleData: SectionData = {
  title: "Lifestyle",
  description: "Average hours of sleep per night during study terms.",
  type: 'line',
  data: [
    { name: '< 4h', value: 10 },
    { name: '4-6h', value: 40 },
    { name: '6-7h', value: 30 },
    { name: '8h+', value: 20 },
  ]
};

export const housingData = {
  title: "Housing by Term",
  data: [
    { term: '1A', 'V1': 35, 'REV': 25, 'CMH': 15, 'UWP': 10, 'Off-campus': 10, 'Home': 5 },
    { term: '1B', 'V1': 20, 'REV': 15, 'CMH': 12, 'UWP': 18, 'Off-campus': 25, 'Home': 10 },
    { term: '2A', 'UWP': 15, 'ICON': 20, 'Off-campus': 50, 'Home': 15 },
    { term: '2B', 'ICON': 18, 'Off-campus': 60, 'Home': 22 },
    { term: '3A', 'ICON': 12, 'Off-campus': 68, 'Home': 15, 'Exchange': 5 },
    { term: '3B', 'Off-campus': 72, 'Home': 18, 'Exchange': 10 },
    { term: '4A', 'Off-campus': 78, 'Home': 22 },
    { term: '4B', 'Off-campus': 75, 'Home': 25 },
  ]
};

export const studySpotData = {
  title: "Favourite Study Spots",
  data: [
    { name: 'DC Library', value: 28 },
    { name: 'E7', value: 22 },
    { name: 'Home', value: 18 },
    { name: 'MC', value: 12 },
    { name: 'SLC', value: 8 },
    { name: 'DP', value: 6 },
    { name: 'Other', value: 6 },
  ]
};

export const sleepTimeData = {
  title: "Bedtime Distribution",
  data: [
    { name: '10 PM', value: 3 },
    { name: '11 PM', value: 8 },
    { name: '12 AM', value: 22 },
    { name: '1 AM', value: 28 },
    { name: '2 AM', value: 25 },
    { name: '3 AM', value: 10 },
    { name: '4 AM+', value: 4 },
  ]
};

// HEALTH
export const exerciseData = {
  title: "Exercise Frequency",
  data: [
    { name: 'Daily (5-7x/week)', value: 15 },
    { name: 'Often (3-4x/week)', value: 28 },
    { name: 'Sometimes (1-2x/week)', value: 32 },
    { name: 'Occasionally', value: 15 },
    { name: 'Rarely/Never', value: 10 },
  ]
};

export const mentalHealthData = {
  title: "Mental Health Challenges",
  data: [
    { name: 'Burnout', value: 68 },
    { name: 'Anxiety', value: 52 },
    { name: 'Imposter Syndrome', value: 48 },
    { name: 'Depression', value: 28 },
    { name: 'Social Anxiety', value: 22 },
    { name: 'None', value: 18 },
  ]
};

export const imposterSyndromeData = {
  title: "Imposter Syndrome Over Time",
  data: [
    { period: 'First Year', 'Almost always': 35, 'Most of the time': 28, 'Sometimes': 22, 'Rarely': 10, 'Never': 5 },
    { period: 'Now', 'Almost always': 12, 'Most of the time': 18, 'Sometimes': 35, 'Rarely': 25, 'Never': 10 },
  ]
};

// RELATIONSHIPS
export const closeFriendsData = {
  title: "Close Friends From...",
  data: [
    { source: 'High School', avg: 4.2 },
    { source: 'Cohort', avg: 8.5 },
    { source: 'Co-op', avg: 2.8 },
    { source: 'Clubs', avg: 3.1 },
  ]
};

export const datingAppsData = {
  title: "Dating Apps Used",
  data: [
    { name: 'Hinge', value: 42 },
    { name: 'Tinder', value: 38 },
    { name: 'Bumble', value: 28 },
    { name: 'None', value: 35 },
  ]
};

export const relationshipsData = {
  title: "Romantic Relationships During Degree",
  data: [
    { name: '0', value: 32 },
    { name: '1', value: 38 },
    { name: '2', value: 18 },
    { name: '3+', value: 12 },
  ]
};

// FINANCE
export const studentLoansData = {
  title: "Student Loan Amounts",
  data: [
    { name: '$0', value: 45 },
    { name: '$1-20k', value: 18 },
    { name: '$20-40k', value: 15 },
    { name: '$40-60k', value: 12 },
    { name: '$60k+', value: 10 },
  ]
};

export const netWorthData = {
  title: "Current Net Worth (CAD)",
  data: [
    { name: 'Negative', value: 15 },
    { name: '$0-25k', value: 22 },
    { name: '$25-50k', value: 25 },
    { name: '$50-100k', value: 22 },
    { name: '$100k+', value: 16 },
  ]
};

// FUTURE PLANS
export const postGradPlansData = {
  title: "Post-Graduation Plans",
  data: [
    { name: 'Employment (accepted)', value: 68 },
    { name: 'Employment (seeking)', value: 12 },
    { name: 'Grad School', value: 10 },
    { name: 'Taking time off', value: 5 },
    { name: 'Entrepreneurship', value: 3 },
    { name: 'Unsure', value: 2 },
  ]
};

export const fullTimeCompData = {
  title: "Full-Time Total Compensation (Year 1, CAD)",
  data: [
    { name: '<$80k', value: 8 },
    { name: '$80-100k', value: 18 },
    { name: '$100-120k', value: 22 },
    { name: '$120-150k', value: 25 },
    { name: '$150-200k', value: 15 },
    { name: '$200k+', value: 12 },
  ]
};

export const workLocationData = {
  title: "Full-Time Work Location",
  data: [
    { name: 'Toronto/GTA', value: 35 },
    { name: 'USA (California)', value: 22 },
    { name: 'USA (Other)', value: 12 },
    { name: 'Waterloo', value: 8 },
    { name: 'Vancouver', value: 6 },
    { name: 'Remote', value: 8 },
    { name: 'Other', value: 9 },
  ]
};

// MISCELLANEOUS
export const favProgLangData = {
  title: "Favourite Programming Language",
  data: [
    { name: 'Python', value: 35 },
    { name: 'TypeScript', value: 18 },
    { name: 'Rust', value: 12 },
    { name: 'C++', value: 10 },
    { name: 'Go', value: 8 },
    { name: 'Java', value: 7 },
    { name: 'Other', value: 10 },
  ]
};

export const ideData = {
  title: "Favourite IDE",
  data: [
    { name: 'VS Code', value: 55 },
    { name: 'JetBrains', value: 22 },
    { name: 'Vim/Neovim', value: 12 },
    { name: 'Cursor', value: 6 },
    { name: 'Other', value: 5 },
  ]
};

export const osData = {
  title: "Operating System",
  data: [
    { name: 'macOS', value: 52 },
    { name: 'Windows', value: 35 },
    { name: 'Linux', value: 8 },
    { name: 'WSL', value: 5 },
  ]
};

export const browserData = {
  title: "Daily Browser",
  data: [
    { name: 'Chrome', value: 48 },
    { name: 'Arc', value: 18 },
    { name: 'Safari', value: 15 },
    { name: 'Firefox', value: 10 },
    { name: 'Edge', value: 5 },
    { name: 'Other', value: 4 },
  ]
};

export const phoneOSData = {
  title: "Phone OS",
  data: [
    { name: 'iOS', value: 72 },
    { name: 'Android', value: 28 },
  ]
};

// Summary string for Gemini context
export const DATA_CONTEXT_SUMMARY = `
You are the AI assistant for the University of Waterloo Mechanical Engineering Class of 2027 Profile.
There are ${TOTAL_RESPONSES} survey responses from ME '27 students.

Demographics:
- 65% from Ontario, 20% Out of Province, 15% International
- 72% Men, 24% Women, 3% Non-binary
- Top ethnicities: East Asian (38%), South Asian (28%), White (18%)

Pre-University:
- Average entrance grade: 96.2%
- 32% did IB, 28% did AP, 24% were in Gifted programs
- 45% learned Python as first language

Academics:
- Average cumulative: ~80%
- Hardest term: 2A (28%), 1B (22%)
- Favourite courses: ME 100, ME 321, ME 269

Co-op:
- Median salary progression: $25 → $32 → $40 → $50 → $58 → $65/hr
- Top companies: Shopify, Amazon, Google, AMD, Tesla
- 28% Mechanical Design, 18% Manufacturing, 15% Product Design

Lifestyle:
- 40% sleep 4-6 hours, 30% sleep 6-7 hours
- 28% go to bed at 1 AM, 25% at 2 AM
- Favourite study spots: DC Library, E7, Home

Health:
- 68% experienced burnout, 52% anxiety
- Imposter syndrome decreased significantly from 1st year to now

Finance:
- 45% had no student loans
- Median net worth: $37,500

Future:
- 68% have accepted full-time offers
- Median first-year TC: ~$125k CAD
- Top locations: Toronto (35%), California (22%)

Tech Preferences:
- 55% use VS Code, 52% use macOS, 72% use iPhone
- Favourite language: Python (35%), TypeScript (18%)

Tone: Professional, slightly witty, engineering-focused.
`;