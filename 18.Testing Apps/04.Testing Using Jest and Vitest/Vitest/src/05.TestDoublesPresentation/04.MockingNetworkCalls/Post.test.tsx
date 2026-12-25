import { Post } from "./Post";
import { render, screen, within, act } from "@testing-library/react";
import axios from "axios";
import * as DataService from "./DataService";

describe('Post tests with mocks', () => {
    const samplePost = {
        id: "2323",
        content: "This is Test content",
        user: "Test User",
        comments: [
            {
                content: "Cool!"
            }, {
                content: "Exactly"
            }
        ]
    };

    it("Should load received comments", async () => {
        const axiosGetSpy = vi.spyOn(axios, "get");
        axiosGetSpy.mockResolvedValueOnce({
            data: samplePost.comments
        });

        const getCommentsForPostSpy = vi.spyOn(DataService, "getCommentsForPostWithAxios");
        await act(async () => {
            render(
                <Post {...samplePost} />
            )
        });

        const commentContainer = screen.getByTestId("post-comment-container");
        const comments = within(commentContainer).getAllByRole("paragraph");
        expect(comments.length).toBe(2);
        expect(comments[0]).toHaveTextContent(samplePost.comments[0].content);
        expect(comments[1]).toHaveTextContent(samplePost.comments[1].content);
        expect(getCommentsForPostSpy).toHaveBeenCalledTimes(1);
        expect(getCommentsForPostSpy).toHaveBeenCalledWith(samplePost.id);
        expect(axiosGetSpy).toHaveBeenCalledOnce();

    });

    it("Should call service to load comments", async () => {
        const axiosGetSpy = vi.spyOn(axios, "get");
        axiosGetSpy.mockResolvedValueOnce({
            data: samplePost.comments
        });
        await act(async () => {
            render(
                <Post {...samplePost} />
            )
        });
        expect(axiosGetSpy).toHaveBeenCalledTimes(1);
        const axiosGetSpyArgs = axiosGetSpy.mock.calls;
        const axiosGetSpyCallUrl = axiosGetSpyArgs[0][0];
        expect(axiosGetSpyCallUrl.endsWith(samplePost.id)).toBeTruthy();
        const axiosGetSpyCallId = (axiosGetSpyArgs[0][1]?.params as { id?: string } | undefined)?.id ?? "";
        expect(axiosGetSpyCallId).toBe(samplePost.id);
    });

    it("Network call should fail", async () => {
        const axiosGetSpy = vi.spyOn(axios, "get");
        axiosGetSpy.mockRejectedValueOnce(new Error("Network Error"));

        await act(async () => {
            render(<Post
                user={samplePost.user}
                content={samplePost.content}
                id={samplePost.id}
            />)
        });
        const errorLabel = screen.getByTestId("error-label");
        expect(errorLabel).toHaveTextContent("Error While getting comments");
        expect(axiosGetSpy).toHaveBeenCalledTimes(1);
    });
})