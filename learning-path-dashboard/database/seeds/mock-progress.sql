-- Mock progress data for demo users
-- This creates realistic progress scenarios for demonstration

-- Sarah Johnson's progress (user_id = 2)
INSERT INTO progress (user_id, skill_id, progress_percentage, time_spent_hours, last_activity, milestones) VALUES 
(2, 1, 75, 30, '2024-01-15', '[{"name": "Variables and Data Types", "completed": true, "date": "2024-01-05"}, {"name": "Functions and Scope", "completed": true, "date": "2024-01-10"}, {"name": "DOM Manipulation", "completed": true, "date": "2024-01-15"}]'),
(2, 3, 45, 14, '2024-01-18', '[{"name": "Components", "completed": true, "date": "2024-01-12"}, {"name": "Props and State", "completed": false}]'),
(2, 5, 90, 18, '2024-01-20', '[{"name": "Basic Queries", "completed": true, "date": "2024-01-08"}, {"name": "Joins", "completed": true, "date": "2024-01-15"}, {"name": "Indexes", "completed": true, "date": "2024-01-20"}]'),
(2, 7, 30, 5, '2024-01-12', '[{"name": "Interface Basics", "completed": true, "date": "2024-01-10"}]'),
(2, 13, 100, 22, '2024-01-25', '[{"name": "Active Listening", "completed": true, "date": "2024-01-15"}, {"name": "Presentation Skills", "completed": true, "date": "2024-01-20"}, {"name": "Written Communication", "completed": true, "date": "2024-01-25"}]');

-- Mike Chen's progress (user_id = 3)
INSERT INTO progress (user_id, skill_id, progress_percentage, time_spent_hours, last_activity, milestones) VALUES 
(3, 2, 60, 21, '2024-01-16', '[{"name": "Python Basics", "completed": true, "date": "2024-01-05"}, {"name": "Data Structures", "completed": true, "date": "2024-01-12"}]'),
(3, 9, 25, 15, '2024-01-14', '[{"name": "Linear Regression", "completed": true, "date": "2024-01-10"}]'),
(3, 10, 80, 24, '2024-01-22', '[{"name": "Data Cleaning", "completed": true, "date": "2024-01-08"}, {"name": "Visualization", "completed": true, "date": "2024-01-15"}, {"name": "Statistical Analysis", "completed": true, "date": "2024-01-22"}]'),
(3, 16, 50, 10, '2024-01-18', '[{"name": "Container Basics", "completed": true, "date": "2024-01-10"}, {"name": "Docker Compose", "completed": false}]');

-- Emma Wilson's progress (user_id = 4)
INSERT INTO progress (user_id, skill_id, progress_percentage, time_spent_hours, last_activity, milestones) VALUES 
(4, 6, 40, 14, '2024-01-17', '[{"name": "Design Principles", "completed": true, "date": "2024-01-10"}, {"name": "Color Theory", "completed": true, "date": "2024-01-15"}]'),
(4, 12, 20, 6, '2024-01-13', '[{"name": "Team Building", "completed": true, "date": "2024-01-12"}]'),
(4, 15, 35, 9, '2024-01-19', '[{"name": "Agile Basics", "completed": true, "date": "2024-01-10"}, {"name": "Sprint Planning", "completed": false}]');

-- Add learning path entries for enrolled skills
INSERT INTO learning_paths (user_id, skill_id, status, priority, enrolled_at, started_at) VALUES 
-- Sarah's learning path
(2, 1, 'in_progress', 1, '2024-01-01', '2024-01-01'),
(2, 3, 'in_progress', 2, '2024-01-01', '2024-01-10'),
(2, 5, 'in_progress', 3, '2024-01-05', '2024-01-05'),
(2, 7, 'enrolled', 4, '2024-01-10', NULL),
(2, 13, 'completed', 5, '2024-01-01', '2024-01-01'),

-- Mike's learning path
(3, 2, 'in_progress', 1, '2024-01-01', '2024-01-01'),
(3, 9, 'enrolled', 2, '2024-01-08', NULL),
(3, 10, 'in_progress', 3, '2024-01-05', '2024-01-05'),
(3, 16, 'in_progress', 4, '2024-01-08', '2024-01-08'),

-- Emma's learning path
(4, 6, 'in_progress', 1, '2024-01-05', '2024-01-05'),
(4, 12, 'enrolled', 2, '2024-01-10', NULL),
(4, 15, 'in_progress', 3, '2024-01-08', '2024-01-08');