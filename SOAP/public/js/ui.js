/**
 * UI Module
 * Отвечает за рендеринг интерфейса и отображение данных
 */

import { formatDate } from './parser.js';

/**
 * Отображает индикатор загрузки
 */
export function showLoading() {
    const resultContainer = document.getElementById('result');
    const uiView = document.getElementById('uiView');

    resultContainer.style.display = 'block';
    uiView.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Загрузка...</p>
        </div>
    `;
    document.getElementById('xmlContent').textContent = '';
}

/**
 * Отображает сообщение об ошибке
 * @param {string} error - Текст ошибки
 */
export function displayError(error) {
    const resultContainer = document.getElementById('result');
    const uiView = document.getElementById('uiView');

    resultContainer.style.display = 'block';
    uiView.innerHTML = `<div class="error">Ошибка: ${error}</div>`;
}

/**
 * Рендерит карточку пользователя
 * @param {Object} user - Объект пользователя
 * @returns {string} HTML карточки
 */
function renderUserCard(user) {
    return `
        <div class="card">
            <div class="card-header">
                <div class="card-icon">👤</div>
                <div class="card-title">${user.name || 'Без имени'}</div>
            </div>
            <div class="card-field">
                <div class="card-label">Локация:</div>
                <div class="card-value">${user.location || 'Не указано'}</div>
            </div>
            <div class="card-field">
                <div class="card-label">Цитата:</div>
                <div class="card-value">"${user.favBirdQuote || 'Нет цитаты'}"</div>
            </div>
            ${user.createdAt ? `
            <div class="card-field">
                <div class="card-label">Создан:</div>
                <div class="card-value">${formatDate(user.createdAt)}</div>
            </div>
            ` : ''}
            <div class="card-id">ID: ${user.id}</div>
        </div>
    `;
}

/**
 * Рендерит карточку попугая
 * @param {Object} parrot - Объект попугая
 * @returns {string} HTML карточки
 */
function renderParrotCard(parrot) {
    const toys = Array.isArray(parrot.favoriteToys) ? parrot.favoriteToys : [];
    return `
        <div class="card">
            <div class="card-header">
                <div class="card-icon">🦜</div>
                <div class="card-title">${parrot.name || 'Без имени'}</div>
            </div>
            <div class="card-field">
                <div class="card-label">Вид:</div>
                <div class="card-value">${parrot.species || 'Не указан'}</div>
            </div>
            <div class="card-field">
                <div class="card-label">Возраст:</div>
                <div class="card-value">${parrot.age || '?'} лет</div>
            </div>
            ${toys.length > 0 ? `
            <div class="card-field">
                <div class="card-label">Игрушки:</div>
                <div class="card-value">
                    <div class="parrot-toys">
                        ${toys.map(toy => `<span class="toy-tag">${toy}</span>`).join('')}
                    </div>
                </div>
            </div>
            ` : ''}
            ${parrot.createdAt ? `
            <div class="card-field">
                <div class="card-label">Создан:</div>
                <div class="card-value">${formatDate(parrot.createdAt)}</div>
            </div>
            ` : ''}
            <div class="card-id">ID: ${parrot.id}</div>
        </div>
    `;
}

/**
 * Рендерит UI на основе полученных данных
 * @param {Object} data - Данные для отображения
 * @param {string} action - Тип операции
 */
export function renderUI(data, action) {
    const uiView = document.getElementById('uiView');
    const title = document.getElementById('resultTitle');

    if (!data || !data.type) {
        uiView.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>Нет данных</p>
            </div>
        `;
        return;
    }

    // Сообщение об успехе
    if (data.type === 'success') {
        title.innerHTML = '✅ Операция выполнена успешно';
        uiView.innerHTML = `<div class="success">${data.message || 'Операция выполнена успешно'}</div>`;
        return;
    }

    // Пользователи
    if (data.type === 'users') {
        title.innerHTML = `👥 Найдено пользователей: ${data.items.length}`;
        uiView.innerHTML = `
            <div class="cards-grid">
                ${data.items.map(user => renderUserCard(user)).join('')}
            </div>
        `;
    }
    // Один пользователь
    else if (data.type === 'user') {
        title.innerHTML = '👤 Пользователь';
        if (data.success) {
            title.innerHTML = '✅ Пользователь создан успешно';
        }
        uiView.innerHTML = `
            <div class="cards-grid">
                ${renderUserCard(data.item)}
            </div>
        `;
    }
    // Попугаи
    else if (data.type === 'parrots') {
        title.innerHTML = `🦜 Найдено попугаев: ${data.items.length}`;
        uiView.innerHTML = `
            <div class="cards-grid">
                ${data.items.map(parrot => renderParrotCard(parrot)).join('')}
            </div>
        `;
    }
    // Один попугай
    else if (data.type === 'parrot') {
        title.innerHTML = '🦜 Попугай';
        if (data.success) {
            title.innerHTML = '✅ Попугай создан/обновлен успешно';
        }
        uiView.innerHTML = `
            <div class="cards-grid">
                ${renderParrotCard(data.item)}
            </div>
        `;
    }
}

/**
 * Переключает вид между UI и XML
 */
export function toggleView() {
    const uiView = document.getElementById('uiView');
    const xmlView = document.getElementById('xmlView');
    const toggleBtn = document.querySelector('.toggle-view');

    if (uiView.style.display !== 'none') {
        uiView.style.display = 'none';
        xmlView.style.display = 'block';
        toggleBtn.textContent = 'Показать UI';
    } else {
        uiView.style.display = 'block';
        xmlView.style.display = 'none';
        toggleBtn.textContent = 'Показать XML';
    }
}

/**
 * Отображает модальное окно
 * @param {string} modalId - ID модального окна
 */
export function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

/**
 * Закрывает модальное окно
 * @param {string} modalId - ID модального окна
 */
export function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

/**
 * Инициализирует обработчики для модальных окон
 */
export function initModalHandlers() {
    // Закрытие модального окна при клике вне его
    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };
}
