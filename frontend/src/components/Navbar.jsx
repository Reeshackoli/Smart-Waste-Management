import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          ♻️ Smart Waste
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Check Item</Link></li>
          <li><Link to="/add">Add Item</Link></li>
          <li><Link to="/items">Items List</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
