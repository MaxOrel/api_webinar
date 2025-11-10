import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './Dashboard.jsx';
import Form from './Form.jsx';
import Friend from './Friend.jsx';
import Friends from './Friends.jsx';
import PageNotFound from './PageNotFound.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className='App'>
        <header className="header">
          <NavLink to='/' className="header__logo">Parrot Friendship Society</NavLink>
          <nav className="menu">
            <ul className="menu__list">
              <li className="menu__list-item"><NavLink className="menu__link" to='/friends'>Друзья</NavLink></li>
              <li className="menu__list-item"><NavLink className="menu__link" to='/create'>Новый друг</NavLink></li>

            </ul>
          </nav>
        </header>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/index.html' element={<Dashboard />} />
          <Route path='/friends' element={<Friends />} />
          <Route path='/friends/:id' element={<Friend />} />
          <Route path='/create' element={<Form />} />
          <Route path='*' element={<PageNotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
