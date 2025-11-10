# SOAP API - Parrots Service

## Описание
SOAP веб-сервис для управления пользователями и их попугаями. Демонстрирует работу протокола SOAP с использованием WSDL.

## Что такое SOAP?

**SOAP** (Simple Object Access Protocol) - это протокол обмена сообщениями на основе XML для веб-сервисов.

### Ключевые особенности SOAP:
- Использует XML для обмена данными
- Строгий контракт через WSDL (Web Services Description Language)
- Поддержка различных транспортных протоколов (HTTP, SMTP, TCP)
- Встроенная обработка ошибок через SOAP Faults
- Поддержка сложных типов данных и операций
- Stateless протокол

## Архитектура проекта

```
SOAP/
├── src/
│   ├── model/           # Mongoose модели
│   │   ├── user.ts
│   │   └── parrot.ts
│   ├── services/        # Реализация SOAP сервисов
│   │   └── parrot-service.ts
│   ├── wsdl/           # WSDL описание сервиса
│   │   └── parrots-service.wsdl
│   └── app.ts          # Главный файл приложения
├── public/             # HTML клиент
│   └── client.html
└── package.json
```

## WSDL (Web Services Description Language)

WSDL - это XML-документ, который описывает:
- Доступные операции (методы)
- Типы данных входных и выходных параметров
- Протокол связи
- Адрес эндпоинта

**WSDL доступен по адресу:** `http://localhost:3006/wsdl`

## Доступные операции

### User Operations

#### GetAllUsers
Получить всех пользователей

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetAllUsers/>
    </soap:Body>
</soap:Envelope>
```

**SOAP Response:**
```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
        <tns:GetAllUsersResponse xmlns:tns="http://localhost:3006/wsdl">
            <users>
                <user>
                    <id>673cc7d40363fee58eca015d</id>
                    <name>Максим</name>
                    <profilePic>https://example.com/photo.jpg</profilePic>
                    <location>Москва</location>
                    <favBirdQuote>Птицы - это маленькие динозавры</favBirdQuote>
                </user>
            </users>
        </tns:GetAllUsersResponse>
    </soap:Body>
</soap:Envelope>
```

---

#### GetUserById
Получить пользователя по ID

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetUserById>
            <tns:id>673cc7d40363fee58eca015d</tns:id>
        </tns:GetUserById>
    </soap:Body>
</soap:Envelope>
```

---

#### CreateUser
Создать нового пользователя

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:CreateUser>
            <tns:name>Иван</tns:name>
            <tns:profilePic>https://example.com/ivan.jpg</tns:profilePic>
            <tns:location>Санкт-Петербург</tns:location>
            <tns:favBirdQuote>Птицы - свобода!</tns:favBirdQuote>
        </tns:CreateUser>
    </soap:Body>
</soap:Envelope>
```

---

#### DeleteUser
Удалить пользователя

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:DeleteUser>
            <tns:id>673cc7d40363fee58eca015d</tns:id>
        </tns:DeleteUser>
    </soap:Body>
</soap:Envelope>
```

---

### Parrot Operations

#### GetAllParrots
Получить всех попугаев

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetAllParrots/>
    </soap:Body>
</soap:Envelope>
```

---

#### GetParrotById
Получить попугая по ID

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetParrotById>
            <tns:id>673cc8d40363fee58eca015e</tns:id>
        </tns:GetParrotById>
    </soap:Body>
</soap:Envelope>
```

---

#### GetParrotsByUserId
Получить всех попугаев пользователя

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetParrotsByUserId>
            <tns:userId>673cc7d40363fee58eca015d</tns:userId>
        </tns:GetParrotsByUserId>
    </soap:Body>
</soap:Envelope>
```

---

#### CreateParrot
Создать нового попугая

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:CreateParrot>
            <tns:name>Кеша</tns:name>
            <tns:species>Волнистый попугай</tns:species>
            <tns:age>3</tns:age>
            <tns:favoriteToys>
                <item>зеркало</item>
                <item>колокольчик</item>
            </tns:favoriteToys>
            <tns:owner>673cc7d40363fee58eca015d</tns:owner>
        </tns:CreateParrot>
    </soap:Body>
</soap:Envelope>
```

---

#### UpdateParrot
Обновить данные попугая

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:UpdateParrot>
            <tns:id>673cc8d40363fee58eca015e</tns:id>
            <tns:name>Кеша</tns:name>
            <tns:species>Волнистый попугай</tns:species>
            <tns:age>4</tns:age>
            <tns:favoriteToys>
                <item>зеркало</item>
                <item>колокольчик</item>
                <item>качели</item>
            </tns:favoriteToys>
            <tns:owner>673cc7d40363fee58eca015d</tns:owner>
        </tns:UpdateParrot>
    </soap:Body>
</soap:Envelope>
```

---

#### DeleteParrot
Удалить попугая

**SOAP Request:**
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:DeleteParrot>
            <tns:id>673cc8d40363fee58eca015e</tns:id>
        </tns:DeleteParrot>
    </soap:Body>
</soap:Envelope>
```

---

## Обработка ошибок (SOAP Faults)

При возникновении ошибки SOAP возвращает SOAP Fault:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
        <soap:Fault>
            <faultcode>soap:Client</faultcode>
            <faultstring>User not found</faultstring>
            <detail>
                <error>Пользователь с данным ID не найден</error>
            </detail>
        </soap:Fault>
    </soap:Body>
</soap:Envelope>
```

### Коды ошибок:
- `soap:Client` - ошибка на стороне клиента (неверные данные, не найден ресурс)
- `soap:Server` - ошибка на стороне сервера

---

## Как запустить

1. Установите зависимости:
```bash
npm install
```

2. Создайте файл `.env`:
```
PORT=3006
MONGO_URL=mongodb://127.0.0.1:27017/soap_parrots
```

3. Запустите MongoDB:
```bash
mongod
```

4. Запустите сервер:
```bash
npm run dev
```

5. Сервис будет доступен:
   - Главная страница: `http://localhost:3006`
   - WSDL: `http://localhost:3006/wsdl`
   - SOAP Endpoint: `http://localhost:3006/soap`
   - Test Client: `http://localhost:3006/client.html`

---

## Тестирование

### Способ 1: HTML Client
Откройте `http://localhost:3006/client.html` в браузере и используйте интерактивный интерфейс.

### Способ 2: cURL
```bash
curl -X POST http://localhost:3006/soap \
  -H "Content-Type: text/xml; charset=utf-8" \
  -H "SOAPAction: GetAllUsers" \
  -d '<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
    <soap:Body>
        <tns:GetAllUsers/>
    </soap:Body>
</soap:Envelope>'
```

### Способ 3: SoapUI
1. Скачайте и установите [SoapUI](https://www.soapui.org/)
2. Создайте новый SOAP проект
3. Укажите WSDL URL: `http://localhost:3006/wsdl`
4. SoapUI автоматически создаст запросы для всех операций

### Способ 4: Postman
1. Создайте новый SOAP Request
2. Укажите URL: `http://localhost:3006/soap`
3. Импортируйте WSDL: `http://localhost:3006/wsdl`
4. Выберите нужную операцию

---

## Сравнение SOAP vs REST

| Аспект | SOAP | REST |
|--------|------|------|
| **Протокол** | Строгий протокол | Архитектурный стиль |
| **Формат данных** | XML | JSON, XML, другие |
| **Контракт** | WSDL (обязательно) | OpenAPI (опционально) |
| **Stateful/Stateless** | Может быть stateful | Stateless |
| **Транспорт** | HTTP, SMTP, TCP, другие | Обычно HTTP/HTTPS |
| **Размер сообщений** | Больше (XML envelope) | Меньше (JSON) |
| **Типизация** | Строгая | Слабая |
| **Обработка ошибок** | SOAP Faults | HTTP статус коды |
| **Кэширование** | Сложное | Простое (HTTP caching) |
| **Безопасность** | WS-Security | HTTPS, OAuth, JWT |

---

## Для вебинара

Этот SOAP API демонстрирует:

1. **Структура SOAP сообщений** - XML envelope с Header и Body
2. **WSDL контракт** - строгое описание типов и операций
3. **SOAP Faults** - стандартизированная обработка ошибок
4. **Сложные типы** - работа с массивами, вложенными объектами
5. **Операции CRUD** - полный набор операций
6. **Связь коллекций** - работа с Users и Parrots
7. **Типизация** - строгая типизация через XSD схемы

### Когда использовать SOAP:
- Корпоративные системы с требованиями к строгому контракту
- Финансовые транзакции
- Когда нужна поддержка различных транспортных протоколов
- Legacy системы
- Когда важна строгая типизация

### Когда НЕ использовать SOAP:
- Мобильные приложения (из-за размера сообщений)
- Простые CRUD операции
- Публичные API для веб-приложений
- Когда важна производительность и скорость
