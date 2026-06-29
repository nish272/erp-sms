import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
  const [user, setUser] = useState({ name: '', email: '', rollNo: '', gender: '', program: '' });

  useEffect(() => {
    // Fetch user data
  }, []);

  const handleUpdate = () => {
    axios.put('/api/profile', user, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      .then(() => alert('Updated!'));
  };

  return (
    <div className="card">
      <h3>Edit Profile - SRGI Lucknow</h3>
      <input placeholder="Name" value={user.name} onChange={e => setUser({...user, name: e.target.value})} />
      <input placeholder="Email" value={user.email} onChange={e => setUser({...user, email: e.target.value})} />
      <input placeholder="Roll No" value={user.rollNo} onChange={e => setUser({...user, rollNo: e.target.value})} />
      <select value={user.gender} onChange={e => setUser({...user, gender: e.target.value})}>
        <option>Male</option><option>Female</option>
      </select>
      <input placeholder="Program (B.Tech-CSE)" value={user.program} onChange={e => setUser({...user, program: e.target.value})} />
      <input type="file" /> {/* Profile Picture */}
      <button className="btn-orange" onClick={handleUpdate}>Update Profile</button>
    </div>
  );
};
