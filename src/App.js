import React from 'react';
import './App.css';
import registrar from './components/register.js';
function App() {
  return (
    <div className="App">
      <header className="App-header">
       <p> bem! vindo no via_CEP</p>
      {registrar()}
      </header>


    </div>
  );
}

export default App;
