import "./App.css";
import Loader from "./loader/loader";
import { useEffect, useState } from "react";
import { api } from "../api";
import Book from "./books/book";

export type TBook = {
  id: number;
  title: string;
  author?: string;
}

export const fetchRandomBook = async () => {
  const response = await api.get(`/api/books/random`);
  return response.data;
};

export const fetchBooks = async (count: number) => {
  const response = await api.get(`/api/books?limit=${count}`);
  return response.data;
};


function App() {
  const [book, setBook] = useState<TBook>();

  useEffect(() => {
    fetchRandomBook().then(setBook);
  }, []);

  if (!book) return <Loader />;
  return (
    <main className="w-full max-w-2xl py-16 mx-auto">
      <Book title={book.title} author={book.author} />
    </main>
  );
}

export default App;
