# Learning Path Dashboard - Setup Guide

## Quick Start (5 minutes)

### Prerequisites Check
Ensure you have:
- ✅ Node.js 16+ installed (`node --version`)
- ✅ PostgreSQL 12+ installed and running
- ✅ npm or yarn package manager

### Step 1: Clone and Navigate
```bash
cd learning-path-dashboard
```

### Step 2: Install Dependencies
```bash
# Install all dependencies (frontend + backend)
npm run install:all
```

### Step 3: Database Setup
```bash
# Create database and seed with demo data
cd backend
npm run db:setup
```

### Step 4: Start Development Servers
```bash
# From the root directory
npm run dev
```

This will start:
- Backend API: http://localhost:5000
- Frontend App: http://localhost:3000

### Step 5: Login and Explore
Use any of these demo accounts:
- `admin@demo.com` / `demo123`
- `sarah@demo.com` / `demo123`
- `mike@demo.com` / `demo123`
- `emma@demo.com` / `demo123`

## Detailed Setup Instructions

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=learning_path_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your-super-secret-jwt-key-change-in-production
CORS_ORIGIN=http://localhost:3000
```

4. **Setup PostgreSQL database:**
```bash
# Create database and tables
npm run db:setup
```

This will:
- Create all required tables
- Insert demo users
- Populate skills catalog
- Add sample progress data

5. **Start backend server:**
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start frontend development server:**
```bash
npm start
```

The frontend will automatically open in your browser at http://localhost:3000

## Database Configuration

### PostgreSQL Setup

1. **Install PostgreSQL** (if not already installed):
   - Windows: Download from postgresql.org
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Start PostgreSQL service:**
   - Windows: Start from Services panel
   - Mac: `brew services start postgresql`
   - Linux: `sudo service postgresql start`

3. **Create database user (if needed):**
```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create user
CREATE USER learning_user WITH PASSWORD 'your_password';
ALTER USER learning_user CREATEDB;

# Create database
CREATE DATABASE learning_path_db OWNER learning_user;

# Grant permissions
GRANT ALL PRIVILEGES ON DATABASE learning_path_db TO learning_user;
```

### Database Schema

The setup script creates these tables:

1. **users** - User accounts and authentication
2. **skills** - Skill catalog with metadata
3. **learning_paths** - User's skill sequences
4. **progress** - Detailed progress tracking

### Sample Data

The database is pre-populated with:
- 4 demo user accounts
- 18 skills across 5 categories
- Realistic progress data for each user

## Development Workflow

### Running Both Servers

From the root directory:
```bash
# Start both frontend and backend
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

### Making Changes

1. **Backend changes:**
   - Edit files in `backend/src/`
   - Server auto-reloads on changes
   - API documentation in code comments

2. **Frontend changes:**
   - Edit files in `frontend/src/`
   - Hot reload updates browser automatically
   - Component structure follows React best practices

### Testing the Application

1. **Login Test:**
   - Navigate to http://localhost:3000
   - Use demo credentials
   - Verify dashboard loads

2. **Skill Discovery Test:**
   - Click "Skill Discovery" in navigation
   - Use search and filters
   - Add a skill to learning path

3. **Progress Update Test:**
   - Go to "My Learning Path"
   - Click "Update Progress" on any skill
   - Adjust progress slider
   - Save and verify update

4. **Dashboard Test:**
   - Return to dashboard
   - Verify charts update with new progress
   - Check statistics cards

## Common Issues & Solutions

### Issue: Database connection failed
**Solution:**
```bash
# Check PostgreSQL is running
pg_ctl status

# Start PostgreSQL if needed
pg_ctl start

# Verify database exists
psql -U postgres -l | grep learning_path_db
```

### Issue: Port already in use
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process or change port in .env
PORT=5001
```

### Issue: Frontend won't start
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
cd frontend
rm -rf node_modules
npm install
```

### Issue: CORS errors
**Solution:**
- Ensure backend .env has correct CORS_ORIGIN
- Should match frontend URL (http://localhost:3000)
- Restart backend after changes

## Production Deployment

### Build for Production

1. **Build frontend:**
```bash
cd frontend
npm run build
```

2. **Build backend:**
```bash
cd backend
npm run build  # If build script exists
```

### Environment Variables for Production

```env
NODE_ENV=production
DB_HOST=your_production_db_host
DB_PASSWORD=strong_production_password
JWT_SECRET=very-long-random-secret-key
CORS_ORIGIN=https://your-frontend-domain.com
```

### Deployment Options

1. **Heroku:**
```bash
# Install Heroku CLI
heroku create your-app-name
git push heroku main
```

2. **Vercel (Frontend):**
```bash
# Install Vercel CLI
npm i -g vercel
vercel --prod
```

3. **Docker:**
```bash
# Build and run with Docker
docker-compose up --build
```

## Development Tips

### Code Structure
- Follow existing patterns in components
- Use Material-UI components for consistency
- Keep API calls in service files
- Use React hooks for state management

### Debugging
- Use browser DevTools for frontend
- Use `console.log()` for quick debugging
- Check network tab for API requests
- Backend logs show in terminal

### Database Management
- Use pgAdmin for GUI database management
- Backup database before major changes
- Use migrations for schema changes

## API Testing

### Test Authentication
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"sarah@demo.com","password":"demo123"}'
```

### Test Skills Endpoint
```bash
curl http://localhost:5000/api/skills
```

### Test Protected Endpoint (with token)
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:5000/api/users/dashboard
```

## Next Steps

1. **Explore the application** using demo accounts
2. **Add new skills** to learning paths
3. **Update progress** and watch charts update
4. **Customize the UI** with your own styling
5. **Extend functionality** with new features

## Support

For issues or questions:
1. Check this setup guide
2. Review API documentation in code
3. Check browser console for errors
4. Verify database connection
5. Ensure all dependencies are installed

Happy coding! 🚀