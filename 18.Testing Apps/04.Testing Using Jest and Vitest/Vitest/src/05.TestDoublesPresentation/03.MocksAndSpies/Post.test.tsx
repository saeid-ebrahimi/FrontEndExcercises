import { act, render, screen, within } from "@testing-library/react"
import { Post } from "./Post"
import type { TPost } from "./type"
import * as DataService from "./DataService"

describe("Post Test Suite With Mock", () => {

    const samplePost: Omit<TPost, "comments"> = {
        id: "2323",
        content: "This is Test content",
        user: "Test User",
    };

    it("should load initial comments", async () => {

        const getCommentsForPostSpy = vi.spyOn(DataService, "getCommentForPost");
        getCommentsForPostSpy.mockResolvedValueOnce([{
            content: "Cool1"
        },
        {
            content: "Cool2"
        }]);

        await act(async () => {
            render(
                <Post {...samplePost} />
            );
        })
        const commentContainer = screen.getByTestId("post-comment-container");
        const comments = within(commentContainer).getAllByRole("paragraph");
        expect(comments.length).toBe(2);
        expect(comments[0]).toHaveTextContent("Cool1");
        expect(comments[1]).toHaveTextContent("Cool2");

        expect(getCommentsForPostSpy).toHaveBeenCalledTimes(1);
        expect(getCommentsForPostSpy).toHaveBeenCalledWith(samplePost.id);
    })
})