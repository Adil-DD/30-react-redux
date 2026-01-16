import BookForm from './components/BookForm/BookForm.js';
import BookList from './components/BookList/BookList.js';
import Filter from './components/Filter/Filter';
import Survey from './components/Formbricks/survey.jsx'
import React from "react";
import './App.css';

function App() {

  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Library App</h1>
      </header>
      <header className="app-main">
        <div className="app-left-column">
          <BookForm />
        </div>
        <div className="app-right-column">
          <Filter />
          <BookList />
          <Survey />
        </div>
      </header>
    </div>
  );
}

export default App;