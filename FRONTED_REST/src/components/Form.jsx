import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import './Form.css';

const PET_PREFIX = 'parrot_';

function Form() {
  const [form, setForm] = useState({
    name: '',
    location: '',
    favBirdQuote: '',
    profilePic: '/profile-images/mary-dark.png'
  });
  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm({...form, [name]: value});
  };

  const handleFormSave = () => {
    if (!form.name) {
      alert('Имя обязательно!');
      return;
    }

    axios.post('http://localhost:4000/api/users', form)
      .then(res => {
        alert('Пользователь создан! Теперь можно добавить попугаев.');
        navigate(`/friends/${res.data._id}`);
      })
      .catch(err => {
        console.error('Error creating user:', err);
        alert('Ошибка при создании пользователя');
      });
  };

  return (
    <div className="form">
      <h2>Создать нового пользователя</h2>
      <label className="form__label">
        Имя друга *
        <input
          type="text"
          name="name"
          value={form.name}
          className="form__input"
          onChange={handleInputChange}
        />
      </label>
      <label className="form__label">
        Местоположение
        <input
          type="text"
          name="location"
          value={form.location}
          className="form__input"
          onChange={handleInputChange}
        />
      </label>
      <label className="form__label">
        Любимая цитата про попугаев
        <input
          type="text"
          name="favBirdQuote"
          value={form.favBirdQuote}
          className="form__input"
          onChange={handleInputChange}
        />
      </label>
      <label className="form__label">
        URL картинки профиля
        <input
          type="text"
          name="profilePic"
          value={form.profilePic}
          className="form__input"
          onChange={handleInputChange}
        />
      </label>
      <hr className="form__divider" />
      <div className="form__label">
        <button type="button" onClick={handleFormSave}>Создать пользователя</button>
      </div>
      <p className="form__hint">* После создания вы сможете добавить попугаев на странице пользователя</p>
    </div>
  );
}

export default Form;
