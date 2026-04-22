import { useState, useEffect } from "react";

function BookForm({ onSubmit, editBook }) {
  const [form, setForm] = useState({
    name: "",
    author: "",
    price: "",
  });

  useEffect(() => {
    if (editBook) {
      setForm(editBook);
    }
  }, [editBook]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="form">
      <input
        name="name"
        placeholder="Book Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
      />
      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <button onClick={() => onSubmit(form)}>
        {editBook ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default BookForm;