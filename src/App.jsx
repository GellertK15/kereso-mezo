import { useState } from 'react';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const fruits = [
    'Alma',
    'Banán',
    'Cseresznye',
    'Dinnye',
    'Eper',
    'Füge',
    'Görögdinnye',
    'Kivi',
    'Mangó',
    'Narancs'
  ];

  const filteredFruits = fruits.filter(fruit =>
    fruit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Gyümölcs keresés</h1>
      <input
        type="text"
        placeholder="Keresés..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {filteredFruits.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
