import { Dispatch, PropsWithChildren, SetStateAction, useState } from "react";
import "./books.css";
import { fetchBooks, TBook } from "../../../App";


export interface IBooksProps {
  setBooks: Dispatch<SetStateAction<TBook[] | undefined>>
}

export const Books = ({ children, setBooks }: PropsWithChildren<IBooksProps>) => {
  const [count, setCount] = useState<number>(10)
  return (
    <section className="book-list">
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          const books = await fetchBooks(count);
          setBooks(books)
        }}
      >
        <label htmlFor="number-of-books-to-load" className="book-form-label">
          Number of Books to Load
        </label>
        <div className="flex">
          <input
            id="number-of-books-to-load"
            className="book-input w-full"
            type="number"
            min="0"
            max="20"
            value={count}
            onChange={(event) => {
              const value = event.target.valueAsNumber
              setCount(value)
            }}
          />
          <button type="submit" className="book-button">
            Load Books
          </button>
        </div>
      </form>
      <div className="book-grid">{children}</div>
    </section>
  );
};

export default Books;
