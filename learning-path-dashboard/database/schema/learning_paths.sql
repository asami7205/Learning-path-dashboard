-- Learning paths table for user skill sequences
CREATE TABLE IF NOT EXISTS learning_paths (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    skill_id INTEGER REFERENCES skills(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'enrolled', -- enrolled, in_progress, completed, paused
    priority INTEGER DEFAULT 1,
    target_completion_date DATE,
    notes TEXT,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, skill_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_learning_paths_user ON learning_paths(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_paths_skill ON learning_paths(skill_id);
CREATE INDEX IF NOT EXISTS idx_learning_paths_status ON learning_paths(status);