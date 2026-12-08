import { First } from "./First"
import { render, screen } from "@testing-library/react";

describe('First tests', () => {
    it("should render component", () => {
        render(<First />)

        const heading = screen.getByRole('heading');

        expect(heading).toBeInTheDocument();
    })
})