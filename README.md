# 🌙 LunaFlow

> _"Your Personal Period & Wellness Companion"_

![Thumbnail](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDVyNXQycWVwamZycGdyOXhnNWZ6bmxrdmdlMHhzNXZlMHVucGt1ayZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/wa0YVWljRtekMUfke6/giphy.gif)

---

<p align="center">
  <a href="https://github.com/Thej02/LunaFlow/stargazers">
    <img src="https://img.shields.io/github/stars/yourusername/LunaFlow?style=social" />
  </a>
  <a href="https://github.com/yourusername/LunaFlow/watchers">
    <img src="https://img.shields.io/github/watchers/yourusername/LunaFlow?style=social" />
  </a>
  <a href="https://github.com/yourusername/LunaFlow/network/members">
    <img src="https://img.shields.io/github/forks/yourusername/LunaFlow?style=social" />
  </a>
</p>

<p align="center">
  <a href="https://your-lunaflow.vercel.app" target="_blank">🚀 Live Demo</a> •
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#why-lunaflow">Why LunaFlow?</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#license">License</a>
</p>

---

# 🌸 Why LunaFlow?

> _"Every cycle is different. Every feeling is real. Every woman deserves care."_

Menstrual health is more than just tracking dates—it's about understanding your body, recognizing patterns, and prioritizing your well-being.

**LunaFlow** is designed to be your trusted wellness companion, helping you stay connected with your menstrual cycle through intelligent tracking, health insights, and personalized self-care recommendations.

Whether you're monitoring symptoms, recording your mood, or predicting your next period, LunaFlow empowers you to make informed decisions about your health—all while keeping your data secure and private.

### ✨ Because your health deserves attention, not assumptions.

---

# 🌟 Features

## 🌙 Smart Period Tracker

- Predict upcoming periods with intelligent cycle tracking.
- Log menstrual flow, cycle length, and irregularities.

## ❤️ Symptom Tracker

- Record cramps, headaches, bloating, acne, fatigue, nausea, and more.
- Identify recurring health patterns.

## 😊 Mood & Emotion Journal

- Track emotional well-being throughout your cycle.
- Maintain daily notes and reflections.

## 🌿 Personalized Wellness Tips

- Receive self-care suggestions based on your current cycle phase.
- Lifestyle, hydration, nutrition, and relaxation recommendations.

## 📊 Health Analytics

- Interactive dashboards to visualize cycle history.
- Track trends and gain meaningful insights.

## 🔒 Privacy First

- Secure authentication with encrypted passwords.
- Your health data remains protected and under your control.

---

# 🚀 Installation

## Prerequisites

- Node.js 18+
- npm
- MongoDB (Local or Atlas)
- Git

## Clone the Repository

```bash
git clone https://github.com/yourusername/LunaFlow.git

cd LunaFlow
```

## Install Dependencies

### Frontend

```bash
npm install
```

### Backend

```bash
cd server
npm install
cd ..
```

---

# ⚙️ Environment Variables

## Backend (`server/.env`)

```env
JWT_SECRET=your-super-secret-key

MONGO_URI=mongodb://localhost:27017/lunaflow

PORT=5000

NODE_ENV=development
```

## Frontend (`.env`)

```env
VITE_OPENAI_API_KEY=your-api-key
```

> **⚠️ Never commit your `.env` file to GitHub.**

---

# ▶️ Running the Application

## Start Backend

```bash
cd server
node index.js
```

## Start Frontend

```bash
npm run dev
```

Application URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

---

# 🔐 Security

## Development

- Environment Variables
- JWT Authentication
- Password Hashing (bcrypt)
- Input Validation
- Protected Routes

## Production

- HTTPS
- Secure JWT Secret
- Helmet Security Headers
- API Rate Limiting
- MongoDB Atlas
- Secure Environment Variables

---

# 🛠 Tech Stack

## Frontend

- ⚛️ React 18
- 🟦 TypeScript
- ⚡ Vite
- 🛣 React Router
- 🐻 Zustand
- 🎨 Framer Motion
- 📊 Recharts

## Backend

- 🟢 Node.js
- 🚀 Express.js
- 🍃 MongoDB
- 📦 Mongoose
- 🔑 JWT Authentication
- 🔐 bcryptjs
- 🛡 Helmet
- 🚦 express-rate-limit

---

# 📁 Project Structure

```text
LunaFlow/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── utils/
│   └── types/
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
│
├── package.json
└── README.md
```

---

# 🧪 Testing Checklist

- ✅ User Registration
- ✅ Login & Logout
- ✅ JWT Authentication
- ✅ Period Tracking
- ✅ Symptom Logging
- ✅ Mood Journal
- ✅ Dashboard Analytics
- ✅ Profile Settings
- ✅ Token Expiration
- ✅ Responsive Design

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.

2. Create a new branch.

```bash
git checkout -b feature/YourFeature
```

3. Commit your changes.

```bash
git commit -m "Add YourFeature"
```

4. Push your branch.

```bash
git push origin feature/YourFeature
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 💜 Acknowledgements

LunaFlow is built with the vision of making menstrual health tracking simple, accessible, and empowering.

A heartfelt thank you to everyone who contributes to improving women's health through technology.

---

<p align="center">
Made with 🌙💜 for healthier, happier cycles.
</p>
