import { act, render, screen, within } from "@testing-library/react"
import { Post } from "./Post"
import * as DataService from "./DataService"

describe("Post Test Suite With Mock", () => {

    const samplePost = {
        id: "2323",
        content: "This is Test content",
        user: "Test User",
        comments: [{
            content: "Cool1"
        },
        {
            content: "Cool2"
        }]
    };
    it("should load initial comments", async () => {

        const getCommentsForPostSpy = vi.spyOn(DataService, "getCommentForPost");
        getCommentsForPostSpy.mockResolvedValueOnce(samplePost.comments);

        await act(async () => {
            render(<Post
                user={samplePost.user}
                content={samplePost.content}
                id={samplePost.id}
            />)
        });

        const commentContainer = screen.getByTestId("post-comment-container");
        const comments = within(commentContainer).getAllByRole("paragraph");
        expect(comments.length).toBe(2);
        expect(comments[0]).toHaveTextContent(samplePost.comments[0].content);
        expect(comments[1]).toHaveTextContent(samplePost.comments[1].content);

        expect(getCommentsForPostSpy).toHaveBeenCalledTimes(1);
        expect(getCommentsForPostSpy).toHaveBeenCalledWith(samplePost.id);
    })
})