# Postman Коллекции для Parrot Society API

Этот документ описывает Postman коллекции для тестирования всех трех типов API в проекте.

## Доступные коллекции

### 1. REST API
**Файл:** `REST/Parrot_Society_REST_API.postman_collection.json`
**Порт:** 3005
**Endpoint:** http://localhost:3005

Содержит запросы для:
- **Users:**
  - GET /users - Получить всех пользователей
  - GET /users/:id - Получить пользователя по ID
  - POST /users - Создать пользователя
  - PATCH /users/:id - Обновить пользователя
  - DELETE /users/:id - Удалить пользователя

- **Parrots:**
  - GET /parrots - Получить всех попугаев
  - GET /users/:userId/parrots - Получить попугаев пользователя
  - GET /parrots/:id - Получить попугая по ID
  - POST /parrots - Создать попугая
  - PATCH /parrots/:id - Обновить попугая
  - DELETE /parrots/:id - Удалить попугая

### 2. GraphQL API
**Файл:** `GraphQL/Parrot_Society_GraphQL_API.postman_collection.json`
**Порт:** 4000
**Endpoint:** http://localhost:4000/graphql

Содержит запросы для:
- **Queries (чтение данных):**
  - users - Получить всех пользователей
  - user(id) - Получить пользователя по ID
  - parrots - Получить всех попугаев
  - parrot(id) - Получить попугая по ID
  - parrotsByUserId(userId) - Получить попугаев пользователя

- **Mutations (изменение данных):**
  - createUser - Создать пользователя
  - updateUser - Обновить пользователя
  - deleteUser - Удалить пользователя
  - createParrot - Создать попугая
  - updateParrot - Обновить попугая
  - deleteParrot - Удалить попугая

- **Introspection:**
  - __schema - Получить схему API

### 3. SOAP API
**Файл:** `SOAP/Parrot_Society_SOAP_API.postman_collection.json`
**Порт:** 3006
**Endpoint:** http://localhost:3006/soap
**WSDL:** http://localhost:3006/wsdl

Содержит SOAP операции для:
- **Users:**
  - GetAllUsers
  - GetUserById
  - CreateUser
  - DeleteUser

- **Parrots:**
  - GetAllParrots
  - GetParrotById
  - GetParrotsByUserId
  - CreateParrot
  - UpdateParrot
  - DeleteParrot

- **Service Info:**
  - GET /wsdl - Получить WSDL описание
  - GET / - Информация о сервисе

## Как использовать

### Импорт в Postman

1. Откройте Postman
2. Нажмите "Import" в верхнем левом углу
3. Выберите "File" и укажите путь к файлу коллекции:
   - `REST/Parrot_Society_REST_API.postman_collection.json`
   - `GraphQL/Parrot_Society_GraphQL_API.postman_collection.json`
   - `SOAP/Parrot_Society_SOAP_API.postman_collection.json`
4. Коллекция появится в списке слева

### Перед началом работы

1. **Запустите MongoDB:**
   ```bash
   # MongoDB должен быть запущен на localhost:27017
   ```

2. **Заполните базы данных тестовыми данными:**
   ```bash
   # Windows
   seed-all.bat

   # Linux/Mac
   ./seed-all.sh

   # Или по отдельности:
   cd REST && npm run seed
   cd ../GraphQL && npm run seed
   cd ../SOAP && npm run seed
   ```

3. **Запустите нужный API сервер:**
   ```bash
   # REST API (порт 3005)
   cd REST && npm run dev

   # GraphQL API (порт 4000)
   cd GraphQL && npm run dev

   # SOAP API (порт 3006)
   cd SOAP && npm run dev
   ```

### Использование коллекций

#### REST API
1. Откройте коллекцию "Parrot Society REST API"
2. Начните с запроса "Get All Users" чтобы получить ID пользователей
3. Скопируйте ID пользователя
4. Замените `:userId` в других запросах на реальный ID
5. Аналогично работайте с попугаями

#### GraphQL API
1. Откройте коллекцию "Parrot Society GraphQL API"
2. Запросы используют GraphQL синтаксис
3. Переменные определены в разделе "Variables"
4. Замените `USER_ID_HERE` и `PARROT_ID_HERE` на реальные ID
5. GraphQL позволяет выбирать только нужные поля в запросе

#### SOAP API
1. Откройте коллекцию "Parrot Society SOAP API"
2. Все запросы используют XML формат
3. Замените `USER_ID_HERE` и `PARROT_ID_HERE` на реальные ID
4. Можно посмотреть WSDL описание через "Get WSDL"

## Получение ID для тестирования

### Способ 1: Через Postman
1. Выполните запрос "Get All Users" в любой коллекции
2. Скопируйте `id` или `_id` из ответа
3. Используйте этот ID в других запросах

### Способ 2: Через MongoDB
```bash
# Подключитесь к MongoDB
mongosh

# Для REST
use parrots
db.users.find().pretty()

# Для GraphQL
use parrots-graphql
db.users.find().pretty()

# Для SOAP
use soap_parrots
db.users.find().pretty()
```

## Примеры запросов

### REST API - Создание пользователя
```http
POST http://localhost:3005/users
Content-Type: application/json

{
  "name": "Иван Попугаев",
  "location": "Москва",
  "favBirdQuote": "Попугаи - это счастье с перьями!",
  "profilePic": "/profile-images/mary-dark.png"
}
```

### GraphQL API - Получение пользователя
```graphql
query GetUserById($id: ID!) {
  user(id: $id) {
    id
    name
    location
    parrots {
      id
      name
      species
    }
  }
}

# Variables:
{
  "id": "674d1234567890abcdef1234"
}
```

### SOAP API - Создание попугая
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:CreateParrot>
      <tns:name>Кеша</tns:name>
      <tns:species>Волнистый попугай</tns:species>
      <tns:age>3</tns:age>
      <tns:favoriteToys>
        <item>зеркало</item>
        <item>колокольчик</item>
      </tns:favoriteToys>
      <tns:owner>674d1234567890abcdef1234</tns:owner>
    </tns:CreateParrot>
  </soap:Body>
</soap:Envelope>
```

## Переменные окружения (Environment Variables)

Вы можете создать Environment в Postman для удобства:

**Переменные:**
- `rest_url`: http://localhost:3005
- `graphql_url`: http://localhost:4000/graphql
- `soap_url`: http://localhost:3006/soap
- `user_id`: (вставьте реальный ID после получения)
- `parrot_id`: (вставьте реальный ID после получения)

Затем используйте `{{rest_url}}`, `{{user_id}}` и т.д. в запросах.

## Сравнение API

| Особенность | REST | GraphQL | SOAP |
|-------------|------|---------|------|
| Формат | JSON | JSON | XML |
| Метод HTTP | GET, POST, PATCH, DELETE | POST | POST |
| Типизация | Нет | Строгая | Строгая (WSDL) |
| Запрос данных | Фиксированные endpoints | Гибкие запросы | Операции из WSDL |
| Overfetching | Да | Нет | Да |
| Документация | Требует отдельной | Встроенная (introspection) | WSDL |
| Сложность | Простой | Средняя | Высокая |

## Troubleshooting

### Ошибка подключения
- Убедитесь, что сервер запущен на нужном порту
- Проверьте, что MongoDB запущен

### 404 Not Found (REST)
- Проверьте правильность URL
- Убедитесь, что используете правильный метод HTTP

### Ошибки валидации
- Проверьте обязательные поля
- Убедитесь, что ID существует в базе данных

### SOAP Fault
- Проверьте правильность XML синтаксиса
- Убедитесь, что все обязательные поля заполнены
- Проверьте WSDL для валидных операций

## Дополнительные ресурсы

### 📚 Подробные руководства:

- **[📖 WSDL Guide](./SOAP/WSDL_GUIDE.md)** - Полное руководство по WSDL
  - Что такое WSDL и зачем он нужен
  - Как читать WSDL документ
  - Автоматическая генерация клиентов (Java, Python, C#, Node.js)
  - Работа с SoapUI и Postman
  - Примеры использования

- **[🚀 Apollo Server Guide](./GraphQL/APOLLO_SERVER_GUIDE.md)** - Работа с GraphQL
  - Apollo Studio Explorer - интерактивный интерфейс
  - Как писать queries и mutations
  - Работа с переменными и fragments
  - Introspection и автодокументация
  - Примеры на разных языках (JavaScript, Python, cURL)

- **[🎨 SOAP Client Architecture](./SOAP/public/README.md)** - Модульная архитектура
  - Структура модулей (api.js, parser.js, ui.js)
  - Принципы проектирования
  - Примеры использования

### 📂 Другая документация:

- [Документация REST API](./REST/)
- [Документация GraphQL API](./GraphQL/)
- [Документация SOAP API](./SOAP/)

## Полезные ссылки

### API Endpoints:
- **REST API:** http://localhost:3005
- **GraphQL Apollo Studio:** http://localhost:3007/graphql ⭐ (интерактивный интерфейс!)
- **SOAP Service Info:** http://localhost:3006
- **SOAP WSDL:** http://localhost:3006/wsdl ⭐ (описание сервиса!)
- **SOAP Web Client:** http://localhost:3006/client.html ⭐ (визуальный клиент!)

### Интерактивные инструменты:

🎨 **Apollo Studio** (http://localhost:3007/graphql) - Лучший способ работы с GraphQL:
  - Визуальный конструктор запросов
  - Автодополнение и валидация
  - Встроенная документация
  - История запросов

🦜 **SOAP Web Client** (http://localhost:3006/client.html) - Красивый UI для SOAP:
  - Визуальные карточки данных
  - Модальные формы
  - Переключение UI/XML вида
  - Модульная архитектура

📄 **WSDL Document** (http://localhost:3006/wsdl) - Описание SOAP API:
  - Машиночитаемая документация
  - Для автогенерации клиентов
  - Импорт в SoapUI/Postman
