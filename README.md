# 🎓 CampusConnect AI

An AI-powered anonymous discussion platform designed for college students to foster collaborative learning, meaningful discussions, and academic growth. CampusConnect AI combines a modern discussion forum with Google Gemini AI, enabling students to ask questions anonymously or publicly, interact with peers, and receive intelligent academic assistance.

---

## 📖 Overview

CampusConnect AI is a full-stack web application that provides a secure environment for students to discuss academic topics, programming concepts, placement preparation, and career guidance. The platform integrates Artificial Intelligence to enhance learning through intelligent responses and AI-generated summaries.

Whether students need help understanding a concept, preparing for interviews, or participating in community discussions, CampusConnect AI provides a centralized platform for peer-to-peer learning and AI-assisted support.

---

## ✨ Features

### 🔐 Authentication
- User Registration
- Secure Login
- JWT Authentication
- Protected Routes

### 👤 Anonymous Discussion Forum
- Create anonymous posts
- Create public posts
- Browse all discussions
- Search posts by keywords
- Category-wise discussions
- Delete your own posts

### 💬 Community Interaction
- Add comments to posts
- Delete your own comments
- Like and unlike posts
- Trending posts
- Real-time notifications

### 📊 User Dashboard
- View total posts
- View total comments
- Track likes received
- Recent activity overview

### 🤖 AI Features
- AI-powered chatbot using Google Gemini
- Academic concept explanations
- Programming and debugging assistance
- Placement preparation guidance
- Interview question explanations
- Career guidance
- AI-generated summaries for discussion posts

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Uvicorn

### Database
- PostgreSQL
- Neon Serverless PostgreSQL
- Alembic (Database Migrations)

### Artificial Intelligence
- Google Gemini API

### Development Tools
- Git
- GitHub
- Swagger UI

---

## 📂 Project Structure

```text
CampusConnect-AI
│
├── backend
│   ├── alembic
│   ├── app
│   │   ├── config
│   │   ├── database
│   │   ├── dependencies
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── services
│   │   └── utils
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── .env
│
├── screenshots
├── .gitignore
└── README.md
```

---

## 🗄️ Database

CampusConnect AI uses **PostgreSQL** hosted on **Neon**, a serverless cloud database that provides scalability, reliability, and secure storage.

### Database Tables

- Users
- Posts
- Comments
- Likes
- Categories
- Notifications

### ORM

- SQLAlchemy

### Database Migration

- Alembic

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/maahi-reddy/CampusConnect-AI.git
cd CampusConnect-AI
```

---

## ⚙️ Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate the virtual environment.

### Windows

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

```env
DATABASE_URL=postgresql://username:password@host/database?sslmode=require
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
GEMINI_API_KEY=your_gemini_api_key
```

Run database migrations.

```bash
alembic upgrade head
```

Start the backend server.

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

ReDoc Documentation

```
http://127.0.0.1:8000/redoc
```

---

## 💻 Frontend Setup

Open another terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

Install the required packages.

```bash
npm install
```

Create a `.env` file.

```env
VITE_API_URL=http://127.0.0.1:8000
```

Run the development server.

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

## 📡 API Modules

### Authentication
- Register
- Login

### Users
- User Profile
- Dashboard

### Posts
- Create Post
- View Posts
- Search Posts
- Category-wise Posts
- Trending Posts
- Delete Posts

### Comments
- Add Comment
- Delete Comment
- View Comments

### Likes
- Like Posts
- Unlike Posts

### Notifications
- View Notifications
- Mark Notifications as Read

### AI
- AI Chatbot
- AI Post Summarization

---

## 📷 Screenshots

### 🏠 Home Page

![Home](screenshots/home.png)

---

## 🎯 Future Enhancements

- Bookmark posts
- File attachments
- Study groups
- Polls and voting
- AI-powered content moderation
- Email notifications
- Mobile application

---

## 👩‍💻 Author

**Mahika Dachireddy**

- GitHub: https://github.com/maahi-reddy
- LinkedIn: https://www.linkedin.com/in/mahika-dachireddy-b7002b369/

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 📄 License

This project was developed as a college major project for educational purposes.

---

## ⭐ Show Your Support

If you found this project useful, please consider giving it a ⭐ on GitHub. Your support helps others discover the project and motivates future improvements.