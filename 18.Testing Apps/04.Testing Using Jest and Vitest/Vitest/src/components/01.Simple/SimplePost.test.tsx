import { render, screen, } from "@testing-library/react"
import { SimplePost } from "./SimplePost"
import { SIMPLE_POST } from "../01.1.EnhancedPost/dummy-data"

describe(' Simple Post Suite', () => {
    it('should be rendered in the document - no likes', () => {
        render(<SimplePost
            content={SIMPLE_POST.content}
            user={SIMPLE_POST.userName} />)

        const postContainer = screen.getByTestId('post-container');
        expect(postContainer).toBeInTheDocument();

        const user = 
    })
})