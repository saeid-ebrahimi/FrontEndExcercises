import type { TPost } from "./type";

export function PostLikes({ likesBy }: { likesBy: TPost["likesBy"] }) {
    if (likesBy !== undefined) {
        return (
            <div data-testid="likes-container">
                <h3>Likes By:</h3>
                <ul>
                    {likesBy.map(like => <li key={"like"}>{like}</li>)}
                </ul>
            </div>
        )
    }
    return null
}