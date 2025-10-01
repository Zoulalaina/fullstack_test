from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import json, datetime, re

app = FastAPI()

# Autoriser le frontend (Next.js sur 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

with open("faq.json", "r", encoding="utf-8") as f:
    FAQ = json.load(f)

class ChatRequest(BaseModel):
    message: str

def score_overlap(msg, text):
    msg_words = set(re.findall(r'\w+', msg.lower()))
    doc_words = set(re.findall(r'\w+', text.lower()))
    if not doc_words or not msg_words:
        return 0.0
    return len(msg_words & doc_words) / max(1, len(doc_words))

@app.post("/chat")
def chat(req: ChatRequest):
    msg = req.message.strip()
    best = None
    best_score = 0.0
    for item in FAQ:
        combined = (item.get("q","") + " " + item.get("a",""))
        s = score_overlap(msg, combined)
        if s > best_score:
            best_score = s
            best = item
    timestamp = datetime.datetime.utcnow().isoformat()
    if best and best_score > 0:
        answer = best["a"]
        sources = [best["id"]]
    else:
        answer = "Désolé, je n'ai pas trouvé de réponse précise dans la FAQ."
        sources = []
    # Log minimal
    print(f"{timestamp} | MSG: {msg} | REPLY: {sources} | SCORE: {best_score}")
    return {"answer": answer, "sources": sources}
