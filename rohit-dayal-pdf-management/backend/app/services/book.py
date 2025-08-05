from app.llm.gemini_chatbot import GeminiClient

chatbot = GeminiClient()

CATEGORIES = [
    "Literary Fiction", "Historical Fiction", "Science Fiction", "Fantasy", "Mystery & Thriller", "Romance", "Horror",
    "Biography & Memoir", "Self-help & Personal Development", "Psychology", "Philosophy", "Politics & Society",
    "Business & Economics", "Religion & Spirituality",
    "Computer Science & AI", "Data Science & Machine Learning", "Mathematics & Statistics", "Physics & Engineering",
    "Biology & Medicine", "Environmental Science",
    "History", "Art & Culture", "Literature & Criticism", "Education", "Sociology & Anthropology",
    "Entrepreneurship", "Marketing & Sales", "Leadership & Management", "Law & Legal Studies",
    "Project Management", "Programming & Software Development",
    "Language Learning", "Academic Textbooks", "Test Preparation", "Study Guides & Manuals"
]


async def find_book_category(text: str) -> str:
    category_list = ", ".join(CATEGORIES)

    prompt = (
        f"Given the following text, identify the most relevant category from this list: [{category_list}].\n\n"
        f"Text:\n{text}\n\n"
        "Only return one category from the list. Do not explain. Just return the category name exactly as it appears."
    )

    category = chatbot.chat(prompt)
    return category.strip()
