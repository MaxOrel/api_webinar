# WSDL - Web Services Description Language

## 🎯 Что такое WSDL?

**WSDL** (Web Services Description Language) - это XML-документ, который описывает SOAP веб-сервис:
- Какие операции доступны
- Какие параметры принимают операции
- Какой формат данных возвращается
- Где находится endpoint сервиса

WSDL - это как **документация API в машиночитаемом формате**.

---

## 🔗 Доступ к WSDL

Наш SOAP сервер предоставляет WSDL по адресу:

```
http://localhost:3006/wsdl
```

---

## 📖 Как читать WSDL?

### 1. Откройте в браузере:

```
http://localhost:3006/wsdl
```

Вы увидите XML документ с описанием сервиса.

### 2. Основные секции WSDL:

```xml
<definitions>
    <!-- 1. Types: описание типов данных -->
    <types>
        <xs:schema>
            <xs:element name="User">
                <xs:complexType>
                    <xs:sequence>
                        <xs:element name="id" type="xs:string"/>
                        <xs:element name="name" type="xs:string"/>
                        ...
                    </xs:sequence>
                </xs:complexType>
            </xs:element>
        </xs:schema>
    </types>

    <!-- 2. Messages: описание сообщений -->
    <message name="GetAllUsersRequest"/>
    <message name="GetAllUsersResponse">
        <part name="users" element="tns:UsersArray"/>
    </message>

    <!-- 3. PortType: описание операций -->
    <portType name="ParrotServicePortType">
        <operation name="GetAllUsers">
            <input message="tns:GetAllUsersRequest"/>
            <output message="tns:GetAllUsersResponse"/>
        </operation>
    </portType>

    <!-- 4. Binding: как вызывать операции -->
    <binding name="ParrotServiceBinding" type="tns:ParrotServicePortType">
        <soap:binding transport="http://schemas.xmlsoap.org/soap/http"/>
        <operation name="GetAllUsers">
            <soap:operation soapAction="GetAllUsers"/>
            <input><soap:body use="literal"/></input>
            <output><soap:body use="literal"/></output>
        </operation>
    </binding>

    <!-- 5. Service: где находится сервис -->
    <service name="ParrotService">
        <port name="ParrotServicePort" binding="tns:ParrotServiceBinding">
            <soap:address location="http://localhost:3006/soap"/>
        </port>
    </service>
</definitions>
```

---

## 🛠️ Зачем нужен WSDL?

### 1. **Автоматическая генерация клиентов**

WSDL позволяет автоматически создать клиент для работы с SOAP сервисом:

#### В Java:
```bash
# Генерация Java классов из WSDL
wsimport -keep http://localhost:3006/wsdl

# Использование:
ParrotService service = new ParrotService();
ParrotServicePortType port = service.getParrotServicePort();
UsersArray users = port.getAllUsers();
```

#### В Python:
```python
from zeep import Client

# Создание клиента из WSDL
client = Client('http://localhost:3006/wsdl')

# Вызов операций
users = client.service.GetAllUsers()
user = client.service.GetUserById(id='123')
```

#### В C#:
```bash
# Добавление веб-ссылки в Visual Studio
Add Service Reference → http://localhost:3006/wsdl
```

### 2. **Документация API**

WSDL служит как формальная документация:
- Какие методы доступны
- Какие параметры требуются
- Какой формат ответа

### 3. **Валидация запросов**

WSDL описывает структуру данных, что позволяет:
- Валидировать запросы перед отправкой
- Проверять типы данных
- Убедиться в правильности формата

### 4. **Интеграция с инструментами**

WSDL поддерживается многими инструментами:
- **SoapUI** - тестирование SOAP API
- **Postman** - импорт WSDL коллекций
- **Apache CXF** - генерация кода
- **Visual Studio** - Add Service Reference

---

## 🔧 Как использовать WSDL?

### Вариант 1: SoapUI (Рекомендуется)

1. **Скачайте SoapUI:** https://www.soapui.org/downloads/soapui/

2. **Создайте проект из WSDL:**
   ```
   File → New SOAP Project
   Project Name: ParrotService
   Initial WSDL: http://localhost:3006/wsdl
   ```

3. **SoapUI автоматически создаст:**
   - ✅ Все операции сервиса
   - ✅ Примеры запросов
   - ✅ Тестовые случаи
   - ✅ Mock сервисы

4. **Вызов операции:**
   - Откройте операцию (например, GetAllUsers)
   - Нажмите зелёную кнопку ▶️
   - Увидите результат

**Скриншот процесса:**
```
ParrotService
└── ParrotServiceBinding
    ├── GetAllUsers
    │   └── Request 1 (дважды клик → отправить)
    ├── GetUserById
    │   └── Request 1
    ├── CreateUser
    │   └── Request 1
    └── ...
```

---

### Вариант 2: Postman

1. **Импорт WSDL:**
   ```
   Import → Link → http://localhost:3006/wsdl
   ```

2. **Postman создаст коллекцию** со всеми операциями

3. **Отправка запроса:**
   - Выберите операцию
   - Postman автоматически заполнит Headers и Body
   - Нажмите Send

---

### Вариант 3: cURL (Command Line)

Используя информацию из WSDL, можно отправлять запросы через cURL:

```bash
# GetAllUsers
curl -X POST http://localhost:3006/soap \
  -H "Content-Type: text/xml" \
  -H "SOAPAction: GetAllUsers" \
  -d '<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:GetAllUsers />
  </soap:Body>
</soap:Envelope>'
```

---

### Вариант 4: Python (zeep)

```python
from zeep import Client

# Создать клиент из WSDL
wsdl = 'http://localhost:3006/wsdl'
client = Client(wsdl)

# Посмотреть доступные операции
print(client.service._operations)

# Вызвать операции
users = client.service.GetAllUsers()
print(users)

user = client.service.GetUserById(id='507f1f77bcf86cd799439011')
print(user)

new_user = client.service.CreateUser(
    name='Пётр Петров',
    location='Казань',
    favBirdQuote='Попугаи - лучшие друзья!',
    profilePic='/images/default.png'
)
print(new_user)
```

**Установка zeep:**
```bash
pip install zeep
```

---

### Вариант 5: Node.js (soap)

```javascript
const soap = require('soap');

const wsdl = 'http://localhost:3006/wsdl';

soap.createClient(wsdl, (err, client) => {
    if (err) {
        console.error(err);
        return;
    }

    // Посмотреть операции
    console.log(client.describe());

    // GetAllUsers
    client.GetAllUsers({}, (err, result) => {
        console.log(result);
    });

    // GetUserById
    client.GetUserById({ id: '507f1f77bcf86cd799439011' }, (err, result) => {
        console.log(result);
    });

    // CreateUser
    client.CreateUser({
        name: 'Новый пользователь',
        location: 'Москва',
        favBirdQuote: 'Люблю попугаев!',
        profilePic: '/images/default.png'
    }, (err, result) => {
        console.log(result);
    });
});
```

**Установка:**
```bash
npm install soap
```

---

## 📊 Структура нашего WSDL

Наш WSDL описывает следующие операции:

### 👥 User Operations:

| Операция | Описание | Параметры |
|----------|----------|-----------|
| `GetAllUsers` | Получить всех пользователей | - |
| `GetUserById` | Получить пользователя по ID | `id: string` |
| `CreateUser` | Создать пользователя | `name, location, favBirdQuote, profilePic` |
| `UpdateUser` | Обновить пользователя | `id, name, location, favBirdQuote, profilePic` |
| `DeleteUser` | Удалить пользователя | `id: string` |

### 🦜 Parrot Operations:

| Операция | Описание | Параметры |
|----------|----------|-----------|
| `GetAllParrots` | Получить всех попугаев | - |
| `GetParrotById` | Получить попугая по ID | `id: string` |
| `GetParrotsByUserId` | Получить попугаев пользователя | `userId: string` |
| `CreateParrot` | Создать попугая | `name, species, age, favoriteToys, owner` |
| `UpdateParrot` | Обновить попугая | `id, name, species, age, favoriteToys` |
| `DeleteParrot` | Удалить попугая | `id: string` |

---

## 🔍 Изучение WSDL через браузер

### 1. Откройте WSDL в браузере:
```
http://localhost:3006/wsdl
```

### 2. Найдите секцию `<portType>`:
Здесь описаны все операции:
```xml
<portType name="ParrotServicePortType">
    <operation name="GetAllUsers">
        <input message="tns:GetAllUsersRequest"/>
        <output message="tns:GetAllUsersResponse"/>
    </operation>
    <operation name="CreateUser">
        <input message="tns:CreateUserRequest"/>
        <output message="tns:CreateUserResponse"/>
    </operation>
    <!-- ... другие операции -->
</portType>
```

### 3. Найдите секцию `<types>`:
Здесь описаны структуры данных:
```xml
<types>
    <xs:element name="User">
        <xs:complexType>
            <xs:sequence>
                <xs:element name="id" type="xs:string"/>
                <xs:element name="name" type="xs:string"/>
                <xs:element name="location" type="xs:string"/>
                <xs:element name="favBirdQuote" type="xs:string"/>
                <xs:element name="profilePic" type="xs:string"/>
                <!-- ... -->
            </xs:sequence>
        </xs:complexType>
    </xs:element>
</types>
```

### 4. Найдите секцию `<service>`:
Здесь указан endpoint:
```xml
<service name="ParrotService">
    <port name="ParrotServicePort" binding="tns:ParrotServiceBinding">
        <soap:address location="http://localhost:3006/soap"/>
    </port>
</service>
```

---

## 💡 Практические примеры

### Пример 1: Узнать, какие операции доступны

```bash
# Скачать WSDL
curl http://localhost:3006/wsdl > parrot.wsdl

# Найти все операции
grep '<operation name=' parrot.wsdl
```

### Пример 2: Создать клиент на Python

```python
from zeep import Client

client = Client('http://localhost:3006/wsdl')

# Показать все операции
for service in client.wsdl.services.values():
    print(f"Service: {service.name}")
    for port in service.ports.values():
        print(f"  Port: {port.name}")
        for operation in port.binding._operations.values():
            print(f"    - {operation.name}")
```

### Пример 3: Сгенерировать документацию

Используйте онлайн-инструменты:
- https://www.wsdl-analyzer.com/
- https://www.soapui.org/

Просто вставьте URL: `http://localhost:3006/wsdl`

---

## 🎯 Выводы

### WSDL - это:

✅ **Контракт** между сервером и клиентом
✅ **Документация** в машиночитаемом формате
✅ **Инструмент** для автоматической генерации клиентов
✅ **Стандарт** для SOAP веб-сервисов

### Когда использовать WSDL:

- 🔧 Автоматическая генерация клиентского кода
- 📖 Изучение API без документации
- 🧪 Тестирование SOAP сервиса в SoapUI/Postman
- 🔗 Интеграция с legacy системами
- 📝 Формальное описание контракта API

### WSDL vs REST:

| WSDL (SOAP) | OpenAPI/Swagger (REST) |
|-------------|------------------------|
| XML формат | JSON/YAML формат |
| Строгая типизация | Гибкая структура |
| Автогенерация клиентов | Интерактивная документация |
| Enterprise системы | Современные веб-API |

---

## 📚 Дополнительные ресурсы

- **W3C WSDL Specification:** https://www.w3.org/TR/wsdl
- **SOAP Tutorial:** https://www.w3schools.com/xml/xml_soap.asp
- **SoapUI Documentation:** https://www.soapui.org/docs/
- **Zeep (Python):** https://docs.python-zeep.org/

---

**Автор:** Claude Code
**Дата:** 2025-12-02
**WSDL Endpoint:** http://localhost:3006/wsdl
