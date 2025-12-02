import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';
import Birds from '../images/birds.svg';

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalParrots: 0,
    loading: true
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [usersResponse, parrotsResponse] = await Promise.all([
        axios.get('http://localhost:4000/api/users'),
        axios.get('http://localhost:4000/api/parrots')
      ]);

      setStats({
        totalUsers: usersResponse.data.length,
        totalParrots: parrotsResponse.data.length,
        loading: false
      });
    } catch (err) {
      console.error('Error loading stats:', err);
      setStats({
        totalUsers: 0,
        totalParrots: 0,
        loading: false
      });
    }
  };

  return (
    <div className="dashboard">
      <img src={Birds} alt=""/>
      <div className="dashboard__stats">
        <h2>Добро пожаловать в Parrot Friendship Society!</h2>
        {stats.loading ? (
          <p>Загрузка статистики...</p>
        ) : (
          <div className="stats">
            <div className="stat-card">
              <h3>{stats.totalUsers}</h3>
              <p>Всего друзей</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalParrots}</h3>
              <p>Всего попугаев</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalUsers > 0 ? (stats.totalParrots / stats.totalUsers).toFixed(1) : 0}</h3>
              <p>Попугаев на человека</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

