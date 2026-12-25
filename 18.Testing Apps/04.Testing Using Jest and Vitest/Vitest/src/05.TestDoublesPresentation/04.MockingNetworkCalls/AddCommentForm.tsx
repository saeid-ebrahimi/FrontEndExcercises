import { useState } from "react"

export function AddCommentForm({ addComment }: { addComment: (content: string) => void }) {
    const [comment, setComment] = useState('')

    return <>
        <input
            data-testid="comment-input"
            value={comment}
            onChange={e => setComment(e.target.value)}
        />
        <button
            onClick={() => {
                addComment(comment)
                setComment('')
            }}
        >Comment</button>
    </>
}