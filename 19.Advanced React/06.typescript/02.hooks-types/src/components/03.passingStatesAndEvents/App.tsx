import "./App.css";
import Loader from "./components/02.stateWithoutInitialState/loader/loader";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { api } from "./components/api";
import Book from "./components/02.stateWithoutInitialState/books/book";
import Books from "./components/03.passingStatesAndEvents/books/books";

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
  const [count, setCount] = useState(10);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const books = await fetchBooks(count);
    setBooks(books)
  };

  async function onChange(event: ChangeEvent<HTMLInputElement>) {
    const inputValue = parseInt(event.target.value);
    setCount(isNaN(inputValue) ? 0 : inputValue)
  };

  return (
    <main className="w-full max-w-2xl py-16 mx-auto">
      <Books count={count} onSubmit={onSubmit} onChange={onChange} >
        {books?.map(book => <Book title={book.title} author={book.author} key={book.id} />)}
      </Books>
    </main>
  );
}

export default App;
