import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <NavLink to="/">
        <img
          src="https://thumbs.dreamstime.com/b/old-book-flying-letters-magic-light-background-bookshelf-library-ancient-books-as-symbol-knowledge-history-218640948.jpg"
          alt="logo"
          className="logo"
        />
      </NavLink>

      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/AddBookForm">Add Book</NavLink>
        <NavLink to="/ViewBook">View Books</NavLink>
        <NavLink to="/About">About</NavLink>
        <NavLink to="/ContactUs">Contact</NavLink>
        <NavLink to="/AdminDashboard">AdminDashboard</NavLink>
      </div>
    </header>
  );
};

export default Header;
