import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Assignments = ({ role }) => {
  const [formData, setFormData] = useState({ title: '', subjectId: '', dueDate: '' });
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    axios.get('/api/assignments/my', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      .then(res => setAssignments(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/assignments/add', formData, { 
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } 
    }).then(() => alert('Added!'));
  };

  return (
    <div className="card">
      <h3>{role === 'faculty' ? 'Add Assignment' : 'My Assignments'}</h3>
      {role === 'faculty' && (
        <form onSubmit={handleSubmit}>
          <input placeholder="Title" onChange={e => setFormData({...formData, title: e.target.value})} />
          <input placeholder="Subject ID" onChange={e => setFormData({...formData, subjectId: e.target.value})} />
          <input type="datetime-local" onChange={e => setFormData({...formData, dueDate: e.target.value})} />
          <input type="file" />
          <button className="btn-orange" type="submit">Add Assignment</button>
        </form>
      )}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Title</th><th>Due Date</th><th>Action</th></tr></thead>
        <tbody>{assignments.map(a => (
          <tr key={a._id}><td>{a.title}</td><td>{new Date(a.dueDate).toLocaleString()}</td>
          <td><button className="btn-orange">View / Submit</button></td></tr>
        ))}</tbody>
      </table>
    </div>
  );
};
