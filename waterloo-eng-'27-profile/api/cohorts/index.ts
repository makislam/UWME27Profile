import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory storage for development (replace with Vercel Postgres in production)
const cohorts: Map<string, any> = new Map([
    ['ENG27', {
        id: 1,
        code: 'ENG27',
        name: "Engineering '27",
        fullName: 'Waterloo Engineering Class of 2027',
        program: 'Engineering',
        graduationYear: 2027,
        cohortSize: 1500,
        isActive: true,
        primaryColor: '#f59e0b',
        createdAt: new Date().toISOString(),
    }]
]);

export default function handler(req: VercelRequest, res: VercelResponse) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        // List all cohorts
        const cohortList = Array.from(cohorts.values()).filter(c => c.isActive);
        return res.status(200).json({ cohorts: cohortList });
    }

    if (req.method === 'POST') {
        // Create a new cohort
        const { code, name, fullName, program, graduationYear, cohortSize } = req.body;

        if (!code || !name || !program || !graduationYear) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (cohorts.has(code)) {
            return res.status(409).json({ error: 'Cohort already exists' });
        }

        const newCohort = {
            id: cohorts.size + 1,
            code,
            name,
            fullName: fullName || name,
            program,
            graduationYear,
            cohortSize: cohortSize || null,
            isActive: true,
            primaryColor: '#f59e0b',
            createdAt: new Date().toISOString(),
        };

        cohorts.set(code, newCohort);
        return res.status(201).json(newCohort);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
