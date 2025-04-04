import { useSelector, useDispatch } from "react-redux";
import { BsBookmarkStarFill, BsBookmarkStar } from "react-icons/bs";
import {
  deleteBook,
  toggleFavorite,
  selectBooks,
} from "../../redux/slices/booksSlice";
import {
  selectTitleFilter,
  selectAuthorFilter,
  selectOnlyFavorite,
} from "../../redux/slices/filterSlice";
import "./BookList.css";

const BookList = () => {
  const books = useSelector(selectBooks);
  const titleFilter = useSelector(selectTitleFilter);
  const authorFilter = useSelector(selectAuthorFilter);
  const onlyFavoriteFilter = useSelector(selectOnlyFavorite);
  const dispath = useDispatch();

  const handleDeletBook = (id) => {
    dispath(deleteBook(id));
  };

  const heandleToggleFavorite = (id) => {
    dispath(toggleFavorite(id));
  };

  const rilteredBook = books.filter((book) => {
    const machesTitle = book.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const machesAuthor = book.author
      .toLowerCase()
      .includes(authorFilter.toLowerCase());
    const machesFavorite = onlyFavoriteFilter ? book.isFavorite : true;
    return machesTitle && machesAuthor && machesFavorite;
  });

  const highlightMatch = (text, filter) => {
    if (!filter) return text;

    const regex = new RegExp(`(${filter})`, "gi");

    return text.split(regex).map((substring, i) => {
      if (substring.toLowerCase() == filter.toLowerCase()) {
        return (
          <span key={i} className="highlight">
            {substring}
          </span>
        );
      }
      return substring;
    });
  };

  return (
    <div className="app-block book-list">
      <h2>Book List</h2>
      {books.length === 0 ? (
        <p>NO books available</p>
      ) : (
        <ul>
          {rilteredBook.map((book, i) => {
            return (
              <li key={book.id}>
                <div className="book-info">
                  {++i}. {highlightMatch(book.title, titleFilter)} by{" "}
                  <strong>{highlightMatch(book.author, authorFilter)}</strong>{''}
                  ({book.source})
                </div>
                <div className="book-actions">
                  <span onClick={() => heandleToggleFavorite(book.id)}>
                    {book.isFavorite ? (
                      <BsBookmarkStarFill className="star-icon" />
                    ) : (
                      <BsBookmarkStar className="star-icon" />
                    )}
                  </span>

                  <button onClick={() => handleDeletBook(book.id)}>
                    Delite
                  </button>
                  {/* зачем тут колбек функция */}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default BookList;
