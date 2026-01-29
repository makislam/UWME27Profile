// Survey Question Types and Configuration

export type QuestionType =
    | 'text'
    | 'textarea'
    | 'number'
    | 'select'
    | 'multiselect'
    | 'slider'
    | 'rating'
    | 'year'
    | 'hexcolor'
    | 'coopterm';

export interface QuestionOption {
    value: string;
    label: string;
}

export interface Question {
    key: string;
    label: string;
    type: QuestionType;
    required?: boolean;
    options?: QuestionOption[];
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
    helpText?: string;
    condition?: { questionKey: string; value: unknown };
}

export interface SurveySection {
    id: string;
    title: string;
    description?: string;
    questions: Question[];
}

export interface SurveyConfig {
    sections: SurveySection[];
}

// Helper to create options from array
const opts = (values: string[]): QuestionOption[] =>
    values.map(v => ({ value: v, label: v }));

// ============================================
// SURVEY CONFIGURATION
// ============================================

export const surveyConfig: SurveyConfig = {
    sections: [
        // SECTION 1: DEMOGRAPHICS
        {
            id: 'demographics',
            title: 'Demographics',
            description: 'Basic information about you',
            questions: [
                { key: 'demographics.birthYear', label: 'What year were you born?', type: 'year', min: 1995, max: 2010 },
                { key: 'demographics.gender', label: 'What is your gender?', type: 'select', options: opts(['Man', 'Woman', 'Non-binary', 'Other', 'Prefer not to specify']) },
                { key: 'demographics.sexualOrientation', label: 'What is your sexual orientation?', type: 'select', options: opts(['Heterosexual/Straight', 'Homosexual/Gay/Lesbian', 'Bisexual', 'Asexual', 'Pansexual', 'Questioning/Unsure', 'Other', 'Prefer not to specify']) },
                { key: 'demographics.religion', label: 'What is your religious/spiritual affiliation?', type: 'select', options: opts(['Agnostic', 'Atheist', 'Buddhist', 'Catholic', 'Christian', 'Hindu', 'Jewish', 'Muslim', 'Sikh', 'Orthodox Christian', 'Other', 'Prefer not to specify']) },
                { key: 'demographics.multilingual', label: 'Are you multilingual?', type: 'select', options: opts(['Yes', 'No', 'Prefer not to answer']) },
                { key: 'demographics.languages', label: 'What languages do you speak? (besides English)', type: 'textarea', placeholder: 'e.g., Mandarin, French, Spanish', condition: { questionKey: 'demographics.multilingual', value: 'Yes' } },
                { key: 'demographics.homeLanguages', label: 'What languages do you speak at home?', type: 'textarea', placeholder: 'e.g., English, Cantonese' },
                { key: 'demographics.ethnicity', label: 'What racial or ethnic groups describe you?', type: 'multiselect', options: opts(['East Asian', 'South Asian', 'Southeast Asian', 'Middle Eastern', 'Black/African', 'White/Caucasian', 'Hispanic/Latino', 'Indigenous', 'Mixed', 'Other', 'Prefer not to specify']) },
                { key: 'demographics.outOfProvince', label: 'Are you an out-of-province student?', type: 'select', options: opts(['Yes', 'No', 'Prefer not to answer']) },
                { key: 'demographics.international', label: 'Are you an international student?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'demographics.homeCity', label: "Where is your family's home located?", type: 'text', placeholder: 'e.g., Toronto, ON' },
                { key: 'demographics.siblings', label: 'How many siblings do you have?', type: 'number', min: 0, max: 10 },
                { key: 'demographics.siblingOrder', label: 'Are you the eldest, youngest, or middle?', type: 'select', options: opts(['Eldest', 'Middle', 'Youngest', 'Only child']), condition: { questionKey: 'demographics.siblings', value: 1 } },
                { key: 'demographics.siblingAtWaterloo', label: 'Have any of your siblings studied at Waterloo?', type: 'select', options: opts(['Yes', 'No', 'Unsure']) },
                { key: 'demographics.parentEducation', label: 'What is the highest level of education of your parents?', type: 'select', options: opts(['Did not complete high school', 'High school', 'Some postsecondary', 'Postsecondary Diploma/Degree', 'Masters', 'Doctorate', 'Prefer not to answer']) },
                { key: 'demographics.parentIncome', label: "What was your parents' total income when you were admitted?", type: 'select', options: opts(['0-49k/year', '50k-99k/year', '100k-149k/year', '150k-199k/year', '200k-249k/year', '250k-299k/year', '300k-349k/year', '350k+/year', 'Prefer not to say', 'Unsure']) },
            ]
        },

        // SECTION 2: PRE-UNIVERSITY
        {
            id: 'preuniversity',
            title: 'Pre-University',
            description: 'Your high school experience and admissions',
            questions: [
                { key: 'preuni.hsAverage', label: 'What was your high school admissions average?', type: 'number', min: 70, max: 100, step: 0.1 },
                { key: 'preuni.adjustmentFactor', label: 'What was your high school adjustment factor?', type: 'number', min: 0, max: 25, step: 0.1, helpText: 'Check the Waterloo Adjustment Factors PDF' },
                { key: 'preuni.cegep', label: 'Did you attend CEGEP?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'preuni.gapYear', label: 'Did you take a gap year?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'preuni.gapYearReason', label: 'Why did you take a gap year?', type: 'textarea', condition: { questionKey: 'preuni.gapYear', value: 'Yes' } },
                { key: 'preuni.enrichment', label: 'Which enrichment programs were you in?', type: 'multiselect', options: opts(['AP', 'IB', 'Gifted', 'TOPS', 'MaCS', 'SHSM', 'Enriched STEM Program', 'None', 'Other']) },
                { key: 'preuni.extracurriculars', label: 'Which extracurriculars were you part of in high school?', type: 'multiselect', options: opts(['DECA', 'SHAD', 'FIRST Robotics', 'VEX Robotics', 'Debate Club', 'Model UN', 'Student Government', 'Math Club', 'CS Club', 'Chess Club', 'Band/Orchestra', 'Sports Team', 'Other']) },
                { key: 'preuni.sports', label: 'What sports did you play in high school?', type: 'textarea', placeholder: 'e.g., Badminton, Basketball, Swimming' },
                { key: 'preuni.volunteerHours', label: 'How many volunteer hours did you complete?', type: 'select', options: opts(['0-39', '40-99', '100-149', '150-199', '200-249', '250+']) },
                { key: 'preuni.hsHackathons', label: 'How many hackathons did you attend in high school?', type: 'number', min: 0, max: 20 },
                { key: 'preuni.firstLanguage', label: 'What was your first programming language?', type: 'select', options: opts(['Python', 'Java', 'JavaScript', 'C', 'C++', 'C#', 'Swift', 'Scratch', 'Visual Basic', 'Other']) },
                { key: 'preuni.programmingYears', label: 'Years of programming experience before 1A?', type: 'select', options: opts(['0-1 year', '2-5 years', '6-10 years', '10+ years']) },
                { key: 'preuni.relevantJobExp', label: 'Did you have SE-related job experience before 1A?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'preuni.otherJobExp', label: 'What other job experience did you have?', type: 'textarea', placeholder: 'e.g., Cashier, Tutor, Lifeguard' },
                { key: 'preuni.otherUnis', label: 'What other universities did you apply to?', type: 'textarea', placeholder: 'e.g., UofT, McMaster, UBC' },
                { key: 'preuni.uwRank', label: 'How did you rank Waterloo among your choices?', type: 'number', min: 1, max: 10 },
                { key: 'preuni.whyWaterloo', label: 'Why did you choose Waterloo?', type: 'multiselect', options: opts(['Co-op', 'Reputation', 'Interest in program', 'Cohort system', 'Close to home', 'Far from home', 'Friends', 'Scholarship', 'Research opportunities', 'Other']) },
                { key: 'preuni.hsKnownPeople', label: 'How many people from HS also went to Waterloo?', type: 'select', options: opts(['0-1', '2-5', '6-10', '11-20', '20+']) },
            ]
        },

        // SECTION 3: ACADEMICS
        {
            id: 'academics',
            title: 'University Academics',
            description: 'Your academic experience at Waterloo',
            questions: [
                { key: 'academics.stream', label: 'What stream are you in?', type: 'select', options: opts(['Stream 4', 'Stream 8', 'Stream 8x', 'Other']) },
                { key: 'academics.transferIn', label: 'Did you transfer into this program?', type: 'select', options: opts(['No', 'Yes']) },
                { key: 'academics.transferFrom', label: 'Which program did you transfer from?', type: 'text', condition: { questionKey: 'academics.transferIn', value: 'Yes' } },
                { key: 'academics.specialization', label: 'Did you do any specializations?', type: 'text', placeholder: 'e.g., AI, HCI, or None' },
                { key: 'academics.option', label: 'Did you do any options?', type: 'text', placeholder: 'e.g., AI, or None' },
                { key: 'academics.minor', label: 'Did you minor in anything?', type: 'text', placeholder: 'e.g., Music, or None' },
                { key: 'academics.easiestTerm', label: 'Which was your easiest study term?', type: 'select', options: opts(['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B']) },
                { key: 'academics.hardestTerm', label: 'Which was your hardest study term?', type: 'select', options: opts(['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B']) },
                { key: 'academics.favProf', label: 'Favourite core course professor?', type: 'text' },
                { key: 'academics.favCourse', label: 'Favourite core course?', type: 'text' },
                { key: 'academics.leastFavCourse', label: 'Least favourite core course?', type: 'text' },
                { key: 'academics.mostUsefulCourse', label: 'Most useful core course?', type: 'text' },
                { key: 'academics.leastUsefulCourse', label: 'Least useful core course?', type: 'text' },
                { key: 'academics.favElective', label: 'Favourite elective course?', type: 'text' },
                { key: 'academics.term1AAvg', label: '1A term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term1BAvg', label: '1B term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term2AAvg', label: '2A term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term2BAvg', label: '2B term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term3AAvg', label: '3A term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term3BAvg', label: '3B term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term4AAvg', label: '4A term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.term4BAvg', label: '4B term average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.cumAvg', label: 'Cumulative average (%)', type: 'number', min: 0, max: 100 },
                { key: 'academics.classesFailed', label: 'How many classes did you fail?', type: 'number', min: 0, max: 20 },
                { key: 'academics.midtermsFailed', label: 'How many midterms did you fail?', type: 'number', min: 0, max: 50 },
                { key: 'academics.finalsFailed', label: 'How many finals did you fail?', type: 'number', min: 0, max: 20 },
                { key: 'academics.coopCourses', label: 'Did you take courses during co-op terms?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'academics.overloaded', label: 'Did you ever overload a term?', type: 'select', options: opts(['Yes', 'No']) },
                { key: 'academics.fydpCategory', label: 'FYDP category?', type: 'select', options: opts(['New Product', 'Advanced Technology', 'Consultant', 'Open-Source', 'Research', 'N/A']) },
                { key: 'academics.fydpEnjoyment', label: 'How much did you enjoy FYDP? (1-5)', type: 'rating', min: 1, max: 5 },
                { key: 'academics.fydpContinue', label: 'Will you continue FYDP after symposium?', type: 'select', options: opts(['Yes', 'No', 'Maybe']) },
            ]
        },
    ]
};

// Import additional sections
import { surveySections2 } from './surveyConfigPart2';
import { surveySections3 } from './surveyConfigPart3';

// Combine all sections
surveyConfig.sections = [
    ...surveyConfig.sections,
    ...surveySections2,
    ...surveySections3,
];

export default surveyConfig;
