# API Comparison Demo: REST vs SOAP vs GraphQL

Демонстрационный проект для сравнения трёх основных подходов к построению API: REST, SOAP и GraphQL.

Все три реализации предоставляют одинаковую функциональность - управление пользователями и их попугаями, но используют разные подходы и технологии.

## 🎤 Презентация

**[📊 Reveal.js Презентация](PRESENTATION/README.md)** - интерактивная презентация на 27 слайдов

```bash
# Откройте презентацию в браузере
open PRESENTATION/index.html

# Или через локальный сервер
python -m http.server 8000 -d PRESENTATION
```

Презентация включает:
- Что такое API и основные концепции
- REST API: принципы, HTTP методы, статус коды, best practices
- SOAP API: WSDL, XML структуры, примеры запросов
- GraphQL: schema, resolvers, queries и mutations
- Детальное сравнение всех трех подходов
- Практические примеры из проекта с live demo ссылками

## Структура проекта

```
.
├── PRESENTATION/   # 🎤 Reveal.js презентация (27 слайдов)
│   ├── index.html
│   ├── css/custom.css
│   └── README.md
│
├── REST/           # REST API (порт 3005)
│   ├── src/
│   ├── API.md
│   └── package.json
│
├── SOAP/           # SOAP API (порт 3006)
│   ├── src/
│   ├── public/
│   ├── README.md
│   └── package.json
│
├── GraphQL/        # GraphQL API (порт 3007)
│   ├── src/
│   ├── README.md
│   └── package.json
│
├── COMPARISON.md   # Детальное сравнение подходов
└── README.md       # Этот файл
```

## Краткое описание

### REST API (порт 3005)
- Архитектурный стиль для построения API
- Использует стандартные HTTP методы (GET, POST, PATCH, DELETE)
- JSON формат данных
- Множество endpoints для разных ресурсов
- Простой и понятный, широко используется

**Документация:** [REST/API.md](REST/API.md)

### SOAP API (порт 3006)
- Протокол для обмена структурированными сообщениями
- XML формат данных
- WSDL описание сервиса (Web Services Description Language)
- Строгая типизация и контракт
- Используется в корпоративных системах

**Документация:** [SOAP/README.md](SOAP/README.md)

### GraphQL API (порт 3007)
- Язык запросов для API
- JSON формат данных
- Единый endpoint для всех операций
- Клиент запрашивает только нужные данные
- Современный подход, набирающий популярность

**Документация:** [GraphQL/README.md](GraphQL/README.md)

## Быстрый старт

### Требования
- Node.js 18+
- MongoDB 7+
- npm или yarn

### Установка и запуск

Каждый проект запускается независимо:

```bash
# 1. REST API
cd REST
npm install
npm run dev
# Откройте http://localhost:3005

# 2. SOAP API
cd SOAP
npm install
npm run dev
# Откройте http://localhost:3006

# 3. GraphQL API
cd GraphQL
npm install
npm run dev
# Откройте http://localhost:3007/graphql
```

### Базы данных

Все проекты используют разные базы данных MongoDB:
- REST: `mongodb://127.0.0.1:27017/parrots`
- SOAP: `mongodb://127.0.0.1:27017/soap_parrots`
- GraphQL: `mongodb://127.0.0.1:27017/graphql_parrots`

Убедитесь, что MongoDB запущена перед стартом проектов:
```bash
mongod
```

## Функциональность

Все три API предоставляют одинаковый набор операций:

### Пользователи (Users)
- Получить всех пользователей
- Получить пользователя по ID
- Создать пользователя
- Обновить пользователя
- Удалить пользователя

### Попугаи (Parrots)
- Получить всех попугаев
- Получить попугая по ID
- Получить попугаев пользователя
- Создать попугая
- Обновить попугая
- Удалить попугая

### Связь между сущностями
Пользователь может владеть несколькими попугаями. Каждый попугай принадлежит одному пользователю.

## Примеры использования

### REST
```bash
# Получить всех пользователей
curl http://localhost:3005/users

# Создать пользователя
curl -X POST http://localhost:3005/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Максим", "location": "Москва"}'
```

### SOAP
```bash
# Получить всех пользователей
curl -X POST http://localhost:3006/soap \
  -H "Content-Type: text/xml" \
  -d '<?xml version="1.0"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetAllUsers xmlns="http://localhost:3006/wsdl"/>
  </soap:Body>
</soap:Envelope>'
```

### GraphQL
```bash
# Получить всех пользователей
curl -X POST http://localhost:3007/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ users { id name location } }"}'
```

## Сравнение

Детальное сравнение всех трёх подходов доступно в [COMPARISON.md](COMPARISON.md).

### Краткая сравнительная таблица

| Критерий | REST | SOAP | GraphQL |
|----------|------|------|---------|
| **Сложность** | Низкая | Высокая | Средняя |
| **Формат** | JSON | XML | JSON |
| **Endpoints** | Множество | Один + WSDL | Один |
| **Типизация** | Слабая | Строгая | Строгая |
| **Кэширование** | Простое | Сложное | Сложное |
| **Размер данных** | Средний | Большой | Оптимальный |
| **Гибкость** | Средняя | Низкая | Высокая |

## Когда что использовать?

### Выбирайте REST когда:
- Простое CRUD приложение
- Публичный API
- Нужна простота и скорость разработки
- Важно кэширование

### Выбирайте SOAP когда:
- Корпоративная среда
- Нужен строгий контракт
- Финансовые операции
- Критична надёжность и безопасность

### Выбирайте GraphQL когда:
- Сложный клиент с разными требованиями
- Множество связанных сущностей
- Мобильное приложение
- Нужна гибкость запросов

## Тестирование

### REST
- **curl** - командная строка
- **Postman** - GUI инструмент
- **Thunder Client** - VS Code расширение

### SOAP
- **SoapUI** - специализированный инструмент
- **Postman** - поддерживает SOAP
- **HTML Client** - встроенный в проект (http://localhost:3006/client.html)

### GraphQL
- **Apollo Studio** - встроенный в проект (http://localhost:3007/graphql)
- **GraphQL Playground** - альтернативный интерфейс
- **Postman** - поддерживает GraphQL

## Для вебинара

Этот проект создан для демонстрации различий между тремя основными подходами к построению API:

1. **REST** - самый популярный и простой подход
2. **SOAP** - enterprise-ready решение с строгим контрактом
3. **GraphQL** - современный гибкий подход

Каждая реализация:
- Использует TypeScript для типобезопасности
- Подключается к MongoDB через Mongoose
- Реализует одинаковый набор операций
- Имеет полную документацию
- Готова к демонстрации

## Структура данных

### User
```typescript
{
  id: string
  name: string
  profilePic?: string
  location?: string
  favBirdQuote?: string
  parrots: Parrot[]
}
```

### Parrot
```typescript
{
  id: string
  name: string
  species: string
  age: number
  favoriteToys: string[]
  owner: User
}
```

## Лицензия

MIT

## Автор

Максим Иванов
- Для вебинара по сравнению API подходов
- Stack: Node.js + TypeScript + MongoDB
