# Apollo Server GraphQL - Руководство

## 🚀 Что такое Apollo Server?

**Apollo Server** - это GraphQL сервер, который предоставляет:
- 🔍 **GraphQL API** для гибких запросов данных
- 🎨 **Apollo Studio Explorer** - интерактивный интерфейс для работы с API
- 📚 **Автодокументация** - все схемы и типы описаны автоматически
- 🛠️ **DevTools** - инструменты для разработки и отладки

---

## 🔗 Доступ к Apollo Server

Наш GraphQL сервер доступен по адресу:

```
http://localhost:3007/graphql
```

---

## 🎨 Apollo Studio Explorer - Интерактивный интерфейс

### Как открыть:

1. **Запустите GraphQL сервер:**
   ```bash
   cd GraphQL
   npm run dev
   ```

2. **Откройте в браузере:**
   ```
   http://localhost:3007/graphql
   ```

3. **Вы увидите Apollo Studio Explorer** с тремя панелями:
   ```
   ┌─────────────────┬──────────────────┬─────────────────┐
   │  Operations     │   Query Editor   │   Response      │
   │  (запросы)      │   (редактор)     │   (ответ)       │
   └─────────────────┴──────────────────┴─────────────────┘
   ```

---

## 📖 Основные возможности Apollo Studio

### 1. **Explorer (слева) - Визуальный конструктор запросов**

Не нужно писать запросы вручную! Просто кликайте на поля:

```
✅ Query ▼
  ☑ users
    ☑ id
    ☑ name
    ☑ location
    ☑ parrots
      ☑ name
      ☑ species
```

Apollo автоматически сгенерирует запрос:
```graphql
query Users {
  users {
    id
    name
    location
    parrots {
      name
      species
    }
  }
}
```

### 2. **Query Editor (центр) - Редактор запросов**

Пишите запросы с:
- ✅ **Автодополнение** (Ctrl+Space)
- ✅ **Подсветка синтаксиса**
- ✅ **Валидация** в реальном времени
- ✅ **Документация** при наведении

### 3. **Response (справа) - Результат**

Видите ответ в JSON формате с возможностью:
- 📊 Просмотра данных
- 📋 Копирования
- 🔍 Поиска

### 4. **Schema (боковая панель) - Документация**

Нажмите на кнопку **"Schema"** справа:
- 📚 Все типы данных
- 🔍 Все запросы (queries)
- ✏️ Все мутации (mutations)
- 📖 Описание полей

---

## 🔥 Примеры запросов

### 1. Получить всех пользователей

```graphql
query GetAllUsers {
  users {
    id
    name
    location
    favBirdQuote
    profilePic
  }
}
```

**Как выполнить в Apollo Studio:**
1. Вставьте запрос в Query Editor
2. Нажмите кнопку ▶️ "Run" (или Ctrl+Enter)
3. Увидите результат справа

### 2. Получить пользователя по ID с его попугаями

```graphql
query GetUserWithParrots {
  user(id: "507f1f77bcf86cd799439011") {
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

**Использование переменных:**
```graphql
query GetUser($userId: ID!) {
  user(id: $userId) {
    id
    name
    parrots {
      name
      species
    }
  }
}
```

**Variables (внизу):**
```json
{
  "userId": "507f1f77bcf86cd799439011"
}
```

### 3. Получить всех попугаев

```graphql
query GetAllParrots {
  parrots {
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

**Обратите внимание:** можно сразу получить данные владельца через связь `owner`!

### 4. Получить попугаев конкретного пользователя

```graphql
query GetParrotsByUser {
  parrotsByUser(userId: "507f1f77bcf86cd799439011") {
    id
    name
    species
    age
    owner {
      name
    }
  }
}
```

### 5. Создать пользователя (Mutation)

```graphql
mutation CreateNewUser {
  createUser(input: {
    name: "Дмитрий Орнитолог"
    location: "Новосибирск"
    favBirdQuote: "Попугаи - это счастье!"
    profilePic: "/images/dmitry.png"
  }) {
    id
    name
    location
    createdAt
  }
}
```

**С переменными:**
```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    location
  }
}
```

**Variables:**
```json
{
  "input": {
    "name": "Дмитрий Орнитолог",
    "location": "Новосибирск",
    "favBirdQuote": "Попугаи - это счастье!",
    "profilePic": "/images/dmitry.png"
  }
}
```

### 6. Создать попугая

```graphql
mutation CreateNewParrot {
  createParrot(input: {
    name: "Кеша"
    species: "Жако"
    age: 5
    favoriteToys: ["зеркало", "колокольчик", "качели"]
    owner: "507f1f77bcf86cd799439011"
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

### 7. Обновить пользователя

```graphql
mutation UpdateExistingUser {
  updateUser(
    id: "507f1f77bcf86cd799439011"
    input: {
      name: "Иван Новое Имя"
      location: "Санкт-Петербург"
    }
  ) {
    id
    name
    location
    updatedAt
  }
}
```

### 8. Обновить попугая

```graphql
mutation UpdateExistingParrot {
  updateParrot(
    id: "507f1f77bcf86cd799439012"
    input: {
      age: 6
      favoriteToys: ["зеркало", "качели", "лестница"]
    }
  ) {
    id
    name
    age
    favoriteToys
  }
}
```

### 9. Удалить пользователя

```graphql
mutation DeleteExistingUser {
  deleteUser(id: "507f1f77bcf86cd799439011") {
    success
    message
  }
}
```

### 10. Удалить попугая

```graphql
mutation DeleteExistingParrot {
  deleteParrot(id: "507f1f77bcf86cd799439012") {
    success
    message
  }
}
```

---

## 🎯 Продвинутые возможности

### 1. **Fragments - Переиспользуемые части запросов**

```graphql
fragment UserInfo on User {
  id
  name
  location
  favBirdQuote
}

query GetUsers {
  users {
    ...UserInfo
    parrots {
      name
    }
  }
}

query GetUser {
  user(id: "123") {
    ...UserInfo
  }
}
```

### 2. **Aliases - Псевдонимы для полей**

```graphql
query GetTwoUsers {
  firstUser: user(id: "user1") {
    name
    location
  }
  secondUser: user(id: "user2") {
    name
    location
  }
}
```

### 3. **Inline Fragments - Условные поля**

```graphql
query GetData {
  users {
    id
    name
    ... on User {
      location
      parrots {
        name
      }
    }
  }
}
```

### 4. **Directives - Условное включение полей**

```graphql
query GetUser($includeParrots: Boolean!) {
  user(id: "123") {
    id
    name
    parrots @include(if: $includeParrots) {
      name
      species
    }
  }
}
```

**Variables:**
```json
{
  "includeParrots": true
}
```

### 5. **Nested Queries - Вложенные запросы**

```graphql
query GetUserWithParrotsAndOwnerInfo {
  users {
    id
    name
    parrots {
      name
      species
      owner {
        name
        location
      }
    }
  }
}
```

---

## 🛠️ Инструменты Apollo Studio

### 1. **Explorer (визуальный конструктор)**

Нажмите на кнопку **"Explorer"** слева:
- ☑️ Выбирайте поля чекбоксами
- 🔧 Apollo автоматически строит запрос
- 📝 Добавляйте аргументы через UI

**Пример:**
```
☑ Query
  ☑ users
    ☑ id
    ☑ name
    ☐ location (снять галочку, чтобы не включать)
```

### 2. **Documentation Explorer (схема)**

Нажмите **"< Docs"** справа:
- 📚 Все типы (User, Parrot)
- 🔍 Все queries и mutations
- 📖 Описание каждого поля
- 🏷️ Типы возвращаемых данных

**Навигация:**
```
Schema
└─ Query
   ├─ users: [User!]!
   ├─ user(id: ID!): User
   ├─ parrots: [Parrot!]!
   └─ parrot(id: ID!): Parrot
```

### 3. **Variables Panel (переменные)**

Внизу экрана - панель для переменных:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "userName": "Иван",
  "includeParrots": true
}
```

Используйте в запросе:
```graphql
query GetUser($userId: ID!, $includeParrots: Boolean!) {
  user(id: $userId) {
    name
    parrots @include(if: $includeParrots) {
      name
    }
  }
}
```

### 4. **Response Headers (заголовки)**

Переключите вкладку на **"Headers"** в Response панели:
- 🔍 Видите заголовки ответа
- ⏱️ Время выполнения запроса
- 📊 Метаинформация

### 5. **History (история)**

Нажмите на часы ⏰ вверху:
- 📜 История всех запросов
- 🔄 Повторное выполнение
- 📋 Копирование старых запросов

---

## 🎨 Introspection - Автодокументация

GraphQL поддерживает **introspection** - возможность запросить схему самого API:

### Получить все типы:

```graphql
query IntrospectionTypes {
  __schema {
    types {
      name
      kind
      description
    }
  }
}
```

### Получить все queries:

```graphql
query IntrospectionQueries {
  __schema {
    queryType {
      fields {
        name
        description
        type {
          name
        }
      }
    }
  }
}
```

### Получить информацию о типе User:

```graphql
query IntrospectionUserType {
  __type(name: "User") {
    name
    fields {
      name
      type {
        name
      }
    }
  }
}
```

---

## 💻 Работа с Apollo Server из кода

### JavaScript/TypeScript (Apollo Client):

```javascript
import { ApolloClient, InMemoryCache, gql } from '@apollo/client';

// Создать клиент
const client = new ApolloClient({
  uri: 'http://localhost:3007/graphql',
  cache: new InMemoryCache()
});

// Query
client.query({
  query: gql`
    query GetUsers {
      users {
        id
        name
        location
      }
    }
  `
}).then(result => console.log(result.data));

// Mutation
client.mutate({
  mutation: gql`
    mutation CreateUser($input: CreateUserInput!) {
      createUser(input: $input) {
        id
        name
      }
    }
  `,
  variables: {
    input: {
      name: 'Новый пользователь',
      location: 'Москва'
    }
  }
}).then(result => console.log(result.data));
```

### Python (gql):

```python
from gql import gql, Client
from gql.transport.requests import RequestsHTTPTransport

# Создать клиент
transport = RequestsHTTPTransport(url='http://localhost:3007/graphql')
client = Client(transport=transport, fetch_schema_from_transport=True)

# Query
query = gql('''
    query GetUsers {
        users {
            id
            name
            location
        }
    }
''')

result = client.execute(query)
print(result)

# Mutation
mutation = gql('''
    mutation CreateUser($input: CreateUserInput!) {
        createUser(input: $input) {
            id
            name
        }
    }
''')

variables = {
    "input": {
        "name": "Новый пользователь",
        "location": "Москва"
    }
}

result = client.execute(mutation, variable_values=variables)
print(result)
```

### cURL:

```bash
# Query
curl -X POST http://localhost:3007/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { users { id name location } }"
  }'

# Mutation
curl -X POST http://localhost:3007/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation CreateUser($input: CreateUserInput!) { createUser(input: $input) { id name } }",
    "variables": {
      "input": {
        "name": "Новый пользователь",
        "location": "Москва"
      }
    }
  }'
```

### Fetch API (браузер):

```javascript
fetch('http://localhost:3007/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: `
      query GetUsers {
        users {
          id
          name
          location
        }
      }
    `
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## 📊 Наша GraphQL Schema

### Types (Типы данных):

```graphql
type User {
  id: ID!
  name: String!
  location: String
  favBirdQuote: String
  profilePic: String
  parrots: [Parrot!]!
  createdAt: String
  updatedAt: String
}

type Parrot {
  id: ID!
  name: String!
  species: String!
  age: Int!
  favoriteToys: [String!]!
  owner: User!
  createdAt: String
  updatedAt: String
}

type DeleteResponse {
  success: Boolean!
  message: String!
}
```

### Queries (Запросы):

```graphql
type Query {
  users: [User!]!
  user(id: ID!): User
  parrots: [Parrot!]!
  parrot(id: ID!): Parrot
  parrotsByUser(userId: ID!): [Parrot!]!
}
```

### Mutations (Изменения):

```graphql
type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User!
  deleteUser(id: ID!): DeleteResponse!

  createParrot(input: CreateParrotInput!): Parrot!
  updateParrot(id: ID!, input: UpdateParrotInput!): Parrot!
  deleteParrot(id: ID!): DeleteResponse!
}
```

### Input Types (Входные типы):

```graphql
input CreateUserInput {
  name: String!
  location: String
  favBirdQuote: String
  profilePic: String
}

input UpdateUserInput {
  name: String
  location: String
  favBirdQuote: String
  profilePic: String
}

input CreateParrotInput {
  name: String!
  species: String!
  age: Int!
  favoriteToys: [String!]!
  owner: ID!
}

input UpdateParrotInput {
  name: String
  species: String
  age: Int
  favoriteToys: [String!]
}
```

---

## 🎯 GraphQL vs REST

### Сравнение запросов:

#### REST (несколько запросов):
```javascript
// 1. Получить пользователя
GET /api/users/123

// 2. Получить попугаев пользователя
GET /api/users/123/parrots

// Результат: 2 запроса
```

#### GraphQL (один запрос):
```graphql
query {
  user(id: "123") {
    id
    name
    parrots {
      name
      species
    }
  }
}

# Результат: 1 запрос, точные данные
```

### Преимущества GraphQL:

| GraphQL | REST |
|---------|------|
| ✅ Один запрос | ❌ Много запросов |
| ✅ Точные данные | ❌ Over-fetching |
| ✅ Типизация | ❌ Нет типизации |
| ✅ Интроспекция | ❌ Нужна документация |
| ✅ Вложенные запросы | ❌ Плоская структура |

---

## 🎓 Практические советы

### 1. **Используйте Explorer для изучения**

Не знаете какие поля доступны? Откройте Explorer и кликайте по чекбоксам!

### 2. **Используйте переменные**

Не хардкодьте ID в запросах:
```graphql
# ❌ Плохо
query {
  user(id: "123") { name }
}

# ✅ Хорошо
query GetUser($id: ID!) {
  user(id: $id) { name }
}
```

### 3. **Именуйте запросы**

Давайте понятные имена:
```graphql
# ❌ Плохо
query { users { name } }

# ✅ Хорошо
query GetAllUsersWithNames {
  users { name }
}
```

### 4. **Используйте Fragments**

Переиспользуйте общие части:
```graphql
fragment UserBasicInfo on User {
  id
  name
  location
}

query GetUsers {
  users {
    ...UserBasicInfo
  }
}
```

### 5. **Запрашивайте только нужные поля**

GraphQL позволяет получать только то, что нужно:
```graphql
# Если нужно только имя - запрашивайте только имя
query {
  users {
    name
  }
}
```

---

## 📚 Дополнительные ресурсы

- **Apollo Server Docs:** https://www.apollographql.com/docs/apollo-server/
- **GraphQL.org:** https://graphql.org/
- **GraphQL Playground:** https://github.com/graphql/graphql-playground
- **Apollo Client:** https://www.apollographql.com/docs/react/

---

## 🚀 Быстрый старт

1. **Запустите сервер:**
   ```bash
   cd GraphQL
   npm run dev
   ```

2. **Откройте Apollo Studio:**
   ```
   http://localhost:3007/graphql
   ```

3. **Попробуйте первый запрос:**
   ```graphql
   query FirstQuery {
     users {
       name
     }
   }
   ```

4. **Нажмите ▶️ и увидите результат!**

---

**Автор:** Claude Code
**Дата:** 2025-12-02
**GraphQL Endpoint:** http://localhost:3007/graphql
