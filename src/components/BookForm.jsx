import React, { useState } from "react";

const BookForm = ({ addBook }) => {
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [newYear, setNewYear] = useState("");
  const [newStatus, setNewStatus] = useState("unread");

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(newTitle, newAuthor, newGenre, newYear, newStatus);

    setNewTitle("");
    setNewAuthor("");
    setNewGenre("");
    setNewYear("");
    setNewStatus("unread");
  };
  return (
    <div>
      <form>
        <div>
          <label>Book Title:</label>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => {
              setNewTitle(e.target.value);
            }}
            required
          />
        </div>
        <div>
          <label>Author:</label>
          <input
            type="text"
            value={newAuthor}
            onChange={(e) => {
              setNewAuthor(e.target.value);
            }}
            required
          />
        </div>
        <div>
          <label>Genre:</label>
          <input
            type="text"
            value={newGenre}
            onChange={(e) => {
              setNewGenre(e.target.value);
            }}
            required
          />
        </div>
        <div>
          <label>Year:</label>
          <input
            type="text"
            value={newYear}
            onChange={(e) => {
              setNewYear(e.target.value);
            }}
            required
          />
        </div>
        <div>
          <label>Status</label>
          <select
            value={newStatus}
            onChange={(e) => {
              setNewStatus(e.target.value);
            }}
            required
          >
            <option value="unread">unread</option>
            <option value="read">read</option>
          </select>
        </div>
        <button onClick={handleSubmit}>Add</button>
      </form>
    </div>
  );
};

export default BookForm;
