// src/App.jsx

import { useState } from 'react';
import './App.css';

const App = () => {
  const [roster, setRoster] = useState([]);
  const [budget, setBudget] = useState(100);
  const [availableFighters, setAvailableFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
    },
  ]);

  const addFighter = (fighter) => {
    if (budget < fighter.price) {
      console.log('Insufficient funds');
      return;
    }

    setRoster([...roster, fighter]);
    setAvailableFighters(availableFighters.filter((f) => f.id !== fighter.id));
    setBudget(budget - fighter.price);
  };

  const removeFighter = (fighter) => {
    setRoster(roster.filter((member) => member.id !== fighter.id));
    setAvailableFighters([...availableFighters, fighter]);
    setBudget(budget + fighter.price);
  };

  const totalStrength = roster.reduce((acc, f) => acc + f.strength, 0);
  const totalAgility = roster.reduce((acc, f) => acc + f.agility, 0);

  return (
    <div className="App">
      <h1>Zombie Fighters</h1>

      <p>Budget: {budget}</p>
      <p>Total Strength: {totalStrength}</p>
      <p>Total Agility: {totalAgility}</p>

      <h2>Your Team</h2>
      {roster.length === 0 ? (
        <p>Select some fighters for your team</p>
      ) : (
        <ul>
          {roster.map((fighter) => (
            <li key={fighter.id}>
              <img src={fighter.img} alt={fighter.name} width="150" height="150" />
              <p>{fighter.name}</p>
              <p>Price: {fighter.price}</p>
              <p>Strength: {fighter.strength}</p>
              <p>Agility: {fighter.agility}</p>
              <button onClick={() => removeFighter(fighter)}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <h2>Available Fighters</h2>
      <ul>
        {availableFighters.map((fighter) => (
          <li key={fighter.id}>
            <img src={fighter.img} alt={fighter.name} width="150" height="150" />
            <p>{fighter.name}</p>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button onClick={() => addFighter(fighter)}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
