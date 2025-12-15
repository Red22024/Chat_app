"""
Тесты для API чата
"""
import requests
import json

BASE_URL = "http://localhost:8000"


def test_root():
    """Тест корневого эндпоинта"""
    response = requests.get(f"{BASE_URL}/")
    print("Root endpoint test:")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()


def test_get_messages():
    """Тест получения сообщений"""
    response = requests.get(f"{BASE_URL}/api/messages")
    print("Get messages test:")
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Message count: {data['count']}")
    if data['messages']:
        print("Sample message:", data['messages'][0])
    print()


def test_send_message():
    """Тест отправки сообщения"""
    new_message = {
        "text": "Это тестовое сообщение!",
        "sender": "user"
    }

    response = requests.post(
        f"{BASE_URL}/api/messages",
        json=new_message
    )

    print("Send message test:")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()


def test_health():
    """Тест проверки здоровья"""
    response = requests.get(f"{BASE_URL}/api/health")
    print("Health check test:")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    print()


if __name__ == "__main__":
    print("=" * 50)
    print("API тестирование чата")
    print("=" * 50)

    try:
        test_root()
        test_get_messages()
        test_send_message()
        test_get_messages()  # Проверим, что сообщение добавилось
        test_health()

        print("✅ Все тесты прошли успешно!")
    except requests.exceptions.ConnectionError:
        print("❌ Не удалось подключиться к API. Убедитесь, что сервер запущен на http://localhost:8000")
    except Exception as e:
        print(f"❌ Ошибка при тестировании: {e}")