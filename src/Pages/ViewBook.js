import { useOutletContext, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./../Styles/Home.css";

const ViewBook = () => {
  const { data } = useOutletContext();
  const navigate = useNavigate();
  const [allBooks, setAllBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Load books from backend + localStorage
  useEffect(() => {
    const loadBooks = async () => {
      try {
        // Get books from backend
        const backendResponse = await fetch("http://localhost:5000/api/v1/books");
        if (backendResponse.ok) {
          const result = await backendResponse.json();
          const backendBooks = result.data.books;
          
          // DEBUG: Log backend books
          console.log("ViewBook - Backend books:", backendBooks);
          
          // Get books from localStorage
          const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
          
          // DEBUG: Log localStorage books
          console.log("ViewBook - LocalStorage books:", addedBooks);
          
          // Combine both
          const combinedBooks = [...backendBooks, ...addedBooks];
          setAllBooks(combinedBooks);
          
          // DEBUG: Log combined books
          console.log("ViewBook - All combined books:", combinedBooks);
        }
      } catch (error) {
        // DEBUG: Log error
        console.log("ViewBook - Backend failed, using fallback:", error);
        
        // If backend fails, use data from App.js + localStorage
        const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
        setAllBooks([...data, ...addedBooks]);
      }
    };
    
    loadBooks();
  }, [data]);

  // Delete book handler
  const handleDelete = async (id) => {
    // DEBUG: Log delete action
    console.log("Deleting book with ID:", id);
    
    const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
    const updatedBooks = addedBooks.filter((book) => book.id !== id);
    localStorage.setItem("addedBooks", JSON.stringify(updatedBooks));
    
    // Also try to delete from backend if it's a MongoDB _id
    try {
      // Check if this is a MongoDB ID (24 hex characters or contains underscore)
      if (id.toString().length === 24 || id.toString().includes("_")) {
        console.log("Deleting from backend, ID type: MongoDB _id");
        
        const response = await fetch(`http://localhost:5000/api/v1/books/${id}`, {
          method: "DELETE",
        });
        
        // DEBUG: Log backend delete response
        console.log("Backend delete response status:", response.status);
      } else {
        console.log("Deleting from localStorage only, ID type: local id");
      }
    } catch (error) {
      console.log("Couldn't delete from backend:", error);
    }
    
    // Refresh the book list
    const addedBooksAfterDelete = JSON.parse(localStorage.getItem("addedBooks")) || [];
    
    // Try to get fresh data from backend
    try {
      const backendResponse = await fetch("http://localhost:5000/api/v1/books");
      if (backendResponse.ok) {
        const result = await backendResponse.json();
        const backendBooks = result.data.books;
        setAllBooks([...backendBooks, ...addedBooksAfterDelete]);
      }
    } catch (error) {
      // Fallback
      setAllBooks([...data, ...addedBooksAfterDelete]);
    }
  };

  // Filter books based on selected category
  const filteredBooks =
    selectedCategory === "All"
      ? allBooks
      : allBooks.filter((book) => book.category === selectedCategory);
  
  // DEBUG: Log filtered books
  console.log("ViewBook - Filtered books for category", selectedCategory, ":", filteredBooks);

  // Categories list
  const categories = ["All", "Fiction", "Non-Fiction", "Technology", "Education", "Novels"];

  return (
    <div className="home">
      <h1>All Books</h1>

      {/* Category Buttons */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Book Cards */}
      <div className="cardContainer">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div key={book._id || book.id} className="bookCard">
              <img
                src={book.cover}
                alt={book.title}
                onClick={() => navigate(`/BookDetails/${book._id || book.id}`)}
              />
              <h3>{book.title}</h3>
              <div className="cardButtons">
                <button
                  className="editBtn"
                  onClick={() => navigate("/AddBookForm", { state: book })}
                >
                  Edit
                </button>
                <button
                  className="deleteBtn"
                  onClick={() => handleDelete(book._id || book.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="noBooksMessage">No books available in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ViewBook;