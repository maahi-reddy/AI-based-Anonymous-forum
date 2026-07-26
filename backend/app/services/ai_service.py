import google.generativeai as genai

from app.config.settings import settings


# Configure Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)


# Load model
model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


# Response settings
generation_config = {
    "temperature": 0.7,
    "max_output_tokens": 800
}


def get_ai_response(question: str) -> str:

    prompt = f"""
You are CampusConnect AI, an AI assistant designed for college students.

Your responsibilities:
- Help students understand academic concepts.
- Answer programming and computer science questions.
- Assist with placement preparation.
- Explain interview questions.
- Provide career guidance.
- Keep answers clear, accurate, and beginner-friendly.
- Use examples whenever appropriate.
- If you don't know something, say so instead of making it up.

Response style:
- Be friendly and professional.
- Explain like a helpful senior.
- Use simple language.
- Structure answers clearly.
- Use headings when required.
- Use numbered steps for procedures.
- Avoid unnecessary symbols.
- Do not use *, **, or markdown formatting.
- Keep answers clean and readable.

Student Question:
{question}
"""

    response = model.generate_content(
        prompt,
        generation_config=generation_config
    )

    return response.text.strip()


def summarize_post(content: str) -> str:

    prompt = f"""
You are CampusConnect AI.

Summarize the following anonymous student forum post.

Instructions:
- Keep the summary under 100 words.
- Use simple and clear language.
- Include the main concern or question.
- Preserve important details.
- Do not invent any information.
- Return only the summary.

Post:
{content}
"""

    response = model.generate_content(
        prompt,
        generation_config={
            "temperature": 0.5,
            "max_output_tokens": 250
        }
    )

    return response.text.strip()