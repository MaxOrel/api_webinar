# GraphQL API - Parrots Service

## Описание
GraphQL API для управления пользователями и их попугаями. Демонстрирует преимущества GraphQL: гибкость запросов, строгую типизацию и единый endpoint.

## Что такое GraphQL?

**GraphQL** - это язык запросов для API и среда выполнения для обработки этих запросов.

### Ключевые особенности GraphQL:
- Клиент запрашивает только нужные данные (решение over-fetching)
- Один запрос может получить связанные данные (решение under-fetching)
- Строгая типизация через GraphQL Schema
- Единый endpoint для всех операций
- Самодокументирование (introspection)
- Real-time через subscriptions
- Эволюция API без версионирования

## Архитектура проекта

```
GraphQL/
├── src/
│   ├── models/          # Mongoose модели
│   │   ├── user.ts
│   │   └── parrot.ts
│   ├── schema/          # GraphQL схема
│   │   └── typeDefs.ts
│   ├── resolvers/       # Resolver функции
│   │   └── index.ts
│   └── app.ts          # Apollo Server setup
└── package.json
```

## GraphQL Schema

### Types

```graphql
type User {
  id: ID!
  name: String!
  profilePic: String
  location: String
  favBirdQuote: String
  parrots: [Parrot!]        # Виртуальное поле с попугаями
  createdAt: String
  updatedAt: String
}

type Parrot {
  id: ID!
  name: String!
  species: String!
  age: Int!
  favoriteToys: [String!]!
  owner: User!               # Ссылка на владельца
  createdAt: String
  updatedAt: String
}
```

### Input Types

```graphql
input CreateUserInput {
  name: String!
  profilePic: String
  location: String
  favBirdQuote: String
}

input UpdateUserInput {
  name: String
  profilePic: String
  location: String
  favBirdQuote: String
}

input CreateParrotInput {
  name: String!
  species: String!
  age: Int!
  favoriteToys: [String!]
  owner: ID!
}

input UpdateParrotInput {
  name: String
  species: String
  age: Int
  favoriteToys: [String!]
  owner: ID
}
```

## Операции

### Queries

#### users
Получить всех пользователей

```graphql
query {
  users {
    id
    name
    location
  }
}
```

**Response:**
```json
{
  "data": {
    "users": [
      {
        "id": "673cc7d40363fee58eca015d",
        "name": "Максим",
        "location": "Москва"
      }
    ]
  }
}
```

---

#### user(id)
Получить пользователя по ID с его попугаями

```graphql
query {
  user(id: "673cc7d40363fee58eca015d") {
    id
    name
    location
    favBirdQuote
    parrots {
      id
      name
      species
      age
    }
  }
}
```

**Response:**
```json
{
  "data": {
    "user": {
      "id": "673cc7d40363fee58eca015d",
      "name": "Максим",
      "location": "Москва",
      "favBirdQuote": "Птицы - это маленькие динозавры",
      "parrots": [
        {
          "id": "673cc8d40363fee58eca015e",
          "name": "Кеша",
          "species": "Волнистый попугай",
          "age": 3
        }
      ]
    }
  }
}
```

---

#### parrots
Получить всех попугаев

```graphql
query {
  parrots {
    id
    name
    species
    age
    favoriteToys
    owner {
      id
      name
      location
    }
  }
}
```

---

#### parrot(id)
Получить попугая по ID

```graphql
query {
  parrot(id: "673cc8d40363fee58eca015e") {
    id
    name
    species
    age
    favoriteToys
    owner {
      name
      location
    }
  }
}
```

---

#### parrotsByUser(userId)
Получить всех попугаев пользователя

```graphql
query {
  parrotsByUser(userId: "673cc7d40363fee58eca015d") {
    id
    name
    species
    age
  }
}
```

---

### Mutations

#### createUser
Создать нового пользователя

```graphql
mutation {
  createUser(input: {
    name: "Иван"
    profilePic: "https://example.com/ivan.jpg"
    location: "Санкт-Петербург"
    favBirdQuote: "Птицы - свобода!"
  }) {
    id
    name
    location
  }
}
```

**Response:**
```json
{
  "data": {
    "createUser": {
      "id": "673cc7d40363fee58eca015f",
      "name": "Иван",
      "location": "Санкт-Петербург"
    }
  }
}
```

---

#### updateUser
Обновить данные пользователя

```graphql
mutation {
  updateUser(
    id: "673cc7d40363fee58eca015d"
    input: {
      location: "Казань"
      favBirdQuote: "Новая цитата о птицах"
    }
  ) {
    id
    name
    location
    favBirdQuote
  }
}
```

---

#### deleteUser
Удалить пользователя (также удаляются все его попугаи)

```graphql
mutation {
  deleteUser(id: "673cc7d40363fee58eca015d")
}
```

**Response:**
```json
{
  "data": {
    "deleteUser": true
  }
}
```

---

#### createParrot
Создать нового попугая

```graphql
mutation {
  createParrot(input: {
    name: "Кеша"
    species: "Волнистый попугай"
    age: 3
    favoriteToys: ["зеркало", "колокольчик"]
    owner: "673cc7d40363fee58eca015d"
  }) {
    id
    name
    species
    owner {
      name
    }
  }
}
```

---

#### updateParrot
Обновить данные попугая

```graphql
mutation {
  updateParrot(
    id: "673cc8d40363fee58eca015e"
    input: {
      age: 4
      favoriteToys: ["зеркало", "колокольчик", "качели"]
    }
  ) {
    id
    name
    age
    favoriteToys
  }
}
```

---

#### deleteParrot
Удалить попугая

```graphql
mutation {
  deleteParrot(id: "673cc8d40363fee58eca015e")
}
```

---

## Обработка ошибок

GraphQL возвращает ошибки в структурированном виде:

```json
{
  "errors": [
    {
      "message": "User not found",
      "extensions": {
        "code": "NOT_FOUND"
      },
      "path": ["user"],
      "locations": [{"line": 2, "column": 3}]
    }
  ],
  "data": {
    "user": null
  }
}
```

### Коды ошибок:
- `NOT_FOUND` - Ресурс не найден
- `BAD_REQUEST` - Неверные данные
- `CONFLICT` - Конфликт (например, пользователь уже существует)
- `INTERNAL_SERVER_ERROR` - Внутренняя ошибка сервера

---

## Как запустить

1. Установите зависимости:
```bash
npm install
```

2. Создайте файл `.env`:
```
PORT=3007
MONGO_URL=mongodb://127.0.0.1:27017/graphql_parrots
```

3. Запустите MongoDB:
```bash
mongod
```

4. Запустите сервер:
```bash
npm run dev
```

5. Откройте Apollo Studio:
```
http://localhost:3007/graphql
```

---

## Тестирование

### Apollo Studio (встроенный)
Откройте `http://localhost:3007/graphql` в браузере - вы увидите интерактивный интерфейс Apollo Studio с:
- Автодополнением запросов
- Документацией схемы
- Историей запросов
- Переменными

### curl
```bash
curl -X POST http://localhost:3007/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { users { id name } }"
  }'
```

### С переменными
```bash
curl -X POST http://localhost:3007/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query GetUser($id: ID!) { user(id: $id) { id name } }",
    "variables": {"id": "673cc7d40363fee58eca015d"}
  }'
```

---

## Примеры сложных запросов

### Получить пользователей с их попугаями (связанные данные одним запросом)

```graphql
query {
  users {
    id
    name
    location
    parrots {
      id
      name
      species
      age
      favoriteToys
    }
  }
}
```

### Создать пользователя и сразу получить его с попугаями

```graphql
mutation CreateUserAndGetData {
  createUser(input: {
    name: "Алексей"
    location: "Екатеринбург"
  }) {
    id
    name
    location
    parrots {
      id
      name
    }
  }
}
```

### Запрос с псевдонимами (aliases)

```graphql
query {
  moscowUser: user(id: "673cc7d40363fee58eca015d") {
    name
    location
  }
  spbUser: user(id: "673cc7d40363fee58eca015f") {
    name
    location
  }
}
```

### Использование фрагментов

```graphql
fragment UserDetails on User {
  id
  name
  location
  favBirdQuote
}

query {
  users {
    ...UserDetails
    parrots {
      name
      species
    }
  }
}
```

### Использование переменных

```graphql
query GetUserParrots($userId: ID!) {
  user(id: $userId) {
    name
    parrots {
      name
      species
      age
    }
  }
}

# Variables:
{
  "userId": "673cc7d40363fee58eca015d"
}
```

---

## Преимущества GraphQL (на примерах)

### 1. Решение Over-fetching

**REST:**
```bash
GET /users/123
# Возвращает ВСЕ поля пользователя, даже если нужно только имя
```

**GraphQL:**
```graphql
query {
  user(id: "123") {
    name  # Получаем ТОЛЬКО имя
  }
}
```

### 2. Решение Under-fetching

**REST:**
```bash
GET /users/123          # Запрос 1: получить пользователя
GET /users/123/parrots  # Запрос 2: получить попугаев
= 2 запроса
```

**GraphQL:**
```graphql
query {
  user(id: "123") {
    name
    parrots {  # Получаем всё одним запросом
      name
    }
  }
}
# = 1 запрос
```

### 3. Строгая типизация

GraphQL схема служит контрактом между клиентом и сервером:
- IDE автодополнение
- Проверка типов на этапе разработки
- Автоматическая валидация запросов

### 4. Самодокументирование

Introspection query позволяет получить всю документацию API:
```graphql
query {
  __schema {
    types {
      name
      description
    }
  }
}
```

---

## Для вебинара

Этот GraphQL API демонстрирует:

1. **Гибкость запросов** - клиент контролирует структуру ответа
2. **Связанные данные** - получение User с Parrots одним запросом
3. **Строгая типизация** - GraphQL Schema как контракт
4. **Field resolvers** - автоматическое разрешение связей
5. **Input types** - типизированные входные данные для mutations
6. **Обработка ошибок** - структурированные ошибки с кодами
7. **Apollo Studio** - встроенный интерфейс для тестирования

### Когда использовать GraphQL:
- Сложные клиенты с разными требованиями к данным
- Мобильные приложения (экономия трафика)
- Когда есть много связанных сущностей
- Когда нужна гибкость без изменения бэкенда
- Микрофронтенды

### Когда НЕ использовать GraphQL:
- Простые CRUD приложения
- Файловый upload (REST проще)
- Когда команда не готова к обучению
- Когда важно кэширование (REST проще)
- Публичные API для wide adoption (REST популярнее)

---

## Сравнение с REST и SOAP

| Критерий | REST | SOAP | GraphQL |
|----------|------|------|---------|
| **Запрос пользователя с попугаями** | 2 запроса | 2 запроса | 1 запрос |
| **Размер ответа** | Все поля | XML overhead | Только нужные поля |
| **Версионирование** | /v1/, /v2/ | Namespace | Не нужно |
| **Документация** | Ручная/OpenAPI | WSDL | Автоматическая |
| **Кэширование** | HTTP кэш | Сложное | Сложное |
| **Типизация** | Опционально | Строгая | Строгая |
| **Learning curve** | Низкий | Высокий | Средний |

---

## Полезные ссылки

- [GraphQL официальный сайт](https://graphql.org/)
- [Apollo Server документация](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Best Practices](https://graphql.org/learn/best-practices/)
