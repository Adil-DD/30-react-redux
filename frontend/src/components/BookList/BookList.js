import { useSelector, useDispatch} from 'react-redux';
import {deleteBook} from '../../redux/books/actionCreators';
import './BookList.css'

const BookList = () =>{
    const books = useSelector((state) => state.books)
    const dispath = useDispatch()

    const handleDeletBook = (id) =>{
        dispath(deleteBook(id))
    }
    return (
        <div className="app-block book-list">
            <h2>Book List</h2>
            {books.length === 0 ? (
                <p>NO books available</p>
            ) : (
                <ul>
                    {books.map((book, i) =>{
                     return (
                        <li key={book.id}>
                            <div className="book-info">
                                {++i}. {book.title} by <strong>{book.author}</strong> 
                            </div>
                            <div className="book-actions">
                                <button onClick={() => handleDeletBook(book.id)}>Delite</button>
                                {/* зачем тут колбек функция */}
                            </div>
                        </li>
                    );
                    })}
                </ul>
            )}
        </div>
    )
}

export default BookList;