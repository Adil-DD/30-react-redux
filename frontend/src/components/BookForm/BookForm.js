import {useState} from 'react';
// import {useDispath} from 'react-redux'
import { useDispatch } from 'react-redux';
import { addBook } from '../../redux/books/actionCreators';
import './BookForm.css';

const BookForm = () =>{
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const dispath = useDispatch()

    const heandleSubmit = (e) => {
        e.preventDefault()

        if(title && author){
            const book = {
                title: title,
                author: author, 
            }
            console.log(addBook(book))
            dispath(addBook(book))
            setTitle('')
            setAuthor('')
        }
    }

    return (
        <div className="app-block book-form">
            <h2>Add a New Book</h2>
            <form onSubmit={heandleSubmit}>
                <div>
                    <label htmlFor="title">Title:</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)}/>
                </div>
                <div>
                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)}/>
                </div>
                <button type="submit">Add Book</button>
            </form>
        </div>
    )
}

export default BookForm;
