import { Avatar } from "./Avatar";
import type { TEnhancedPostApi } from "../type";
import classes from "./EnhancedPost.module.css"



type TEnhancedPostProps = Omit<TEnhancedPostApi, "id">

export function EnhancedPost(props: TEnhancedPostProps) {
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