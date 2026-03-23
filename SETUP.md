# 🚀 Installation & Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

## Quick Start

### 1. Install All Dependencies

From the root directory:
```bash
npm run install-all
```

This will install dependencies for:
- Root project
- Backend (`backend/`)
- Frontend (`frontend/`)

### 2. Start the Application

From the root directory:
```bash
npm run dev
```

This will start:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

#### Alternative: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
# or: cd backend && npm start
```

**Terminal 2 - Frontend:**
```bash
npm run client
# or: cd frontend && npm start
```

## Project Structure

```
HoundForward/
├── backend/                 # Express.js API server
│   ├── routes/             # API routes
│   ├── models/             # Data models (ready for MongoDB)
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env
│
├── frontend/               # React application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── api/           # API integration
│   │   ├── context/       # React context
│   │   ├── styles/        # Global styles
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
│
├── package.json           # Root package.json
└── README.md
```

## Available Routes

### Backend Routes
- `GET /` - Health check / API info
- `GET /api/health` - Backend health status
- `POST /api/profile` - Create dog profile
- `GET /api/profile/:userId` - Get user profile
- `POST /api/upload` - Upload video
- `GET /api/report/:userId` - Generate report

### Frontend Pages
- `/` - Homepage
- `/profile` - Dog Profile Creation
- `/upload` - Video Upload
- `/report` - Health Reports
- `/rewards` - Reward System
- `/gamification` - Gamification Hub
- `/dashboard` - Dashboard

## Features Implemented

### Frontend
✅ Responsive UI with mobile support
✅ Dog profile form with dropdowns (no free text)
✅ Video upload with drag-and-drop
✅ Instruction carousel
✅ Video validation popup
✅ Health reports (basic & advanced)
✅ Reward system with points & badges
✅ Gamification with streaks & leaderboards
✅ Dashboard with charts and analytics
✅ Modern design (green/blue palette)

### Backend
✅ Express.js server
✅ CORS enabled
✅ Mock API endpoints
✅ Ready for MongoDB integration
✅ Simulated video validation
✅ Gamification logic

## Configuration Files

### Both Environments (.env)
- Backend: `backend/.env`
- Frontend: `frontend/.env`

See `.env.example` files for reference.

## Development Tips

### Hot Reload
- Frontend: Changes automatically reload (React Scripts)
- Backend: Install `nodemon` for auto-reload:
  ```bash
  npm install -g nodemon
  cd backend && npm run dev
  ```

### API Testing
Test backend endpoints using:
- cURL
- Postman
- VS Code REST Client

Example:
```bash
curl http://localhost:5000/api/health
```

### Component Development
Components are location in `frontend/src/components/`
- **Navbar.js** - Navigation bar
- **InstructionCarousel.js** - Video instructions
- **ValidationPopup.js** - Breed validation
- **ReportCard.js** - Health reports
- **PointsDisplay.js** - Points overview
- **LeaderboardCard.js** - Leaderboard display

## Troubleshooting

### Port Already in Use
```bash
# Change port in backend/.env
# Or kill process on port:
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

### Frontend Can't Connect to Backend
- Verify `REACT_APP_API_URL` in `frontend/.env`
- Ensure backend is running on `http://localhost:5000`
- Check browser console for CORS errors

## Next Steps

1. **Add MongoDB Integration**
   - Update models in `backend/models/`
   - Connect to MongoDB in `server.js`

2. **Implement Real Video Processing**
   - Add video upload handling
   - Integrate ML model for gait analysis

3. **Authentication**
   - Add JWT authentication
   - Implement user login/signup

4. **Deployment**
   - Frontend: Vercel, Netlify, or similar
   - Backend: Heroku, Railway, or similar

## Support & Documentation

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Create React App Docs](https://create-react-app.dev)

---

**Built with ❤️ for canine health**
