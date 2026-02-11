import { useDispatch } from "react-redux";
import { addBook } from "../features/books/booksSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function submitBook(e) {
    e.preventDefault();

    if (!title || !author || !category) {
      alert("All fields required");
      return;
    }

    dispatch(
      addBook({
        id: Date.now(),
        title,
        author,
        category,
        description: "New Book",
        rating: 4,
      })
    );

    navigate("/books");
  }

  return (
    <form onSubmit={submitBook}>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Author" onChange={(e) => setAuthor(e.target.value)} />
      <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} />
      <button>Add Book</button>
    </form>
  );
}

export default AddBook;
