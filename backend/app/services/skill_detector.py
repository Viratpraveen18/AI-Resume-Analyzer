import re

SKILLS_DATABASE = {
    "Programming Languages": [
        "Python", "Java", "JavaScript", "C", "C++", "C#", "PHP"
    ],
    "Web Development": [
        "HTML", "CSS", "React", "Angular", "Node.js", "FastAPI", "Django"
    ],
    "Database": [
        "SQL", "MySQL", "PostgreSQL", "MongoDB", "SQLite"
    ],
    "Tools": [
        "Git", "GitHub", "Docker", "Linux", "AWS"
    ],
    "Data & AI": [
        "Machine Learning", "Deep Learning", "Pandas", "NumPy", "TensorFlow"
    ]
}


def detect_skills(resume_text: str) -> dict:

    detected_skills = {}

    for category, skills in SKILLS_DATABASE.items():
        found = []

        for skill in skills:
            pattern = r"(?<!\w)" + re.escape(skill) + r"(?!\w)"

            if re.search(pattern, resume_text, re.IGNORECASE):
                found.append(skill)

        if found:
            detected_skills[category] = found

    return detected_skills