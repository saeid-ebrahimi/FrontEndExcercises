import { Post } from "./Post";
import { render, screen, within, act } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { setupServer } from "msw/node";
import { APP_URL } from "./DataService";

describe('Post tests with mocks', () => {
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

    const server = setupServer(
        http.get(`${APP_URL}/comments/*`, () => {
            return HttpResponse.json(samplePost.comments)
        })
    )

    beforeAll(() => server.listen())
    afterAll(() => server.close());
    afterEach(() => server.resetHandlers())

    it('should load received comments', async () => {
        await act(async () => {
            render(<Post
                user={samplePost.user}
                content={samplePost.content}
                id={samplePost.id}
            />)
        })

        const commentsContainer = screen.getByTestId('post-comment-container')
        const comments = within(commentsContainer).getAllByRole('paragraph')
        expect(comments.length).toBe(2)
        expect(comments[0]).toHaveTextContent(samplePost.comments[0].content)
        expect(comments[1]).toHaveTextContent(samplePost.comments[1].content)

    })
})