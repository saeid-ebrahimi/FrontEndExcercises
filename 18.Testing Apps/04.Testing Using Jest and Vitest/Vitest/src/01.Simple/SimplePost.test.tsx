import { render, screen, within, } from "@testing-library/react"
import { SimplePost } from "./SimplePost"
import { SIMPLE_POST } from "../01.1.EnhancedPost/constants";


describe(' Simple Post Suite', () => {
    it('should be rendered in the document - no likes', () => {
        render(<SimplePost
            content={SIMPLE_POST.content}
            user={SIMPLE_POST.userName} />)

        const postContainer = screen.getByTestId('post-container');
        expect(postContainer).toBeInTheDocument();

        const user = screen.getByRole("heading")
        expect(user).toBeInTheDocument();
        expect(user).toHaveTextContent(SIMPLE_POST.userName);
        expect(user).not.toHaveTextContent(SIMPLE_POST.fullName);

        const postContent = screen.getByRole("paragraph");
        expect(postContent).toBeInTheDocument();
        expect(postContent).toHaveTextContent(SIMPLE_POST.content);
        expect(postContent).not.toHaveTextContent(SIMPLE_POST.userName);

        // getByRole shows error if the role not exists so we use queryByRole instead
        const likeList = screen.queryByRole("list");
        expect(likeList).not.toBeInTheDocument();
    });

    it('should be rendered in the document - with likes', () => {
        render(
            <SimplePost
                content={SIMPLE_POST.content}
                user={SIMPLE_POST.userName}
                likesBy={SIMPLE_POST.likesBy}
            />
        );

        const likeContainer = screen.getByTestId('likes-container');
        const likes = within(likeContainer).getAllByRole("listitem");
        if (SIMPLE_POST.likesBy?.length !== undefined) {
            expect(likes).toHaveLength(SIMPLE_POST.likesBy?.length ?? 0)
            expect(likes[0]).toHaveTextContent(SIMPLE_POST.likesBy?.[0] ?? "");
            expect(likes[0]).toHaveTextContent(SIMPLE_POST.likesBy?.[0] ?? "");
        }

    });
})