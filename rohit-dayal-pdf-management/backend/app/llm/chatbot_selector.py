from app.llm.gemini_chatbot import GeminiClient
from app.llm.ollama_chatbot import OllamaChatbot

def get_chatbot(model_name: str):
    model_name = model_name.lower()
    if model_name == "gemini":
        return GeminiClient()
    elif model_name == "ollama":
        return OllamaChatbot()
    else:
        raise ValueError("Unsupported model. Choose 'gemini' or 'ollama'.")
