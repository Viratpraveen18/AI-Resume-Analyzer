
from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException,
    Body,
    Depends
)
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError

from app.auth import SECRET_KEY, ALGORITHM

from app.services.text_extractor import (
    extract_text_from_pdf,
    extract_text_from_docx,
)

from app.services.skill_detector import detect_skills
from app.services.job_matcher import calculate_job_match
from app.services.recommendation import generate_recommendations
from app.services.learning_roadmap import generate_learning_roadmap
from app.services.report_generator import generate_report, generate_pdf_report

router = APIRouter()

security = HTTPBearer(auto_error=False)


# Verify login token
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Please log in to access this API"
        )

    try:
        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        email = payload.get("sub")

        if not email or payload.get("purpose") == "password_reset":
            raise HTTPException(
                status_code=401,
                detail="Invalid access token"
            )

        return email

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token"
        )


# 1. Upload Resume API
@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    current_user: str = Depends(get_current_user)
):
    filename = file.filename.lower()

    if not filename.endswith((".pdf", ".docx")):
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed"
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    try:
        if filename.endswith(".pdf"):
            resume_text = extract_text_from_pdf(content)
        else:
            resume_text = extract_text_from_docx(content)

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to read resume: {str(e)}"
        )

    if not resume_text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text found in resume"
        )

    skills = detect_skills(resume_text)

    return {
        "status": "success",
        "filename": file.filename,
        "message": "Resume uploaded and analyzed successfully",
        "extracted_text": resume_text,
        "detected_skills": skills
    }


# 2. Job Matching and Report API
@router.post("/match-job")
async def match_job(
    file: UploadFile = File(...),
    job_description: str = File(...),
    current_user: str = Depends(get_current_user)
):
    filename = file.filename.lower()

    if not filename.endswith((".pdf", ".docx")):
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed"
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    try:
        if filename.endswith(".pdf"):
            resume_text = extract_text_from_pdf(content)
        else:
            resume_text = extract_text_from_docx(content)

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to read resume: {str(e)}"
        )

    if not resume_text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text found in resume"
        )

    resume_skills = detect_skills(resume_text)

    result = calculate_job_match(
        resume_skills,
        job_description
    )

    recommendations = generate_recommendations(
        result["missing_skills"]
    )

    learning_roadmap = generate_learning_roadmap(
        result["missing_skills"]
    )

    report = generate_report(
        file.filename,
        resume_skills,
        result,
        recommendations
    )

    return {
        "status": "success",
        "filename": file.filename,
        "job_match": result,
        "recommendations": recommendations,
        "learning_roadmap": learning_roadmap,
        "report": report
    }


# 3. Download PDF Report API
@router.post("/download-report")
async def download_report(
    report: dict = Body(...),
    current_user: str = Depends(get_current_user)
):
    pdf_file = generate_pdf_report(report)

    return StreamingResponse(
        pdf_file,
        media_type="application/pdf",
        headers={
            "Content-Disposition": "attachment; filename=resume_analysis_report.pdf"
        }
    )
