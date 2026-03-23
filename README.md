# 🐕 Hound Forward - Canine Health Intelligence Platform

A comprehensive MERN stack application for monitoring and analyzing dog gait health through video uploads, generating health insights, and gamifying the user experience.

## 📋 Features

### Core Features
- ✅ **Dog Profile Management** - Create detailed dog profiles with structured inputs
- ✅ **Video Upload** - Drag & drop video upload with instruction carousel
- ✅ **Video Validation** - Smart breed mismatch detection and confirmation
- ✅ **Health Reports** - Generate AI-simulated health scores and trend analysis
- ✅ **Reward System** - Points, badges, and streaks
- ✅ **Gamification** - Leaderboards and achievement tracking
- ✅ **Dashboard** - Health trends, breed comparisons, and activity insights

### Pages Included
1. **Homepage** - Platform introduction with CTA
2. **Dog Profile** - Structured form (no free-text fields)
3. **Video Upload** - Carousel-based instructions + drag-drop
4. **Video Validation** - Smart confirmation workflow
5. **Health Report** - Basic and advanced reports
6. **Reward System** - Points and achievement display
7. **Gamification** - Streaks, badges, leaderboard
8. **Dashboard** - Data visualization and insights

## 🚀 Quick Start

### Installation

```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install-all
```

### Running the Application

```bash
# Development mode (starts both frontend and backend)
npm run dev

# Or run separately:
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### Frontend
- Runs on `http://localhost:3000`
- React + Axios
- Modern UI with soft colors (green/blue palette)
- Responsive design

### Backend
- Runs on `http://localhost:5000`
- Express.js
- Mock API endpoints
- Ready for MongoDB integration

## 📁 Project Structure

```
HoundForward/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── DogProfilePage.js
│   │   │   ├── VideoUploadPage.js
│   │   │   ├── HealthReportPage.js
│   │   │   ├── RewardSystemPage.js
│   │   │   ├── GamificationPage.js
│   │   │   └── DashboardPage.js
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── InstructionCarousel.js
│   │   │   ├── ValidationPopup.js
│   │   │   ├── ReportCard.js
│   │   │   ├── PointsDisplay.js
│   │   │   └── LeaderboardCard.js
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AppContext.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend/
│   ├── routes/
│   │   ├── profileRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── reportRoutes.js
│   ├── models/
│   │   ├── userModel.js
│   │   ├── dogModel.js
│   │   └── uploadModel.js
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md
```

## 🎨 UI/UX Highlights

- **Clean, modern design** with card-based layout
- **Soft color palette** (emerald/teal greens and sky blues)
- **Mobile responsive** - works on desktop, tablet, and mobile
- **Smooth transitions** - Professional animations
- **User-friendly flow** - Step-by-step guided experience

## 🔧 Technology Stack

### Frontend
- React.js
- Axios (API calls)
- React Router (Navigation)
- CSS3 (Custom styling)
- Chart.js (Data visualization)

### Backend
- Node.js
- Express.js
- MongoDB (ready for integration)
- CORS support

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/profile` | Create/update dog profile |
| GET | `/api/profile/:userId` | Get user's dog profile |
| POST | `/api/upload` | Upload and process video |
| GET | `/api/report/:userId` | Generate health report |
| GET | `/api/rewards/:userId` | Get user rewards/points |
| GET | `/api/leaderboard` | Get leaderboard data |

## 🎮 Gamification Features

- **Points System**: +10 points per upload
- **Streaks**: Track consecutive upload days
- **Badges**: Achievement unlocks
- **Leaderboards**: Breed and local rankings
- **Bonus Points**: Profile completion, upload streaks

## 📊 Data Models

### User
- `name` - User's name
- `email` - User's email
- `totalPoints` - Accumulated points
- `currentStreak` - Upload streak counter
- `badges` - Array of earned badges

### Dog
- `name` - Dog's name
- `breed` - Selected breed (dropdown)
- `dateOfBirth` - Auto-calculated age
- `weight` - With unit toggle (kg/lbs)
- `coatType` - Selected coat type
- `knownConditions` - Multi-select

### Upload
- `videoUrl` - Video file reference
- `healthScore` - Generated score (0-100)
- `date` - Upload timestamp
- `trend` - Health trend analysis

## ⚙️ Configuration

### Environment Variables
Create `.env` files in backend and frontend as needed:

```
REACT_APP_API_URL=http://localhost:5000
MONGODB_URI=mongodb://localhost:27017/hound-forward
```

## 🤝 Development Notes

- **Frontend Focus**: UI/UX is prioritized (as per requirements)
- **Mock Data**: Backend uses dummy data for demonstration
- **Ready for Integration**: Backend structure ready for real MongoDB and ML models
- **No Real AI**: Video validation and scoring use simulated logic

## 📄 License

MIT License

---

**Built with ❤️ for canine health**