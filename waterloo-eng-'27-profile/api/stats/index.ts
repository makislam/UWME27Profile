import type { VercelRequest, VercelResponse } from '@vercel/node';

// This would normally query from the database
// For now, returns mock statistics

interface StatResult {
    cohort: {
        code: string;
        name: string;
        totalResponses: number;
    };
    sections: Record<string, SectionStats>;
}

interface SectionStats {
    questionCount: number;
    responseCount: number;
    data: Record<string, QuestionStats>;
}

interface QuestionStats {
    label: string;
    type: string;
    responseCount: number;
    values?: Record<string, number>; // For categorical data
    stats?: { min: number; max: number; avg: number; median: number }; // For numeric data
}

export default function handler(req: VercelRequest, res: VercelResponse) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { cohortCode } = req.query;

    if (!cohortCode || typeof cohortCode !== 'string') {
        return res.status(400).json({ error: 'Missing cohortCode query param' });
    }

    // Return mock stats for now
    // In production, this would aggregate from the database
    const mockStats: StatResult = {
        cohort: {
            code: cohortCode,
            name: `Engineering '${cohortCode.slice(-2)}`,
            totalResponses: 0, // No responses yet
        },
        sections: {
            demographics: {
                questionCount: 16,
                responseCount: 0,
                data: {
                    'demographics.gender': {
                        label: 'What is your gender?',
                        type: 'select',
                        responseCount: 0,
                        values: {},
                    },
                    'demographics.ethnicity': {
                        label: 'What racial or ethnic groups describe you?',
                        type: 'multiselect',
                        responseCount: 0,
                        values: {},
                    },
                },
            },
            preuniversity: {
                questionCount: 18,
                responseCount: 0,
                data: {
                    'preuni.hsAverage': {
                        label: 'What was your high school admissions average?',
                        type: 'number',
                        responseCount: 0,
                        stats: { min: 0, max: 0, avg: 0, median: 0 },
                    },
                },
            },
            academics: {
                questionCount: 32,
                responseCount: 0,
                data: {},
            },
            coop: {
                questionCount: 45,
                responseCount: 0,
                data: {},
            },
        },
    };

    return res.status(200).json(mockStats);
}
