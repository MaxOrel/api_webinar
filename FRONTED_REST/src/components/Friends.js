import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouteMatch, Link } from 'react-router-dom';
import { getHeaders, getCookie } from '../utils';

import './Friends.css';

function Friends() {
  const { path } = useRouteMatch();
  const [friends, setFriends] = useState([]);
  const [isFetched, setFetched] = useState(false);

  useEffect(() => {
    if (isFetched) return;

    axios.get('http://localhost:3005/users')
      .then(res => {
        setFriends(res.data);
        console.log(friends);
      })
      .catch(err => {
        console.error('Error fetching users:', err);
      });
    setFetched(true);
  },[friends, isFetched, setFetched, setFriends]);

  const renderFriends = () => {
    return friends.map((friend) => {
      const parrotsCount = friend.parrots ? friend.parrots.length : 0;
      return (
        <li className="friend-preview" key={friend._id} >
          <Link to={`${path}/${friend._id}`}>
            <img className="friend-preview__image" src={friend.profilePic || '/profile-images/mary-dark.png'} alt=""/>
            <div>
              <span className="friend-preview__name">{friend.name}</span>
              <span className="friend-preview__location">{friend.location}</span>
              <span className="friend-preview__parrots">Попугаев: {parrotsCount}</span>
            </div>
          </Link>
        </li>
      )
    })
  }

  return (
      <div className="friends">
        <ul className="friends__list">
        {renderFriends()}
        </ul>
      </div>
  );
}

export default Friends;
