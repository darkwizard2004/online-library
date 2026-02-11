import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Welcome to Online Library</h2>

      <h3>Categories</h3>
      <ul>
        <li><Link to="/books/Fiction">Fiction</Link></li>
        <li><Link to="/books/Non-Fiction">Non-Fiction</Link></li>
        <li><Link to="/books/Sci-Fi">Sci-Fi</Link></li>
      </ul>

      <h3>Popular Books</h3>
      <p>Dune, Atomic Habits</p>
    </div>
  );
}

export default Home;
