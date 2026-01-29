// Survey Configuration Part 2: Life, Health, Relationships, Exchange, Finance
import { SurveySection, QuestionOption } from './surveyConfig';

const opts = (values: string[]): QuestionOption[] =>
    values.map(v => ({ value: v, label: v }));

export const surveySections2: SurveySection[] = [
    // SECTION 4: UNIVERSITY LIFE
    {
        id: 'unilife',
        title: 'University Life',
        description: 'Campus life, housing, and lifestyle',
        questions: [
            { key: 'life.housing1A', label: 'Where did you live in 1A?', type: 'select', options: opts(['At home', 'UWP', 'CMH', 'MKV', 'V1', 'REV', 'CLV', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.housing1B', label: 'Where did you live in 1B?', type: 'select', options: opts(['At home', 'UWP', 'CMH', 'MKV', 'V1', 'REV', 'CLV', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.housing2A', label: 'Where did you live in 2A?', type: 'select', options: opts(['At home', 'UWP', 'CMH', 'MKV', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.housing2B', label: 'Where did you live in 2B?', type: 'select', options: opts(['At home', 'UWP', 'CMH', 'MKV', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.housing3A', label: 'Where did you live in 3A?', type: 'select', options: opts(['At home', 'UWP', 'ICON', 'Off-campus', 'Other', 'On exchange']) },
            { key: 'life.housing3B', label: 'Where did you live in 3B?', type: 'select', options: opts(['At home', 'UWP', 'ICON', 'Off-campus', 'Other', 'On exchange']) },
            { key: 'life.housing4A', label: 'Where did you live in 4A?', type: 'select', options: opts(['At home', 'UWP', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.housing4B', label: 'Where did you live in 4B?', type: 'select', options: opts(['At home', 'UWP', 'ICON', 'Off-campus', 'Other']) },
            { key: 'life.roommates', label: 'Average number of roommates?', type: 'number', min: 0, max: 10 },
            { key: 'life.studySpot', label: 'Favourite study spot?', type: 'text', placeholder: 'e.g., DC, E7, Home, MC' },
            { key: 'life.noteDevice', label: 'What device do you use for notes?', type: 'select', options: opts(['iPad', 'Laptop', 'Pen & paper', 'Galaxy Tab', 'Other tablet', 'N/A']) },
            { key: 'life.noteApp', label: 'What note-taking software?', type: 'text', placeholder: 'e.g., Notion, Goodnotes, OneNote' },
            { key: 'life.sideProjects', label: 'How many side projects during university?', type: 'number', min: 0, max: 50 },
            { key: 'life.uniHackathons', label: 'How many hackathons in university?', type: 'number', min: 0, max: 30 },
            { key: 'life.techExtracurriculars', label: 'Technical extracurriculars?', type: 'textarea', placeholder: 'e.g., Blueprint, WATonomous, Rocketry' },
            { key: 'life.nonTechExtracurriculars', label: 'Non-technical extracurriculars?', type: 'textarea', placeholder: 'e.g., A Cappella, Poker Club' },
            { key: 'life.intramurals', label: 'Which intramurals did you play?', type: 'textarea', placeholder: 'e.g., Volleyball, Ultimate Frisbee' },
            { key: 'life.sleepTime', label: 'On average, when do you go to sleep?', type: 'select', options: opts(['10 PM', '11 PM', '12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', 'Later']) },
            { key: 'life.sleepHours', label: 'Average hours of sleep?', type: 'number', min: 1, max: 12 },
            { key: 'life.cookSchool', label: 'Times you cook per week (school)?', type: 'number', min: 0, max: 21 },
            { key: 'life.eatOutSchool', label: 'Times eating out per week (school)?', type: 'number', min: 0, max: 21 },
            { key: 'life.partyFrequency', label: 'How often do you party/go out?', type: 'select', options: opts(['Multiple times a week', 'Multiple times a month', 'A few times per term', 'A few times per year', 'Never']) },
        ]
    },

    // SECTION 5: HEALTH
    {
        id: 'health',
        title: 'Health',
        description: 'Physical and mental health during your degree',
        questions: [
            { key: 'health.hadCovid', label: 'Have you ever gotten COVID?', type: 'select', options: opts(['Yes', 'No', 'Unsure']) },
            { key: 'health.covidCount', label: 'How many times?', type: 'number', min: 1, max: 10, condition: { questionKey: 'health.hadCovid', value: 'Yes' } },
            { key: 'health.longCovid', label: 'Long COVID symptoms?', type: 'select', options: opts(['Yes', 'No', 'Unsure']), condition: { questionKey: 'health.hadCovid', value: 'Yes' } },
            { key: 'health.exerciseFreq', label: 'How often did you exercise?', type: 'select', options: opts(['Daily (5-7x/week)', 'Often (3-4x/week)', 'Sometimes (1-2x/week)', 'Occasionally (1-2x/month)', 'Rarely', 'Never']) },
            { key: 'health.exerciseTypes', label: 'What types of exercise?', type: 'multiselect', options: opts(['Weightlifting', 'Cardio/Running', 'Intramurals', 'Rock climbing', 'Swimming', 'Martial arts', 'Dance', 'Sports', 'Other']) },
            { key: 'health.mentalHealthTerms', label: 'Terms affected by mental health?', type: 'number', min: 0, max: 8 },
            { key: 'health.extensionRequests', label: 'Deadline extensions requested?', type: 'number', min: 0, max: 50 },
            { key: 'health.imposterFirst', label: 'Imposter syndrome in first year?', type: 'select', options: opts(['Almost always', 'Most of the time', 'Sometimes', 'Rarely', 'Never']) },
            { key: 'health.imposterNow', label: 'Imposter syndrome now?', type: 'select', options: opts(['Almost always', 'Most of the time', 'Sometimes', 'Rarely', 'Never']) },
            { key: 'health.selfEsteem', label: 'Self-esteem vs before university?', type: 'select', options: opts(['Better', 'About the same', 'Worse']) },
            { key: 'health.therapy', label: 'Have you been to therapy?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'health.counsellingResources', label: 'What counselling resources used?', type: 'multiselect', options: opts(['UW Counselling Services', 'External counselling', 'Engineering First Year Office', 'Other', 'None']) },
            { key: 'health.mentalHealthIssues', label: 'Mental health issues faced?', type: 'multiselect', options: opts(['Burnout', 'Anxiety', 'Depression', 'ADHD/Neurodivergence', 'Body Dysmorphia', 'Eating Disorders', 'Social Anxiety', 'PTSD', 'OCD', 'Grief', 'None', 'Prefer not to say']) },
            { key: 'health.burnoutFactors', label: 'Burnout contributing factors?', type: 'multiselect', options: opts(['Academics', 'Job search', 'Personal life', 'Work', 'Extracurriculars', 'Not experienced burnout']) },
            { key: 'health.erVisits', label: 'ER visits during undergrad?', type: 'number', min: 0, max: 20 },
        ]
    },

    // SECTION 6: RELATIONSHIPS
    {
        id: 'relationships',
        title: 'Friends, Relationships & More',
        description: 'Social life and connections',
        questions: [
            { key: 'rel.hsContact', label: 'How often in touch with HS friends?', type: 'select', options: opts(['Always (>1x/week)', 'Often (1x/week)', 'Sometimes (1x/month)', 'Rarely (<1x/month)', 'Never']) },
            { key: 'rel.closeFriendsHS', label: 'Close friends from high school?', type: 'number', min: 0, max: 50 },
            { key: 'rel.closeFriendsCohort', label: 'Close friends from your cohort?', type: 'number', min: 0, max: 50 },
            { key: 'rel.closeFriendsCoop', label: 'Close friends from co-op?', type: 'number', min: 0, max: 30 },
            { key: 'rel.closeFriendsClubs', label: 'Close friends from clubs?', type: 'number', min: 0, max: 30 },
            { key: 'rel.cohortMet', label: 'How many cohort members have you met?', type: 'number', min: 0, max: 200 },
            { key: 'rel.datingApps', label: 'Dating apps used?', type: 'multiselect', options: opts(['Hinge', 'Tinder', 'Bumble', 'Grindr', 'Other', 'Did not use']) },
            { key: 'rel.aphrodite', label: 'Participated in Aphrodite project?', type: 'multiselect', options: opts(['Yes - relationship pool', 'Yes - friendship pool', 'Never participated']) },
            { key: 'rel.relationships', label: 'Romantic relationships during degree?', type: 'number', min: 0, max: 20 },
            { key: 'rel.relationshipMonths', label: 'Months spent in a relationship?', type: 'number', min: 0, max: 60 },
            { key: 'rel.cohortDating', label: 'Ever dated someone in your cohort?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'rel.sexualPartners', label: 'Sexual partners during degree?', type: 'number', min: 0, max: 50 },
            { key: 'rel.ricePurityBefore', label: 'Rice purity score (before uni)?', type: 'number', min: 0, max: 100 },
            { key: 'rel.ricePurityNow', label: 'Rice purity score (now)?', type: 'number', min: 0, max: 100 },
            { key: 'rel.substancesDrunk', label: 'Ever drunk in class?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'rel.drugsUsed', label: 'Substances used?', type: 'multiselect', options: opts(['Alcohol', 'Caffeine', 'Nicotine/Tobacco', 'Weed (THC)', 'Adderall/Ritalin (unprescribed)', 'Mushrooms', 'LSD', 'Cocaine', 'None']) },
        ]
    },

    // SECTION 7: EXCHANGE
    {
        id: 'exchange',
        title: 'Exchange',
        description: 'Study abroad experience',
        questions: [
            { key: 'exchange.wentOnExchange', label: 'Did you go on exchange?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'exchange.term', label: 'Which term?', type: 'select', options: opts(['2A', '2B', '3A', '3B', '4A', '4B']), condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.university', label: 'Which university?', type: 'text', condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.country', label: 'Which country?', type: 'text', condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.workload', label: 'Workload compared to UW?', type: 'select', options: opts(['Significantly less', 'Somewhat less', 'About the same', 'Somewhat more', 'Significantly more']), condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.stress', label: 'Stress level compared to UW?', type: 'select', options: opts(['Significantly less', 'Somewhat less', 'About the same', 'Somewhat more', 'Significantly more']), condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.favourite', label: 'Favourite part of exchange?', type: 'textarea', condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.hardest', label: 'Hardest part of exchange?', type: 'textarea', condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
            { key: 'exchange.takeaway', label: 'Most valuable takeaway?', type: 'textarea', condition: { questionKey: 'exchange.wentOnExchange', value: 'Yes' } },
        ]
    },

    // SECTION 8: FINANCE
    {
        id: 'finance',
        title: 'Finance',
        description: 'Financial situation and planning',
        questions: [
            { key: 'finance.studentLoans', label: 'How much did you borrow in student loans (CAD)?', type: 'number', min: 0, max: 200000 },
            { key: 'finance.investedPercent', label: 'Percentage of net worth invested?', type: 'select', options: opts(['0%', '1-10%', '10-25%', '25-50%', '50-75%', '75-90%', '90-100%']) },
            { key: 'finance.netWorth', label: 'Current net worth (CAD)?', type: 'number', min: -200000, max: 500000 },
            { key: 'finance.financialSatisfaction', label: 'Financial situation satisfaction (1-10)?', type: 'rating', min: 1, max: 10 },
            { key: 'finance.craContact', label: 'Contacted by CRA for tax reasons?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'finance.unintentionalTaxFraud', label: 'Ever unintentionally committed tax fraud?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'finance.intentionalTaxFraud', label: 'Ever intentionally committed tax fraud?', type: 'select', options: opts(['Yes', 'No']) },
        ]
    },
];

export default surveySections2;
