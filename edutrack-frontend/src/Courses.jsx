import { useEffect, useState } from 'react';
import { api } from './api';
import CourseIcon from './CourseIcon';

const showPrice = (p) => (Number(p) === 0 ? 'Free' : `₹${Number(p).toLocaleString('en-IN')}`);

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/courses').then(setCourses).catch((err) => setMessage(err.message));
  }, []);

  async function addToCart(id) {
    try {
      const cart = await api('/cart', { method: 'POST', body: { courseId: id } });
      setMessage(`Added to cart. Total: ₹${cart.total}`);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <>
      <h2>Courses</h2>
      {message && <p>{message}</p>}
      {courses.length === 0 && <p>No courses yet</p>}
      {courses.map((c) => (
        <div className="course" key={c.id}>
          <CourseIcon course={c} />
          <strong>{c.name}</strong>
          <span>
            {showPrice(c.price)} | {c.seats} seats left
          </span>
          <button onClick={() => addToCart(c.id)} disabled={c.seats < 1}>
            {c.seats < 1 ? 'Course full' : 'Add to cart'}
          </button>
        </div>
      ))}
    </>
  );
}