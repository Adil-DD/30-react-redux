import { configureStore} from '@reduxjs/toolkit'
import bookReducer from './slices/booksSlice';
import filterSlice from './slices/filterSlice';

const store = configureStore({
    reducer:{
        books: bookReducer,
        filter: filterSlice,
    },
})

export default store;