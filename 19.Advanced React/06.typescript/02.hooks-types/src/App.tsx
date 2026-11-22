import "./App.css";
import Loader from "./components/02.stateWithoutInitialState/loader/loader";
import { useState } from "react";
import { api } from "./components/api";
import Books from "./components/04.refactoringPassingStatesAndEvents/books/books";
import Book from "./components/04.refactoringPassingStatesAndEvents/books/book";


export type TBook = {
  id: number;
  title: string;
  author?: string;
}

export const fetchBooks = async (count: number) => {
  const response = await api.get(`/api/books?limit=${count}`);
  return response.data;
};


function App() {
  const [books, setBooks] = useState<TBook[]>();

  return (
    <main className="w-full max-w-2xl py-16 mx-auto">
      <Books setBooks={setBooks} >
        {books?.map(book => <Book title={book.title} author={book.author} key={book.id} />)}
      </Books>
    </main>
  );
}

export default App;
