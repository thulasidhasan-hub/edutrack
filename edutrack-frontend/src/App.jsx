import { useState } from 'react';
import { api } from './api';
import Courses from './Courses';
import Cart from './Cart';
import MyCourses from './MyCourses';
import Admin from './Admin';
import AdminEnrollments from './AdminEnrollments';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [page, setPage] = useState('courses');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    try {
      const path = isRegister ? '/auth/register' : '/auth/login';
      const data = await api(path, { method: 'POST', body: { name, email, password } });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    localStorage.clear();
    setPage('courses');
    setUser(null);
  }

  if (user) {
    return (
      <div className="card">
        <h1>EduTrack</h1>
        <p>Welcome, {user.name}!</p>
        <nav>
          <button onClick={() => setPage('courses')}>Courses</button>
          <button onClick={() => setPage('cart')}>Cart</button>
          <button onClick={() => setPage('my')}>My Courses</button>
          {user.role === 'admin' && <button onClick={() => setPage('admin')}>Admin</button>}
        </nav>
        {page === 'courses' && <Courses />}
        {page === 'cart' && <Cart onEnrolled={() => setPage('my')} />}
        {page === 'my' && <MyCourses />}
        {page === 'admin' && user.role === 'admin' && (
          <>
            <AdminEnrollments />
            <Admin />
          </>
        )}
        <button onClick={logout}>Logout</button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleLogin}>
      <h1>EduTrack</h1>
      {isRegister && (
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
      )}
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Password
        <input type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      <button
        type="button"
        className="link"
        onClick={() => { setIsRegister(!isRegister); setError(''); }}
      >
        {isRegister ? 'Already have an account? Login' : 'New student? Register'}
      </button>
    </form>
  );
}