// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import UserPage from './pages/UserPage';
import AdminPage from './pages/AdminPage';
import RegisterMatchPage from './pages/Registermatch';
import AddScoreBoardPage from './pages/AddScoreBoardPage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/schedule/:matchId" element={<AddScoreBoardPage />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/admin/register-match" element={<RegisterMatchPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
