import { useEffect, useState } from 'react';
import { api } from './api';
import CourseIcon from './CourseIcon';

const showPrice = (p) => (Number(p) === 0 ? 'Free' : `₹${Number(p).toLocaleString('en-IN')}`);

export default function Cart({ onEnrolled }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [courses, setCourses] = useState([]);

  const show = (err) => setMessage(err.message);

  useEffect(() => {
    api('/cart').then(setCart).catch(show);
    api('/courses').then(setCourses).catch(show);
  }, []);

  const remove = (id) => api(`/cart/${id}`, { method: 'DELETE' }).then(setCart).catch(show);

  async function enroll() {
    setBusy(true);
    try {
      await api('/enrollments', { method: 'POST' });
      onEnrolled();
    } catch (err) {
      show(err);
      setBusy(false);
    }
  }

  return (
    <>
      <h2>Cart</h2>
      {message && <p className="error">{message}</p>}
      {cart.items.length === 0 && <p>Cart is empty</p>}
      {cart.items.map((item) => (
        <div className="course" key={item.courseId}>
          <CourseIcon course={courses.find((c) => c.id === item.courseId) || { name: item.name }} />
          <strong>{item.name}</strong>
          <span>{showPrice(item.price)}</span>
          <button onClick={() => remove(item.courseId)}>Remove</button>
        </div>
      ))}
      {cart.items.length > 0 && (
        <>
          <strong>Total: {showPrice(cart.total)}</strong>
          <button onClick={enroll} disabled={busy}>Enroll now</button>
        </>
      )}
    </>
  );
}