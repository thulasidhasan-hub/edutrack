import { useEffect, useState } from 'react';
import { api } from './api';
import CourseIcon from './CourseIcon';

export default function MyCourses() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState('');
  const [courses, setCourses] = useState([]);

  const load = () =>
    api('/enrollments')
      .then((rows) => Promise.all(rows.map((row) => api(`/enrollments/${row.id}`))))
      .then((all) => setList(all.filter((e) => e.status !== 'Cancelled')))
      .catch((err) => setMessage(err.message));

  useEffect(() => {
    load();
    api('/courses').then(setCourses).catch((err) => setMessage(err.message));
  }, []);

  async function remove(enrollmentId, item) {
    if (!window.confirm(`Remove ${item.course_name}?`)) return;
    try {
      await api(`/enrollments/${enrollmentId}/courses/${item.course_id}`, { method: 'DELETE' });
      setMessage('Course removed');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <>
      <h2>My Courses</h2>
      {message && <p>{message}</p>}
      {list.length === 0 && <p>No enrollments yet</p>}
      {list.flatMap((e) =>
        e.items.map((item) => (
          <div className="course" key={`${e.id}-${item.course_id}`}>
            <CourseIcon course={courses.find((c) => c.id === item.course_id) || { name: item.course_name }} />
            <strong>{item.course_name}</strong>
            <span>
              Status: {e.status} | {Number(item.price) === 0 ? 'Free' : `₹${Number(item.price).toLocaleString('en-IN')}`}
            </span>
            <button onClick={() => remove(e.id, item)}>Remove</button>
          </div>
        ))
      )}
    </>
  );
}