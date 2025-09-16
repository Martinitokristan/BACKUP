require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import SubmitForm from './components/Submitform';
import ProfileList from './components/profilelist';
import Navigation from './components/Navigation';
import ArchivedProfiles from './components/ArchivedProfiles';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<SubmitForm />} />
        <Route path="/profiles" element={<ProfileList />} />
        <Route path="/archived" element={<ArchivedProfiles />} />
      </Routes>
    </Router>
  );
}

if (document.getElementById('app')) {
    ReactDOM.render(<App />, document.getElementById('app'));
}