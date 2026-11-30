# AI Resume Analyzer & Job Matcher

An intelligent full-stack web application that analyzes resumes, compares candidate skills with job descriptions, identifies skill gaps, and generates personalized learning recommendations.

## Overview

The AI Resume Analyzer helps job seekers understand how well their resumes match specific job requirements. Users can upload their resumes, analyze job descriptions, identify missing skills, and download detailed analysis reports.

## Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Resume Upload:** Upload PDF and DOCX resumes.
- **Skill Extraction:** Automatically identify skills from uploaded resumes.
- **Job Matching:** Compare resume skills with job description requirements.
- **Match Percentage:** Calculate the percentage of matching skills.
- **Skill Gap Analysis:** Identify missing skills.
- **Recommendations:** Suggest skills to improve.
- **Learning Roadmap:** Provide learning guidance for missing skills.
- **PDF Reports:** Download resume analysis reports.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication

### Tools
- Visual Studio Code
- Git
- GitHub
- Swagger UI

## Project Structure

```text
AI-Resume-Analyzer/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── auth.py
│   │   ├── database.py
│   │   ├── main.py
│   │   └── models.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── Auth.jsx
│   │   ├── App.css
│   │   └── Auth.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Viratpraveen18/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## How It Works

1. Register or log in to your account.
2. Upload your resume.
3. Enter the job description.
4. Click Analyze Resume.
5. View your resume match percentage.
6. Review matched and missing skills.
7. Explore recommendations and the learning roadmap.
8. Download your PDF analysis report.

## Future Improvements

- AI-powered resume improvement suggestions.
- Integration with real job portals.
- Email-based password recovery.
- Resume ranking and candidate comparison.
- Online deployment and cloud database integration.

## Author

**Praveen Kumar**

GitHub: https://github.com/Viratpraveen18

## License

This project is created for educational and portfolio purposes.