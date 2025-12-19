import { useParams, useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import "./../Styles/Home.css";

const BookDetails = () => {
  const { BookId } = useParams();
  const { data } = useOutletContext();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const loadBook = async () => {
      // DEBUG: Log search parameters
      console.log("BookDetails - Searching for book ID:", BookId);
      
      // First check localStorage
      const addedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
      
      // DEBUG: Log localStorage books
      console.log("BookDetails - LocalStorage books:", addedBooks);
      
      // Check if BookId is a number (frontend id) or string (backend _id)
      const foundInLocal = addedBooks.find(
        (b) => b.id === parseInt(BookId) || b._id === BookId
      );
      
      if (foundInLocal) {
        console.log("BookDetails - Found in localStorage:", foundInLocal);
        setBook(foundInLocal);
        return;
      }
      
      // If not in localStorage, try to fetch from backend
      try {
        console.log("BookDetails - Not in localStorage, trying backend...");
        
        const response = await fetch(`http://localhost:5000/api/v1/books/${BookId}`);
        if (response.ok) {
          const result = await response.json();
          console.log("BookDetails - Found in backend:", result.data.book);
          setBook(result.data.book);
          return;
        } else {
          console.log("BookDetails - Not found in backend, status:", response.status);
        }
      } catch (error) {
        console.log("BookDetails - Backend fetch error:", error);
      }
      
      // Finally check in data from App.js
      console.log("BookDetails - Checking data from App.js:", data);
      
      const foundInData = data.find(
        (b) => b.id === parseInt(BookId) || b._id === BookId
      );
      
      if (foundInData) {
        console.log("BookDetails - Found in App.js data:", foundInData);
        setBook(foundInData);
      } else {
        console.log("BookDetails - Book not found anywhere");
        setBook(null);
      }
    };
    
    loadBook();
  }, [BookId, data]);

  if (!book) return <h2>Book not found</h2>;

  return (
    <div className="book-details-container">
      <h1>{book.title}</h1>
      <img src={book.cover} alt={book.title} className="book-cover" />

      <div className="book-info">
        <p><b>Author:</b> {book.author}</p>
        <p><b>Language:</b> {Array.isArray(book.language) ? book.language.join(", ") : book.language}</p>
        <p><b>Pages:</b> {book.pages}</p>
        <p><b>Year:</b> {book.year}</p>
        <p><b>Book ID:</b> {book._id || book.id}</p>
      </div>
    </div>
  );
};

export default BookDetails;