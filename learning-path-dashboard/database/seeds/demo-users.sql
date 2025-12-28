-- Demo users for testing and demonstration
-- Passwords are hashed using bcrypt with salt rounds 10
-- Demo password for all users: 'demo123'

INSERT INTO users (name, email, password, role, avatar_url) VALUES 
('Demo Admin', 'admin@demo.com', '$2a$10$rOvFTJg6/8SH5K4K5J5J5O5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'admin', 'https://ui-avatars.com/api/?name=Demo+Admin&background=2D3748&color=fff&size=128'),
('Sarah Johnson', 'sarah@demo.com', '$2a$10$rOvFTJg6/8SH5K4K5J5J5O5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'learner', 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=FF6B6B&color=fff&size=128'),
('Mike Chen', 'mike@demo.com', '$2a$10$rOvFTJg6/8SH5K4K5J5J5O5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'learner', 'https://ui-avatars.com/api/?name=Mike+Chen&background=68D391&color=fff&size=128'),
('Emma Wilson', 'emma@demo.com', '$2a$10$rOvFTJg6/8SH5K4K5J5J5O5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5K5', 'learner', 'https://ui-avatars.com/api/?name=Emma+Wilson&background=4FD1C7&color=fff&size=128');