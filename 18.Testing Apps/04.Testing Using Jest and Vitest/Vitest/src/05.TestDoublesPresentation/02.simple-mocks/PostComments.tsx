import type { TPost } from "./type";

export function PostComments({ comments }: { comments: TPost["comments"] }) {
    if (comments !== undefined) {
        return (
            <div data-testid="likes-container">
                <h3>Likes By:</h3>
                <ul>
                    {comments.map(comment => <li key={"like"}>{comment.content}</li>)}
                </ul>
            </div>
        )
    }
    return null
}