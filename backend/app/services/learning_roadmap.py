def generate_learning_roadmap(missing_skills):

    roadmap = {
        "python": [
            "Python basics",
            "Functions and OOP",
            "File handling",
            "Build a Python project"
        ],
        "sql": [
            "SQL fundamentals",
            "SELECT, INSERT, UPDATE, DELETE",
            "Joins and subqueries",
            "Practice database projects"
        ],
        "fastapi": [
            "FastAPI basics",
            "Create REST APIs",
            "Request and response handling",
            "Build a backend project"
        ],
        "git": [
            "Git basics",
            "Commit and push",
            "GitHub repositories",
            "Branching and merging"
        ],
        "react": [
            "React fundamentals",
            "Components and props",
            "React hooks",
            "Build a React application"
        ]
    }

    result = {}

    for skill in missing_skills:
        key = skill.lower()

        if key in roadmap:
            result[skill] = roadmap[key]
        else:
            result[skill] = [
                f"Learn {skill} fundamentals",
                f"Practice {skill} concepts",
                f"Build a project using {skill}"
            ]

    return result