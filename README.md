# 📱 SMART IELTS App

SMART IELTS is a mobile application designed to help users prepare for the IELTS exam. The app includes user authentication, lessons, and mini-tests to enhance learning and track progress.

## 🚀 Features

- User Registration and Login with JWT Authentication
- Lessons for IELTS Reading, Listening, and more
- Mini Tests with Instant Results
- Result Summary Screen
- Secure Backend with Node.js and Express
- Mobile UI with React Native (Expo)

## 🛠️ Tech Stack

| Layer    | Technology                      |
| -------- | ------------------------------- |
| Frontend | React Native + Expo             |
| Backend  | Node.js, Express                |
| Database | MongoDB                         |
| Auth     | JWT (JSON Web Tokens)           |
| Build    | EAS (Expo Application Services) |

## 📁 Project Structure

```
smart-ielts-app/
├── frontend/     # React Native App
│   ├── screens/
│   ├── components/
│   ├── App.js
│   └── ...
├── backend/      # Node.js/Express API
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── server.js
└── README.md
```

## 📲 Getting Started

### Backend Setup

```bash
cd backend
npm install
# Create a .env file with the following content:
# PORT=5000
# MONGO_URI=your_mongodb_uri
# JWT_SECRET=your_secret_key
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npx expo start
```

> ⚠️ Make sure to replace any localhost URLs in API calls with your local IP address.

## 🔐 Environment Variables

**Backend (.env):**

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## 📦 Build APK with EAS

```bash
npm install -g eas-cli
cd frontend
eas build -p android --profile production
```

## 🙋 Author

**Vishwas Kataria**  
Email: vishwas1415@gmail.com  
GitHub: [@vishwaskataria](https://github.com/vishuwas)

## 📄 License

This project is licensed under the MIT License.
