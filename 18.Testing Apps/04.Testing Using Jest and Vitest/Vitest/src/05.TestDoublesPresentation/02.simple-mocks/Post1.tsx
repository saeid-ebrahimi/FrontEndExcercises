import { useEffect, useState } from "react";
import { PostLikes } from "./PostLikes";
import type { TPost, TComment } from "./type";
import { AddCommentForm } from "./AddCommentForm";
import { getCommentForPost } from "./DataService";

export function Post(props: Omit<TPost, "likesBy">) {
    const { user, content, id } = props
    const [comments, setComments] = useState<TComment[]>([]);


    function onAddComment(content: string) {
        setComments([...comments, { content: content }])
    };

    useEffect(() => {
        const fetchComments = async () => {
            const comments = await getCommentForPost(id);
            setComments(comments)
        };

        fetchComments();
    }, [id])

    return (
        <article data-testId={"post-container"}>
            <h2>{user}:</h2>
            <p>{content}</p>
            <PostLikes likesBy={[]} />
            <div data-testid="comment-container">
                <AddCommentForm addComment={onAddComment} />
                <div data-testid="post-comment-container">
                    {
                        comments.map((comment, index) => {
                            return <p key={index}>{comment.content}</p>
                        })
                    }
                </div>

            </div>
        </article>
    )
}

