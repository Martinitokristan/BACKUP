
require('./bootstrap');



import React from 'react';
import ReactDOM from 'react-dom';
import SubmitForm from './components/Submitform';
import ProfileList from './components/profilelist';

// Render SubmitForm 
if (document.getElementById('app')) {
    ReactDOM.render(
        <React.StrictMode>
            <SubmitForm />
        </React.StrictMode>,
        document.getElementById('app')
    );
}

// Render ProfileList 
if (document.getElementById('profile-root')) {
    ReactDOM.render(
        <React.StrictMode>
            <ProfileList />
        </React.StrictMode>,
        document.getElementById('profile-root')
    );
}