import { useNavigate } from "react-router-dom";


const BookCard = ({ book }) => {
  const navigate = useNavigate();
  return (
    <div className="bookCard" onClick={() => navigate(`/books/${book.title}`)}>
      <img src={book.imageLink} alt={book.title} />
      <h3>{book.title}</h3>
    </div>
  );
};

export default BookCard;
