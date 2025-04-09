import { createSlice } from "@reduxjs/toolkit"
import createBookWithID from "../../utils/createBookWithID";
import axios from "axios"

const initialState = []

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        addBook: (state, action ) => {
            // return [...state, action.payload] до того как была библиотека Immer
            state.push(action.payload)
        },
        deleteBook: (state, action) => {
            return state.filter((book) =>(book.id !== action.payload));
            // const index = state.findIndex((book) => book.id === action.payload)
            // if (index !== -1) {
            //     state.splice(index, 1)
            // }
        },
        toggleFavorite: (state, action) => {
            state.forEach((book) => {
                if (book.id === action.payload) {
                    book.isFavorite = !book.isFavorite
                }
            })

            // return state.map((book) =>
            //     book.id === action.payload
            //         ? {...book, isFavorite: !book.isFavorite}
            //         :book
            // )
        },
    }
})
export const thunkFunction = async (dispath, getState) => {
    try {
      const res = await axios.get('http://localhost:4000/random-book')
      if (res?.data?.title && res?.data?.author) {
        dispath(addBook(createBookWithID(res.data,'API')))
      }
    } catch (error) {
      console.log('Error fetching random book', error)
    }
}


export const { addBook, deleteBook, toggleFavorite} = booksSlice.actions

export const selectBooks = (state) => state.books

export default booksSlice.reducer