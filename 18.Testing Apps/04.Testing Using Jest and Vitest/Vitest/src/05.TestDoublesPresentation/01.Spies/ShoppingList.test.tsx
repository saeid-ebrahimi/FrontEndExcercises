import { render, screen, within } from "@testing-library/react";
import { ShoppingList } from "./ShoppingList";
import userEvent from "@testing-library/user-event";

describe("Shopping list test suite", () => {
    const groceriesWithDuplicates = ['Onions', 'Ham', 'Ham'];

    it("should select ingredients", async () => {
        const someFunction = (item: string) => {
            console.log(`Selected Item is ${item}`);
        };

        const someFunctionWrapper = {
            function: someFunction
        }
        const someFunctionSpy = vi.spyOn(someFunctionWrapper, "function");

        render(<ShoppingList
            groceries={groceriesWithDuplicates}
            selectItem={someFunction}
        />);

        const user = userEvent.setup();
        const shoppingList = screen.getByRole("list");
        expect(shoppingList).toBeInTheDocument();
        const ingredientItems = within(shoppingList).getAllByRole("listitem");
        expect(ingredientItems).toHaveLength(3);
        const onionIngredient = ingredientItems[0];
        await user.click(onionIngredient)
        expect(someFunctionSpy).toHaveBeenCalledOnce()
        expect(someFunctionSpy).toHaveBeenCalledWith("Onions")

    })
})