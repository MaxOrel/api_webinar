/**
 * Main Module
 * Точка входа приложения, связывает все модули
 */

import * as API from './api.js';
import { parseXML, extractDataFromXML, formatXML } from './parser.js';
import { showLoading, displayError, renderUI, toggleView, showModal, closeModal, initModalHandlers } from './ui.js';

// Глобальное состояние
let currentXML = '';

/**
 * Обрабатывает SOAP запрос: отправляет, парсит и отображает результат
 * @param {Promise<string>} apiCall - Promise с SOAP запросом
 * @param {string} action - Название операции
 */
async function handleSOAPRequest(apiCall, action) {
    try {
        showLoading();
        const xmlString = await apiCall;
        currentXML = xmlString;

        // Парсим XML
        const xmlDoc = parseXML(xmlString);
        const data = extractDataFromXML(xmlDoc, action);

        // Отображаем XML
        document.getElementById('xmlContent').textContent = formatXML(xmlString);

        // Отображаем UI
        renderUI(data, action);
        document.getElementById('result').style.display = 'block';

    } catch (error) {
        displayError(error.message);
    }
}

// === Обработчики для пользователей ===

window.handleGetAllUsers = async function() {
    await handleSOAPRequest(API.getAllUsers(), 'GetAllUsers');
};

window.handleGetUserById = async function() {
    const id = document.getElementById('getUserId').value;
    if (!id) {
        alert('Введите ID пользователя');
        return;
    }
    await handleSOAPRequest(API.getUserById(id), 'GetUserById');
    closeModal('getUserByIdModal');
};

window.handleCreateUser = async function() {
    const name = document.getElementById('createUserName').value;
    const location = document.getElementById('createUserLocation').value;
    const favBirdQuote = document.getElementById('createUserQuote').value;

    if (!name) {
        alert('Введите имя пользователя');
        return;
    }

    await handleSOAPRequest(
        API.createUser({ name, location, favBirdQuote }),
        'CreateUser'
    );
    closeModal('createUserModal');
};

window.handleDeleteUser = async function() {
    const id = document.getElementById('deleteUserId').value;
    if (!id) {
        alert('Введите ID пользователя');
        return;
    }
    if (!confirm('Вы уверены, что хотите удалить пользователя?')) {
        return;
    }
    await handleSOAPRequest(API.deleteUser(id), 'DeleteUser');
    closeModal('deleteUserModal');
};

// === Обработчики для попугаев ===

window.handleGetAllParrots = async function() {
    await handleSOAPRequest(API.getAllParrots(), 'GetAllParrots');
};

window.handleGetParrotById = async function() {
    const id = document.getElementById('getParrotId').value;
    if (!id) {
        alert('Введите ID попугая');
        return;
    }
    await handleSOAPRequest(API.getParrotById(id), 'GetParrotById');
    closeModal('getParrotByIdModal');
};

window.handleGetParrotsByUserId = async function() {
    const userId = document.getElementById('getParrotsUserId').value;
    if (!userId) {
        alert('Введите ID пользователя');
        return;
    }
    await handleSOAPRequest(API.getParrotsByUserId(userId), 'GetParrotsByUserId');
    closeModal('getParrotsByUserIdModal');
};

window.handleCreateParrot = async function() {
    const name = document.getElementById('createParrotName').value;
    const species = document.getElementById('createParrotSpecies').value;
    const age = document.getElementById('createParrotAge').value;
    const toysInput = document.getElementById('createParrotToys').value;
    const owner = document.getElementById('createParrotOwner').value;

    if (!name || !species || !age || !owner) {
        alert('Заполните все обязательные поля');
        return;
    }

    const favoriteToys = toysInput.split(',').map(t => t.trim()).filter(t => t);

    await handleSOAPRequest(
        API.createParrot({ name, species, age: parseInt(age), favoriteToys, owner }),
        'CreateParrot'
    );
    closeModal('createParrotModal');
};

window.handleDeleteParrot = async function() {
    const id = document.getElementById('deleteParrotId').value;
    if (!id) {
        alert('Введите ID попугая');
        return;
    }
    if (!confirm('Вы уверены, что хотите удалить попугая?')) {
        return;
    }
    await handleSOAPRequest(API.deleteParrot(id), 'DeleteParrot');
    closeModal('deleteParrotModal');
};

// === Обработчики для модальных окон ===

window.showGetUserByIdModal = () => showModal('getUserByIdModal');
window.showCreateUserModal = () => showModal('createUserModal');
window.showDeleteUserModal = () => showModal('deleteUserModal');
window.showGetParrotByIdModal = () => showModal('getParrotByIdModal');
window.showGetParrotsByUserIdModal = () => showModal('getParrotsByUserIdModal');
window.showCreateParrotModal = () => showModal('createParrotModal');
window.showDeleteParrotModal = () => showModal('deleteParrotModal');

window.closeModal = closeModal;
window.toggleView = toggleView;

// === Инициализация ===

window.addEventListener('DOMContentLoaded', () => {
    console.log('🦜 SOAP Client загружен');
    console.log('📦 Модульная архитектура активирована');
    console.log('🔗 API: http://localhost:3006/soap');

    initModalHandlers();
});
