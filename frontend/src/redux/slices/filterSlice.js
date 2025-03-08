import { createSlice } from "@reduxjs/toolkit"

const initialState ={
    title: ''
}

const filterSlice = createSlice({
    name:'filter',
    initialState,
    reducers: {
        setTitleFilter: (state, action) => {
            // return {...state, title: action.payload}
            // в reducer говорилось нельзя менять состояние (можно только вернуть такойже но измененный, его нельзя например удалить). 
            // но тут изменили состояние и не вернули ничего(нет return) все иззи библиотеки Immer оно под капотом создает новый объест, то есть если ты меняешь состояние на самом деле создается новый объект это сделанно для удобства 
            // это работает при использовании createSlice
            state.title = action.payload
        
            // state = {
            //     title: action.payload
            // }
            // return state
            // это тоже самое что и return {...state, title: action.payload}
        },
        resetFilters: (state) => {
            return initialState
        }
    }
});

export  const {setTitleFilter, resetFilters} = filterSlice.actions

export const selectTitleFilter = (state) => state.filter.title

export default filterSlice.reducer 