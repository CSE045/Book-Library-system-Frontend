import { Outlet } from "react-router-dom";
import "./App.css";
import Header from "./Common/Header";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchBooksData = async () => {
      try {
        // Try to fetch from backend
        const backendResponse = await fetch("http://localhost:5000/api/v1/books");
        
        if (backendResponse.ok) {
          const result = await backendResponse.json();
          // Backend returns: { status: "success", data: { books: [...] } }
          
          // DEBUG: Log backend data
          console.log("Backend books data:", result.data.books);
          
          setData(result.data.books);
          console.log("Books loaded from backend");
        } else {
          // Fallback to JSON file if backend fails
          console.log("Backend not available, using local JSON");
          const response = await fetch("/Books.json");
          const da = await response.json();
          setData(da);
        }
      } catch (err) {
        console.error("Error:", err);
        // Try local JSON as last resort
        try {
          const response = await fetch("/Books.json");
          const da = await response.json();
          setData(da);
        } catch {
          setData([]);
        }
      }
    };
    fetchBooksData();
  }, []);

  return (
    <div className="App">
      <Header />
      <Outlet context={{ data }} />
    </div>
  );
}

export default App;