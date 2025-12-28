# Learning Path Dashboard

A comprehensive full-stack application for tracking skill development and learning progress. This solution provides learners with structured skill discovery, personalized learning paths, and detailed progress visualization.

## 🚀 Features

### Core Functionality
- **Skill Discovery**: Browse and filter 15+ skills across multiple categories
- **Learning Path Management**: Personalized skill sequences with drag-and-drop priority
- **Progress Tracking**: Real-time progress updates with visual feedback
- **Dashboard Analytics**: Comprehensive charts and statistics
- **User Authentication**: Demo login system with multiple user accounts

### Technical Stack
- **Frontend**: React 18, Material-UI, Recharts, React Router
- **Backend**: Node.js, Express, PostgreSQL
- **Database**: PostgreSQL with relational schema
- **Authentication**: JWT-based session management

## 🛠️ Project Structure

```
learning-path-dashboard/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── middleware/      # Auth & validation
│   │   ├── routes/          # API routes
│   │   └── config/          # Database config
│   ├── server.js            # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── App.js           # Main app component
│   └── package.json
├── database/
│   ├── schema/              # SQL schemas
│   └── seeds/               # Demo data
└── README.md
```

## 📋 Demo Accounts

| Email | Password | Role | Description |
|-------|----------|------|-------------|
| `admin@demo.com` | `demo123` | Admin | Full access to all features |
| `sarah@demo.com` | `demo123` | Learner | Has progress in JavaScript, React, SQL |
| `mike@demo.com` | `demo123` | Learner | Has progress in Python, Data Analysis |
| `emma@demo.com` | `demo123` | Learner | Has progress in UI/UX Design |

## 🎯 Sample Skills

### Programming
- JavaScript (Web Development)
- Python (Data Science & Backend)
- React (Modern UI Library)
- Node.js (Server-side JavaScript)
- SQL (Database Management)

### Design
- UI/UX Design Principles
- Figma (Design Tool)
- Adobe Creative Suite

### Data Science
- Machine Learning
- Data Analysis
- Statistics

### Soft Skills
- Leadership
- Communication
- Project Management

### DevOps
- Docker (Containerization)
- AWS (Cloud Platform)
- CI/CD (Automation)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- PostgreSQL 12+

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Setup database:
```bash
npm run db:setup
```

5. Start server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on http://localhost:3000

## 💡 Usage Guide

### 1. Login
- Use one of the demo accounts provided above
- Password for all accounts: `demo123`

### 2. Dashboard Overview
- View overall progress statistics
- See recent activity timeline
- Monitor skill completion rates

### 3. Skill Discovery
- Browse skills by category or search
- Filter by difficulty level
- View detailed skill information
- Add skills to your learning path

### 4. Learning Path Management
- View your personalized skill sequence
- Update progress with interactive sliders
- Reorder skills by priority
- Remove skills from your path

### 5. Progress Tracking
- Update progress from 0-100%
- Add notes and reflections
- View progress history
- Track time spent learning

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/verify-token` - Verify JWT token

### Skills
- `GET /api/skills` - Get all skills with filtering
- `GET /api/skills/categories` - Get skill categories
- `GET /api/skills/popular` - Get popular skills
- `GET /api/skills/:id` - Get skill by ID

### Progress
- `GET /api/progress` - Get user's progress
- `GET /api/progress/stats` - Get progress statistics
- `PUT /api/progress/skill/:skillId` - Update skill progress

### Users
- `GET /api/users/dashboard` - Get dashboard data
- `GET /api/users/learning-path` - Get learning path
- `POST /api/users/learning-path` - Add skill to path
- `DELETE /api/users/learning-path/:skillId` - Remove from path

## 🎨 Design System

### Color Palette
- **Primary**: Deep Slate Blue (#2D3748)
- **Secondary**: Warm Coral (#FF6B6B)
- **Success**: Sage Green (#68D391)
- **Background**: Cool Gray (#F7FAFC)
- **Text**: Charcoal (#1A202C)

### Typography
- **Font**: Inter (Google Fonts)
- **Headers**: Bold weights (600-700)
- **Body**: Regular weight (400)

### Components
- Material-UI for consistent UI components
- Custom styled components for unique elements
- Responsive design for all screen sizes

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `name`, `email`, `password`
- `role`, `avatar_url`
- `created_at`, `updated_at`

### Skills Table
- `id` (Primary Key)
- `name`, `category`, `description`
- `difficulty_level`, `estimated_hours`
- `prerequisites`, `tags`, `icon_url`

### Learning Paths Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `skill_id` (Foreign Key)
- `status`, `priority`, `notes`
- `enrolled_at`, `started_at`, `completed_at`

### Progress Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `skill_id` (Foreign Key)
- `progress_percentage`, `time_spent_hours`
- `milestones`, `notes`, `last_activity`

## 🎯 Key Features Implemented

### ✅ Completed Features
- Full user authentication system
- Skill discovery with advanced filtering
- Learning path management
- Progress tracking with visual feedback
- Dashboard analytics and charts
- Responsive design
- Demo data and user accounts

### 📈 Progress Visualization
- Circular progress indicators
- Linear progress bars
- Doughnut charts for overall progress
- Bar charts for skill comparison
- Timeline views for recent activity

### 🎨 User Experience
- Smooth animations and transitions
- Interactive hover effects
- Loading states and skeleton screens
- Error handling and user feedback
- Mobile-responsive design

## 🔒 Security Features

- JWT-based authentication
- Password hashing (bcrypt)
- CORS configuration
- Helmet.js security headers
- Input validation and sanitization
- Protected API routes

## 🚀 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm run build
```

### Environment Variables
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- `JWT_SECRET` - Secret key for JWT tokens
- `CORS_ORIGIN` - Frontend URL for CORS

## 🎓 Learning Outcomes

This project demonstrates:
- Full-stack web development
- React hooks and context
- RESTful API design
- PostgreSQL database design
- User authentication flows
- Data visualization techniques
- Responsive UI/UX design
- Modern JavaScript patterns

## 🤝 Contributing

This is a demo project for educational purposes. Feel free to:
- Fork the repository
- Submit pull requests
- Report issues
- Suggest new features

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Material-UI for component library
- Recharts for data visualization
- PostgreSQL for database
- Node.js community
- React ecosystem

---

**Built with ❤️ for learners everywhere**