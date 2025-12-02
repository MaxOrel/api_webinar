# SOAP в Node.js - Сервер vs Клиент

## 🎯 Два разных подхода

В Node.js библиотека `soap` используется для **двух разных целей**:

1. **Создание SOAP сервера** - `soap.listen()`
2. **Подключение к SOAP серверу** - `soap.createClient()`

---

## 🔷 1. SOAP Сервер (наша реализация)

### Как это работает в нашем проекте:

```typescript
// SOAP/src/app.ts
import * as soap from 'soap';
import express from 'express';

const app = express();

// 1. Читаем WSDL файл
const wsdlPath = path.join(__dirname, 'wsdl/parrots-service.wsdl');
const xml = fs.readFileSync(wsdlPath, 'utf8');

// 2. Создаём реализацию сервиса
const ParrotsServiceImpl = {
    ParrotService: {
        ParrotServicePort: {
            async GetAllUsers() {
                const users = await User.find({}).populate('parrots');
                return { users };
            },

            async GetUserById(args) {
                const user = await User.findById(args.id).populate('parrots');
                return { user };
            },

            async CreateUser(args) {
                const user = await User.create({
                    name: args.name,
                    location: args.location,
                    // ...
                });
                return { user };
            }
            // ... другие операции
        }
    }
};

// 3. Запускаем SOAP сервер
app.listen(3006, () => {
    // Привязываем SOAP к Express
    soap.listen(app, '/soap', ParrotsServiceImpl, xml);
});
```

### Структура реализации сервиса:

```typescript
const ServiceImpl = {
    [ServiceName]: {              // Из WSDL: <service name="ParrotService">
        [PortName]: {             // Из WSDL: <port name="ParrotServicePort">
            [OperationName](args) {  // Из WSDL: <operation name="GetAllUsers">
                // Реализация операции
                return result;
            }
        }
    }
};
```

**Ключевые моменты:**
- ✅ `soap.listen(app, path, service, wsdl)` - создаёт SOAP endpoint
- ✅ Структура сервиса должна соответствовать WSDL
- ✅ Каждая операция из WSDL = метод в объекте
- ✅ Операции могут быть async

---

## 🔶 2. SOAP Клиент (для подключения к серверу)

### Как подключиться к нашему SOAP серверу:

```javascript
const soap = require('soap');

const wsdl = 'http://localhost:3006/wsdl';

// Создаём клиент из WSDL
soap.createClient(wsdl, (err, client) => {
    if (err) {
        console.error('Ошибка создания клиента:', err);
        return;
    }

    // Теперь client имеет методы из WSDL

    // 1. Получить всех пользователей
    client.GetAllUsers({}, (err, result) => {
        if (err) {
            console.error('Ошибка GetAllUsers:', err);
            return;
        }
        console.log('Пользователи:', result.users);
    });

    // 2. Получить пользователя по ID
    client.GetUserById({ id: '507f1f77bcf86cd799439011' }, (err, result) => {
        if (err) {
            console.error('Ошибка GetUserById:', err);
            return;
        }
        console.log('Пользователь:', result.user);
    });

    // 3. Создать пользователя
    client.CreateUser({
        name: 'Новый пользователь',
        location: 'Москва',
        favBirdQuote: 'Люблю попугаев!',
        profilePic: '/images/default.png'
    }, (err, result) => {
        if (err) {
            console.error('Ошибка CreateUser:', err);
            return;
        }
        console.log('Создан пользователь:', result.user);
    });
});
```

**Ключевые моменты:**
- ✅ `soap.createClient(wsdl, callback)` - создаёт клиент
- ✅ Клиент автоматически создаёт методы из WSDL
- ✅ Методы вызываются как `client.OperationName(args, callback)`

---

## 📊 Сравнение: Сервер vs Клиент

| Аспект | SOAP Сервер | SOAP Клиент |
|--------|-------------|-------------|
| **Назначение** | Предоставляет SOAP API | Подключается к SOAP API |
| **Функция** | `soap.listen()` | `soap.createClient()` |
| **WSDL** | Предоставляет WSDL | Читает WSDL |
| **Код** | Реализация операций | Вызов операций |
| **Использование** | В backend приложении | В другом приложении/тестах |

---

## 🛠️ Практический пример: Тестирование нашего SOAP API

Создадим Node.js скрипт для тестирования нашего SOAP сервера:

```javascript
// SOAP/test-client.js
const soap = require('soap');

const wsdl = 'http://localhost:3006/wsdl';

async function testSOAPAPI() {
    // Создаём клиент
    const client = await soap.createClientAsync(wsdl);

    console.log('🔗 Подключились к SOAP серверу\n');

    // 1. Получить всех пользователей
    console.log('📋 Получаем всех пользователей...');
    const usersResult = await client.GetAllUsersAsync({});
    console.log(`Найдено пользователей: ${usersResult[0].users.length}\n`);

    if (usersResult[0].users.length > 0) {
        const firstUserId = usersResult[0].users[0].id;

        // 2. Получить пользователя по ID
        console.log(`👤 Получаем пользователя по ID: ${firstUserId}...`);
        const userResult = await client.GetUserByIdAsync({ id: firstUserId });
        console.log(`Имя: ${userResult[0].user.name}`);
        console.log(`Локация: ${userResult[0].user.location}\n`);

        // 3. Получить попугаев пользователя
        console.log(`🦜 Получаем попугаев пользователя ${firstUserId}...`);
        const parrotsResult = await client.GetParrotsByUserIdAsync({ userId: firstUserId });
        console.log(`Найдено попугаев: ${parrotsResult[0].parrots.length}\n`);
    }

    // 4. Создать нового пользователя
    console.log('➕ Создаём нового пользователя...');
    const newUserResult = await client.CreateUserAsync({
        name: 'Тестовый пользователь',
        location: 'Тестовый город',
        favBirdQuote: 'Тестовая цитата',
        profilePic: '/images/test.png'
    });
    console.log(`✅ Создан пользователь: ${newUserResult[0].user.name}`);
    console.log(`   ID: ${newUserResult[0].user.id}\n`);

    // 5. Создать попугая для нового пользователя
    console.log('➕ Создаём попугая...');
    const newParrotResult = await client.CreateParrotAsync({
        name: 'Тестовый попугай',
        species: 'Волнистый',
        age: 2,
        favoriteToys: ['зеркало', 'качели'],
        owner: newUserResult[0].user.id
    });
    console.log(`✅ Создан попугай: ${newParrotResult[0].parrot.name}\n`);

    // 6. Удалить тестовые данные
    console.log('🗑️ Удаляем тестовые данные...');
    await client.DeleteParrotAsync({ id: newParrotResult[0].parrot.id });
    await client.DeleteUserAsync({ id: newUserResult[0].user.id });
    console.log('✅ Тестовые данные удалены\n');

    console.log('🎉 Все тесты пройдены!');
}

// Запуск
testSOAPAPI()
    .then(() => process.exit(0))
    .catch(err => {
        console.error('❌ Ошибка:', err);
        process.exit(1);
    });
```

### Запуск тестового клиента:

```bash
# 1. Установите soap
npm install soap

# 2. Запустите SOAP сервер
cd SOAP
npm run dev

# 3. В другом терминале запустите тест
node test-client.js
```

---

## 🔍 Детали реализации

### Как `soap.listen()` работает под капотом:

```typescript
// Упрощённое объяснение
soap.listen(app, '/soap', service, wsdl);

// Что происходит:
// 1. Парсит WSDL файл
// 2. Извлекает все операции из <portType>
// 3. Создаёт Express middleware на '/soap'
// 4. Когда приходит SOAP запрос:
//    - Парсит XML
//    - Определяет операцию (например, GetAllUsers)
//    - Вызывает service.ParrotService.ParrotServicePort.GetAllUsers()
//    - Оборачивает результат в SOAP Envelope
//    - Отправляет XML ответ
```

### Соответствие WSDL и кода:

**WSDL файл:**
```xml
<definitions>
    <service name="ParrotService">
        <port name="ParrotServicePort" binding="tns:ParrotServiceBinding">
            <soap:address location="http://localhost:3006/soap"/>
        </port>
    </service>

    <portType name="ParrotServicePortType">
        <operation name="GetAllUsers">
            <input message="tns:GetAllUsersRequest"/>
            <output message="tns:GetAllUsersResponse"/>
        </operation>
    </portType>
</definitions>
```

**Код реализации:**
```typescript
const ParrotsServiceImpl = {
    // service name="ParrotService"
    ParrotService: {
        // port name="ParrotServicePort"
        ParrotServicePort: {
            // operation name="GetAllUsers"
            async GetAllUsers(args) {
                // Реализация
                return { users: [...] };
            }
        }
    }
};
```

**Правило:** Структура объекта должна точно соответствовать иерархии в WSDL!

---

## 📚 Полный пример: TypeScript типизация

```typescript
// types/soap-service.ts
export interface SOAPUser {
    id: string;
    name: string;
    location: string;
    favBirdQuote: string;
    profilePic: string;
    createdAt: string;
    updatedAt: string;
}

export interface SOAPParrot {
    id: string;
    name: string;
    species: string;
    age: number;
    favoriteToys: string[];
    owner: string;
    createdAt: string;
    updatedAt: string;
}

// Типы для аргументов операций
export interface GetUserByIdArgs {
    id: string;
}

export interface CreateUserArgs {
    name: string;
    location?: string;
    favBirdQuote?: string;
    profilePic?: string;
}

// Типы для результатов
export interface GetAllUsersResult {
    users: SOAPUser[];
}

export interface GetUserByIdResult {
    user: SOAPUser;
}

export interface CreateUserResult {
    user: SOAPUser;
}

// Тип для реализации сервиса
export interface ParrotServicePort {
    GetAllUsers(args: {}): Promise<GetAllUsersResult>;
    GetUserById(args: GetUserByIdArgs): Promise<GetUserByIdResult>;
    CreateUser(args: CreateUserArgs): Promise<CreateUserResult>;
    // ... другие операции
}
```

**Использование:**
```typescript
import { ParrotServicePort, GetUserByIdArgs, GetUserByIdResult } from './types/soap-service';

const servicePort: ParrotServicePort = {
    async GetUserById(args: GetUserByIdArgs): Promise<GetUserByIdResult> {
        const user = await User.findById(args.id);
        return { user: user.toObject() };
    }
    // ...
};
```

---

## 🎯 Когда использовать что?

### Используйте `soap.listen()` (Сервер) когда:
- ✅ Создаёте SOAP API для других систем
- ✅ Интегрируетесь с legacy enterprise системами
- ✅ Нужна строгая типизация через WSDL
- ✅ Требуется WS-Security, WS-Addressing и т.п.

### Используйте `soap.createClient()` (Клиент) когда:
- ✅ Подключаетесь к внешнему SOAP API
- ✅ Тестируете свой SOAP сервер
- ✅ Интегрируетесь с партнёрским SOAP сервисом
- ✅ Пишете миграционный скрипт с SOAP на REST

---

## 🔧 Debugging SOAP запросов

### Логирование запросов/ответов:

```typescript
// На сервере
soap.listen(app, '/soap', ParrotsServiceImpl, xml, () => {
    console.log('SOAP сервис запущен');
});

// Логирование всех запросов
app.use('/soap', (req, res, next) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
        console.log('📨 SOAP Request:', body);
    });
    next();
});
```

### На клиенте:

```javascript
soap.createClient(wsdl, (err, client) => {
    // Логирование запросов
    client.on('request', (xml) => {
        console.log('📤 SOAP Request:', xml);
    });

    // Логирование ответов
    client.on('response', (xml) => {
        console.log('📥 SOAP Response:', xml);
    });

    // Вызов операции
    client.GetAllUsers({}, (err, result) => {
        // ...
    });
});
```

---

## 📖 Итоговая таблица

| Что нужно сделать | Используйте | Функция | Где код |
|-------------------|-------------|---------|---------|
| Создать SOAP API | Сервер | `soap.listen()` | SOAP/src/app.ts |
| Подключиться к SOAP API | Клиент | `soap.createClient()` | test-client.js |
| Описать контракт | WSDL | XML файл | SOAP/src/wsdl/*.wsdl |
| Реализовать операции | Сервис | ParrotsServiceImpl | SOAP/src/services/*.ts |
| Протестировать API | Клиент или SoapUI | `soap.createClient()` | test-client.js |

---

## 🎓 Выводы

1. **`soap.listen()`** - создаёт SOAP сервер (то что у нас в проекте)
2. **`soap.createClient()`** - подключается к SOAP серверу (для тестов/интеграции)
3. **Одна библиотека, два разных применения!**

В документации WSDL_GUIDE.md я показал пример клиента, чтобы вы могли протестировать наш SOAP сервер из Node.js приложения.

---

**Автор:** Claude Code
**Дата:** 2025-12-02
**Наш SOAP Сервер:** http://localhost:3006/soap
**Наш WSDL:** http://localhost:3006/wsdl
