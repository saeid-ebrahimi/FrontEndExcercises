import { ReactNode } from "react";

interface ProductListProps<T> {
  rows: T[];
  renderRow: (row: T) => ReactNode;
};

type Product = {
  id: number
  title: string,
};

export const ProductList = (props: ProductListProps<Product>) => {
  return <ul>{props.rows.map((row) => props.renderRow(row))}</ul>;
};

const products = [
  {
    id: 1,
    title: "product",
  },
];

function App() {
  return (
    <div>
      <ProductList rows={products} renderRow={(row) => <li key={row.id}>{row.title}</li>} />
      <ProductList
        rows={products}
        renderRow={(row) => {
          return <li key={row.id}>{row.title}</li>;
        }}
      ></ProductList>
    </div>
  );
}

export default App;
