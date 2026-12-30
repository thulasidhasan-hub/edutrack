import { useEffect, useState } from 'react';
import { api } from './api';

const statuses = ['Enrolled', 'Learning', 'Completed', 'Cancelled'];

export default function AdminEnrollments() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => api('/enrollments/all').then(setList).catch((err) => setMessage(err.message));
  useEffect(() => { load(); }, []);

  async function change(id, status) {
    try {
      await api(`/enrollments/${id}/status`, { method: 'PUT', body: { status } });
      setMessage('Status updated');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <>
      <h2>Enrollments</h2>
      {message && <p>{message}</p>}
      {list.map((e) => (
        <div className="course" key={e.id}>
          <strong>{e.student}</strong>
          <span>{e.courses} | ₹{e.total_amount}</span>
          <select
            value={e.status}
            disabled={e.status === 'Cancelled'}
            onChange={(ev) => change(e.id, ev.target.value)}
          >
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </>
  );
}