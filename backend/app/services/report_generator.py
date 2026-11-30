
from datetime import datetime
from io import BytesIO

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)


def generate_report(filename, resume_skills, job_match, recommendations):

    report = {
        "report_title": "AI Resume Analysis Report",
        "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "resume_details": {
            "filename": filename,
            "detected_skills": resume_skills
        },
        "job_match_analysis": {
            "match_percentage": job_match["match_percentage"],
            "matched_skills": job_match["matched_skills"],
            "missing_skills": job_match["missing_skills"],
            "total_required_skills": job_match["total_required_skills"],
            "total_matched_skills": job_match["total_matched_skills"]
        },
        "recommendations": recommendations
    }

    return report


def generate_pdf_report(report):

    buffer = BytesIO()

    pdf = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()
    content = []

    content.append(Paragraph(
        "AI Resume Analysis Report",
        styles["Title"]
    ))

    content.append(Spacer(1, 15))

    content.append(Paragraph(
        f"Generated: {report['generated_at']}",
        styles["Normal"]
    ))

    content.append(Paragraph(
        f"Resume: {report['resume_details']['filename']}",
        styles["Normal"]
    ))

    content.append(Spacer(1, 20))

    content.append(Paragraph(
        "Job Match Analysis",
        styles["Heading2"]
    ))

    analysis = report["job_match_analysis"]

    data = [
        ["Metric", "Result"],
        ["Match Percentage", f"{analysis['match_percentage']}%"],
        ["Matched Skills", str(analysis["matched_skills"])],
        ["Missing Skills", str(analysis["missing_skills"])],
        ["Total Required Skills", str(analysis["total_required_skills"])],
        ["Total Matched Skills", str(analysis["total_matched_skills"])]
    ]

    table = Table(data, colWidths=[160, 340])

    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#6244ce")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("PADDING", (0, 0), (-1, -1), 8),
        ("VALIGN", (0, 0), (-1, -1), "TOP")
    ]))

    content.append(table)

    content.append(Spacer(1, 20))

    content.append(Paragraph(
        "Recommendations",
        styles["Heading2"]
    ))

    for item in report["recommendations"]:
        content.append(Paragraph(
            f"<b>{item['skill']}</b>: {item['recommendation']}",
            styles["Normal"]
        ))
        content.append(Spacer(1, 8))

    content.append(Spacer(1, 15))

    content.append(Paragraph(
        "Detected Resume Skills",
        styles["Heading2"]
    ))

    content.append(Paragraph(
        ", ".join(report["resume_details"]["detected_skills"]),
        styles["Normal"]
    ))

    pdf.build(content)

    buffer.seek(0)

    return buffer
