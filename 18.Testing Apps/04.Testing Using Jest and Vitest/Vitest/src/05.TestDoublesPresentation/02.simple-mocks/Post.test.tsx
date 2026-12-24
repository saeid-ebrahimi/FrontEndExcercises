import { act, render, screen, within } from "@testing-library/react"
import { Post } from "./Post1"
import type { TPost } from "./type"

vi.mock("./DataService.ts", () => ({
    getCommentForPost: () => {
        console.log("Calling getCommentsForPost mock");
        return [{
            content: "Cool1"
        },
        {
            content: "Cool2"
        }]
    }
}))

describe("Post Test Suite With Mock", () => {

    const samplePost: Omit<TPost, "likesBy"> = {
        id: "2323",
        content: "This is Test content",
        user: "Test User",
    };

    it("should load initial comments", async () => {
        await act(async () => {
            render(
                <Post {...samplePost} />
            );
        })
        const commentContainer = screen.getByTestId("post-comment-container");
        console.log(commentContainer);

        const comments = within(commentContainer).getAllByRole("paragraph");
        expect(comments.length).toBe(2);
        expect(comments[0]).toHaveTextContent("Cool1");
        expect(comments[1]).toHaveTextContent("Cool2")
    })
})