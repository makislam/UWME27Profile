// Survey Configuration Part 3: Co-op, Future, Misc, Final
import { SurveySection, QuestionOption } from './surveyConfig';

const opts = (values: string[]): QuestionOption[] =>
    values.map(v => ({ value: v, label: v }));

export const surveySections3: SurveySection[] = [
    // SECTION 9: CO-OP
    {
        id: 'coop',
        title: 'Co-op Experience',
        description: 'Your work term experiences',
        questions: [
            { key: 'coop.interviewLang', label: 'Primary interview programming language?', type: 'select', options: opts(['Python', 'Java', 'JavaScript', 'C++', 'TypeScript', 'Other']) },
            { key: 'coop.leetcodeEasy', label: 'Leetcode easy problems solved?', type: 'number', min: 0, max: 500 },
            { key: 'coop.leetcodeMedium', label: 'Leetcode medium problems solved?', type: 'number', min: 0, max: 500 },
            { key: 'coop.leetcodeHard', label: 'Leetcode hard problems solved?', type: 'number', min: 0, max: 200 },
            { key: 'coop.lateToInterview', label: 'Ever late to a co-op interview?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'coop.missedInterview', label: 'Ever missed a co-op interview?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'coop.wwBanned', label: 'Ever banned from WaterlooWorks?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'coop.offersRescinded', label: 'Co-op offers rescinded?', type: 'number', min: 0, max: 10 },
            { key: 'coop.termWithoutPlacement', label: 'Ever had a term without placement?', type: 'select', options: opts(['Yes', 'No']) },
            // Co-op 1
            { key: 'coop.coop1.source', label: 'Co-op 1: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement']) },
            { key: 'coop.coop1.company', label: 'Co-op 1: Company', type: 'text' },
            { key: 'coop.coop1.role', label: 'Co-op 1: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other']) },
            { key: 'coop.coop1.salary', label: 'Co-op 1: Hourly salary (CAD)?', type: 'number', min: 0, max: 150 },
            { key: 'coop.coop1.city', label: 'Co-op 1: City', type: 'text', placeholder: 'e.g., Toronto, Remote' },
            { key: 'coop.coop1.rating', label: 'Co-op 1: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            // Co-op 2
            { key: 'coop.coop2.source', label: 'Co-op 2: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement']) },
            { key: 'coop.coop2.company', label: 'Co-op 2: Company', type: 'text' },
            { key: 'coop.coop2.role', label: 'Co-op 2: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other']) },
            { key: 'coop.coop2.salary', label: 'Co-op 2: Hourly salary (CAD)?', type: 'number', min: 0, max: 200 },
            { key: 'coop.coop2.city', label: 'Co-op 2: City', type: 'text' },
            { key: 'coop.coop2.rating', label: 'Co-op 2: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            // Co-op 3
            { key: 'coop.coop3.source', label: 'Co-op 3: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement']) },
            { key: 'coop.coop3.company', label: 'Co-op 3: Company', type: 'text' },
            { key: 'coop.coop3.role', label: 'Co-op 3: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other']) },
            { key: 'coop.coop3.salary', label: 'Co-op 3: Hourly salary (CAD)?', type: 'number', min: 0, max: 200 },
            { key: 'coop.coop3.city', label: 'Co-op 3: City', type: 'text' },
            { key: 'coop.coop3.rating', label: 'Co-op 3: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            // Co-op 4
            { key: 'coop.coop4.source', label: 'Co-op 4: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement']) },
            { key: 'coop.coop4.company', label: 'Co-op 4: Company', type: 'text' },
            { key: 'coop.coop4.role', label: 'Co-op 4: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other']) },
            { key: 'coop.coop4.salary', label: 'Co-op 4: Hourly salary (CAD)?', type: 'number', min: 0, max: 250 },
            { key: 'coop.coop4.city', label: 'Co-op 4: City', type: 'text' },
            { key: 'coop.coop4.rating', label: 'Co-op 4: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            // Co-op 5
            { key: 'coop.coop5.source', label: 'Co-op 5: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement', 'N/A']) },
            { key: 'coop.coop5.company', label: 'Co-op 5: Company', type: 'text' },
            { key: 'coop.coop5.role', label: 'Co-op 5: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other', 'N/A']) },
            { key: 'coop.coop5.salary', label: 'Co-op 5: Hourly salary (CAD)?', type: 'number', min: 0, max: 300 },
            { key: 'coop.coop5.city', label: 'Co-op 5: City', type: 'text' },
            { key: 'coop.coop5.rating', label: 'Co-op 5: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            // Co-op 6
            { key: 'coop.coop6.source', label: 'Co-op 6: How did you find it?', type: 'select', options: opts(['WW First Round', 'WW Second Round', 'WW Continuous', 'External', 'Personal Connection', 'Returned', 'No placement', 'N/A']) },
            { key: 'coop.coop6.company', label: 'Co-op 6: Company', type: 'text' },
            { key: 'coop.coop6.role', label: 'Co-op 6: Role/type', type: 'select', options: opts(['Full-stack', 'Backend', 'Frontend', 'Mobile', 'Data Science', 'ML/AI', 'DevOps/Infra', 'QA', 'Embedded', 'Research', 'PM', 'Other', 'N/A']) },
            { key: 'coop.coop6.salary', label: 'Co-op 6: Hourly salary (CAD)?', type: 'number', min: 0, max: 300 },
            { key: 'coop.coop6.city', label: 'Co-op 6: City', type: 'text' },
            { key: 'coop.coop6.rating', label: 'Co-op 6: Experience rating (1-10)?', type: 'rating', min: 1, max: 10 },
            { key: 'coop.favCity', label: 'Favourite co-op city?', type: 'text' },
            { key: 'coop.interviewStory', label: 'Any fun interview stories?', type: 'textarea' },
        ]
    },

    // SECTION 10: FUTURE
    {
        id: 'future',
        title: 'Future Plans',
        description: 'Post-graduation plans',
        questions: [
            { key: 'future.peng', label: 'Do you plan on getting your P.Eng?', type: 'select', options: opts(['Yes', 'No', 'Maybe']) },
            { key: 'future.postGradPlan', label: 'Post-graduation plans?', type: 'select', options: opts(['Employment (accepted offer)', 'Employment (seeking)', 'Grad school', 'Entrepreneurship', 'Taking time off', 'Unsure', 'Other']) },
            { key: 'future.ftCompany', label: 'If employed, which company?', type: 'text', condition: { questionKey: 'future.postGradPlan', value: 'Employment (accepted offer)' } },
            { key: 'future.ftCity', label: 'City for full-time work?', type: 'text' },
            { key: 'future.ftRemoteDays', label: 'Remote days per week?', type: 'number', min: 0, max: 5 },
            { key: 'future.returningToCoop', label: 'Returning to a previous co-op?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'future.ftBaseSalary', label: 'Base salary (CAD)?', type: 'number', min: 0, max: 500000 },
            { key: 'future.ftSigningBonus', label: 'Signing bonus (CAD)?', type: 'number', min: 0, max: 300000 },
            { key: 'future.ftStockGrant', label: 'Total stock grant value (CAD)?', type: 'number', min: 0, max: 2000000 },
            { key: 'future.ftTotalComp', label: 'First-year total comp (CAD)?', type: 'number', min: 0, max: 2000000 },
            { key: 'future.ftOffers', label: 'Number of full-time offers received?', type: 'number', min: 0, max: 20 },
            { key: 'future.ftStartDate', label: 'When starting full-time?', type: 'select', options: opts(['Already started', 'May', 'June', 'July', 'August', 'September', 'Later', 'N/A']) },
            { key: 'future.ftMotivators', label: 'Top motivators for FT decision?', type: 'multiselect', options: opts(['Compensation', 'Interest in work', 'Company culture', 'Location', 'Proximity to friends', 'Proximity to family', 'Remote work', 'WLB', 'Growth opportunities', 'Other']) },
            { key: 'future.gradSchool', label: 'If grad school, which school?', type: 'text', condition: { questionKey: 'future.postGradPlan', value: 'Grad school' } },
            { key: 'future.gradProgram', label: 'Grad school program/research area?', type: 'text', condition: { questionKey: 'future.postGradPlan', value: 'Grad school' } },
            { key: 'future.contentment', label: 'How content with post-grad plans? (1-5)', type: 'rating', min: 1, max: 5 },
        ]
    },

    // SECTION 11: MISC
    {
        id: 'misc',
        title: 'Miscellaneous',
        description: 'Fun facts and more',
        questions: [
            { key: 'misc.pets', label: 'What pets do you have?', type: 'text', placeholder: 'e.g., Cat, Dog, None' },
            { key: 'misc.favColor', label: 'Favourite colour (hex code)?', type: 'hexcolor', placeholder: '#FFFFFF' },
            { key: 'misc.favEmoji', label: 'Favourite emoji?', type: 'text', placeholder: '😎' },
            { key: 'misc.favProgLang', label: 'Favourite programming language?', type: 'select', options: opts(['Python', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'C++', 'Java', 'C#', 'Kotlin', 'Swift', 'Other']) },
            { key: 'misc.favIDE', label: 'Favourite text editor/IDE?', type: 'select', options: opts(['VS Code', 'JetBrains', 'Vim/Neovim', 'Cursor', 'Sublime Text', 'Other']) },
            { key: 'misc.darkMode', label: 'Light or dark mode?', type: 'select', options: opts(['Dark mode', 'Light mode', 'Depends']) },
            { key: 'misc.brackets', label: 'Function brackets placement?', type: 'select', options: opts(['Same line', 'Next line', 'Depends']) },
            { key: 'misc.tabsSpaces', label: 'Tabs or spaces?', type: 'select', options: opts(['Tabs', 'Spaces', 'Depends']) },
            { key: 'misc.capsShift', label: 'Caps Lock or Shift for capitals?', type: 'select', options: opts(['Shift', 'Caps Lock', 'Depends']) },
            { key: 'misc.browser', label: 'Daily browser?', type: 'select', options: opts(['Chrome', 'Firefox', 'Safari', 'Arc', 'Edge', 'Brave', 'Other']) },
            { key: 'misc.os', label: 'OS for schoolwork?', type: 'select', options: opts(['macOS', 'Windows', 'Linux', 'WSL']) },
            { key: 'misc.phoneOS', label: 'Phone OS?', type: 'select', options: opts(['iOS', 'Android', 'Both']) },
            { key: 'misc.socialMediaHours', label: 'Social media hours per week?', type: 'select', options: opts(['0-1', '1-3', '3-5', '5-10', '10-20', '20+']) },
            { key: 'misc.socialMediaApps', label: 'Social media apps used?', type: 'multiselect', options: opts(['Discord', 'Instagram', 'Reddit', 'Twitter/X', 'TikTok', 'Facebook', 'Snapchat', 'LinkedIn', 'BeReal', 'Other']) },
            { key: 'misc.gamingHours', label: 'Gaming hours per week?', type: 'select', options: opts(['0-3', '3-5', '5-10', '10-20', '20+']) },
            { key: 'misc.games', label: 'Games frequently played?', type: 'textarea', placeholder: 'e.g., Valorant, League, Minecraft' },
            { key: 'misc.handedness', label: 'Left or right handed?', type: 'select', options: opts(['Left-handed', 'Right-handed', 'Ambidextrous']) },
            { key: 'misc.ironRingSize', label: 'Iron ring size?', type: 'text' },
            { key: 'misc.favGrocery', label: 'Favourite grocery store?', type: 'text' },
            { key: 'misc.favRestaurant', label: 'Favourite restaurant in Waterloo?', type: 'text' },
            { key: 'misc.favShawarma', label: 'Favourite shawarma place?', type: 'text' },
            { key: 'misc.favBoba', label: 'Favourite boba shop?', type: 'text' },
            { key: 'misc.countriesVisited', label: 'Countries visited during degree?', type: 'textarea' },
        ]
    },

    // SECTION 12: FINAL THOUGHTS
    {
        id: 'final',
        title: 'Final Thoughts',
        description: 'Memories, advice, and reflections',
        questions: [
            { key: 'final.consideredDropout', label: 'Ever considered dropping out?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'final.consideredSwitching', label: 'Ever considered switching programs?', type: 'select', options: opts(['Yes', 'No']) },
            { key: 'final.switchToProgram', label: 'If you redid it, what program/school?', type: 'text' },
            { key: 'final.favMemory', label: 'Favourite cohort-related memory?', type: 'textarea' },
            { key: 'final.favQuote', label: 'Favourite inspirational quote?', type: 'textarea' },
            { key: 'final.lifeTip', label: 'Best life hack/tip?', type: 'textarea' },
            { key: 'final.adviceFirstYear', label: 'Advice for your first-year self?', type: 'textarea' },
            { key: 'final.anythingElse', label: 'Anything else to add?', type: 'textarea' },
        ]
    },
];

export default surveySections3;
