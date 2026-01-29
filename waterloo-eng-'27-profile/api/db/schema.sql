-- Waterloo Engineering Class Profile Database Schema
-- For use with Vercel Postgres

-- Cohorts table (e.g., SE25, ME27, ECE28)
CREATE TABLE IF NOT EXISTS cohorts (
    id SERIAL PRIMARY KEY,
    code VARCHAR(10) UNIQUE NOT NULL,           -- e.g., "SE25", "ME27"
    name VARCHAR(100) NOT NULL,                 -- e.g., "Software Engineering 2025"
    program VARCHAR(50) NOT NULL,               -- e.g., "Software Engineering"
    graduation_year INT NOT NULL,
    cohort_size INT,                            -- Total students in cohort
    is_active BOOLEAN DEFAULT true,
    primary_color VARCHAR(7) DEFAULT '#f59e0b', -- Amber by default
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Survey responses (one row per respondent)
CREATE TABLE IF NOT EXISTS responses (
    id SERIAL PRIMARY KEY,
    cohort_id INT REFERENCES cohorts(id) ON DELETE CASCADE,
    session_id VARCHAR(64) UNIQUE NOT NULL,     -- Anonymous tracking via UUID
    current_section VARCHAR(50),                -- Track progress
    is_complete BOOLEAN DEFAULT false,
    is_switched_out BOOLEAN DEFAULT false,      -- For "switched out" survey
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Individual question answers (flexible JSONB storage)
CREATE TABLE IF NOT EXISTS answers (
    id SERIAL PRIMARY KEY,
    response_id INT REFERENCES responses(id) ON DELETE CASCADE,
    question_key VARCHAR(100) NOT NULL,         -- e.g., "demographics.gender"
    answer_value JSONB NOT NULL,                -- Flexible: string, number, array, etc.
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(response_id, question_key)           -- One answer per question per response
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_answers_question ON answers(question_key);
CREATE INDEX IF NOT EXISTS idx_answers_response ON answers(response_id);
CREATE INDEX IF NOT EXISTS idx_responses_cohort ON responses(cohort_id);
CREATE INDEX IF NOT EXISTS idx_responses_session ON responses(session_id);
CREATE INDEX IF NOT EXISTS idx_cohorts_code ON cohorts(code);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for auto-updating timestamps
DROP TRIGGER IF EXISTS update_cohorts_updated_at ON cohorts;
CREATE TRIGGER update_cohorts_updated_at
    BEFORE UPDATE ON cohorts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_responses_updated_at ON responses;
CREATE TRIGGER update_responses_updated_at
    BEFORE UPDATE ON responses
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_answers_updated_at ON answers;
CREATE TRIGGER update_answers_updated_at
    BEFORE UPDATE ON answers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert default cohort for testing
INSERT INTO cohorts (code, name, program, graduation_year, cohort_size)
VALUES ('ENG27', 'Engineering Class of 2027', 'General Engineering', 2027, 1500)
ON CONFLICT (code) DO NOTHING;
