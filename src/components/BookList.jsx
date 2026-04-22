import BookCard from "./BookCard";

function BookList({ books, onEdit, onDelete }) {
  return (
    <>
      {books.map(book => (
        <BookCard
          key={book._id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}

export default BookList;