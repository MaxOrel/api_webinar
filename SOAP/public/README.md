# SOAP Client - Модульная архитектура

## Структура проекта

```
SOAP/public/
├── client.html          # Главный HTML файл (только разметка)
├── css/
│   └── styles.css      # Все стили приложения
└── js/
    ├── api.js          # SOAP API запросы
    ├── parser.js       # Парсинг XML ответов
    ├── ui.js           # Рендеринг UI и управление интерфейсом
    └── main.js         # Точка входа, связывает все модули
```

## Описание модулей

### 📄 client.html
**Назначение:** HTML разметка приложения

**Содержит:**
- Структуру страницы
- Модальные окна для форм
- Подключение CSS и JS модулей

**Ключевые особенности:**
- Минимальный HTML без встроенных стилей
- Использует ES6 модули (`type="module"`)
- Разметка семантически правильная

---

### 🎨 css/styles.css
**Назначение:** Все стили приложения

**Секции:**
- Reset стили
- Layout (body, container, header)
- Компоненты (кнопки, карточки, модальные окна)
- Анимации (fadeIn, slideIn, spin)
- Адаптивный дизайн

**Ключевые особенности:**
- BEM-подобная структура классов
- CSS Grid для раскладки
- Градиенты и тени для красоты
- Плавные переходы и анимации

---

### 🔌 js/api.js
**Назначение:** Работа с SOAP API

**Экспортируемые функции:**

#### Пользователи:
- `getAllUsers()` - получить всех пользователей
- `getUserById(id)` - получить пользователя по ID
- `createUser({ name, location, favBirdQuote })` - создать пользователя
- `deleteUser(id)` - удалить пользователя

#### Попугаи:
- `getAllParrots()` - получить всех попугаев
- `getParrotById(id)` - получить попугая по ID
- `getParrotsByUserId(userId)` - получить попугаев пользователя
- `createParrot({ name, species, age, favoriteToys, owner })` - создать попугая
- `deleteParrot(id)` - удалить попугая

**Внутренние функции:**
- `createSOAPEnvelope(body)` - формирует SOAP конверт
- `sendSOAPRequest(action, body)` - отправляет запрос

**Пример использования:**
```javascript
import * as API from './api.js';

// Получить всех пользователей
const xml = await API.getAllUsers();

// Создать пользователя
const xml = await API.createUser({
  name: 'Иван',
  location: 'Москва',
  favBirdQuote: 'Люблю попугаев!'
});
```

---

### 🔍 js/parser.js
**Назначение:** Парсинг XML ответов от SOAP API

**Экспортируемые функции:**
- `parseXML(xmlString)` - преобразует строку в DOM документ
- `extractDataFromXML(xmlDoc, action)` - извлекает данные из XML
- `formatXML(xml)` - форматирует XML для отображения
- `formatDate(dateString)` - форматирует дату

**Внутренние функции:**
- `extractUser(elem)` - извлекает данные пользователя
- `extractParrot(elem)` - извлекает данные попугая
- `getElementText(parent, tagName)` - получает текст элемента

**Пример использования:**
```javascript
import { parseXML, extractDataFromXML } from './parser.js';

const xmlDoc = parseXML(xmlString);
const data = extractDataFromXML(xmlDoc, 'GetAllUsers');
// data = { type: 'users', items: [...] }
```

---

### 🎨 js/ui.js
**Назначение:** Рендеринг UI и управление интерфейсом

**Экспортируемые функции:**
- `showLoading()` - показать индикатор загрузки
- `displayError(error)` - показать ошибку
- `renderUI(data, action)` - отрендерить данные
- `toggleView()` - переключить UI/XML вид
- `showModal(modalId)` - показать модальное окно
- `closeModal(modalId)` - закрыть модальное окно
- `initModalHandlers()` - инициализировать обработчики модальных окон

**Внутренние функции:**
- `renderUserCard(user)` - создать HTML карточки пользователя
- `renderParrotCard(parrot)` - создать HTML карточки попугая

**Пример использования:**
```javascript
import { renderUI, showLoading } from './ui.js';

showLoading();
// ... запрос к API
renderUI(data, 'GetAllUsers');
```

---

### 🚀 js/main.js
**Назначение:** Точка входа, связывает все модули

**Основная функция:**
- `handleSOAPRequest(apiCall, action)` - обрабатывает SOAP запрос от начала до конца

**Глобальные обработчики:**
Все функции экспортируются в `window` для использования в HTML:
- `handleGetAllUsers()`
- `handleGetUserById()`
- `handleCreateUser()`
- `handleDeleteUser()`
- `handleGetAllParrots()`
- `handleGetParrotById()`
- `handleGetParrotsByUserId()`
- `handleCreateParrot()`
- `handleDeleteParrot()`
- `showGetUserByIdModal()`, `showCreateUserModal()`, и т.д.
- `closeModal(modalId)`
- `toggleView()`

**Инициализация:**
- Устанавливает обработчики при загрузке DOM
- Выводит информацию в консоль

---

## Принципы архитектуры

### 🎯 Разделение ответственности (Separation of Concerns)
Каждый модуль отвечает за свою задачу:
- **api.js** - только работа с API
- **parser.js** - только парсинг XML
- **ui.js** - только рендеринг
- **main.js** - только координация

### 📦 Модульность
Все модули независимы и могут использоваться отдельно:
```javascript
// Можно использовать parser без ui
import { parseXML } from './parser.js';

// Можно использовать api без ui
import { getAllUsers } from './api.js';
```

### 🔄 Повторное использование
Функции можно легко переиспользовать:
```javascript
// Использовать одну функцию для всех запросов
await handleSOAPRequest(API.getAllUsers(), 'GetAllUsers');
await handleSOAPRequest(API.getAllParrots(), 'GetAllParrots');
```

### 📖 Читаемость
Код легко читать и понимать:
- Понятные имена функций и переменных
- JSDoc комментарии для всех функций
- Логическая группировка кода

### 🧪 Тестируемость
Модули легко тестировать по отдельности:
- Каждая функция делает одну вещь
- Минимум зависимостей
- Чистые функции без побочных эффектов

---

## Как работает приложение

### Поток данных:

1. **Пользователь кликает кнопку** → вызывается `handleGetAllUsers()`
2. **main.js** → вызывает `API.getAllUsers()`
3. **api.js** → отправляет SOAP запрос
4. **main.js** → получает XML ответ
5. **parser.js** → парсит XML → возвращает объект
6. **ui.js** → рендерит данные в красивые карточки
7. **Пользователь видит результат**

### Диаграмма:
```
User Click
    ↓
main.js (handleSOAPRequest)
    ↓
api.js (sendSOAPRequest)
    ↓
Server Response (XML)
    ↓
parser.js (parseXML, extractData)
    ↓
ui.js (renderUI)
    ↓
DOM Update
```

---

## Преимущества модульной архитектуры

### ✅ До (монолитный файл):
- 950+ строк в одном файле
- Все в одном месте
- Сложно найти нужный код
- Трудно поддерживать

### ✅ После (модульная структура):
- Каждый файл < 200 строк
- Четкое разделение задач
- Легко найти и изменить код
- Простая поддержка и масштабирование

### 🎯 Легко добавлять новые функции:
```javascript
// Добавить новую операцию - просто добавить функцию в api.js
export async function updateUser(id, data) {
    // ...
}

// Добавить новый обработчик - просто добавить в main.js
window.handleUpdateUser = async function() {
    await handleSOAPRequest(API.updateUser(id, data), 'UpdateUser');
};
```

---

## Запуск

1. Запустите SOAP сервер:
```bash
cd SOAP
npm run dev
```

2. Откройте в браузере:
```
http://localhost:3006/client.html
```

3. Откройте консоль браузера, вы увидите:
```
🦜 SOAP Client загружен
📦 Модульная архитектура активирована
🔗 API: http://localhost:3006/soap
```

---

## Отладка

### В консоли браузера:
```javascript
// Импортировать модули напрямую (в консоли не работает, но в коде можно)
import * as API from './js/api.js';

// Вызвать API функцию
const xml = await API.getAllUsers();
console.log(xml);
```

### В коде:
```javascript
// Добавить логирование в любой модуль
console.log('Отправляем запрос:', action);
console.log('Получен ответ:', xmlString);
console.log('Распарсенные данные:', data);
```

---

## Расширение функциональности

### Добавить новую операцию SOAP:

1. **api.js** - добавить функцию:
```javascript
export async function updateParrot(id, data) {
    const body = `<tns:UpdateParrot>...</tns:UpdateParrot>`;
    return sendSOAPRequest('UpdateParrot', body);
}
```

2. **parser.js** - добавить обработку в switch:
```javascript
case 'UpdateParrot': {
    // извлечь данные
    break;
}
```

3. **main.js** - добавить обработчик:
```javascript
window.handleUpdateParrot = async function() {
    // ...
    await handleSOAPRequest(API.updateParrot(id, data), 'UpdateParrot');
};
```

4. **client.html** - добавить кнопку и модальное окно

---

## Технологии

- **HTML5** - разметка
- **CSS3** - стили (Grid, Flexbox, Animations)
- **JavaScript ES6+** - модули, async/await, стрелочные функции
- **DOM API** - DOMParser для XML
- **Fetch API** - HTTP запросы

---

## Лицензия

Учебный проект для демонстрации SOAP API и модульной архитектуры.
