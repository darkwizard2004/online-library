import { useLocation, Link } from "react-router-dom";

function NotFound() {
  const location = useLocation();

  return (
    <div className="notFound">
      <h2>Page Not Found</h2>
      <p>{location.pathname}</p>
      <Link to="/">Go Home</Link>
    </div>
  );
}

export default NotFound;
