/**
 * XML Parser Module
 * Отвечает за парсинг SOAP/XML ответов
 */

/**
 * Получает текст элемента по имени тега
 * @param {Element} parent - Родительский элемент
 * @param {string} tagName - Имя тега
 * @returns {string} Текстовое содержимое элемента
 */
function getElementText(parent, tagName) {
    const elem = parent.getElementsByTagName(tagName)[0];
    return elem ? elem.textContent : '';
}

/**
 * Извлекает данные пользователя из XML элемента
 * @param {Element} elem - XML элемент пользователя
 * @returns {Object} Объект с данными пользователя
 */
function extractUser(elem) {
    return {
        id: getElementText(elem, 'id'),
        name: getElementText(elem, 'name'),
        location: getElementText(elem, 'location'),
        favBirdQuote: getElementText(elem, 'favBirdQuote'),
        profilePic: getElementText(elem, 'profilePic'),
        createdAt: getElementText(elem, 'createdAt'),
        updatedAt: getElementText(elem, 'updatedAt')
    };
}

/**
 * Извлекает данные попугая из XML элемента
 * @param {Element} elem - XML элемент попугая
 * @returns {Object} Объект с данными попугая
 */
function extractParrot(elem) {
    const toys = [];
    const toyElements = elem.getElementsByTagName('item');
    for (let toy of toyElements) {
        toys.push(toy.textContent);
    }

    return {
        id: getElementText(elem, 'id'),
        name: getElementText(elem, 'name'),
        species: getElementText(elem, 'species'),
        age: getElementText(elem, 'age'),
        favoriteToys: toys,
        owner: getElementText(elem, 'owner'),
        createdAt: getElementText(elem, 'createdAt'),
        updatedAt: getElementText(elem, 'updatedAt')
    };
}

/**
 * Парсит XML строку и преобразует в DOM документ
 * @param {string} xmlString - XML строка
 * @returns {Document} DOM документ
 */
export function parseXML(xmlString) {
    const parser = new DOMParser();
    return parser.parseFromString(xmlString, 'text/xml');
}

/**
 * Извлекает данные из XML документа в зависимости от типа операции
 * @param {Document} xmlDoc - XML документ
 * @param {string} action - Тип SOAP операции
 * @returns {Object} Структурированные данные
 */
export function extractDataFromXML(xmlDoc, action) {
    const data = {};

    switch (action) {
        case 'GetAllUsers': {
            const users = [];
            const userElements = xmlDoc.getElementsByTagName('users');
            for (let elem of userElements) {
                users.push(extractUser(elem));
            }
            data.type = 'users';
            data.items = users;
            break;
        }

        case 'GetUserById':
        case 'CreateUser': {
            const userElem = xmlDoc.getElementsByTagName('user')[0];
            if (userElem) {
                data.type = 'user';
                data.item = extractUser(userElem);
                if (action === 'CreateUser') {
                    data.success = true;
                }
            }
            break;
        }

        case 'GetAllParrots': {
            const parrots = [];
            const parrotElements = xmlDoc.getElementsByTagName('parrots');
            for (let elem of parrotElements) {
                parrots.push(extractParrot(elem));
            }
            data.type = 'parrots';
            data.items = parrots;
            break;
        }

        case 'GetParrotById':
        case 'GetParrotsByUserId': {
            const parrots = [];
            const parrotElements = xmlDoc.getElementsByTagName('parrots');
            for (let elem of parrotElements) {
                parrots.push(extractParrot(elem));
            }
            data.type = 'parrots';
            data.items = parrots;
            break;
        }

        case 'CreateParrot':
        case 'UpdateParrot': {
            const parrotElem = xmlDoc.getElementsByTagName('parrot')[0];
            if (parrotElem) {
                data.type = 'parrot';
                data.item = extractParrot(parrotElem);
                data.success = true;
            }
            break;
        }

        case 'DeleteUser':
        case 'DeleteParrot': {
            const responseElem = xmlDoc.getElementsByTagName('response')[0];
            if (responseElem) {
                data.type = 'success';
                data.message = getElementText(responseElem, 'message');
            }
            break;
        }
    }

    return data;
}

/**
 * Форматирует XML строку для отображения
 * @param {string} xml - XML строка
 * @returns {string} Отформатированная XML строка
 */
export function formatXML(xml) {
    try {
        return xml.replace(/></g, '>\n<');
    } catch (e) {
        return xml;
    }
}

/**
 * Форматирует дату для отображения
 * @param {string} dateString - Дата в формате ISO
 * @returns {string} Отформатированная дата
 */
export function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU');
}
