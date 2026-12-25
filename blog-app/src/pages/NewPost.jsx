import { useState } from "react";
import { useNavigate } from "react-router-dom";

function validate({ title, body }) {
  const errors = {};
  if (title.trim().length < 3) errors.title = "Title needs at least 3 characters.";
  if (body.trim().length < 10) errors.body = "Post needs at least 10 characters.";
  return errors;
}

export default function NewPost({ onAdd }) {
  const [form, setForm] = useState({ title: "", body: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stops the page reload
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onAdd({ title: form.title.trim(), body: form.body.trim() });
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>New post</h1>
      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="body">Post</label>
      <textarea id="body" name="body" rows="8" value={form.body} onChange={handleChange} />
      {errors.body && <p className="error">{errors.body}</p>}

      <button type="submit">Publish post</button>
    </form>
  );
}
