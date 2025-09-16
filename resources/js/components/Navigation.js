import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../sass/Navigation.scss';

const Navigation = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav className="navigation">
            <div className="navigation__container">
                <h3 className="navigation__title">Profile Manager</h3>
                <div className="navigation__buttons">
                    <button
                        onClick={() => navigate('/')}
                        className={`navigation__button ${
                            location.pathname === '/' 
                                ? 'navigation__button--active' 
                                : 'navigation__button--inactive'
                        }`}
                    >
                        Add Profile
                    </button>
                    <button
                        onClick={() => navigate('/profiles')}
                        className={`navigation__button ${
                            location.pathname === '/profiles' 
                                ? 'navigation__button--active' 
                                : 'navigation__button--inactive'
                        }`}
                    >
                        View Profiles
                    </button>
                        <button
                            onClick={() => navigate('/archived')}
                            className={`navigation__button ${
                                location.pathname === '/archived'
                                    ? 'navigation__button--active'
                                    : 'navigation__button--inactive'
                            }`}
                        >
                            Archived
                        </button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
