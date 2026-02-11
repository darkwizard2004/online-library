import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

function BrowseBooks() {
  const { category } = useParams();
  const books = useSelector((state) => state.books);
  const [searchText, setSearchText] = useState("");

  const filteredBooks = books.filter((book) => {
    return (
      (!category || book.category === category) &&
      (book.title.toLowerCase().includes(searchText.toLowerCase()) ||
        book.author.toLowerCase().includes(searchText.toLowerCase()))
    );
  });

  return (
    <div>
      <input
        placeholder="Search book"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {filteredBooks.map((book) => (
        <div key={book.id} className="bookCard">
          <h4>{book.title}</h4>
          <Link to={`/book/${book.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default BrowseBooks;
