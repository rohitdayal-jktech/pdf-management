import ollama

class OllamaChatbot:
    def __init__(self, model='llama3.2:1b'):
        self.model = model

    def chat(self, user_prompt: str) -> str:
        response = ollama.chat(
            model=self.model,
            messages=[
                {'role': 'user', 'content': user_prompt}
            ]
        )

        reply = response['message']['content'].strip()
        return reply
