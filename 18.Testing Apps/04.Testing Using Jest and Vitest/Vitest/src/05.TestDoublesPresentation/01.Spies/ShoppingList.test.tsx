import { render, screen, within } from "@testing-library/react";
import { ShoppingList, type Item } from "./ShoppingList";
import userEvent from "@testing-library/user-event";
import { onItemSelect, onItemSelectWithTime } from "./utils";

describe("Shopping list test suite", () => {
    const groceries = ['Onions', 'Ham', 'cucumber'];

    it("should select ingredients - local spy", async () => {
        const someFunction = (item: Item["text"]) => {
            console.log(`Selected Item is ${item}`);
        };

        const someFunctionWrapper = {
            function: someFunction
        }
        const someFunctionSpy = vi.spyOn(someFunctionWrapper, "function");

        render(<ShoppingList
            groceries={groceries}
            selectItem={someFunctionWrapper.function}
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

    });

    it("should select ingredients - external spy", async () => {

        const onItemSelectWrapper = {
            function: onItemSelect
        }
        const onItemSelectSpy = vi.spyOn(onItemSelectWrapper, "function");

        render(<ShoppingList
            groceries={groceries}
            selectItem={onItemSelectWrapper.function}
        />);

        const user = userEvent.setup();
        const shoppingList = screen.getByRole("list");
        expect(shoppingList).toBeInTheDocument();
        const ingredientItems = within(shoppingList).getAllByRole("listitem");
        expect(ingredientItems).toHaveLength(3);
        const onionIngredient = ingredientItems[0];
        await user.click(onionIngredient)
        expect(onItemSelectSpy).toHaveBeenCalledOnce()
        expect(onItemSelectSpy).toHaveBeenCalledWith("Onions")

    });

    it("should select ingredients - external spy and Date spy", async () => {
        const onItemSelectWrapper = {
            function: onItemSelectWithTime
        }
        const onItemSelectSpy = vi.spyOn(onItemSelectWrapper, "function");
        const dateSpy = vi.spyOn(Date, "now");

        render(<ShoppingList
            groceries={groceries}
            selectItem={onItemSelectWrapper.function}
        />);

        const user = userEvent.setup();

        const shoppingList = screen.getByRole("list");
        expect(shoppingList).toBeInTheDocument();
        const listItems = within(shoppingList).getAllByRole("listitem");
        expect(listItems).toHaveLength(3);
        const firstIngredient = listItems[0];
        await user.click(firstIngredient);
        expect(onItemSelectSpy).toHaveBeenCalledOnce();
        expect(onItemSelectSpy).toHaveBeenCalledWith(firstIngredient.textContent)
        // toHaveBeenCalledOnce won't works on built-in functions
        expect(dateSpy).toHaveBeenCalled()
    });
})