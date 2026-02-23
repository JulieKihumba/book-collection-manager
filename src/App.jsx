import React, { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import bookService from "./services/books";
import Books from "./components/Books";

const App = () => {
  const [books, setBooks] = useState([]);
  //getting data
  useEffect(() => {
    bookService.getAll().then((initialBooks) => setBooks(initialBooks));
  }, []);
  //creating a new book
  const addBook = (newTitle, newAuthor, newGenre, newYear, newStatus) => {
    //check if book exists
    const bookExists = books.find((b) => b.title === newTitle);

    //actions if book exists
    if (bookExists) {
      if (bookExists.status === newStatus) {
        alert(`${newTitle} is alraedy in the book list with the same status`);
        return;
      }
      if (
        window.confirm(
          `Are you sure you want to change the status of ${newTitle}`,
        )
      ) {
        const changedBook = {
          ...bookExists,
          status: newStatus,
        };

        bookService.update(bookExists.id, changedBook).then((returnedBook) => {
          setBooks(
            books.map((b) => (b.id !== bookExists.id ? b : returnedBook)),
          );
        });
      }
      return;
    }

    const bookObject = {
      title: newTitle,
      author: newAuthor,
      genre: newGenre,
      year: newYear,
      status: newStatus,
    };
    bookService.create(bookObject).then((returnedBook) => {
      setBooks(books.concat(returnedBook));
    });
  };

  const deleteBook = (id) => {
    const book = books.find((b) => b.id === id);

    if (window.confirm(`Are you sure you want to delete ${book.title}`)) {
      bookService.remove(id).then(() => {
        setBooks(books.filter((b) => b.id !== id));
      });
    }
  };
  return (
    <div>
      <h1>PERSONAL BOOK COLLECTION MANAGER</h1>
      <h2>Add book:</h2>
      <BookForm addBook={addBook} />
      <h2>Books:</h2>
      <Books books={books} deleteBook={deleteBook} />
    </div>
  );
};

export default App;
