import classes from "./Avatar.module.css";

interface IAvatarProps {
    name:string,
    imageUrl?:string,
    size?: "small" | "medium" | "large",
    className?:string
};

const sizeObject = {
    small: {
        avatarSize: 24,
        fontSize: 12
    },
    medium: {
        avatarSize: 32,
        fontSize: 16
    },
    large: {
        avatarSize: 48,
        fontSize: 20
    },
};

export function Avatar(props: IAvatarProps) {
    const {name, imageUrl, size = "medium", className = ""} = props;

    const avatarSize = `${sizeObject[size].avatarSize}px`
    
    return <div 
                className={`${classes["avatar-container"]} ${className}`} 
                style={{width:avatarSize, height: avatarSize}} 
                data-testid="avatar-container">
                {imageUrl ? 
                    <img src={imageUrl} width={avatarSize} height={avatarSize} alt={name} /> :
                    <span>{name.slice(0,2).toUpperCase()}</span>
                }
        </div>
}