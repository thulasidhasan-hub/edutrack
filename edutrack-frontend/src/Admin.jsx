import { useEffect, useState } from 'react';
import { api } from './api';
import CourseIcon from './CourseIcon';

const empty = { name: '', price: '', seats: '', category: '', image_url: '' };
const showPrice = (p) => (Number(p) === 0 ? 'Free' : `₹${Number(p).toLocaleString('en-IN')}`);

export default function Admin() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const load = () => api('/courses').then(setCourses).catch((err) => setMessage(err.message));
  useEffect(() => { load(); }, []);

  const reset = () => { setForm(empty); setEditId(null); };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Resize the image to 128px and store it in the form as text
  function useImage(file) {
    if (!file || !file.type.startsWith('image/')) {
      setMessage('Please choose an image file');
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 128 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale) || 128;
      canvas.height = Math.round(img.height * scale) || 128;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      setForm((f) => ({ ...f, image_url: canvas.toDataURL('image/png') }));
      setMessage('');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setMessage('Could not open that image');
    };
    img.src = url;
  }

  function drop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) return useImage(file);
    // Dragging from another website gives only the image link
    const link = e.dataTransfer.getData('text/uri-list');
    if (link) setForm((f) => ({ ...f, image_url: link }));
  }

  async function save(e) {
    e.preventDefault();
    try {
      await api(editId ? `/courses/${editId}` : '/courses', {
        method: editId ? 'PUT' : 'POST',
        body: form,
      });
      setMessage(editId ? 'Course updated' : 'Course added');
      reset();
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function remove(course) {
    if (!window.confirm(`Delete ${course.name}?`)) return;
    try {
      await api(`/courses/${course.id}`, { method: 'DELETE' });
      setMessage('Course deleted');
      reset();
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <>
      <h2>{editId ? 'Edit course' : 'Add course'}</h2>
      {message && <p>{message}</p>}
      <form className="course" onSubmit={save}>
        <input name="name" placeholder="Course name" value={form.name} onChange={change} required />
        <input name="price" type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={change} required />
        <label style={{ flexDirection: 'row', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={form.price !== '' && Number(form.price) === 0}
            onChange={(e) => setForm({ ...form, price: e.target.checked ? '0' : '' })}
          />
          Free course
        </label>
        <input name="seats" type="number" min="0" placeholder="Seats" value={form.seats} onChange={change} required />
        <input name="category" placeholder="Category" value={form.category || ''} onChange={change} />
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={drop}
          style={{ border: '2px dashed #a5a0e8', borderRadius: 12, padding: 16, alignItems: 'center', cursor: 'pointer' }}
        >
          {form.image_url
            ? <img src={form.image_url} alt="preview" width="72" height="72" style={{ objectFit: 'contain' }} />
            : <span>Drag &amp; drop an image here (or click to choose)</span>}
          <input type="file" accept="image/*" hidden onChange={(e) => { useImage(e.target.files[0]); e.target.value = ''; }} />
        </label>
        {form.image_url && (
          <button type="button" onClick={() => setForm({ ...form, image_url: '' })}>Remove image</button>
        )}
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>
      {courses.map((c) => (
        <div className="course" key={c.id}>
          <CourseIcon course={c} />
          <strong>{c.name}</strong>
          <span>{showPrice(c.price)} | {c.seats} seats</span>
          <button onClick={() => { setEditId(c.id); setForm(c); }}>Edit</button>
          <button onClick={() => remove(c)}>Delete</button>
        </div>
      ))}
    </>
  );
}