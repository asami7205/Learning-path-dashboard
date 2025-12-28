-- Skills catalog table
CREATE TABLE IF NOT EXISTS skills (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    difficulty_level VARCHAR(20) DEFAULT 'beginner',
    estimated_hours INTEGER DEFAULT 10,
    prerequisites TEXT[], -- Array of skill IDs
    tags TEXT[], -- Array of skill tags
    icon_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_difficulty ON skills(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_skills_name ON skills(name);