SKILL_RECOMMENDATIONS = {
    "Python": "Practice Python programming and solve coding problems.",
    "Java": "Practice Java OOP concepts and data structures.",
    "SQL": "Learn SQL queries, joins, and database management.",
    "React": "Build projects using React components and hooks.",
    "FastAPI": "Build REST APIs using FastAPI.",
    "Docker": "Learn Docker containers and deployment.",
    "AWS": "Learn AWS cloud services and deployment.",
    "Git": "Practice Git commands and GitHub collaboration.",
    "Machine Learning": "Study ML algorithms and implement projects.",
    "JavaScript": "Practice JavaScript ES6 and asynchronous programming."
}


def generate_recommendations(missing_skills: list) -> list:

    recommendations = []

    for skill in missing_skills:
        suggestion = SKILL_RECOMMENDATIONS.get(
            skill,
            f"Learn {skill} and build a practical project using it."
        )

        recommendations.append({
            "skill": skill,
            "recommendation": suggestion
        })

    return recommendations