# Сравнение API подходов: SOAP vs REST vs GraphQL

## Обзор проектов

Все три проекта реализуют одинаковую функциональность - управление пользователями и их попугаями, но используют разные подходы к организации API.

---

## 1. REST API

### Основные характеристики
- **Порт:** 3005
- **Архитектурный стиль**, а не протокол
- **Формат:** JSON
- **Транспорт:** HTTP/HTTPS

### Структура URL
```
GET    /users              - все пользователи
GET    /users/:id          - пользователь по ID
POST   /users              - создать пользователя
GET    /users/:id/parrots  - попугаи пользователя

GET    /parrots            - все попугаи
GET    /parrots/:id        - попугай по ID
POST   /parrots            - создать попугая
PATCH  /parrots/:id        - обновить попугая
DELETE /parrots/:id        - удалить попугая
```

### Пример запроса
```bash
GET http://localhost:3005/users/673cc7d40363fee58eca015d

Response:
{
  "_id": "673cc7d40363fee58eca015d",
  "name": "Максим",
  "location": "Москва",
  "parrots": [...]
}
```

### Плюсы
- Простота и понятность
- Широкая поддержка
- Легко кэшируется (HTTP кэширование)
- Stateless
- Хорошо подходит для CRUD операций
- Легко тестировать (curl, Postman)
- Небольшой размер сообщений (JSON)

### Минусы
- Over-fetching (получаем больше данных, чем нужно)
- Under-fetching (нужно делать несколько запросов)
- Нет строгого контракта (документация может устареть)
- Версионирование API может быть сложным
- Отсутствие стандартизации (каждый делает по-своему)

### Когда использовать
- Публичные API
- Простые CRUD приложения
- Мобильные приложения
- Микросервисы
- Когда нужна простота и скорость разработки

---

## 2. SOAP API

### Основные характеристики
- **Порт:** 3006
- **Строгий протокол**
- **Формат:** XML
- **Транспорт:** HTTP, SMTP, TCP, JMS
- **Контракт:** WSDL (обязательно)

### Структура (операции из WSDL)
```
GetAllUsers
GetUserById
CreateUser
DeleteUser

GetAllParrots
GetParrotById
GetParrotsByUserId
CreateParrot
UpdateParrot
DeleteParrot
```

### Пример запроса
```xml
POST http://localhost:3006/soap
Content-Type: text/xml

<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
        <tns:GetUserById>
            <tns:id>673cc7d40363fee58eca015d</tns:id>
        </tns:GetUserById>
    </soap:Body>
</soap:Envelope>

Response (XML):
<soap:Envelope>
    <soap:Body>
        <tns:GetUserByIdResponse>
            <user>
                <id>673cc7d40363fee58eca015d</id>
                <name>Максим</name>
                ...
            </user>
        </tns:GetUserByIdResponse>
    </soap:Body>
</soap:Envelope>
```

### Плюсы
- Строгий контракт через WSDL
- Строгая типизация (XSD схемы)
- Встроенная безопасность (WS-Security)
- Поддержка транзакций (WS-AtomicTransaction)
- Стандартизированная обработка ошибок (SOAP Faults)
- Поддержка различных транспортов
- ACID гарантии

### Минусы
- Сложность
- Большой размер сообщений (XML overhead)
- Медленнее чем REST
- Сложно работать из браузера
- Требует специальных инструментов (SoapUI)
- Verbose XML синтаксис
- Сложное кэширование

### Когда использовать
- Корпоративные системы
- Банковские и финансовые операции
- Когда нужен строгий контракт
- Когда важна безопасность и надежность
- Legacy системы
- B2B интеграции

---

## 3. GraphQL API

### Основные характеристики
- **Порт:** 3007
- **Язык запросов**
- **Формат:** JSON
- **Транспорт:** HTTP (обычно POST)
- **Один endpoint**
- **Apollo Server** с встроенным playground

### Структура
```
Endpoint: POST /graphql

Queries:
  users
  user(id: ID!)
  parrots
  parrot(id: ID!)

Mutations:
  createUser(input: UserInput!): User
  updateUser(id: ID!, input: UserInput!): User
  deleteUser(id: ID!): Boolean
  createParrot(input: ParrotInput!): Parrot
  updateParrot(id: ID!, input: ParrotInput!): Parrot
  deleteParrot(id: ID!): Boolean
```

### Пример запроса
```graphql
POST http://localhost:3007/graphql

Query:
{
  user(id: "673cc7d40363fee58eca015d") {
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

Response:
{
  "data": {
    "user": {
      "id": "673cc7d40363fee58eca015d",
      "name": "Максим",
      "location": "Москва",
      "parrots": [
        {
          "id": "673cc8d40363fee58eca015e",
          "name": "Кеша",
          "species": "Волнистый попугай"
        }
      ]
    }
  }
}
```

### Плюсы
- Клиент запрашивает только нужные поля (no over-fetching)
- Один запрос может получить связанные данные (no under-fetching)
- Строгая типизация (GraphQL Schema)
- Интроспекция (самодокументирование)
- GraphQL Playground для тестирования
- Versioning не нужен (эволюция схемы)
- Real-time с subscriptions

### Минусы
- Сложность на backend
- Сложность в кэшировании
- Может быть overkill для простых API
- Риск N+1 проблемы
- Сложнее защитить от злоупотреблений
- Требует обучения команды

### Когда использовать
- Сложные клиенты с разными требованиями к данным
- Мобильные приложения (экономия трафика)
- Микрофронтенды
- Когда нужна гибкость в запросах
- Real-time приложения

---

## Детальное сравнение

| Критерий | REST | SOAP | GraphQL |
|----------|------|------|---------|
| **Архитектура** | Архитектурный стиль | Протокол | Язык запросов |
| **Формат** | JSON, XML | XML | JSON |
| **Endpoints** | Множество URL | Один (+ WSDL) | Один |
| **HTTP методы** | GET, POST, PUT, PATCH, DELETE | POST | POST (обычно) |
| **Типизация** | Слабая (опционально OpenAPI) | Строгая (XSD) | Строгая (Schema) |
| **Контракт** | OpenAPI (опционально) | WSDL (обязательно) | Schema (обязательно) |
| **Версионирование** | /v1/, /v2/ | Namespace в WSDL | Не нужно (deprecated fields) |
| **Кэширование** | HTTP кэш (GET запросы) | Сложное | Сложное (POST запросы) |
| **Обработка ошибок** | HTTP статус коды | SOAP Faults | Errors в response |
| **Размер сообщений** | Маленький | Большой (XML) | Средний |
| **Learning curve** | Низкий | Высокий | Средний |
| **Tooling** | Postman, curl | SoapUI | GraphQL Playground |
| **Browser support** | Отличная | Плохая | Хорошая |

---

## Производительность

### Размер запросов/ответов

**REST** - получение пользователя:
```
Request:  ~100 bytes
Response: ~300 bytes (все поля)
```

**SOAP** - получение пользователя:
```
Request:  ~500 bytes (XML envelope)
Response: ~800 bytes (XML envelope + data)
```

**GraphQL** - получение пользователя (только нужные поля):
```
Request:  ~120 bytes (query)
Response: ~180 bytes (только запрошенные поля)
```

### Количество запросов

**Сценарий:** Получить пользователя и всех его попугаев

**REST:**
```
1. GET /users/123      (получить пользователя)
2. GET /users/123/parrots (получить попугаев)
= 2 запроса
```

**SOAP:**
```
1. GetUserById(123)    (пользователь без попугаев)
2. GetParrotsByUserId(123)
= 2 запроса
```

**GraphQL:**
```
1. query {
     user(id: "123") {
       name
       parrots { name species }
     }
   }
= 1 запрос
```

---

## Безопасность

### REST
- HTTPS для шифрования
- OAuth 2.0, JWT для аутентификации
- API Keys
- Rate limiting на уровне endpoint

### SOAP
- WS-Security (встроенная)
- XML Encryption
- XML Signature
- SAML tokens
- Более защищенная передача данных

### GraphQL
- HTTPS
- JWT tokens
- Query depth limiting (защита от сложных запросов)
- Query cost analysis
- Field-level authorization

---

## Тестирование

### REST
```bash
# curl
curl http://localhost:3005/users

# Postman - простые HTTP запросы
```

### SOAP
```bash
# curl с XML body
curl -X POST http://localhost:3006/soap \
  -H "Content-Type: text/xml" \
  -d '<soap:Envelope>...</soap:Envelope>'

# SoapUI - специализированный инструмент
# HTML Client в браузере
```

### GraphQL
```graphql
# GraphQL Playground
query {
  users {
    id
    name
  }
}

# Apollo Studio
# Postman (поддержка GraphQL)
```

---

## Примеры использования в реальном мире

### REST
- Twitter API
- GitHub API
- Stripe API
- Большинство публичных API

### SOAP
- PayPal Payments API (legacy)
- Банковские системы
- Amazon Web Services (EC2, S3 - имеют SOAP версию)
- Корпоративные ERP системы (SAP, Oracle)

### GraphQL
- GitHub API v4
- Shopify API
- Facebook Graph API
- Netflix
- Airbnb

---

## Выводы для вебинара

### Выбирайте REST когда:
- Простое CRUD приложение
- Публичный API
- Нужна простота и скорость разработки
- Команда не знакома с другими подходами

### Выбирайте SOAP когда:
- Корпоративная среда
- Нужен строгий контракт
- Финансовые операции
- Интеграция с legacy системами
- Критична надежность и безопасность

### Выбирайте GraphQL когда:
- Сложный клиент с разными требованиями
- Множество связанных сущностей
- Мобильное приложение (экономия трафика)
- Нужна гибкость запросов
- Быстро меняющиеся требования

---

## Запуск всех проектов

```bash
# REST API
cd REST
npm install
npm run dev
# http://localhost:3005

# SOAP API
cd SOAP
npm install
npm run dev
# http://localhost:3006

# GraphQL API
cd GraphQL
npm install
npm run dev
# http://localhost:3007/graphql (Apollo Studio)
```

Все проекты используют разные базы данных MongoDB:
- REST: `mongodb://127.0.0.1:27017/parrots`
- SOAP: `mongodb://127.0.0.1:27017/soap_parrots`
- GraphQL: `mongodb://127.0.0.1:27017/graphql_parrots`
