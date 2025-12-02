/**
 * SOAP API Module
 * Отвечает за отправку SOAP запросов к серверу
 */

const SOAP_ENDPOINT = 'http://localhost:3006/soap';
const SOAP_NAMESPACE = 'http://localhost:3006/wsdl';

/**
 * Создает SOAP конверт для запроса
 * @param {string} body - Тело SOAP запроса
 * @returns {string} SOAP конверт в формате XML
 */
function createSOAPEnvelope(body) {
    return `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="${SOAP_NAMESPACE}">
  <soap:Body>
    ${body}
  </soap:Body>
</soap:Envelope>`;
}

/**
 * Отправляет SOAP запрос к серверу
 * @param {string} action - SOAPAction (название операции)
 * @param {string} body - Тело запроса
 * @returns {Promise<string>} XML ответ от сервера
 */
export async function sendSOAPRequest(action, body) {
    const soapEnvelope = createSOAPEnvelope(body);

    const response = await fetch(SOAP_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'text/xml',
            'SOAPAction': action
        },
        body: soapEnvelope
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.text();
}

// === User Operations ===

/**
 * Получает всех пользователей
 */
export async function getAllUsers() {
    return sendSOAPRequest('GetAllUsers', '<tns:GetAllUsers />');
}

/**
 * Получает пользователя по ID
 * @param {string} id - ID пользователя
 */
export async function getUserById(id) {
    return sendSOAPRequest('GetUserById', `<tns:GetUserById><tns:id>${id}</tns:id></tns:GetUserById>`);
}

/**
 * Создает нового пользователя
 * @param {Object} userData - Данные пользователя
 * @param {string} userData.name - Имя
 * @param {string} userData.location - Локация
 * @param {string} userData.favBirdQuote - Любимая цитата
 */
export async function createUser({ name, location = '', favBirdQuote = '' }) {
    const body = `<tns:CreateUser>
    <tns:name>${name}</tns:name>
    <tns:profilePic>/profile-images/mary-dark.png</tns:profilePic>
    <tns:location>${location}</tns:location>
    <tns:favBirdQuote>${favBirdQuote}</tns:favBirdQuote>
</tns:CreateUser>`;

    return sendSOAPRequest('CreateUser', body);
}

/**
 * Удаляет пользователя
 * @param {string} id - ID пользователя
 */
export async function deleteUser(id) {
    return sendSOAPRequest('DeleteUser', `<tns:DeleteUser><tns:id>${id}</tns:id></tns:DeleteUser>`);
}

// === Parrot Operations ===

/**
 * Получает всех попугаев
 */
export async function getAllParrots() {
    return sendSOAPRequest('GetAllParrots', '<tns:GetAllParrots />');
}

/**
 * Получает попугая по ID
 * @param {string} id - ID попугая
 */
export async function getParrotById(id) {
    return sendSOAPRequest('GetParrotById', `<tns:GetParrotById><tns:id>${id}</tns:id></tns:GetParrotById>`);
}

/**
 * Получает попугаев пользователя
 * @param {string} userId - ID пользователя
 */
export async function getParrotsByUserId(userId) {
    return sendSOAPRequest('GetParrotsByUserId', `<tns:GetParrotsByUserId><tns:userId>${userId}</tns:userId></tns:GetParrotsByUserId>`);
}

/**
 * Создает нового попугая
 * @param {Object} parrotData - Данные попугая
 * @param {string} parrotData.name - Имя
 * @param {string} parrotData.species - Вид
 * @param {number} parrotData.age - Возраст
 * @param {string[]} parrotData.favoriteToys - Любимые игрушки
 * @param {string} parrotData.owner - ID владельца
 */
export async function createParrot({ name, species, age, favoriteToys = [], owner }) {
    const toysList = favoriteToys.map(toy => `<item>${toy}</item>`).join('\n        ');

    const body = `<tns:CreateParrot>
    <tns:name>${name}</tns:name>
    <tns:species>${species}</tns:species>
    <tns:age>${age}</tns:age>
    <tns:favoriteToys>
        ${toysList}
    </tns:favoriteToys>
    <tns:owner>${owner}</tns:owner>
</tns:CreateParrot>`;

    return sendSOAPRequest('CreateParrot', body);
}

/**
 * Удаляет попугая
 * @param {string} id - ID попугая
 */
export async function deleteParrot(id) {
    return sendSOAPRequest('DeleteParrot', `<tns:DeleteParrot><tns:id>${id}</tns:id></tns:DeleteParrot>`);
}
