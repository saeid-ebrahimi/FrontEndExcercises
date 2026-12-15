import { render, screen } from "@testing-library/react"
import { ShoppingList2 } from "./ShoppingList2"

describe("Shopping list 2 test suite", () => {
    it("show error message paragraph on duplicates in list", () => {
        const groceriesWithDuplicates = ['Onions', 'Ham', 'Ham']
        render(<ShoppingList2
            groceries={groceriesWithDuplicates}
            selectItem={() => { }}
        />)
        const errorMessage = screen.getByRole("paragraph");
        expect(errorMessage).toHaveTextContent(/duplicate/)
    })
})