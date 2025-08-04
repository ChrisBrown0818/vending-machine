import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import VendingMachine from './VendingMachine';
import Twizzlers from './Twizzlers';
import Skittles from './Skittles';
import Sprite from './Sprite';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path = "/sprite"  element= {<Sprite />}/>
        <Route path = "/"  element= {<VendingMachine />}/>
        <Route path = "/skittles"  element= {<Skittles />}/>
        <Route path = "/twizzlers"  element= {<Twizzlers />}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
