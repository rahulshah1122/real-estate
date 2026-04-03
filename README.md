# Real Estate Buyer Portal

A modern real estate platform for buyers to browse properties, manage favorites, and maintain their personal property list with secure authentication.

## Features

### Authentication
- Email-based registration and login
- JWT token-based session management
- Password hashing with bcrypt
- User data isolation

### Dashboard
- Browse available properties with details
- Add/remove properties to/from favorites
- View property information (beds, baths, price)
- Responsive design for all devices

### UI/UX
- Clean, professional interface
- Real-time form validation
- Clear user feedback for actions
- Works on desktop, tablet, and mobile

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Backend | Node.js, Express.js |
| Frontend | React 18, Vite |
| Authentication | JWT, bcrypt |
| Styling | CSS3 |

## Project Structure

```
backend/
├── controllers/
│   ├── authController.js
│   └── favouritesController.js
├── middleware/
│   └── authenticate.js
├── routes/
│   ├── auth.js
│   └── favourites.js
├── db/
│   └── database.js
├── index.js
└── package.json

frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── styles/
│   │   ├── global.css
│   │   ├── Login.css
│   │   └── Dashboard.css
│   ├── App.jsx
│   └── index.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Quick Start

### Prerequisites
- Node.js v14 or higher
- npm v6 or higher

### Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on `http://localhost:3000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3001`

## Usage

### Registration
1. Click Register on login page
2. Enter name, email, password
3. Click Create Account

### Login
1. Enter email and password
2. Click Sign In
3. Access your dashboard

### Managing Properties
- Click heart icon to add/remove properties from favorites
- View all favorite properties in dedicated section
- Heart shows filled (❤️) when favorited, empty (🤍) when not

### Logout
- Click Sign Out in top-right corner

## API Endpoints

### Auth Endpoints

**POST** `/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**POST** `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Favorites Endpoints

**GET** `/favourites` (requires token)
- Returns user's favorite properties

**POST** `/favourites` (requires token)
```json
{
  "propertyId": 2
}
```

**DELETE** `/favourites/:propertyId` (requires token)
- Removes property from favorites

## Security

- Password hashing with bcrypt
- JWT token authentication
- Authorization middleware on protected routes
- User data isolation
- CORS enabled for frontend requests
- Input validation on server-side

## Sample Properties

| ID | Address | Price | Beds | Baths |
|---|---------|-------|------|-------|
| 1 | 123 Main St, New York, NY | $500K | 4 | 3 |
| 2 | 456 Oak Ave, Los Angeles, CA | $750K | 5 | 4 |
| 3 | 789 Pine Rd, Chicago, IL | $400K | 3 | 2 |
| 4 | 321 Elm Blvd, Houston, TX | $600K | 4 | 3 |
| 5 | 555 Maple Dr, Miami, FL | $850K | 5 | 4 |
| 6 | 777 Cedar Ln, Seattle, WA | $650K | 4 | 3 |
| 7 | 999 Birch Way, Boston, MA | $550K | 3 | 3 |
| 8 | 222 Spruce St, Denver, CO | $475K | 3 | 2 |

## Configuration

Backend `.env`:
```
NODE_ENV=development
PORT=3000
JWT_EXPIRY=24h
```

## Responsive Design

Works on desktop, tablet, and mobile devices.

## Notes

- Data is stored in-memory (resets on server restart)
- For production, replace with persistent database
- JWT secret should be moved to environment variables
- Add rate limiting before production deployment
