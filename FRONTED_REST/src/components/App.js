import { BrowserRouter, NavLink, Route, Switch } from 'react-router-dom';
import './App.css';
import Dashboard from './Dashboard';
import Form from './Form';
import Friend from './Friend';
import Friends from './Friends';
import PageNotFound from './PageNotFound';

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
        <Switch>
          <Route exact path={['/', '/index.html']}>
            <Dashboard />
          </Route>
          <Route exact path='/friends'>
            <Friends />
          </Route>
          <Route path='/friends/:id'>
            <Friend />
          </Route>
          <Route path='/create'>
            <Form />
          </Route>
          <Route path='*'>
            <PageNotFound />
          </Route>
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
