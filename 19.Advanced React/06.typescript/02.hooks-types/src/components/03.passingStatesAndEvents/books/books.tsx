import { ChangeEventHandler, FormEventHandler, PropsWithChildren } from "react";
import "./books.css";

export interface IBooksProps {
  count: number;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export const Books = ({ children, count, onSubmit, onChange }: PropsWithChildren<IBooksProps>) => {
  return (
    <section className="book-list">
      <form
        onSubmit={onSubmit}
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
            onChange={onChange}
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
