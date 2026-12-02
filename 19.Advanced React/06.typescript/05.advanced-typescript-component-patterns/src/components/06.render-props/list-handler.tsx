import { ReactNode } from "react";
import { Book } from "./display-books"

type ListHandlerProps = {
    items: Book[];
    renderItem: (book: Book, index: number) => ReactNode;
    keyExtractor: (book: Book) => number | string;
}
export const ListHandler = (props: ListHandlerProps) => {
    const { items, keyExtractor, renderItem } = props;
    return <div>
        {items.map((item, index) => {
            return <div key={keyExtractor(item)}>{renderItem(item, index)}</div>
        })}
    </div>
}