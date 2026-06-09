from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from deep_translator import GoogleTranslator  # type: ignore

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TranslateRequest(BaseModel):
    text: str
    target: str


@app.post("/translate")
def translate(data: TranslateRequest):

    try:

        translated = GoogleTranslator(source="auto", target=data.target).translate(
            data.text
        )

        return {"translated_text": translated}

    except Exception as e:

        return {"error": str(e)}
