
import React, { useEffect, useState } from 'react';
import "../../sass/profilelist.scss";

function ProfileList() {
  const [profiles, setProfiles] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/profilelist')
      .then(response => response.json())
      .then(data => {
        setProfiles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching profiles:', err);
        setError('Error loading profiles. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (profiles.length === 0) {
    return (
      <div className="no-profiles">
        <h3>No profiles found</h3>
        <p className="text-muted">
          Submit a profile from the home page to see it listed here.
        </p>
      </div>
    );
  }

  return (
    <div className="row profiles-container">
      {profiles.map(profile => (
        <div key={profile.id} className="col-md-6 col-lg-4 mb-4">
          <div className="profile-card">
            <div className="profile-header">
              <h3 className="profile-name">{profile.fname} {profile.lname}</h3>
            </div>
            <p className="profile-email">{profile.email}</p>
            <p className="profile-date">
              Created: {new Date(profile.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProfileList;