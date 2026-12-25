import { useEffect, useState } from "react";
import { PostLikes } from "./PostLikes";
import type { TPost, TComment } from "./type";
import { AddCommentForm } from "./AddCommentForm";
import { getCommentsForPostWithAxios } from "./DataService";

export function Post(props: Omit<TPost, "likesBy">) {
    const { user, content, id } = props
    const [errorState, setErrorState] = useState("")
    const [comments, setComments] = useState<TComment[]>([]);


    function onAddComment(content: string) {
        setComments([...comments, { content: content }])
    };

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const responseComments = await getCommentsForPostWithAxios(id);
                setComments(responseComments)
            } catch (error) {
                console.error((error as Error).message);
                setErrorState("Error While getting comments");
            }
        };

        fetchComments();
    }, [id])

    return (
        <article data-testId={"post-container"}>
            <h2>{user}:</h2>
            <p>{content}</p>
            <PostLikes likesBy={[]} />
            <label style={{ color: "red" }} data-testid="error-label" >{errorState}</label>
            <div data-testid="comment-container">
                <AddCommentForm addComment={onAddComment} />
                <div data-testid="post-comment-container">
                    {comments.map((comment, index) =>
                        <p key={index}>{comment.content}</p>)
                    }
                </div>
            </div>
        </article>
    )
}

