// API Client for the Class Profile System

const API_BASE = '/api';

interface ApiResponse<T> {
    data?: T;
    error?: string;
}

// Cohort types
export interface Cohort {
    id: number;
    code: string;
    name: string;
    fullName: string;
    program: string;
    graduationYear: number;
    cohortSize: number | null;
    isActive: boolean;
    primaryColor: string;
    createdAt: string;
}

// Response types
export interface SurveyResponse {
    id: number;
    cohortCode: string;
    sessionId: string;
    currentSection: string | null;
    isComplete: boolean;
    isSwitchedOut: boolean;
    createdAt: string;
    updatedAt: string;
    answers?: Record<string, unknown>;
}

// Stats types
export interface CohortStats {
    cohort: {
        code: string;
        name: string;
        totalResponses: number;
    };
    sections: Record<string, SectionStats>;
}

export interface SectionStats {
    questionCount: number;
    responseCount: number;
    data: Record<string, QuestionStats>;
}

export interface QuestionStats {
    label: string;
    type: string;
    responseCount: number;
    values?: Record<string, number>;
    stats?: { min: number; max: number; avg: number; median: number };
}

// API Functions

export async function getCohorts(): Promise<ApiResponse<Cohort[]>> {
    try {
        const res = await fetch(`${API_BASE}/cohorts`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch cohorts');
        return { data: data.cohorts };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export async function createSurveyResponse(
    cohortCode: string,
    sessionId: string,
    isSwitchedOut = false
): Promise<ApiResponse<SurveyResponse>> {
    try {
        const res = await fetch(`${API_BASE}/responses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cohortCode, sessionId, isSwitchedOut }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to create response');
        return { data };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export async function getSurveyResponse(sessionId: string): Promise<ApiResponse<SurveyResponse>> {
    try {
        const res = await fetch(`${API_BASE}/responses?sessionId=${sessionId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch response');
        return { data };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export async function saveSurveyAnswers(
    sessionId: string,
    answers: Record<string, unknown>,
    currentSection?: string,
    isComplete = false
): Promise<ApiResponse<SurveyResponse>> {
    try {
        const res = await fetch(`${API_BASE}/responses`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sessionId,
                answersToSave: answers,
                currentSection,
                isComplete
            }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to save answers');
        return { data };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export async function getCohortStats(cohortCode: string): Promise<ApiResponse<CohortStats>> {
    try {
        const res = await fetch(`${API_BASE}/stats?cohortCode=${cohortCode}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch stats');
        return { data };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export default {
    getCohorts,
    createSurveyResponse,
    getSurveyResponse,
    saveSurveyAnswers,
    getCohortStats,
};
