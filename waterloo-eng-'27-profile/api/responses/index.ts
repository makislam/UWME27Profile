import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory storage for development
const responses: Map<string, any> = new Map();
const answers: Map<string, any[]> = new Map();

export default function handler(req: VercelRequest, res: VercelResponse) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'POST') {
        // Create a new survey response
        const { cohortCode, sessionId, isSwitchedOut = false } = req.body;

        if (!cohortCode || !sessionId) {
            return res.status(400).json({ error: 'Missing cohortCode or sessionId' });
        }

        // Check if session already exists
        if (responses.has(sessionId)) {
            return res.status(200).json(responses.get(sessionId));
        }

        const newResponse = {
            id: responses.size + 1,
            cohortCode,
            sessionId,
            currentSection: null,
            isComplete: false,
            isSwitchedOut,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        responses.set(sessionId, newResponse);
        answers.set(sessionId, []);

        return res.status(201).json(newResponse);
    }

    if (req.method === 'GET') {
        // Get response by sessionId query param
        const { sessionId } = req.query;

        if (!sessionId || typeof sessionId !== 'string') {
            return res.status(400).json({ error: 'Missing sessionId query param' });
        }

        const response = responses.get(sessionId);
        if (!response) {
            return res.status(404).json({ error: 'Response not found' });
        }

        const responseAnswers = answers.get(sessionId) || [];
        return res.status(200).json({
            ...response,
            answers: responseAnswers.reduce((acc, ans) => {
                acc[ans.questionKey] = ans.answerValue;
                return acc;
            }, {} as Record<string, any>)
        });
    }

    if (req.method === 'PUT') {
        // Update response with new answers
        const { sessionId, answersToSave, currentSection, isComplete = false } = req.body;

        if (!sessionId) {
            return res.status(400).json({ error: 'Missing sessionId' });
        }

        const response = responses.get(sessionId);
        if (!response) {
            return res.status(404).json({ error: 'Response not found' });
        }

        // Update response metadata
        response.currentSection = currentSection || response.currentSection;
        response.isComplete = isComplete;
        response.updatedAt = new Date().toISOString();
        responses.set(sessionId, response);

        // Save or update answers
        if (answersToSave && typeof answersToSave === 'object') {
            const currentAnswers = answers.get(sessionId) || [];

            Object.entries(answersToSave).forEach(([key, value]) => {
                const existingIdx = currentAnswers.findIndex(a => a.questionKey === key);
                const answerObj = {
                    questionKey: key,
                    answerValue: value,
                    updatedAt: new Date().toISOString(),
                };

                if (existingIdx >= 0) {
                    currentAnswers[existingIdx] = answerObj;
                } else {
                    currentAnswers.push(answerObj);
                }
            });

            answers.set(sessionId, currentAnswers);
        }

        return res.status(200).json({
            ...response,
            savedAnswers: Object.keys(answersToSave || {}).length
        });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
