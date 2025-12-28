-- Sample skills catalog with diverse categories and difficulty levels

INSERT INTO skills (name, category, description, difficulty_level, estimated_hours, prerequisites, tags, icon_url) VALUES 
-- Programming Skills
('JavaScript', 'Programming', 'Master modern JavaScript for web development', 'intermediate', 40, '{}', '{"frontend", "web", "programming"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'),
('Python', 'Programming', 'Learn Python for data science and web development', 'beginner', 35, '{}', '{"backend", "data-science", "programming"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'),
('React', 'Programming', 'Build modern user interfaces with React', 'intermediate', 30, '{"JavaScript"}', '{"frontend", "library", "ui"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'),
('Node.js', 'Programming', 'Server-side JavaScript development', 'intermediate', 25, '{"JavaScript"}', '{"backend", "server", "runtime"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'),
('SQL', 'Programming', 'Database management and query language', 'beginner', 20, '{}', '{"database", "backend", "data"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'),

-- Design Skills
('UI/UX Design', 'Design', 'User interface and experience design principles', 'intermediate', 35, '{}', '{"design", "ui", "ux"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'),
('Figma', 'Design', 'Collaborative interface design tool', 'beginner', 15, '{}', '{"design", "tool", "collaboration"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'),
('Adobe Creative Suite', 'Design', 'Professional design software collection', 'advanced', 50, '{}', '{"design", "graphics", "professional"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/adobe/adobe-original.svg'),

-- Data Science Skills
('Machine Learning', 'Data Science', 'Algorithms and predictive modeling', 'advanced', 60, '{"Python"}', '{"ai", "algorithms", "prediction"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg'),
('Data Analysis', 'Data Science', 'Statistical analysis and data interpretation', 'intermediate', 30, '{"Python"}', '{"statistics", "analysis", "insights"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg'),
('Statistics', 'Data Science', 'Mathematical statistics and probability', 'intermediate', 40, '{}', '{"math", "probability", "analysis"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg'),

-- Soft Skills
('Leadership', 'Soft Skills', 'Team management and leadership principles', 'intermediate', 25, '{}', '{"management", "team", "communication"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-original.svg'),
('Communication', 'Soft Skills', 'Effective communication and presentation', 'beginner', 20, '{}', '{"presentation", "writing", "speaking"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg'),
('Project Management', 'Soft Skills', 'Planning and executing projects effectively', 'intermediate', 30, '{"Leadership"}', '{"planning", "execution", "organization"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg'),

-- DevOps Skills
('Docker', 'DevOps', 'Containerization and deployment', 'intermediate', 20, '{}', '{"containers", "deployment", "infrastructure"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'),
('AWS', 'DevOps', 'Amazon Web Services cloud platform', 'advanced', 45, '{}', '{"cloud", "infrastructure", "scalability"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg'),
('CI/CD', 'DevOps', 'Continuous integration and deployment', 'intermediate', 25, '{"Docker"}', '{"automation", "deployment", "testing"}', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg');