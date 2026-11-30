from pypdf import PdfReader
from docx import Document
from io import BytesIO


def extract_text_from_pdf(file_content: bytes) -> str:
    pdf = PdfReader(BytesIO(file_content))
    text = []

    for page in pdf.pages:
        extracted = page.extract_text()
        if extracted:
            text.append(extracted)

    return "\n".join(text).strip()


def extract_text_from_docx(file_content: bytes) -> str:
    document = Document(BytesIO(file_content))
    text = []

    for paragraph in document.paragraphs:
        if paragraph.text.strip():
            text.append(paragraph.text)

    for table in document.tables:
        for row in table.rows:
            for cell in row.cells:
                if cell.text.strip():
                    text.append(cell.text)

    return "\n".join(text).strip()