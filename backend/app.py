"""
Чат API
Бекенд для чата
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid

# Создаем приложение FastAPI
app = FastAPI(
    title="Chat API",
    description="API для",
    version="1.0.0"
)

# Настройка CORS для работы с фронтендом
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "*"],  # В продакшене заменить на конкретные домены
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Модели данных
class MessageBase(BaseModel):
    text: str
    sender: str  # 'user' или 'interlocutor'


class MessageCreate(MessageBase):
    pass


class Message(MessageBase):
    id: str
    timestamp: datetime
    time: str


class MessagesResponse(BaseModel):
    messages: List[Message]
    count: int


# In-memory хранилище сообщений (в реальном приложении использовать БД)
messages_db = []

# API endpoints
@app.get("/")
async def root():
    return {
        "message": "Telegram Chat API",
        "status": "running",
        "endpoints": {
            "get_messages": "GET /api/messages",
            "send_message": "POST /api/messages",
            "health": "GET /api/health"
        }
    }


@app.get("/api/messages", response_model=MessagesResponse)
async def get_messages(limit: Optional[int] = 100):
    """Получить все сообщения"""
    sorted_messages = sorted(messages_db, key=lambda x: x["timestamp"])
    if limit:
        sorted_messages = sorted_messages[:limit]

    return MessagesResponse(
        messages=sorted_messages,
        count=len(sorted_messages)
    )


@app.post("/api/messages", response_model=Message)
async def create_message(message: MessageCreate):
    """Отправить новое сообщение"""
    # Генерируем время для сообщения
    now = datetime.now()
    time_str = now.strftime("%H:%M")

    # Создаем объект сообщения
    new_message = {
        "id": str(uuid.uuid4()),
        "text": message.text,
        "sender": message.sender,
        "timestamp": now,
        "time": time_str
    }

    # Сохраняем в память
    messages_db.append(new_message)

    return new_message


@app.get("/api/health")
async def health_check():
    """Проверка здоровья API"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "message_count": len(messages_db)
    }

@app.delete("/api/messages/{message_id}")
async def delete_message(message_id: str):
    """Удалить сообщение по ID (для тестирования)"""
    global messages_db
    initial_count = len(messages_db)
    messages_db = [msg for msg in messages_db if msg["id"] != message_id]

    if len(messages_db) < initial_count:
        return {"message": f"Message {message_id} deleted", "deleted": True}
    else:
        raise HTTPException(status_code=404, detail="Message not found")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )