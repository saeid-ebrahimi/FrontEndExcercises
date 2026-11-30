import { ActionDispatch, MouseEventHandler } from "react"; // Importing MouseEventHandler from React
import Button from "../common/button"; // Importing the Button component
import ColorChangeSwatch from "../common/color-change-swatch"; // Importing the ColorChangeSwatch component
import { HexColor, UpdateHexAction, UpdateRgbAction } from "../../reducer/color-reducer";

// Inline CSS styles for the container element
const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  justifyContent: "space-between",
  width: "50%",
};

type SavedColorProps = {
  name: string;
  hexColor: HexColor;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onRemove?: () => void;
  dispatch: ActionDispatch<[action: UpdateHexAction | UpdateRgbAction]>
};

const SavedColor = ({ name, hexColor, onClick, onRemove, dispatch }: SavedColorProps) => {
  return (
    <article style={containerStyle}>
      {/* Button component to delete the saved color */}
      <Button variant="destructive" size="small" onClick={onRemove}>
        Delete
      </Button>
      {/* ColorChangeSwatch component to display the saved color */}
      <ColorChangeSwatch
        hexColor={hexColor}
        colorName={name}
        onClick={() => dispatch({ type: "update-hex", payload: { hexColor } })}
      />
    </article>
  );
};

export default SavedColor;
