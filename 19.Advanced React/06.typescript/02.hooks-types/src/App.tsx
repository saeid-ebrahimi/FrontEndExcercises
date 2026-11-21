import "./App.css";
import Loader from "./components/02.stateWithoutInitialState/loader/loader";
import { useEffect, useState } from "react";
import { api } from "./components/api";
import Book from "./components/02.stateWithoutInitialState/books/book";

export type TBook = {
  id: number;
  title: string;
  author?: string;
}

export const fetchRandomBook = async () => {
  const response = await api.get(`/api/books/random`);
  return response.data;
};

export const fetchBook = async (count: number) => {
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
