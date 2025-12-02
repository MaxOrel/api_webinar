# 📚 Полная документация API - Parrot Society

## 🎯 Обзор проекта

Проект демонстрирует три типа API:
- **REST** (порт 3005) - Классический RESTful API
- **GraphQL** (порт 3007) - Современный query language API
- **SOAP** (порт 3006) - Enterprise веб-сервисы с WSDL

## 🎤 Презентация

**[📊 Reveal.js Презентация: API Концепции - SOAP vs REST vs GraphQL](PRESENTATION/README.md)**

Интерактивная презентация на 27 слайдов, охватывающая:
- Что такое API и основные концепции
- REST API принципы и best practices
- SOAP с детальным разбором WSDL
- GraphQL schema и resolvers
- Сравнение всех трех подходов
- Практические примеры из проекта

**Быстрый запуск презентации:**
```bash
# Откройте в браузере
open PRESENTATION/index.html

# Или через локальный сервер
python -m http.server 8000 -d PRESENTATION
# Затем: http://localhost:8000
```

**Горячие клавиши:**
- `→` / `Space` - Следующий слайд
- `←` - Предыдущий слайд
- `Esc` - Обзор всех слайдов
- `S` - Режим докладчика с заметками
- `F` - Полноэкранный режим

---

## 🚀 Быстрый старт

### 1. Запуск серверов:

```bash
# REST API
cd REST && npm run dev
# → http://localhost:3005

# GraphQL API
cd GraphQL && npm run dev
# → http://localhost:3007/graphql

# SOAP API
cd SOAP && npm run dev
# → http://localhost:3006/soap
```

### 2. Заполнение базы данных:

```bash
# Windows
seed-all.bat

# Linux/Mac
./seed-all.sh
```

---

## 📖 Документация по API

### 🔷 REST API (порт 3005)

**Endpoints:**
```
GET    /users          - Получить всех пользователей
GET    /users/:id      - Получить пользователя по ID
POST   /users          - Создать пользователя
PATCH  /users/:id      - Обновить пользователя
DELETE /users/:id      - Удалить пользователя

GET    /parrots        - Получить всех попугаев
GET    /parrots/:id    - Получить попугая по ID
POST   /parrots        - Создать попугая
PATCH  /parrots/:id    - Обновить попугая
DELETE /parrots/:id    - Удалить попугая
```

**Postman коллекция:** [`REST/Parrot_Society_REST_API.postman_collection.json`](REST/Parrot_Society_REST_API.postman_collection.json)

---

### 🔶 GraphQL API (порт 3007)

**🎨 Интерактивный интерфейс:** http://localhost:3007/graphql

**Возможности Apollo Studio:**
- ✅ Визуальный конструктор запросов (Explorer)
- ✅ Автодополнение и валидация
- ✅ Встроенная документация (Schema)
- ✅ История запросов
- ✅ Переменные и fragments

**Queries:**
```graphql
users                    - Получить всех пользователей
user(id: ID!)           - Получить пользователя по ID
parrots                 - Получить всех попугаев
parrot(id: ID!)         - Получить попугая по ID
parrotsByUser(userId: ID!) - Получить попугаев пользователя
```

**Mutations:**
```graphql
createUser(input: CreateUserInput!)        - Создать пользователя
updateUser(id: ID!, input: UpdateUserInput!) - Обновить пользователя
deleteUser(id: ID!)                        - Удалить пользователя

createParrot(input: CreateParrotInput!)    - Создать попугая
updateParrot(id: ID!, input: UpdateParrotInput!) - Обновить попугая
deleteParrot(id: ID!)                      - Удалить попугая
```

**📚 Подробное руководство:** [**Apollo Server Guide**](GraphQL/APOLLO_SERVER_GUIDE.md)

**Postman коллекция:** [`GraphQL/Parrot_Society_GraphQL_API.postman_collection.json`](GraphQL/Parrot_Society_GraphQL_API.postman_collection.json)

---

### 🔷 SOAP API (порт 3006)

**🎨 Веб-клиент:** http://localhost:3006/client.html
**📄 WSDL:** http://localhost:3006/wsdl

**Operations:**

**Users:**
- `GetAllUsers` - Получить всех пользователей
- `GetUserById` - Получить пользователя по ID
- `CreateUser` - Создать пользователя
- `UpdateUser` - Обновить пользователя
- `DeleteUser` - Удалить пользователя

**Parrots:**
- `GetAllParrots` - Получить всех попугаев
- `GetParrotById` - Получить попугая по ID
- `GetParrotsByUserId` - Получить попугаев пользователя
- `CreateParrot` - Создать попугая
- `UpdateParrot` - Обновить попугая
- `DeleteParrot` - Удалить попугая

**📚 Подробные руководства:**
- [**WSDL Guide**](SOAP/WSDL_GUIDE.md) - Что такое WSDL и как его использовать
- [**SOAP Client Architecture**](SOAP/public/README.md) - Модульная архитектура веб-клиента

**Postman коллекция:** [`SOAP/Parrot_Society_SOAP_API.postman_collection.json`](SOAP/Parrot_Society_SOAP_API.postman_collection.json)

---

## 🛠️ Интерактивные инструменты

### 🎨 Apollo Studio Explorer
**URL:** http://localhost:3007/graphql

Лучший способ работы с GraphQL API!

**Возможности:**
- 👆 Кликайте на поля в Explorer - запросы создаются автоматически
- ⌨️ Автодополнение при написании запросов (Ctrl+Space)
- 📚 Встроенная документация всех типов и полей
- 🔄 История всех запросов
- 🧪 Тестирование с переменными

**Пример:**
1. Откройте http://localhost:3007/graphql
2. В Explorer слева выберите: `Query → users → name, location`
3. Нажмите ▶️ Run
4. Видите результат!

**Подробнее:** [Apollo Server Guide](GraphQL/APOLLO_SERVER_GUIDE.md)

---

### 🦜 SOAP Web Client
**URL:** http://localhost:3006/client.html

Красивый интерфейс для работы с SOAP API!

**Возможности:**
- 🎨 Визуальные карточки пользователей и попугаев
- 📝 Модальные формы для создания данных
- 🔄 Переключение между UI и XML видом
- 📦 Модульная архитектура (ES6 modules)
- 🚫 Без внешних зависимостей (нативный DOMParser)

**Особенности:**
- Автоматический парсинг XML → JavaScript объекты
- Красивые анимации и градиенты
- Отзывчивый дизайн (responsive)

**Подробнее:** [SOAP Client README](SOAP/public/README.md)

---

### 📄 WSDL Document
**URL:** http://localhost:3006/wsdl

Машиночитаемое описание SOAP сервиса.

**Для чего:**
- 🤖 Автоматическая генерация клиентов (Java, Python, C#, Node.js)
- 📚 Формальная документация API
- 🧪 Импорт в SoapUI и Postman
- ✅ Валидация запросов

**Как использовать:**
```bash
# Python
pip install zeep
python -c "from zeep import Client; client = Client('http://localhost:3006/wsdl'); print(client.service.GetAllUsers())"

# Node.js
npm install soap
# (см. примеры в WSDL_GUIDE.md)

# SoapUI
File → New SOAP Project → Initial WSDL: http://localhost:3006/wsdl
```

**Подробнее:** [WSDL Guide](SOAP/WSDL_GUIDE.md)

---

## 📚 Подробные руководства

### 🚀 Обязательно прочитайте:

1. **[Apollo Server Guide](GraphQL/APOLLO_SERVER_GUIDE.md)** ⭐
   - Полное руководство по работе с GraphQL API
   - Apollo Studio Explorer - как пользоваться
   - Примеры queries, mutations, fragments
   - Introspection и автодокументация
   - Примеры на JavaScript, Python, cURL

2. **[WSDL Guide](SOAP/WSDL_GUIDE.md)** ⭐
   - Что такое WSDL и зачем он нужен
   - Как читать WSDL документ
   - Автоматическая генерация клиентов
   - Работа с SoapUI, Postman
   - Примеры на Java, Python, C#, Node.js

3. **[SOAP Client Architecture](SOAP/public/README.md)** ⭐
   - Модульная архитектура веб-клиента
   - Разделение на api.js, parser.js, ui.js, main.js
   - Принципы проектирования (SRP, DRY, KISS)
   - Примеры расширения функциональности

### 📖 Дополнительная документация:

- **[Postman Collections README](POSTMAN_COLLECTIONS_README.md)** - Как использовать Postman коллекции
- **[SOAP Refactoring Summary](SOAP/REFACTORING_SUMMARY.md)** - Результаты рефакторинга
- **[SOAP Architecture](SOAP/public/ARCHITECTURE.md)** - Диаграммы и паттерны
- **[Project Structure](SOAP/public/PROJECT_STRUCTURE.txt)** - Визуальный обзор

---

## 🎓 Сравнение API

### REST vs GraphQL vs SOAP

| Характеристика | REST | GraphQL | SOAP |
|---------------|------|---------|------|
| **Формат данных** | JSON | JSON | XML |
| **HTTP методы** | GET, POST, PATCH, DELETE | POST | POST |
| **Типизация** | Нет | Строгая (schema) | Строгая (WSDL) |
| **Запрос данных** | Фиксированные endpoints | Гибкие queries | Операции из WSDL |
| **Overfetching** | Да | Нет | Да |
| **Документация** | Требуется отдельная | Встроенная (introspection) | WSDL |
| **Интерфейс** | Нет | Apollo Studio ✅ | Web Client ✅ |
| **Сложность** | Простой | Средняя | Высокая |
| **Use case** | Веб-приложения | Сложные запросы | Enterprise системы |

### Когда что использовать?

**REST:**
- ✅ Простые CRUD операции
- ✅ Быстрая разработка
- ✅ Кеширование HTTP
- ❌ Много запросов для связанных данных

**GraphQL:**
- ✅ Сложные связанные данные
- ✅ Мобильные приложения (экономия трафика)
- ✅ Гибкие требования к данным
- ❌ Сложность кеширования

**SOAP:**
- ✅ Enterprise интеграции
- ✅ Строгие контракты (WSDL)
- ✅ Стандартизация WS-*
- ❌ Многословный XML
- ❌ Сложность для новичков

---

## 💡 Практические примеры

### Получить пользователя с попугаями:

#### REST (2 запроса):
```bash
# 1. Получить пользователя
curl http://localhost:3005/users/123

# 2. Получить попугаев
curl http://localhost:3005/users/123/parrots
```

#### GraphQL (1 запрос):
```graphql
query {
  user(id: "123") {
    name
    parrots {
      name
      species
    }
  }
}
```

#### SOAP (1 запрос):
```xml
<soap:Envelope>
  <soap:Body>
    <tns:GetUserById>
      <tns:id>123</tns:id>
    </tns:GetUserById>
  </soap:Body>
</soap:Envelope>
```

---

## 🔧 Инструменты разработки

### Postman
Импортируйте коллекции:
- [`REST/Parrot_Society_REST_API.postman_collection.json`](REST/Parrot_Society_REST_API.postman_collection.json)
- [`GraphQL/Parrot_Society_GraphQL_API.postman_collection.json`](GraphQL/Parrot_Society_GraphQL_API.postman_collection.json)
- [`SOAP/Parrot_Society_SOAP_API.postman_collection.json`](SOAP/Parrot_Society_SOAP_API.postman_collection.json)

### Apollo Studio
Откройте http://localhost:3007/graphql - встроенный интерфейс с полной документацией!

### SoapUI
Импортируйте WSDL: http://localhost:3006/wsdl

### cURL
Примеры в каждом руководстве.

---

## 🎯 Что нового в проекте?

### 🆕 Недавние улучшения:

1. **Модульная архитектура SOAP клиента** ⭐
   - Разделение на api.js, parser.js, ui.js, main.js
   - ES6 modules (import/export)
   - Нативный DOMParser (без зависимостей)
   - Подробная документация с диаграммами

2. **Apollo Server Guide** ⭐
   - Полное руководство по GraphQL
   - Инструкции по Apollo Studio
   - Примеры на разных языках

3. **WSDL Guide** ⭐
   - Объяснение WSDL
   - Автогенерация клиентов
   - Примеры интеграции

---

## 📞 Справочная информация

### Порты:
- REST API: **3005**
- SOAP API: **3006**
- GraphQL API: **3007**

### Базы данных:
- REST: `parrots`
- SOAP: `soap_parrots`
- GraphQL: `parrots-graphql`

### Endpoints:
- REST: http://localhost:3005
- GraphQL Studio: http://localhost:3007/graphql
- SOAP: http://localhost:3006/soap
- SOAP WSDL: http://localhost:3006/wsdl
- SOAP Client: http://localhost:3006/client.html

---

## 📚 Полный список документации

### Основная документация:
- 📄 [API Documentation Index](API_DOCUMENTATION_INDEX.md) (этот файл)
- 📋 [Postman Collections README](POSTMAN_COLLECTIONS_README.md)

### GraphQL:
- 🚀 [Apollo Server Guide](GraphQL/APOLLO_SERVER_GUIDE.md) ⭐ **ОБЯЗАТЕЛЬНО!**

### SOAP:
- 📖 [WSDL Guide](SOAP/WSDL_GUIDE.md) ⭐ **ОБЯЗАТЕЛЬНО!**
- 🎨 [SOAP Client README](SOAP/public/README.md) ⭐
- 📐 [SOAP Architecture](SOAP/public/ARCHITECTURE.md)
- 📊 [Refactoring Summary](SOAP/REFACTORING_SUMMARY.md)
- 📋 [Project Structure](SOAP/public/PROJECT_STRUCTURE.txt)
- 📝 [SOAP Client Guide](SOAP/SOAP_CLIENT_README.md)

### REST:
- 📦 (стандартная REST документация в папке)

---

## 🎓 Учебные цели

Этот проект демонстрирует:

✅ **REST API** - традиционный подход
✅ **GraphQL API** - современный подход с гибкими запросами
✅ **SOAP API** - enterprise подход со строгой типизацией
✅ **Модульная архитектура** - разделение ответственности
✅ **ES6 модули** - современный JavaScript
✅ **Интерактивные инструменты** - Apollo Studio, Web Client
✅ **Автодокументация** - WSDL, GraphQL introspection

---

## 🚀 С чего начать?

### Для изучения GraphQL:
1. Откройте http://localhost:3007/graphql
2. Прочитайте [Apollo Server Guide](GraphQL/APOLLO_SERVER_GUIDE.md)
3. Попробуйте примеры в Apollo Studio

### Для изучения SOAP:
1. Откройте http://localhost:3006/client.html
2. Прочитайте [WSDL Guide](SOAP/WSDL_GUIDE.md)
3. Изучите http://localhost:3006/wsdl

### Для изучения REST:
1. Импортируйте Postman коллекцию
2. Попробуйте запросы через Postman или cURL

---

**Автор:** Claude Code
**Дата:** 2025-12-02
**Версия:** 2.0.0

---

## ❓ Вопросы?

- Почему убрали fast-xml-parser? → Нативный DOMParser быстрее и без зависимостей
- Зачем нужен WSDL? → [WSDL Guide](SOAP/WSDL_GUIDE.md)
- Как работать с Apollo Studio? → [Apollo Server Guide](GraphQL/APOLLO_SERVER_GUIDE.md)
- Как устроен SOAP клиент? → [SOAP Client README](SOAP/public/README.md)
