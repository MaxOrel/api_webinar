import 'dotenv/config';
import mongoose from 'mongoose';
import Parrot from '../models/parrot';
import User from '../models/user';

const { MONGO_URL = 'mongodb://127.0.0.1:27017/graphql_parrots' } = process.env;

// Тестовые данные пользователей
const users = [
  {
    name: 'Алексей Смирнов',
    location: 'Москва',
    favBirdQuote: 'Попугаи - это крылатые философы!',
    profilePic: '/profile-images/mary-dark.png',
  },
  {
    name: 'Мария Петрова',
    location: 'Санкт-Петербург',
    favBirdQuote: 'Мой попугай умнее многих людей',
    profilePic: '/profile-images/mary-light.png',
  },
  {
    name: 'Дмитрий Иванов',
    location: 'Новосибирск',
    favBirdQuote: 'Попугаи делают мир ярче!',
    profilePic: '/profile-images/mary-dark.png',
  },
  {
    name: 'Екатерина Волкова',
    location: 'Екатеринбург',
    favBirdQuote: 'Жизнь без попугая - не жизнь',
    profilePic: '/profile-images/mary-light.png',
  },
  {
    name: 'Андрей Соколов',
    location: 'Казань',
    favBirdQuote: 'Попугаи - мои лучшие друзья',
    profilePic: '/profile-images/mary-dark.png',
  },
  {
    name: 'Ольга Новикова',
    location: 'Нижний Новгород',
    favBirdQuote: 'Разговоры с попугаем лечат душу',
    profilePic: '/profile-images/mary-light.png',
  },
  {
    name: 'Сергей Морозов',
    location: 'Красноярск',
    favBirdQuote: 'Попугай - это не просто питомец, это член семьи',
    profilePic: '/profile-images/mary-dark.png',
  },
  {
    name: 'Анна Федорова',
    location: 'Владивосток',
    favBirdQuote: 'Каждый день с попугаем - маленький праздник',
    profilePic: '/profile-images/mary-light.png',
  },
];

// Виды попугаев и игрушки для генерации
const parrotSpecies = [
  'Волнистый попугай',
  'Корелла',
  'Жако',
  'Ара',
  'Какаду',
  'Неразлучник',
  'Амазон',
  'Розелла',
];

const parrotNames = [
  'Кеша',
  'Гоша',
  'Рома',
  'Ара',
  'Кико',
  'Чико',
  'Рио',
  'Пепе',
  'Лола',
  'Нюша',
  'Маша',
  'Даша',
  'Петя',
  'Вася',
  'Федя',
  'Тоша',
  'Яша',
  'Ксюша',
];

const toys = [
  ['зеркало', 'колокольчик', 'качели'],
  ['лесенка', 'мячик', 'канат'],
  ['кольцо', 'бусы', 'погремушка'],
  ['зеркало', 'качели', 'шарик'],
  ['колокольчик', 'игрушка-птичка', 'жердочка'],
  ['качели', 'зеркало', 'колокольчик', 'мячик'],
  ['канат', 'кольцо', 'колесо'],
  ['лесенка', 'качели', 'бусы'],
];

// Функция для получения случайного элемента из массива
function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// Функция для получения случайного числа в диапазоне
function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function seedDatabase() {
  try {
    console.log('Подключение к базе данных...');
    await mongoose.connect(MONGO_URL);
    console.log('Подключено к базе данных:', MONGO_URL);

    // Очистка базы данных
    console.log('\nОчистка базы данных...');
    await User.deleteMany({});
    await Parrot.deleteMany({});
    console.log('База данных очищена');

    // Создание пользователей
    console.log('\nСоздание пользователей...');
    const createdUsers = await User.insertMany(users);
    console.log(`✓ Создано ${createdUsers.length} пользователей`);

    // Создание попугаев для каждого пользователя
    console.log('\nСоздание попугаев...');
    const parrots = [];

    for (const user of createdUsers) {
      // Каждому пользователю от 1 до 4 попугаев
      const parrotCount = getRandomNumber(1, 4);

      for (let i = 0; i < parrotCount; i++) {
        const parrot = {
          name: getRandomElement(parrotNames),
          species: getRandomElement(parrotSpecies),
          age: getRandomNumber(1, 15),
          favoriteToys: getRandomElement(toys),
          owner: user._id,
        };
        parrots.push(parrot);
      }
    }

    const createdParrots = await Parrot.insertMany(parrots);
    console.log(`✓ Создано ${createdParrots.length} попугаев`);

    // Вывод статистики
    console.log('\n=== Статистика ===');
    console.log(`Всего пользователей: ${createdUsers.length}`);
    console.log(`Всего попугаев: ${createdParrots.length}`);
    console.log(
      `Среднее количество попугаев на пользователя: ${(
        createdParrots.length / createdUsers.length
      ).toFixed(1)}`
    );

    console.log('\n✓ База данных успешно заполнена!');

    // Вывод примеров данных
    console.log('\n=== Примеры данных ===');
    const usersWithParrots = await User.find().limit(3).populate('parrots');
    usersWithParrots.forEach((user: any) => {
      console.log(`\n${user.name} (${user.location}):`);
      console.log(`  Попугаев: ${user.parrots.length}`);
      user.parrots.forEach((parrot: any) => {
        console.log(
          `  - ${parrot.name} (${parrot.species}, ${parrot.age} лет)`
        );
      });
    });
  } catch (error) {
    console.error('Ошибка при заполнении базы данных:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\nСоединение с базой данных закрыто');
  }
}

// Запуск скрипта
seedDatabase();
