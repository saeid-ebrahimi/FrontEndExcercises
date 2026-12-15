import { render } from "@testing-library/react";
import { ShoppingList1 } from "./ShoppingList1";

describe("Shopping list test suite", () => {
    const groceriesWithDuplicates = ['Onions', 'Ham', 'Ham'];
    it("throw error on duplicate in list", () => {
        expect(() => {
            render(<ShoppingList1
                groceries={groceriesWithDuplicates}
                selectItem={() => { }}
            />)
        }).toThrow("Duplicate items found in groceries array")
    })

    it("throw error on duplicate in list - generic message", () => {
        expect(() => {
            render(
                <ShoppingList1
                    groceries={groceriesWithDuplicates}
                    selectItem={() => { }}
                />
            )
        }).toThrow(/Duplicate/)
    })
})