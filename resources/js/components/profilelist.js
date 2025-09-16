import React, { useEffect, useState } from 'react';
import "../../sass/profilelist.scss";

function ProfileList() {
  const [profiles, setProfiles] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingProfile, setEditingProfile] = useState(null);
  const [editForm, setEditForm] = useState({ fname: '', lname: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editSuccessMessage, setEditSuccessMessage] = useState('');

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/archived') {
      fetch('/api/archivedprofiles')
        .then(response => response.json())
        .then(data => {
          setProfiles(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching archived profiles:', err);
          setError('Error loading archived profiles. Please try again later.');
          setLoading(false);
        });
    } else {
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
    }
  }, []);

  const handleEdit = (profile) => {
    setEditingProfile(profile);
    setEditForm({
      fname: profile.fname,
      lname: profile.lname,
      email: profile.email
    });
    // *** Added: Reset the success message when opening the edit modal ***
    setEditSuccessMessage('');
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEditSuccessMessage('');
    
    try {
      const response = await fetch(`/api/profile/${editingProfile.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        },
        body: JSON.stringify(editForm)
      });

      const data = await response.json();

      if (response.ok) {
        // Update the profile in the local state
        setProfiles(profiles.map(p => 
          p.id === editingProfile.id ? { ...p, ...editForm } : p
        ));
        
        setError('');
        setEditSuccessMessage('✅ Profile updated successfully!');
        setTimeout(() => {
          setEditingProfile(null);
          // *** Added: Clear success message when closing the modal ***
          setEditSuccessMessage('');
        }, 1500);
      } else {
        setError(data.message || 'Error updating profile');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Error updating profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (profileId) => {
    if (!window.confirm('Are you sure you want to delete this profile? This action cannot be undone.')) {
      return;
    }
    try {
      const response = await fetch(`/api/profile/${profileId}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
        }
      });
      if (response.ok) {
        // Refetch profiles to update UI
        window.location.reload();
      } else {
        setError('Error archiving profile.');
      }
    } catch (err) {
      setError('Error archiving profile.');
    }
  };

  const handleEditFormChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // *** Added: Handle modal close to reset success message ***
  const handleCloseModal = () => {
    setEditingProfile(null);
    setEditSuccessMessage('');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="custom-spinner"></div>
        <span className="loading-text">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-alert">
        {error}
      </div>
    );
  }

  // Split profiles into active and archived
  const activeProfiles = profiles.filter(p => !p.deleted_at);
  const archivedProfiles = profiles.filter(p => p.deleted_at);

  // Determine which view to show based on location.pathname
  const path = window.location.pathname;

  if (path === '/archived') {
    // Archived view
    const ArchivedProfiles = require('./ArchivedProfiles').default;
    const handleRestore = async (profileId) => {
      try {
        const response = await fetch(`/api/profile/${profileId}/restore`, {
          method: 'PUT',
          headers: {
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
          }
        });
        if (response.ok) {
          window.location.reload();
        } else {
          setError('Error restoring profile.');
        }
      } catch (err) {
        setError('Error restoring profile.');
      }
    };
    return <ArchivedProfiles profiles={archivedProfiles} onRestore={handleRestore} />;
  }

  // View Profiles (default)
  if (activeProfiles.length === 0) {
    return (
      <div className="no-profiles">
        <h3>No profiles found</h3>
        <p className="no-profiles-text">
          Submit a profile from the home page to see it listed here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="profiles-grid">
        {activeProfiles.map(profile => (
          <div key={profile.id} className="profile-card">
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
            <div className="profile-actions">
              <button 
                className="btn btn-edit"
                onClick={() => handleEdit(profile)}
              >
                <i className="fas fa-edit"></i> Edit
              </button>
              <button 
                className="btn btn-delete"
                onClick={() => handleDelete(profile.id)}
              >
                <i className="fas fa-trash"></i> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingProfile && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h5 className="modal-title">Edit Profile</h5>
              <button 
                type="button" 
                className="modal-close" 
                onClick={handleCloseModal}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                {editSuccessMessage && (
                  <div className="success-message">
                    {editSuccessMessage}
                  </div>
                )}
                <div className="form-group">
                  <label htmlFor="fname" className="form-label">First Name</label>
                  <input
                    type="text"
                    className="form-input"
                    id="fname"
                    name="fname"
                    value={editForm.fname}
                    onChange={handleEditFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lname" className="form-label">Last Name</label>
                  <input
                    type="text"
                    className="form-input"
                    id="lname"
                    name="lname"
                    value={editForm.lname}
                    onChange={handleEditFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    id="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditFormChange}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleCloseModal} 
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ProfileList;