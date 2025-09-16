
import React, { useEffect, useState } from 'react';
import '../../sass/profilelist.scss';

function ArchivedProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/archivedprofiles')
      .then(response => response.json())
      .then(data => {
        setProfiles(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Error loading archived profiles.');
        setLoading(false);
      });
  }, []);

  const handleRestore = async (profileId) => {
    try {
      const response = await fetch(`/api/profile/${profileId}/restore`, {
        method: 'PUT',
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        }
      });
      if (response.ok) {
        setProfiles(profiles.filter(p => p.id !== profileId));
      } else {
        setError('Error restoring profile.');
      }
    } catch (err) {
      setError('Error restoring profile.');
    }
  };

  if (loading) {
    return <div className="loading-container"><span>Loading...</span></div>;
  }

  if (error) {
    return <div className="error-alert">{error}</div>;
  }

  return (
    <div className="profiles-grid">
      {profiles.length === 0 ? (
        <div className="no-profiles">
          <h3>No archived profiles</h3>
        </div>
      ) : (
        profiles.map(profile => (
          <div key={profile.id} className="profile-card archived" style={{background:'#f5f5f5',borderRadius:'8px',padding:'16px',margin:'8px',boxShadow:'0 2px 8px #0001'}}>
            <div className="profile-header">
              <h3 className="profile-name">{profile.fname} {profile.lname}</h3>
            </div>
            <p className="profile-email" style={{marginBottom:'8px'}}>
              <span style={{fontWeight:'bold'}}>&#9993;</span> {profile.email}
            </p>
            <p className="profile-date" style={{marginBottom:'8px'}}>
              <span style={{color:'#b00',fontWeight:'bold'}}>Deleted:</span> {profile.deleted_at ? new Date(profile.deleted_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              }) : 'N/A'}
            </p>
            <div className="profile-actions">
              <button className="btn btn-restore" onClick={async () => {
                await handleRestore(profile.id);
                window.location.reload();
              }}>
                <i className="fas fa-undo"></i> Restore
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ArchivedProfiles;
