import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

import './Friend.css';

function Friend() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [friend, setFriend] = useState(null);
  const [parrots, setParrots] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [parrotForm, setParrotForm] = useState({
    name: '',
    species: '',
    age: '',
    favoriteToys: ''
  });

  useEffect(() => {
    loadUser();
    loadParrots();
  }, [id]);

  const loadUser = () => {
    axios.get(`http://localhost:4000/api/users/${id}`)
      .then(res => {
        setFriend(res.data);
      })
      .catch(err => {
        console.error('Error fetching user:', err);
      });
  };

  const loadParrots = () => {
    axios.get(`http://localhost:4000/api/users/${id}/parrots`)
      .then(res => {
        setParrots(res.data);
      })
      .catch(err => {
        console.error('Error fetching parrots:', err);
      });
  };

  const handleParrotFormChange = (e) => {
    const { name, value } = e.target;
    setParrotForm({...parrotForm, [name]: value});
  };

  const handleAddParrot = () => {
    if (!parrotForm.name || !parrotForm.species || !parrotForm.age) {
      alert('Заполните все обязательные поля!');
      return;
    }

    const parrotData = {
      name: parrotForm.name,
      species: parrotForm.species,
      age: parseInt(parrotForm.age),
      favoriteToys: parrotForm.favoriteToys.split(',').map(t => t.trim()).filter(t => t),
      owner: id
    };

    axios.post('http://localhost:4000/api/parrots', parrotData)
      .then(res => {
        alert('Попугай добавлен!');
        setParrotForm({ name: '', species: '', age: '', favoriteToys: '' });
        setShowForm(false);
        loadParrots();
      })
      .catch(err => {
        console.error('Error creating parrot:', err);
        alert('Ошибка при создании попугая');
      });
  };

  const handleDeleteParrot = (parrotId) => {
    if (!window.confirm('Удалить попугая?')) return;

    axios.delete(`http://localhost:4000/api/parrots/${parrotId}`)
      .then(() => {
        alert('Попугай удалён');
        loadParrots();
      })
      .catch(err => {
        console.error('Error deleting parrot:', err);
        alert('Ошибка при удалении попугая');
      });
  };

  if (!friend) {
    return <div className="friend">Загрузка...</div>;
  }

  return (
    <div className="friend">
      <div className="friend__card">
        <img className="friend__userpic" src={friend.profilePic || '/profile-images/mary-light.png'} alt={friend.name}/>
        <div className="friend__details">
          <h3 className="friend__name">{friend.name}</h3>
          <p className="friend__location">Местоположение: {friend.location || 'не указано'}</p>
          <p className="friend__quantity">Количество домашних попугаев: {parrots.length}</p>
          <p className="friend__fav-quote">Любимое высказывание о птицах: "{friend.favBirdQuote || 'не указано'}"</p>
        </div>
      </div>

      <div className="friend__parrots">
        <h3>Попугаи</h3>
        {parrots.length === 0 ? (
          <p>У пользователя пока нет попугаев</p>
        ) : (
          <ul className="parrots-list">
            {parrots.map(parrot => (
              <li key={parrot._id} className="parrot-item">
                <div className="parrot-info">
                  <h4>{parrot.name}</h4>
                  <p>Вид: {parrot.species}</p>
                  <p>Возраст: {parrot.age} лет</p>
                  {parrot.favoriteToys && parrot.favoriteToys.length > 0 && (
                    <p>Любимые игрушки: {parrot.favoriteToys.join(', ')}</p>
                  )}
                </div>
                <button
                  className="button button_type_delete"
                  onClick={() => handleDeleteParrot(parrot._id)}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}

        {!showForm ? (
          <button
            className="button button_type_add"
            onClick={() => setShowForm(true)}
          >
            Добавить попугая
          </button>
        ) : (
          <div className="parrot-form">
            <h4>Новый попугай</h4>
            <label>
              Кличка *
              <input
                type="text"
                name="name"
                value={parrotForm.name}
                onChange={handleParrotFormChange}
              />
            </label>
            <label>
              Вид *
              <input
                type="text"
                name="species"
                value={parrotForm.species}
                onChange={handleParrotFormChange}
                placeholder="Например: Волнистый попугай"
              />
            </label>
            <label>
              Возраст (лет) *
              <input
                type="number"
                name="age"
                value={parrotForm.age}
                onChange={handleParrotFormChange}
                min="0"
              />
            </label>
            <label>
              Любимые игрушки (через запятую)
              <input
                type="text"
                name="favoriteToys"
                value={parrotForm.favoriteToys}
                onChange={handleParrotFormChange}
                placeholder="зеркало, колокольчик, качели"
              />
            </label>
            <div className="parrot-form__buttons">
              <button onClick={handleAddParrot}>Добавить</button>
              <button onClick={() => setShowForm(false)}>Отмена</button>
            </div>
          </div>
        )}
      </div>

      <button className="button button_type_back" onClick={() => navigate(-1)}>
        Назад
      </button>
    </div>
  );
}

export default Friend;
