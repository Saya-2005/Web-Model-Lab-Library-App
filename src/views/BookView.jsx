import { useEffect, useState } from "react";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function BookView() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  const fetchBooks = () => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => setBooks(data));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = (form) => {
    if (editBook) {
      fetch(`http://localhost:5000/api/books/${editBook._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      }).then(() => {
        setEditBook(null);
        fetchBooks();
      });
    } else {
      fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      }).then(fetchBooks);
    }
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/books/${id}`, {
      method: "DELETE"
    }).then(fetchBooks);
  };

  return (
    <div className="container">
      <h1>Library Management</h1>

      <BookForm onSubmit={handleSubmit} editBook={editBook} />

      <BookList
        books={books}
        onEdit={setEditBook}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default BookView;