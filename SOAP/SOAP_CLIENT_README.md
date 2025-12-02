# SOAP Client для Parrot Society API

## Встроенный веб-клиент

### Доступ
Откройте в браузере: **http://localhost:3006/client.html**

### Возможности
- ✅ **CORS включен** - работает из браузера
- ✅ **Красивый UI** с карточками для пользователей и попугаев
- ✅ **Автоматический парсинг XML** - данные отображаются в удобном виде
- ✅ **Переключение между UI и XML** - можно видеть как UI, так и сырой XML
- ✅ **Все SOAP операции** доступны через кнопки
- ✅ **Нативный DOMParser** - не требует внешних библиотек
- ✅ **Модальные окна** для ввода данных
- ✅ **Валидация полей** ввода
- ✅ **Подтверждение удаления**
- ✅ **Адаптивный дизайн** - работает на всех устройствах

### Как это работает

Клиент использует нативный JavaScript `DOMParser` для парсинга SOAP/XML ответов:

```javascript
// Отправка SOAP запроса
const response = await fetch('http://localhost:3006/soap', {
    method: 'POST',
    headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': 'GetAllUsers'
    },
    body: soapEnvelope
});

// Парсинг XML
const xmlText = await response.text();
const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

// Извлечение данных
const users = xmlDoc.getElementsByTagName('users');
// ... рендеринг в красивые карточки
```

### Операции

**Пользователи:**
- Получить всех пользователей
- Получить пользователя по ID
- Создать пользователя
- Удалить пользователя

**Попугаи:**
- Получить всех попугаев
- Получить попугая по ID
- Получить попугаев пользователя
- Создать попугая
- Удалить попугая

## Библиотеки для работы с SOAP

### 1. JavaScript/Node.js

#### soap (Node.js)
**Самая популярная библиотека для Node.js**

```bash
npm install soap
```

**Пример использования:**

```javascript
const soap = require('soap');

const url = 'http://localhost:3006/wsdl';

soap.createClient(url, function(err, client) {
  if (err) {
    console.error(err);
    return;
  }

  // Получить всех пользователей
  client.GetAllUsers({}, function(err, result) {
    if (err) {
      console.error(err);
      return;
    }
    console.log(result);
  });

  // Создать пользователя
  client.CreateUser({
    name: 'Иван Попугаев',
    location: 'Москва',
    favBirdQuote: 'Попугаи - это счастье!',
    profilePic: '/profile-images/mary-dark.png'
  }, function(err, result) {
    if (err) {
      console.error(err);
      return;
    }
    console.log('User created:', result);
  });
});
```

#### axios (Browser/Node.js)
**Для отправки сырых SOAP запросов**

```bash
npm install axios
```

```javascript
const axios = require('axios');

const soapRequest = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:GetAllUsers />
  </soap:Body>
</soap:Envelope>`;

axios.post('http://localhost:3006/soap', soapRequest, {
  headers: {
    'Content-Type': 'text/xml',
    'SOAPAction': 'GetAllUsers'
  }
}).then(response => {
  console.log(response.data);
}).catch(error => {
  console.error(error);
});
```

### 2. Browser (Браузер)

#### Нативный JavaScript (DOMParser)
**✅ Рекомендуется! Используется в нашем веб-клиенте**

Не требует установки, работает во всех современных браузерах:

```javascript
// Отправка SOAP запроса
async function callSOAP(action, body) {
    const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    ${body}
  </soap:Body>
</soap:Envelope>`;

    const response = await fetch('http://localhost:3006/soap', {
        method: 'POST',
        headers: {
            'Content-Type': 'text/xml',
            'SOAPAction': action
        },
        body: soapEnvelope
    });

    const xmlText = await response.text();

    // Парсинг XML
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

    // Извлечение данных
    const users = xmlDoc.getElementsByTagName('users');
    const userData = [];

    for (let userElem of users) {
        userData.push({
            id: userElem.getElementsByTagName('id')[0].textContent,
            name: userElem.getElementsByTagName('name')[0].textContent,
            location: userElem.getElementsByTagName('location')[0].textContent
        });
    }

    return userData;
}

// Использование
callSOAP('GetAllUsers', '<tns:GetAllUsers />')
    .then(users => console.log(users));
```

#### fast-xml-parser
**CDN библиотека для упрощенного парсинга XML**

```html
<script src="https://cdn.jsdelivr.net/npm/fast-xml-parser@4.3.2/src/fxp.min.js"></script>

<script>
async function getUsers() {
    const response = await fetch('http://localhost:3006/soap', {
        method: 'POST',
        headers: {
            'Content-Type': 'text/xml',
            'SOAPAction': 'GetAllUsers'
        },
        body: soapEnvelope
    });

    const xmlText = await response.text();

    // Упрощенный парсинг с fast-xml-parser
    const parser = new XMLParser();
    const result = parser.parse(xmlText);
    console.log(result);
}
</script>
```

#### jQuery (Legacy)
**Для старых проектов**

```javascript
$.ajax({
    url: 'http://localhost:3006/soap',
    type: 'POST',
    dataType: 'xml',
    contentType: 'text/xml',
    headers: {
        'SOAPAction': 'GetAllUsers'
    },
    data: soapEnvelope,
    success: function(xml) {
        $(xml).find('users').each(function() {
            const user = {
                id: $(this).find('id').text(),
                name: $(this).find('name').text()
            };
            console.log(user);
        });
    }
});
```

### 2. Python

#### zeep
**Современная библиотека для Python**

```bash
pip install zeep
```

```python
from zeep import Client

# Создать клиент
wsdl = 'http://localhost:3006/wsdl'
client = Client(wsdl=wsdl)

# Получить всех пользователей
result = client.service.GetAllUsers()
print(result)

# Создать пользователя
user = client.service.CreateUser(
    name='Иван Попугаев',
    location='Москва',
    favBirdQuote='Попугаи - это счастье!',
    profilePic='/profile-images/mary-dark.png'
)
print('User created:', user)

# Получить пользователя по ID
user = client.service.GetUserById(id='674d1234567890abcdef1234')
print(user)
```

#### suds-py3
**Альтернативная библиотека**

```bash
pip install suds-py3
```

```python
from suds.client import Client

url = 'http://localhost:3006/wsdl'
client = Client(url)

# Получить всех пользователей
result = client.service.GetAllUsers()
print(result)
```

### 3. Java

#### JAX-WS (Java API for XML Web Services)
**Встроено в JDK**

```java
import javax.xml.ws.Service;
import javax.xml.namespace.QName;
import java.net.URL;

public class SOAPClient {
    public static void main(String[] args) throws Exception {
        URL url = new URL("http://localhost:3006/wsdl");
        QName qname = new QName(
            "http://localhost:3006/wsdl",
            "ParrotsService"
        );

        Service service = Service.create(url, qname);
        ParrotsServicePort port = service.getPort(ParrotsServicePort.class);

        // Получить всех пользователей
        GetAllUsersResponse response = port.getAllUsers();
        System.out.println(response.getUsers());
    }
}
```

### 4. C#/.NET

#### WCF (Windows Communication Foundation)
**Встроено в .NET Framework**

```csharp
using System;
using System.ServiceModel;

class Program
{
    static void Main()
    {
        var binding = new BasicHttpBinding();
        var endpoint = new EndpointAddress("http://localhost:3006/soap");

        var channelFactory = new ChannelFactory<IParrotsService>(binding, endpoint);
        var client = channelFactory.CreateChannel();

        // Получить всех пользователей
        var users = client.GetAllUsers();
        foreach (var user in users)
        {
            Console.WriteLine($"{user.Name} - {user.Location}");
        }
    }
}
```

### 5. PHP

#### SoapClient
**Встроено в PHP**

```php
<?php
$wsdl = 'http://localhost:3006/wsdl';
$client = new SoapClient($wsdl);

// Получить всех пользователей
$result = $client->GetAllUsers();
print_r($result);

// Создать пользователя
$params = array(
    'name' => 'Иван Попугаев',
    'location' => 'Москва',
    'favBirdQuote' => 'Попугаи - это счастье!',
    'profilePic' => '/profile-images/mary-dark.png'
);

$user = $client->CreateUser($params);
print_r($user);
?>
```

### 6. Ruby

#### Savon
**Популярная SOAP библиотека для Ruby**

```bash
gem install savon
```

```ruby
require 'savon'

client = Savon.client(wsdl: 'http://localhost:3006/wsdl')

# Получить все операции
puts client.operations

# Получить всех пользователей
response = client.call(:get_all_users)
puts response.body

# Создать пользователя
response = client.call(:create_user, message: {
  name: 'Иван Попугаев',
  location: 'Москва',
  fav_bird_quote: 'Попугаи - это счастье!',
  profile_pic: '/profile-images/mary-dark.png'
})
puts response.body
```

### 7. Postman
**Графический клиент для тестирования API**

Используйте коллекцию: **SOAP/Parrot_Society_SOAP_API.postman_collection.json**

1. Откройте Postman
2. Import → File → выберите коллекцию
3. Все SOAP запросы готовы к использованию

### 8. SoapUI
**Специализированный инструмент для SOAP**

1. Скачайте SoapUI: https://www.soapui.org/downloads/soapui/
2. File → New SOAP Project
3. Project Name: Parrot Society
4. Initial WSDL: http://localhost:3006/wsdl
5. Все операции автоматически импортируются

### 9. cURL
**Командная строка**

```bash
# Получить всех пользователей
curl -X POST http://localhost:3006/soap \
  -H "Content-Type: text/xml" \
  -H "SOAPAction: GetAllUsers" \
  -d '<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:GetAllUsers />
  </soap:Body>
</soap:Envelope>'
```

## Примеры запросов

### GetAllUsers
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:GetAllUsers />
  </soap:Body>
</soap:Envelope>
```

### CreateUser
```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="http://localhost:3006/wsdl">
  <soap:Body>
    <tns:CreateUser>
      <tns:name>Иван Попугаев</tns:name>
      <tns:profilePic>/profile-images/mary-dark.png</tns:profilePic>
      <tns:location>Москва</tns:location>
      <tns:favBirdQuote>Попугаи - это счастье!</tns:favBirdQuote>
    </tns:CreateUser>
  </soap:Body>
</soap:Envelope>
```

### CreateParrot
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
        <item>качели</item>
      </tns:favoriteToys>
      <tns:owner>674d1234567890abcdef1234</tns:owner>
    </tns:CreateParrot>
  </soap:Body>
</soap:Envelope>
```

## Troubleshooting

### CORS ошибки
**Решено!** CORS теперь включен в SOAP сервере. Веб-клиент работает из браузера.

### Ошибка подключения
- Убедитесь, что SOAP сервер запущен: `cd SOAP && npm run dev`
- Проверьте порт 3006: http://localhost:3006

### SOAP Fault
- Проверьте правильность XML синтаксиса
- Убедитесь, что все обязательные поля заполнены
- Проверьте namespace: `http://localhost:3006/wsdl`

### ID не найден
- Сначала заполните базу данных: `cd SOAP && npm run seed`
- Получите ID через `GetAllUsers` или `GetAllParrots`

## Полезные ссылки

- **SOAP Endpoint:** http://localhost:3006/soap
- **WSDL:** http://localhost:3006/wsdl
- **Веб-клиент:** http://localhost:3006/client.html
- **Главная страница:** http://localhost:3006

## Сравнение с другими API

| Особенность | SOAP | REST | GraphQL |
|-------------|------|------|---------|
| Протокол | XML | JSON | JSON |
| Типизация | Строгая (WSDL) | Нет | Строгая (Schema) |
| Клиенты | Множество библиотек | fetch/axios | Apollo/Relay |
| Документация | WSDL (автоматическая) | Ручная | Introspection |
| Сложность | Высокая | Низкая | Средняя |
| Размер запроса | Большой (XML) | Средний (JSON) | Оптимальный |
| Кеширование | Сложное | Простое (HTTP) | Сложное |
