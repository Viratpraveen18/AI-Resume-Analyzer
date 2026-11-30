from app.services.skill_detector import SKILLS_DATABASE
from app.services.skill_detector import detect_skills


def extract_job_skills(job_description: str) -> list:
    detected = detect_skills(job_description)

    job_skills = []

    for category, skills in detected.items():
        job_skills.extend(skills)

    return list(set(job_skills))
def calculate_job_match(resume_skills: dict, job_description: str) -> dict:

    job_skills = extract_job_skills(job_description)

    resume_skill_list = []

    for category, skills in resume_skills.items():
        resume_skill_list.extend(skills)

    matched_skills = []
    missing_skills = []

    for skill in job_skills:
        if skill.lower() in [s.lower() for s in resume_skill_list]:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    total_required = len(job_skills)

    if total_required == 0:
        match_percentage = 0
    else:
        match_percentage = round(
            (len(matched_skills) / total_required) * 100, 2
        )

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "total_required_skills": total_required,
        "total_matched_skills": len(matched_skills)
    }