import { useOutletContext, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./../Styles/Home.css";

const Home = () => {
  const { data } = useOutletContext();
  const navigate = useNavigate();
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch recent books from backend + localStorage
  useEffect(() => {
    const fetchRecentBooks = async () => {
      setLoading(true);
      try {
        // 1. First, try to get books from backend
        const backendResponse = await fetch("http://localhost:5000/api/v1/books");
        let allBooks = [];

        if (backendResponse.ok) {
          const result = await backendResponse.json();
          const backendBooks = result.data.books;
          
          // 2. Get books from localStorage
          const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
          
          // 3. Combine both sources, removing duplicates
          // Backend books might have _id, localStorage books have id
          allBooks = [...backendBooks, ...addedBooks];
          
          // 4. Remove duplicates (if same book exists in both)
          const uniqueBooks = [];
          const seenIds = new Set();
          
          allBooks.forEach(book => {
            const bookId = book._id || book.id;
            if (!seenIds.has(bookId)) {
              seenIds.add(bookId);
              uniqueBooks.push(book);
            }
          });
          
          // 5. Get most recent 6 books (sorted by id/_id, assuming newer = higher id)
          const recent = uniqueBooks
            .sort((a, b) => {
              const idA = a._id || a.id;
              const idB = b._id || b.id;
              return idB > idA ? 1 : -1;
            })
            .slice(0, 6);
          
          setRecentBooks(recent);
        } else {
          // Fallback to data from App.js + localStorage
          const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
          const allBooks = [...data, ...addedBooks];
          const recent = allBooks.slice(-6).reverse();
          setRecentBooks(recent);
        }
      } catch (error) {
        console.error("Error fetching recent books:", error);
        // Fallback
        const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
        const allBooks = [...data, ...addedBooks];
        const recent = allBooks.slice(-6).reverse();
        setRecentBooks(recent);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentBooks();
  }, [data]);

  // Categories 
  const categories = [
    { id: 1, name: "Fiction", img: "https://images.pexels.com/photos/164695/pexels-photo-164695.jpeg" },
    { id: 2, name: "Non-Fiction", img: "https://images.pexels.com/photos/261909/pexels-photo-261909.jpeg" },
    { id: 3, name: "Technology", img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg" },
    { id: 4, name: "Education", img: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg" },
    { id: 5, name: "Novels", img: "https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg" },
  ];

  // Handle broken images
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/200x250?text=Book+Cover";
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Book Library</h1>
          <p>Discover {recentBooks.length > 0 ? recentBooks.length * 4 + "+" : "hundreds of"} amazing books in our collection</p>
          <button onClick={() => navigate("/ViewBook")}>Explore All Books</button>
        </div>
      </section>

      {/* About Brand */}
      <section className="about-brand">
        <h2>Your Digital Book Library</h2>
        <p>
          Access your personal book collection anytime, anywhere. Our platform combines 
          cloud storage with local access for the best reading experience.
        </p>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Browse by Category</h2>
        <div className="category-grid">
          {categories.map(el => (
            <div
              key={el.id}
              className="category-card"
              onClick={() => navigate("/ViewBook")}
            >
              <img src={el.img} alt={el.name} />
              <h3>{el.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Added Books */}
      <section className="recent-books">
        <h2>Recently Added Books</h2>
        
        {loading ? (
          <div className="loading">Loading recent books...</div>
        ) : recentBooks.length > 0 ? (
          <div className="cardContainer">
            {recentBooks.map(book => (
              <div
                key={book._id || book.id}
                className="bookCard"
                onClick={() => navigate(`/BookDetails/${book._id || book.id}`)}
              >
                <img 
                  src={book.cover} 
                  alt={book.title}
                  onError={handleImageError}
                />
                <h3>{book.title}</h3>
                <p className="book-author">{book.author}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-books">
            <p>No recent books found. Add your first book!</p>
            <button onClick={() => navigate("/AddBookForm")}>Add New Book</button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;