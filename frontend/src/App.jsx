import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Assignments from './pages/Assignments';
import Batchmates from './pages/Batchmates';
import Gradebook from './pages/Gradebook';
import Profile from './pages/Profile';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
axios.defaults.baseURL = API_URL;
axios.defaults.headers.common['Content-Type'] = 'application/json';

const safeParseUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
};

const Header = ({ user }) => (
  <div className="header">
    <h1>
      Heyy !! Welcome {user.role === 'faculty' ? 'Back' : 'Champ'} {user.name}
    </h1>
    <p>
      SRGI Lucknow | {user.role === 'faculty' ? 'Faculty' : 'Student'} Dashboard
    </p>
  </div>
);

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      if (res.data.user.role === 'faculty') navigate('/faculty');
      else navigate('/student');
    } catch (e) {
      const msg = e.response?.data?.msg || e.message || 'Login failed';
      setError(msg);
    }
  };

  return (
    <div style={{ padding: '4rem', maxWidth: '400px', margin: 'auto' }}>
      <h1 style={{ color: '#FF6600', textAlign: 'center', fontSize: '2.5rem' }}>
        SRGI Lucknow LMS
      </h1>

      <div className="card">
        <input
          className="input-field"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-field"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div style={{ color: 'red', marginBottom: '0.5rem' }}>{error}</div>
        )}

        <button
          className="btn-orange"
          onClick={handleLogin}
          style={{ width: '100%', marginTop: '1rem' }}
        >
          Login
        </button>

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button className="btn-secondary" onClick={() => navigate('/register')}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardLayout = ({ role }) => {
  const user = safeParseUser();
  const webRole = role[0].toUpperCase() + role.slice(1);

  return (
    <div>
      <Header user={user} />

      <div
        className="hero-card"
        style={{
          backgroundImage:
            role === 'faculty'
              ? 'url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1)'
              : 'url(https://images.unsplash.com/photo-1509062522246-3755977927d7)',
        }}
      >
        <div className="hero-text">
          <h2>{webRole} Dashboard</h2>
          <p>
            {role === 'faculty'
              ? 'Manage students and assignments efficiently.'
              : 'Track your course progress and tasks.'}
          </p>
        </div>
      </div>

      <div className="grid-container">
        <div className="card">
          <h4>
            Welcome, {user.name} ({webRole})
          </h4>
          <p>Email: {user.email || 'N/A'}</p>
          <p>Role: {webRole}</p>
        </div>

        <div className="card">
          <h4>Your Quick Actions</h4>

          <button
            className="btn-orange"
            onClick={() => (window.location.href = '/assignments')}
          >
            Assignments
          </button>

          <button
            className="btn-orange"
            onClick={() => (window.location.href = '/batchmates')}
          >
            Batchmates
          </button>

          <button
            className="btn-orange"
            onClick={() => (window.location.href = '/gradebook')}
          >
            Gradebook
          </button>

          <button
            className="btn-secondary"
            onClick={() => (window.location.href = '/profile')}
          >
            Profile
          </button>
        </div>
      </div>

      <div className="card">
        <h3>
          {role === 'faculty'
            ? 'Latest Announcements for Faculty'
            : 'Latest Student Notices'}
        </h3>

        <ul>
          <li>Semester pre-registration begins 1 June.</li>
          <li>Final assignment deadlines announced.</li>
          <li>Library access extended till 9 PM.</li>
        </ul>
      </div>
    </div>
  );
};

const Register = () => {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post('/auth/register', {
        name,
        rollNo,
        email,
        password,
        role,
      });

      setMessage('Registered successfully. Please login.');
      setTimeout(() => navigate('/'), 1200);
    } catch (e) {
      setMessage(e.response?.data?.msg || e.message || 'Registration failed');
    }
  };

  return (
    <div style={{ padding: '4rem', maxWidth: '420px', margin: 'auto' }}>
      <h1 style={{ color: '#FF6600', textAlign: 'center', fontSize: '2.2rem' }}>
        SRGI Lucknow LMS
      </h1>

      <div className="card">
        <input className="input-field" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="input-field" placeholder="Roll No" value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
        <input className="input-field" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="input-field" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <select className="input-field" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>

        {message && (
          <div style={{ color: message.includes('failed') ? 'red' : 'green' }}>
            {message}
          </div>
        )}

        <button className="btn-orange" onClick={handleRegister} style={{ width: '100%', marginTop: '1rem' }}>
          Register
        </button>

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button className="btn-secondary" onClick={() => navigate('/')}>
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', color: 'red' }}>
          <h2>Something went wrong.</h2>
          <pre>{this.state.error?.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/faculty" element={<DashboardLayout role="faculty" />} />
          <Route path="/faculty/assignments" element={<Assignments role="faculty" />} />
          <Route path="/faculty/batchmates" element={<Batchmates />} />
          <Route path="/faculty/gradebook" element={<Gradebook />} />
          <Route path="/faculty/profile" element={<Profile />} />
          <Route path="/student" element={<DashboardLayout role="student" />} />
          <Route path="/student/assignments" element={<Assignments role="student" />} />
          <Route path="/student/batchmates" element={<Batchmates />} />
          <Route path="/student/gradebook" element={<Gradebook />} />
          <Route path="/student/profile" element={<Profile />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;