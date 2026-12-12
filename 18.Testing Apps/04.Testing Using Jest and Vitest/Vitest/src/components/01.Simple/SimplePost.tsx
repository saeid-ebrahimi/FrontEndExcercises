import { Avatar } from "./Avatar";
import type { TSimplePostApi } from "./type";
import classes from "./SimplePost.module.css"

export function SimplePost(props: {
    content: string,
    user: string,
    likesBy?: string[]
}) {
    function renderLikes() {
        if (props.likesBy) {
            return <div data-testid="likes-container">
                <h3>Likes by:</h3>
                <ul>
                    {
                        props.likesBy.map(like => {
                            return <li key={like}>{like}</li>
                        })
                    }
                </ul>
            </div>
        }
    }

    return <div data-testid="post-container">
        <h2>{props.user}:</h2>
        <p>{props.content}</p>
        {renderLikes()}
    </div>

}



type TSimplePostProps = Omit<TSimplePostApi, "id">

export function SimplePost1(props: TSimplePostProps) {
    const { content, fullName, userName, likesBy } = props;
    return (
        <div className={`reset ${classes["post-card"]}`} data-testid="post-container">
            <div className={classes["post-card-user-box"]}>
                <Avatar name={fullName} />
                <div className={classes["post-card-user-box_user-info"]}>
                    <p className={classes["post-card-user-box_user-fullname"]}>{fullName}</p>
                    <p className={classes["post-card-user-box_user-username"]}>@{userName}</p>
                </div>
            </div>
            <p className={classes["post-card-content"]}>{content}</p>
            <div className={classes["post-card-like-container"]}>
                <div className={classes["post-card-like__avatars"]}>
                    {likesBy?.map(item => <Avatar className={classes["post-card-likes-avatar"]} key={item} name={item} />)}
                </div>
                <p className={classes["post-card-like__names"]}>{likesBy?.join(", ")}</p>
            </div>
        </div>
    )
}