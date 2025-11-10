# REST API - Документация

## Описание
REST API для управления пользователями и их попугаями. Демонстрирует работу со связанными коллекциями в MongoDB.

## Архитектура

### Модели
- **User** - пользователи
  - `name` (string, required, unique) - имя пользователя
  - `profilePic` (string) - ссылка на фото профиля
  - `location` (string) - местоположение
  - `favBirdQuote` (string) - любимая цитата о птицах
  - `parrots` (virtual) - виртуальное поле со списком попугаев пользователя

- **Parrot** - попугаи
  - `name` (string, required) - кличка попугая
  - `species` (string, required) - вид попугая
  - `age` (number, required) - возраст
  - `favoriteToys` (string[]) - любимые игрушки
  - `owner` (ObjectId, ref: User, required) - владелец (ссылка на User)

### Связь между коллекциями
Используется виртуальное поле в модели User для автоматического получения всех попугаев пользователя через populate.

## Endpoints

### Users

#### GET /users
Получить всех пользователей с их попугаями

**Пример запроса:**
```bash
curl http://localhost:3005/users
```

**Пример ответа:**
```json
[
  {
    "_id": "673cc7d40363fee58eca015d",
    "name": "Максим",
    "profilePic": "https://example.com/photo.jpg",
    "location": "Москва",
    "favBirdQuote": "Птицы - это маленькие динозавры",
    "parrots": [
      {
        "_id": "673cc8d40363fee58eca015e",
        "name": "Кеша",
        "species": "Волнистый попугай",
        "age": 3,
        "favoriteToys": ["зеркало", "колокольчик"],
        "owner": "673cc7d40363fee58eca015d"
      }
    ],
    "createdAt": "2024-11-10T10:00:00.000Z",
    "updatedAt": "2024-11-10T10:00:00.000Z"
  }
]
```

---

#### GET /users/:userId
Получить пользователя по ID с его попугаями

**Пример запроса:**
```bash
curl http://localhost:3005/users/673cc7d40363fee58eca015d
```

**Пример ответа:**
```json
{
  "_id": "673cc7d40363fee58eca015d",
  "name": "Максим",
  "profilePic": "https://example.com/photo.jpg",
  "location": "Москва",
  "favBirdQuote": "Птицы - это маленькие динозавры",
  "parrots": [
    {
      "_id": "673cc8d40363fee58eca015e",
      "name": "Кеша",
      "species": "Волнистый попугай",
      "age": 3,
      "favoriteToys": ["зеркало", "колокольчик"],
      "owner": "673cc7d40363fee58eca015d"
    }
  ]
}
```

---

#### POST /users
Создать нового пользователя

**Пример запроса:**
```bash
curl -X POST http://localhost:3005/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Иван",
    "profilePic": "https://example.com/ivan.jpg",
    "location": "Санкт-Петербург",
    "favBirdQuote": "Птичка может, птичка может, птичка делай что хочет!"
  }'
```

**Пример ответа:**
```json
{
  "_id": "673cc7d40363fee58eca015f",
  "name": "Иван",
  "profilePic": "https://example.com/ivan.jpg",
  "location": "Санкт-Петербург",
  "favBirdQuote": "Птичка может, птичка может, птичка делай что хочет!",
  "createdAt": "2024-11-10T11:00:00.000Z",
  "updatedAt": "2024-11-10T11:00:00.000Z"
}
```

---

#### GET /users/:userId/parrots
Получить всех попугаев конкретного пользователя

**Пример запроса:**
```bash
curl http://localhost:3005/users/673cc7d40363fee58eca015d/parrots
```

**Пример ответа:**
```json
[
  {
    "_id": "673cc8d40363fee58eca015e",
    "name": "Кеша",
    "species": "Волнистый попугай",
    "age": 3,
    "favoriteToys": ["зеркало", "колокольчик"],
    "owner": {
      "_id": "673cc7d40363fee58eca015d",
      "name": "Максим",
      "location": "Москва"
    }
  }
]
```

---

### Parrots

#### GET /parrots
Получить всех попугаев

**Пример запроса:**
```bash
curl http://localhost:3005/parrots
```

**Пример ответа:**
```json
[
  {
    "_id": "673cc8d40363fee58eca015e",
    "name": "Кеша",
    "species": "Волнистый попугай",
    "age": 3,
    "favoriteToys": ["зеркало", "колокольчик"],
    "owner": {
      "_id": "673cc7d40363fee58eca015d",
      "name": "Максим",
      "location": "Москва"
    },
    "createdAt": "2024-11-10T10:05:00.000Z",
    "updatedAt": "2024-11-10T10:05:00.000Z"
  }
]
```

---

#### GET /parrots/:parrotId
Получить попугая по ID

**Пример запроса:**
```bash
curl http://localhost:3005/parrots/673cc8d40363fee58eca015e
```

**Пример ответа:**
```json
{
  "_id": "673cc8d40363fee58eca015e",
  "name": "Кеша",
  "species": "Волнистый попугай",
  "age": 3,
  "favoriteToys": ["зеркало", "колокольчик"],
  "owner": {
    "_id": "673cc7d40363fee58eca015d",
    "name": "Максим",
    "profilePic": "https://example.com/photo.jpg",
    "location": "Москва",
    "favBirdQuote": "Птицы - это маленькие динозавры"
  }
}
```

---

#### POST /parrots
Создать нового попугая

**Пример запроса:**
```bash
curl -X POST http://localhost:3005/parrots \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Рома",
    "species": "Жако",
    "age": 5,
    "favoriteToys": ["мячик", "качели"],
    "owner": "673cc7d40363fee58eca015d"
  }'
```

**Пример ответа:**
```json
{
  "_id": "673cc8d40363fee58eca0160",
  "name": "Рома",
  "species": "Жако",
  "age": 5,
  "favoriteToys": ["мячик", "качели"],
  "owner": {
    "_id": "673cc7d40363fee58eca015d",
    "name": "Максим",
    "location": "Москва"
  },
  "createdAt": "2024-11-10T11:10:00.000Z",
  "updatedAt": "2024-11-10T11:10:00.000Z"
}
```

---

#### PATCH /parrots/:parrotId
Обновить данные попугая

**Пример запроса:**
```bash
curl -X PATCH http://localhost:3005/parrots/673cc8d40363fee58eca015e \
  -H "Content-Type: application/json" \
  -d '{
    "age": 4,
    "favoriteToys": ["зеркало", "колокольчик", "качели"]
  }'
```

**Пример ответа:**
```json
{
  "_id": "673cc8d40363fee58eca015e",
  "name": "Кеша",
  "species": "Волнистый попугай",
  "age": 4,
  "favoriteToys": ["зеркало", "колокольчик", "качели"],
  "owner": {
    "_id": "673cc7d40363fee58eca015d",
    "name": "Максим"
  },
  "updatedAt": "2024-11-10T11:15:00.000Z"
}
```

---

#### DELETE /parrots/:parrotId
Удалить попугая

**Пример запроса:**
```bash
curl -X DELETE http://localhost:3005/parrots/673cc8d40363fee58eca015e
```

**Пример ответа:**
```json
{
  "message": "Попугай удалён",
  "parrot": {
    "_id": "673cc8d40363fee58eca015e",
    "name": "Кеша",
    "species": "Волнистый попугай",
    "age": 4,
    "favoriteToys": ["зеркало", "колокольчик", "качели"],
    "owner": "673cc7d40363fee58eca015d"
  }
}
```

---

## Обработка ошибок

### 400 Bad Request
Невалидные данные или неверный формат ID

**Пример:**
```json
{
  "message": "Передан не валидный id"
}
```

### 404 Not Found
Ресурс не найден

**Пример:**
```json
{
  "message": "Попугай не найден"
}
```

### 409 Conflict
Конфликт данных (например, пользователь с таким именем уже существует)

**Пример:**
```json
{
  "message": "User with this name already exists"
}
```

---

## Как запустить

1. Установите зависимости:
```bash
npm install
```

2. Создайте файл `.env` с настройками:
```
PORT=3005
MONGO_URL=mongodb://127.0.0.1:27017/parrots
```

3. Запустите MongoDB:
```bash
mongod
```

4. Запустите сервер разработки:
```bash
npm run dev
```

5. Сервер будет доступен по адресу `http://localhost:3005`

---

## Демонстрация связей между коллекциями

### Сценарий 1: Создание пользователя и его попугаев

1. Создаём пользователя:
```bash
curl -X POST http://localhost:3005/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Алексей", "location": "Казань"}'
```

2. Используем полученный `_id` пользователя для создания попугаев:
```bash
curl -X POST http://localhost:3005/parrots \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Петя",
    "species": "Корелла",
    "age": 2,
    "owner": "<USER_ID>"
  }'
```

3. Получаем пользователя со всеми его попугаями:
```bash
curl http://localhost:3005/users/<USER_ID>
```

### Сценарий 2: Просмотр попугаев конкретного пользователя

```bash
curl http://localhost:3005/users/<USER_ID>/parrots
```

### Сценарий 3: Изменение владельца попугая

```bash
curl -X PATCH http://localhost:3005/parrots/<PARROT_ID> \
  -H "Content-Type: application/json" \
  -d '{"owner": "<NEW_USER_ID>"}'
```

---

## Ключевые особенности REST API

1. **Стандартные HTTP методы**: GET, POST, PATCH, DELETE
2. **Понятная структура URL**: ресурсы организованы иерархически
3. **Stateless**: каждый запрос независим
4. **JSON формат**: для обмена данными
5. **HTTP статус коды**: для индикации результата операции
6. **CRUD операции**: полный набор для работы с ресурсами
7. **Связанные ресурсы**: через populate в MongoDB

---

## Для вебинара

Этот REST API демонстрирует:
- Работу с двумя связанными коллекциями (Users и Parrots)
- Использование виртуальных полей для связи коллекций
- Валидацию данных на уровне модели
- Обработку ошибок с правильными HTTP кодами
- RESTful подход к организации API
- Разделение ответственности (MVC паттерн)
