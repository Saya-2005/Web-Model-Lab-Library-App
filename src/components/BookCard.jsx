function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="card">
      <p><b>Name:</b> {book.name}</p>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Price:</b> ₹{book.price}</p>
      <button  class="edit-btn" onClick={() => onEdit(book)}>Edit</button>
      <button class="delete-btn" onClick={() => onDelete(book._id)}>Delete</button>
    </div>
  );
}

export default BookCard;