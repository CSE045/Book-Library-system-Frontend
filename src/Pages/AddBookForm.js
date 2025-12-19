import "./../Styles/forms.css";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

const categories = [
  "Fiction",
  "Non-Fiction",
  "Technology",
  "Education",
  "Novels",
];

const AddBookForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editBook = location.state; // book data if editing

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (editBook) {
      reset({
        ...editBook,
        language: Array.isArray(editBook.language) ? editBook.language.join(", ") : editBook.language,
      });
    }
  }, [editBook, reset]);

  const onSubmitHandler = async (fdata) => {
    // Format language field
    fdata.language = fdata.language.split(",").map((e) => e.trim());
    
    // DEBUG: Log form data
    console.log("Form data being saved:", fdata);
    
    const storedBooks = JSON.parse(localStorage.getItem("addedBooks")) || [];
    let updatedBooks;

    if (editBook) {
      // DEBUG: Log editing book
      console.log("Editing book:", editBook);
      
      // Update in localStorage
      updatedBooks = storedBooks.map((book) =>
        book.id === editBook.id ? { ...fdata, id: editBook.id } : book
      );
    } else {
      // Add to localStorage
      fdata.id = Date.now();
      updatedBooks = [...storedBooks, fdata];
    }

    localStorage.setItem("addedBooks", JSON.stringify(updatedBooks));
    
    // ALSO SEND TO BACKEND
    try {
      if (editBook) {
        // If editing, check if it has _id (from backend) or id (from localStorage)
        const bookId = editBook._id || editBook.id;
        
        // DEBUG: Log backend update
        console.log("Updating book in backend with ID:", bookId);
        
        const response = await fetch(`http://localhost:5000/api/v1/books/${bookId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(fdata),
        });
        
        // DEBUG: Log response
        console.log("Backend update response status:", response.status);
        const result = await response.json();
        console.log("Backend update response data:", result);
        
      } else {
        // DEBUG: Log backend create
        console.log("Creating new book in backend");
        
        const response = await fetch("http://localhost:5000/api/v1/books", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(fdata),
        });
        
        // DEBUG: Log response
        console.log("Backend create response status:", response.status);
        const result = await response.json();
        console.log("Backend create response data:", result);
      }
    } catch (error) {
      // DEBUG: Log error
      console.log("Backend save failed:", error);
    }
    
    alert(editBook ? "Book updated successfully" : "Book added successfully");
    navigate("/ViewBook");
  };

  return (
    <div className="forms">
      <h1>{editBook ? "Edit Book" : "Add Book"}</h1>

      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <label>Title</label>
        <input {...register("title", { required: true })} />

        <label>Author</label>
        <input {...register("author", { required: true })} />

        <label>Language</label>
        <input {...register("language", { required: true })}  />

        <label>Pages</label>
        <input type="number" {...register("pages")} />

        <label>Year</label>
        <input type="number" {...register("year")} />

        <label>Cover URL</label>
        <input {...register("cover")} />

        <label>Category</label>
        <select {...register("category", { required: true })}>
          <option value="">Select Category</option>
          {categories.map((el) => (
            <option key={el} value={el}>
              {el}
            </option>
          ))}
        </select>

        <button type="submit">{editBook ? "Update Book" : "Add Book"}</button>
      </form>
    </div>
  );
};

export default AddBookForm;