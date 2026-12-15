import { render, screen, within } from "@testing-library/react"
import { PostWithComments } from "./PostWithComments";
import userEvent from '@testing-library/user-event';

describe("post with comments component suite", () => {
    describe("User interaction", () => {
        const someUserName = 'Alex';
        const someContent = "AI can replace us?"

        beforeEach(() => {
            // arrange
            render(
                <PostWithComments content={someContent} user={someUserName} />
            );
        });

        it("test render properly", () => {
            const commentInput = screen.getByTestId("comment-input");
            const commentButton = within(screen.getByTestId("comment-container")).getByRole("button");
            const commentContainer = screen.getByTestId("post-comment-container");

            expect(commentInput).toBeInTheDocument()
            expect(commentButton).toBeInTheDocument();
            expect(commentContainer).toBeInTheDocument();
        })

        it("user can type comment", async () => {
            // arrange
            const user = userEvent.setup();
            const commentInput = screen.getByTestId("comment-input");

            // act
            const commentContent1 = "Probably it can!";
            await user.type(commentInput, commentContent1);

            //assert
            expect(commentInput).toHaveValue(commentContent1);
        });

        it("input cleared after submit", async () => {
            // arrange
            const user = userEvent.setup();
            const commentInput = screen.getByTestId("comment-input");
            const commentButton = within(screen.getByTestId("comment-container")).getByRole("button");

            // act
            const commentContent = "No it wouldn't"
            await user.type(commentInput, commentContent);
            await user.click(commentButton);

            //assert
            expect(commentInput).toHaveValue("")

        })

        it("add comment to the post comment container", async () => {
            //assert
            const user = userEvent.setup();
            const commentInput = screen.getByTestId("comment-input");
            const commentButton = within(screen.getByTestId("comment-container")).getByRole("button");
            const commentContainer = screen.getByTestId("post-comment-container");

            // act
            const commentContent1 = "Probably it can!";
            await user.type(commentInput, commentContent1);
            await user.click(commentButton);
            const commentContent2 = "No it wouldn't";
            await user.type(commentInput, commentContent2);
            await user.click(commentButton);

            //assert 
            expect(commentInput).toHaveValue("");
            const comments = within(commentContainer).getAllByRole("paragraph");
            expect(comments).toHaveLength(2);
            expect(comments[0]).toHaveTextContent(commentContent1);
            expect(comments[1]).toHaveTextContent(commentContent2);
        })
    })
})